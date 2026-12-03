# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What This Is

A monitoring & control dashboard for a 4-host homelab cluster (`asgard`: nyx, helios, aether, vega). It is a frontend SPA backed by a lightweight server that proxies data from MCP servers in two sibling repos:

- `../phone-home` — MCP servers on t5610; the dashboard calls `homelab-data-mcp` (MCP Streamable HTTP, port 3220, bearer token) for UDM, container and log data
- `../homelab` — Ansible-managed homelab; the real infrastructure described by the dashboard

The app is a React client (`client/`) and a Fastify server (`server/`), deployed by the homelab repo's `homelab-dashboard` role. The `design/` directory holds the original design reference as runnable HTML/JSX prototypes.

## Design Reference

**Open `design/index.html` in a browser** to see the running design. It uses React 18 + Babel-standalone (single-file, no build step) — this is not the target stack, just a live prototype.

The design reference is the canonical source of truth for:
- Visual layout, colour tokens, typography, spacing, radius
- Data shapes for every entity (see `design/README.md` → "Data Shape" section)
- Interaction behaviour (persisted UI state, polling cadences, etc.)

All nine sidebar routes are fully implemented. The design reference (`design/app/`) covers Overview, Containers, Topology, and a combined view-other file for the rest; its Bots view and bot console are no longer built (the agents they showed were retired with the phone-home control plane).

## Architecture Intent

```
Browser SPA
  ├── App shell: Heimdall ShellLayout (AppTitle + Sidebar, Topbar, Statusbar;
  │   a drawer below 768px), Heimdall CommandPalette on ⌘K
  └── Canvas area: routed views (Overview, Containers, Topology, + 7 more)

Server (Fastify, server/src)
  ├── Elasticsearch directly: Metricbeat (host CPU, memory, disk, interfaces,
  │   OS, last seen) and ElastiFlow (per-host flow history)
  └── homelab-data-mcp (../phone-home) via MCP Streamable HTTP:
      HOMELAB_DATA_MCP_URL + HOMELAB_DATA_MCP_TOKEN (server/src/clients/mcp-client.ts):
      UDM Pro (WAN link, gateway, clients), Docker inventory, logs
```

The Logs view reads OpenTelemetry logs from Elasticsearch through homelab-data-mcp's `apm_query_logs` tool (`/api/logs`, `source: 'elasticsearch'`).

### Data sources

