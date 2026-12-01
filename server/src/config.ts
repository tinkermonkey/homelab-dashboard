import { config as dotenvConfig } from 'dotenv';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

// Walk up from server/ to the repo root so dotenv finds .env regardless of CWD
const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
dotenvConfig({ path: resolve(repoRoot, '.env') });

// Configuration from environment variables
export const config = {
  // Server
  port: parseInt(process.env.PORT || '3001', 10),
  host: process.env.HOST || 'localhost',

  // ElastiFlow (Elasticsearch) — Basic auth
  elastiflowUrl: process.env.ELASTIFLOW_URL || 'http://localhost:9200',
  elastiflowUser: process.env.ELASTIFLOW_USER || '',
  elastiflowPassword: process.env.ELASTIFLOW_PASSWORD || '',

  // homelab-data-mcp (phone-home repo) — MCP Streamable HTTP with a static
  // bearer token. Source of UDM, container inventory and
  // OpenTelemetry log data (apm_query_logs, backed by Elasticsearch).
  homelabDataMcpUrl: process.env.HOMELAB_DATA_MCP_URL || 'http://localhost:3220/mcp/',
  homelabDataMcpToken: process.env.HOMELAB_DATA_MCP_TOKEN || '',

  // Edge manifest for the topology view, written by the homelab repo's
  // homelab-dashboard role (Caddy vhosts, Cloudflare tunnel routes, tailnet).
  // Unset or missing: the topology shows live data only.
  topologyManifest: process.env.TOPOLOGY_MANIFEST || '',

  // Cluster identity (shown in dashboard chrome)
  clusterName: process.env.CLUSTER_NAME || 'Homelab',
  clusterLocation: process.env.CLUSTER_LOCATION || 'rack-01 · basement',
  clusterDomain: process.env.CLUSTER_DOMAIN || 'local',

  // Logging
  logLevel: process.env.LOG_LEVEL || 'info',
};
