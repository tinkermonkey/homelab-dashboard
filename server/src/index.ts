import Fastify, { FastifyInstance } from 'fastify';
import cors from '@fastify/cors';
import staticPlugin from '@fastify/static';
import path from 'path';
import { fileURLToPath } from 'url';
import type { LAB_DATA, STATUS_DATA, LOGS_DATA, DOCKER_DATA } from '@homelab/shared';
import { emptyLabData } from './lab-data.js';
import { config } from './config.js';
import { getCachedData, peekCache } from './cache.js';
import { transformMetrics } from './transformers/metrics-transformer.js';
import { transformDockerData } from './transformers/mcp-transformer.js';
import { buildTopology } from './transformers/topology.js';
import type { EdgeManifest } from './transformers/services.js';
import { buildApplications } from './transformers/applications.js';
import { elastiflowClient } from './clients/elastiflow-client.js';
import { readFile } from 'node:fs/promises';
import { transformNetworkData } from './transformers/network-transformer.js';
import { transformLogRecords, type ApmLogRecord } from './transformers/logs-transformer.js';
import { mcpClient } from './clients/mcp-client.js';
import { metricbeatClient } from './clients/metricbeat-client.js';
import { SERVER_REGISTRY } from './cluster-config.js';
import { recordWanSample, wanRates, type UdmWanSubsystem } from './transformers/wan.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// The Docker inventory, shared by /api/docker and /api/cluster (container
// counts, applications and topology) under one cache entry.
function loadDocker(app: FastifyInstance): Promise<DOCKER_DATA> {
  return getCachedData('docker', 20, async () => {
    const { data: dockerData, degraded, source } = await transformDockerData(app.log);
    return { ...dockerData, degraded, source };
  }, (msg) => app.log.error(msg));
}

// The cluster payload, shared by /api/cluster and /api/topology.
function loadCluster(app: FastifyInstance): Promise<LAB_DATA & { degraded?: string[] }> {
  return getCachedData('cluster', 10, async () => {
    // An unavailable inventory comes back as an empty list; treat it as missing
    // so the cluster is marked degraded rather than showing zero containers.
    const inventory = await loadDocker(app).catch(() => null);
    const docker = inventory?.source === 'real' ? inventory : null;
    const { data, degraded } = await transformMetrics(emptyLabData(), app.log, docker);
    return { ...data, degraded };
  }, (msg) => app.log.error(msg));
}

// Read on every topology rebuild (once a minute), so a redeploy that rewrites
// the manifest shows up without a restart.
async function loadManifest(app: FastifyInstance): Promise<EdgeManifest | null> {
  if (!config.topologyManifest) return null;
  try {
    return JSON.parse(await readFile(config.topologyManifest, 'utf8')) as EdgeManifest;
  } catch (err) {
    app.log.error(`Topology manifest unreadable at ${config.topologyManifest}: ${err instanceof Error ? err.message : String(err)}`);
    return null;
  }
}

