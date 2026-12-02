# Technology

[← Back to README](../README.md)

Infrastructure, platforms, systems, and technology components.

## Report Index

- [Layer Introduction](#layer-introduction)
- [Intra-Layer Relationships](#intra-layer-relationships)
- [Inter-Layer Dependencies](#inter-layer-dependencies)
- [Inter-Layer Relationships Table](#inter-layer-relationships-table)
- [Element Reference](#element-reference)

## Layer Introduction

| Metric                    | Count |
| ------------------------- | ----- |
| Elements                  | 7     |
| Intra-Layer Relationships | 2     |
| Inter-Layer Relationships | 6     |
| Inbound Relationships     | 0     |
| Outbound Relationships    | 6     |

**Cross-Layer References**:

- **Downstream layers**: [Application](./05-application-layer-report.md)

## Intra-Layer Relationships

```mermaid
flowchart LR
  subgraph technology
    technology_artifact_edge_manifest["Edge manifest"]
    technology_artifact_homelab_dashboard_image["homelab-dashboard image"]
    technology_device_udm_pro["UDM Pro"]
    technology_node_hp7052["hp7052"]
    technology_systemsoftware_fastify["Fastify"]
    technology_systemsoftware_heimdall_ui["Heimdall UI"]
    technology_systemsoftware_node_js["Node.js"]
    technology_node_hp7052 -->|composes| technology_artifact_edge_manifest
    technology_node_hp7052 -->|composes| technology_artifact_homelab_dashboard_image
  end
```

## Inter-Layer Dependencies

```mermaid
flowchart TB
  classDef current fill:#f9f,stroke:#333,stroke-width:2px
  motivation["Motivation"]
  business["Business"]
  product["Product"]
  security["Security"]
  application["Application"]
  technology["Technology"]
  api["API"]
  data_model["Data Model"]
  data_store["Data Store"]
  ux["UX"]
  navigation["Navigation"]
  apm["APM"]
  testing["Testing"]
  technology --> application
  class technology current
```

## Inter-Layer Relationships Table

| Relationship ID                                                     | Source Node                                   | Dest Node                                           | Dest Layer    | Predicate  | Cardinality  | Strength |
| ------------------------------------------------------------------- | --------------------------------------------- | --------------------------------------------------- | ------------- | ---------- | ------------ | -------- |
| `technology.artifact.realizes.application.applicationcomponent`     | `technology.artifact.homelab-dashboard-image` | `application.applicationcomponent.dashboard-client` | `application` | `realizes` | many-to-many | medium   |
| `technology.artifact.realizes.application.applicationcomponent`     | `technology.artifact.homelab-dashboard-image` | `application.applicationcomponent.dashboard-server` | `application` | `realizes` | many-to-many | medium   |
| `technology.device.serves.application.applicationcomponent`         | `technology.device.udm-pro`                   | `application.applicationcomponent.homelab-data-mcp` | `application` | `serves`   | many-to-many | medium   |
| `technology.systemsoftware.serves.application.applicationcomponent` | `technology.systemsoftware.fastify`           | `application.applicationcomponent.dashboard-server` | `application` | `serves`   | many-to-many | medium   |
| `technology.systemsoftware.serves.application.applicationcomponent` | `technology.systemsoftware.heimdall-ui`       | `application.applicationcomponent.dashboard-client` | `application` | `serves`   | many-to-many | medium   |
| `technology.systemsoftware.serves.application.applicationcomponent` | `technology.systemsoftware.node-js`           | `application.applicationcomponent.dashboard-server` | `application` | `serves`   | many-to-many | medium   |

## Element Reference

### Edge manifest {#edge-manifest}

**ID**: `technology.artifact.edge-manifest`

**Type**: `artifact`

topology/edge.json, written by the homelab repo's homelab-dashboard Ansible role and mounted read-only.

#### Attributes

| Name         | Value         |
| ------------ | ------------- |
| artifactType | configuration |

#### Relationships

| Type        | Related Element          | Predicate  | Direction |
| ----------- | ------------------------ | ---------- | --------- |
| intra-layer | `technology.node.hp7052` | `composes` | inbound   |

### homelab-dashboard image {#homelab-dashboard-image}

**ID**: `technology.artifact.homelab-dashboard-image`

**Type**: `artifact`

Container image built from the Dockerfile; serves the client build and the server.

#### Attributes

| Name         | Value           |
| ------------ | --------------- |
| artifactType | container-image |

#### Relationships

| Type        | Related Element                                     | Predicate  | Direction |
| ----------- | --------------------------------------------------- | ---------- | --------- |
| inter-layer | `application.applicationcomponent.dashboard-client` | `realizes` | outbound  |
| inter-layer | `application.applicationcomponent.dashboard-server` | `realizes` | outbound  |
| intra-layer | `technology.node.hp7052`                            | `composes` | inbound   |

### UDM Pro {#udm-pro}

**ID**: `technology.device.udm-pro`

**Type**: `device`

The UniFi Dream Machine Pro gateway; its WAN, health and clients reach the dashboard through homelab-data-mcp.

#### Attributes

| Name       | Value          |
| ---------- | -------------- |
| deviceType | network-device |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.homelab-data-mcp` | `serves`  | outbound  |

### hp7052 {#hp7052}

**ID**: `technology.node.hp7052`

**Type**: `node`

The host that runs the dashboard container (port 8080).

#### Attributes

| Name     | Value           |
| -------- | --------------- |
| nodeType | physical-server |

#### Relationships

| Type        | Related Element                               | Predicate  | Direction |
| ----------- | --------------------------------------------- | ---------- | --------- |
| intra-layer | `technology.artifact.edge-manifest`           | `composes` | outbound  |
| intra-layer | `technology.artifact.homelab-dashboard-image` | `composes` | outbound  |

### Fastify {#fastify}

**ID**: `technology.systemsoftware.fastify`

**Type**: `systemsoftware`

HTTP framework for the server.

#### Attributes

| Name         | Value      |
| ------------ | ---------- |
| softwareType | middleware |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.dashboard-server` | `serves`  | outbound  |

### Heimdall UI {#heimdall-ui}

**ID**: `technology.systemsoftware.heimdall-ui`

**Type**: `systemsoftware`

@tinkermonkey/heimdall-ui 0.17.0: the design system and graph library every view is built from (ShellLayout, CommandPalette, panels, charts, GraphCanvas layer-lanes).

#### Attributes

| Name         | Value   |
| ------------ | ------- |
| softwareType | library |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.dashboard-client` | `serves`  | outbound  |

### Node.js {#node-js}

**ID**: `technology.systemsoftware.node-js`

**Type**: `systemsoftware`

Server runtime (node:20-alpine).

#### Attributes

| Name         | Value            |
| ------------ | ---------------- |
| softwareType | language-runtime |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.dashboard-server` | `serves`  | outbound  |

---

Generated: 2026-12-02T11:02:06.089Z | Model Version: 0.1.0