Every field the dashboard shows has a real source; a field without one is removed, not left at zero. The WAN figures come from the UDM Pro, the only place that sees all internet traffic (ntopng on t5610 only sees that host's own NIC, so the dashboard no longer reads it). The UDM keeps no history, so the server keeps the readings it takes while the dashboard is polled (at most one every 10 s, the last 30 minutes) in memory; with no dashboard open, nothing is sampled. A host whose newest Metricbeat sample is more than 5 minutes old shows as offline. Applications are the services people use, defined by need, not by having a hostname (`/api/applications`): each service the edge manifest declares as an application (`applications`, from `homelab_services` entries marked `application: true` in the homelab repo), plus every Caddy virtual host and Cloudflare tunnel route. A hostname is one way to reach an application; one without is reached on the LAN at its host's address. Each comes with the host and containers that run it and the serving container's health; a Compose project that serves only that application contributes its other containers too. In the topology, hosts run applications, applications contain their containers, and only containers in no application hang straight off their host. The Docker inventory itself is the Containers view. The topology (`/api/topology`) joins those live sources with an edge manifest the homelab repo's `homelab-dashboard` role writes (`TOPOLOGY_MANIFEST`: declared applications, Caddy virtual hosts, Cloudflare tunnel routes, the tailnet); without it the view draws the live parts only and says the manifest is missing. There is no alert source since SigNoz was retired in 2026-12 (`/api/alerts` is gone), and no power, temperature or GPU data.

## CSS Architecture (three-layer stack)

```
Layer 1 — Package:   @tinkermonkey/heimdall-ui/css (loaded in App.tsx)
                     Provides design tokens, component base styles, and layout utilities.
                     This is the source of truth for all token values.

Layer 2 — Globals:   client/src/styles/globals.css
                     Supplemental tokens not in the package (alpha-variant accent colours,
                     shadow-toast, h1 type scale) and real host-ID → tint colour mappings.

Layer 3 — Lab:       client/src/styles/lab.css
                     Statusbar slot content and the bespoke composite layouts
                     (see allowlist below). The shell (sidebar, topbar, statusbar,
                     mobile drawer) is Heimdall's ShellLayout; don't restyle it here.
```

### Bespoke Composite Allowlist

These components are built locally using `lab.css` classes rather than package components,
because the package has no equivalent or the design requires a custom layout:

| Composite | CSS classes | Location |
|---|---|---|
| Host metric card | `.srv-grid`, `.srv-head`, `.srv-body`, `.srv-foot`, `.role-mark` | `overview/HostCard.tsx` |
| Gateway panel | `.gw-split`, `.gw-left`, `.gw-right`, `.gw-strip` | `overview/GatewayPanel.tsx` |

### Package Component Integration Pattern

View files import package components directly from `@tinkermonkey/heimdall-ui`:

```tsx
import { PageHeader, Panel, Table, Chip, Button, AlertStrip } from '@tinkermonkey/heimdall-ui';
```

- **Do not** copy component source from `design/src/components/` into `client/src/`
- **Do not** create local wrappers around package components; import them directly
- Package components self-style via the package CSS layer; no extra wrapper CSS needed
- For layouts the package doesn't cover, use `lab.css` bespoke composite classes (see allowlist)

## Visual Language (non-negotiable from design)

The dashboard is a **two-surface** layout:
1. **Shell** — always dark (`#0B0F14` family): titlebar, sidebar, topbar, statusbar
2. **Canvas** — dark by default (`#14191F` family), light mode available. The 8px top-left radius seam where canvas meets shell is a visual signature.

Accent: amber (`#FBBF24`). Used for: active nav indicator, brand mark, primary CTAs, and all `--accent-primary` token references. Cyan (`#22D3EE`) is a semantic/status color only (updating, info, compute).

Fonts: **Inter** (UI/body) and **JetBrains Mono** (all identifiers, eyebrow labels, table headers, stat numbers, kbd glyphs). Both from Google Fonts.

Icons: Lucide-style outline, 24×24 viewBox, **1.75 stroke**, `currentColor`, round caps+joins. Names mapped in `design/app/lab-icons.jsx`. No emoji anywhere, ever.

All CSS tokens are in `design/styles/heimdall.css` (palette/type) and `design/styles/lab.css` (shell/canvas/components). These are the source of truth — do not derive values; use or migrate the tokens directly.

## Key Design Tokens

```
Shell:      --shell-bg #0B0F14  --shell-fg-1 #E6EDF3  --shell-border #1E2733
Canvas dark: --canvas-bg #14191F  --canvas-fg-1 #E6EDF3  --canvas-bd #2A323C
Canvas light: --canvas-bg #FFFFFF  --canvas-fg-1 #0B1220
Accent:     --accent-cyan #22D3EE  --accent-amber #F59E0B
            --accent-violet #A78BFA  --accent-emerald #10B981  --accent-rose #F43F5E
Host tints: nyx=cyan, helios=emerald, aether=violet, vega=amber
Status:     ok/running=emerald  warn/degraded=amber  err/failed=rose  updating=cyan
```

## Persisted UI State

These must survive page reloads (localStorage or equivalent):
- `sidebarCollapsed: boolean`
- `darkCanvas: boolean` (default `false`)
- `density: "compact" | "regular"`
- Active route
- Selected node in topology

## Polling Cadences

- Cluster metrics: 15s
- Docker scrape: 30s
- Statusbar live numbers (cpu, ping, network): ~2.2s tick for liveness feel

## Sibling Repo Context

The phone-home control plane (chat endpoint, agent roster, `/v1/servers/.../tools/...` proxy) was retired in 2026-11, and with it the bot console chat rail and the Bots view. phone-home is now MCP servers on t5610; the dashboard calls `homelab-data-mcp` directly over MCP Streamable HTTP. homelab-data-mcp binds t5610's LAN IP on port 3220, firewalled to hp7052, and the homelab `homelab-dashboard` role sets `HOMELAB_DATA_MCP_URL` and `HOMELAB_DATA_MCP_TOKEN`.

## Browser Testing & Screenshots

When using browser automation (Playwright MCP or similar), save all screenshots to `.playwright-mcp/` or `screenshots/` — both are gitignored. Never save screenshots to the repo root.

To see real data without local credentials, point the dev client's API proxy at the deployed dashboard: `API_PROXY_TARGET=http://192.168.0.72:8080 npm run dev --workspace=client`. Without it the proxy targets the local server on `localhost:3001`.

## Routes

```
overview      /cluster/overview       — OverviewView (hosts, gateway, apps)
containers    /cluster/containers     — ContainersView (docker inventory, networks, volumes)
topology      /cluster/topology       — TopologyView (layer-lanes map from /api/topology, inspector)
servers       /cluster/servers        — ServersView (host table with metrics)
network       /cluster/network        — NetworkView (WAN, LAN map of clients and IPS detections on a galaxy graph, security events, published services)
apps          /cluster/applications   — ApplicationsView (the edge manifest's applications, how each is reached, its host, containers and health)
storage       /cluster/storage        — StorageView (volumes, pools, quick-access)
logs          /cluster/logs           — LogsView (log stream with host/level filter)
settings      /cluster/configuration  — SettingsView (dashboard preferences)
```