export async function registerRoutes(app: FastifyInstance) {
  // GET /api/status (2.2s cadence, 2s cache)
  app.get('/api/status', async (request, reply) => {
    try {
      const data = await getCachedData('status', 2, async () => {
        const degraded: string[] = [];
        let downMbps = 0;
        let upMbps = 0;

        // WAN throughput and ping from the UDM Pro, which sees all internet traffic
        let ping = 0;
        try {
          const raw = await mcpClient.callTool('udm_get_network_health') as { result?: UdmWanSubsystem[] };
          const subsystems = raw?.result ?? [];
          const wan = subsystems.find(s => s.subsystem === 'wan');
          ping = wan?.uptime_stats?.WAN?.latency_average ?? 0;
          const rates = wanRates(subsystems);
          if (rates) {
            recordWanSample(rates);
            downMbps = rates.downMbps;
            upMbps = rates.upMbps;
          }
        } catch (err) {
          app.log.error(`udm network health unavailable: ${err instanceof Error ? err.message : String(err)}`);
          degraded.push('udm');
        }

        // Derive CPU from cluster cache if warm; otherwise 0
        const clusterCache = peekCache<LAB_DATA & { degraded?: string[] }>('cluster');
        const cpuValues = (clusterCache?.servers ?? []).map(s => s.cpu.v).filter(v => v > 0);
        const cpu = cpuValues.length > 0
          ? Math.round(cpuValues.reduce((a, b) => a + b, 0) / cpuValues.length)
          : 0;

        return {
          cpu,
          ping,
          downMbps,
          upMbps,
          degraded,
          source: 'real',
        } satisfies STATUS_DATA;
      }, (msg) => app.log.error(msg));
      reply.send(data);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      app.log.error(`Failed to fetch status: ${message}`);
      reply.status(500).send({ error: 'Failed to fetch status' });
    }
  });

  // GET /api/cluster (15s cadence, 10s cache) - with Promise.allSettled fan-out
  app.get('/api/cluster', async (request, reply) => {
    try {
      const data = await loadCluster(app);

      if (data.degraded && data.degraded.length > 0) {
        reply.status(206);
      }

      reply.send(data);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      app.log.error(`Failed to fetch cluster data: ${message}`);
      reply.status(500).send({ error: 'Failed to fetch cluster data' });
    }
  });

  // GET /api/docker (30s cadence, 20s cache)
  app.get('/api/docker', async (request, reply) => {
    try {
      const data = await loadDocker(app);

      if (data.degraded && data.degraded.length > 0) {
        reply.status(206);
      }

      reply.send(data);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      app.log.error(`Failed to fetch docker data: ${message}`);
      reply.status(500).send({ error: 'Failed to fetch docker data' });
    }
  });

  // GET /api/topology (on-demand, 60s cache)
  app.get('/api/topology', async (request, reply) => {
    try {
      const data = await getCachedData('topology', 30, async () => {
        const [cluster, inventory, manifest] = await Promise.all([
          loadCluster(app).catch(() => null),
          loadDocker(app).catch(() => null),
          loadManifest(app),
        ]);
        const docker = inventory?.source === 'real' ? inventory : null;
        const peerResults = await Promise.allSettled(
          SERVER_REGISTRY.map(async s => [s.id, await elastiflowClient.getExternalPeers(s.id)] as const),
        );
        const peers = Object.fromEntries(
          peerResults.flatMap(r => (r.status === 'fulfilled' ? [r.value] : [])),
        );

        const degraded = [
          ...(cluster ? (cluster.degraded ?? []) : ['cluster']),
          ...(docker ? [] : ['docker']),
          ...(manifest ? [] : ['manifest']),
          ...(peerResults.some(r => r.status === 'rejected') ? ['elastiflow'] : []),
        ];
        return {
          ...buildTopology({ manifest, cluster, docker, peers }),
          degraded: [...new Set(degraded)],
          source: cluster ? ('real' as const) : ('unavailable' as const),
        };
      }, (msg) => app.log.error(msg));

      if (data.degraded && data.degraded.length > 0) {
        reply.status(206);
      }

      reply.send(data);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      app.log.error(`Failed to fetch topology data: ${message}`);
      reply.status(500).send({ error: 'Failed to fetch topology data' });
    }
  });

  // GET /api/applications (30s cadence, 20s cache): the hostnames in the edge
  // manifest, each with the host and containers that serve it
  app.get('/api/applications', async (request, reply) => {
    try {
      const data = await getCachedData('applications', 20, async () => {
        const [cluster, inventory, manifest] = await Promise.all([
          loadCluster(app).catch(() => null),
          loadDocker(app).catch(() => null),
          loadManifest(app),
        ]);
        const docker = inventory?.source === 'real' ? inventory : null;
        const degraded = [
          ...(cluster ? [] : ['cluster']),
          ...(docker ? [] : ['docker']),
          ...(manifest ? [] : ['manifest']),
        ];
        return {
          applications: buildApplications({ manifest, cluster, docker }),
          generatedAt: new Date().toISOString(),
          degraded,
          source: manifest ? ('real' as const) : ('unavailable' as const),
        };
      }, (msg) => app.log.error(msg));

      if (data.degraded.length > 0) {
        reply.status(206);
      }

      reply.send(data);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      app.log.error(`Failed to fetch applications: ${message}`);
      reply.status(500).send({ error: 'Failed to fetch applications' });
    }
  });

  // GET /api/network (30s cadence, 20s cache) — UDM subsystem health, clients, IPS events
  app.get('/api/network', async (request, reply) => {
    try {
      const data = await getCachedData('network', 20, async () => {
        const { data: networkData, degraded } = await transformNetworkData(app.log);
        return { ...networkData, degraded };
      }, (msg) => app.log.error(msg));

      if (data.degraded && data.degraded.length > 0) {
        reply.status(206);
      }

      reply.send(data);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      app.log.error(`Failed to fetch network data: ${message}`);
      reply.status(500).send({ error: 'Failed to fetch network data' });
    }
  });

  // GET /api/logs (10s cache) — OpenTelemetry log stream from Elasticsearch via
  // homelab-data MCP's apm_query_logs (default window: last hour, newest first)
  app.get('/api/logs', async (request, reply) => {
    try {
      const data = await getCachedData('logs', 10, async () => {
        const raw = await mcpClient.callTool('apm_query_logs', { limit: 100 }) as
          | { result?: ApmLogRecord[] }
          | ApmLogRecord[];
        return { entries: transformLogRecords(raw), source: 'elasticsearch' } satisfies LOGS_DATA;
      }, (msg) => app.log.error(msg));
      reply.send(data);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      app.log.error(`Failed to fetch logs: ${message}`);
      reply.send({ entries: [], source: 'unavailable' });
    }
  });

  // GET /api/storage (30s cache) — root filesystem capacity per host from Metricbeat
  app.get('/api/storage', async (request, reply) => {
    try {
      const data = await getCachedData('storage', 30, async () => {
        const hosts = SERVER_REGISTRY.filter(s => s.metricsHostname);
        const settled = await Promise.allSettled(
          hosts.map(async (s) => {
            const cap = await metricbeatClient.getFilesystemCapacity(s.metricsHostname!);
            return cap ? { host: s.id, mount: '/', ...cap } : null;
          }),
        );
        const filesystems = settled.flatMap(r => (r.status === 'fulfilled' && r.value ? [r.value] : []));
        const degraded = settled.some(r => r.status === 'rejected') ? ['metricbeat'] : [];
        return {
          filesystems,
          degraded,
          source: filesystems.length > 0 ? ('real' as const) : ('unavailable' as const),
        };
      }, (msg) => app.log.error(msg));

      if (data.degraded && data.degraded.length > 0) reply.status(206);
      reply.send(data);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      app.log.error(`Failed to fetch storage data: ${message}`);
      reply.send({ filesystems: [], source: 'unavailable' });
    }
  });

  // Health check
  app.get('/health', async (request, reply) => {
    reply.send({ status: 'ok' });
  });

  // Root info endpoint — only in dev. In production the static plugin + SPA
  // fallback own '/', so registering an explicit '/' route here would shadow
  // the SPA (Fastify prefers an explicit route over the static wildcard).
  if (process.env.NODE_ENV !== 'production') {
    app.get('/', async (request, reply) => {
      reply.send({ message: 'Homelab Dashboard BFF Server' });
    });
  }
}

const fastify = Fastify({ logger: true });

// Enable CORS for local development
await fastify.register(cors, {
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true,
});

// Register all routes
await registerRoutes(fastify);

// Serve static files from client dist
const isProduction = process.env.NODE_ENV === 'production';
if (isProduction) {
  const publicDir = path.join(__dirname, '../../client/dist');
  await fastify.register(staticPlugin, {
    root: publicDir,
    prefix: '/',
  });

  // SPA fallback: serve index.html for non-API routes
  fastify.setNotFoundHandler((request, reply) => {
    if (!request.url.startsWith('/api') && !request.url.startsWith('/health')) {
      reply.sendFile('index.html');
    } else {
      reply.status(404).send({ error: 'Not found' });
    }
  });
}

function validateCredentials(logger: FastifyInstance['log']) {
  if (!config.homelabDataMcpToken) {
    logger.warn('HOMELAB_DATA_MCP_TOKEN environment variable is not set. homelab-data MCP requests will be rejected.');
  }
}

const start = async () => {
  try {
    validateCredentials(fastify.log);
    await fastify.listen({ port: config.port, host: config.host });
    console.log(`Server running at http://${config.host}:${config.port}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
