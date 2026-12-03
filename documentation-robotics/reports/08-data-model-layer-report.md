# Data Model

[← Back to README](../README.md)

Data entities, relationships, and data structure definitions.

## Report Index

- [Layer Introduction](#layer-introduction)
- [Intra-Layer Relationships](#intra-layer-relationships)
- [Inter-Layer Dependencies](#inter-layer-dependencies)
- [Inter-Layer Relationships Table](#inter-layer-relationships-table)
- [Element Reference](#element-reference)

## Layer Introduction

| Metric                    | Count |
| ------------------------- | ----- |
| Elements                  | 16    |
| Intra-Layer Relationships | 7     |
| Inter-Layer Relationships | 26    |
| Inbound Relationships     | 26    |
| Outbound Relationships    | 0     |

**Cross-Layer References**:

- **Upstream layers**: [Application](./05-application-layer-report.md)

## Intra-Layer Relationships

```mermaid
flowchart LR
  subgraph data_model
    data_model_objectschema_application["Application"]
    data_model_objectschema_applications_data["APPLICATIONS_DATA"]
    data_model_objectschema_container["Container"]
    data_model_objectschema_container_summary["ContainerSummary"]
    data_model_objectschema_docker_data["DOCKER_DATA"]
    data_model_objectschema_edge_manifest["EdgeManifest"]
    data_model_objectschema_gateway["Gateway"]
    data_model_objectschema_lab_data["LAB_DATA"]
    data_model_objectschema_logs_data["LOGS_DATA"]
    data_model_objectschema_network_data["NETWORK_DATA"]
    data_model_objectschema_server["Server"]
    data_model_objectschema_status_data["STATUS_DATA"]
    data_model_objectschema_storage_data["STORAGE_DATA"]
    data_model_objectschema_topology_data["TOPOLOGY_DATA"]
    data_model_objectschema_topology_edge["TopologyEdge"]
    data_model_objectschema_topology_node["TopologyNode"]
    data_model_objectschema_applications_data -->|references| data_model_objectschema_application
    data_model_objectschema_docker_data -->|references| data_model_objectschema_container
    data_model_objectschema_lab_data -->|references| data_model_objectschema_container_summary
    data_model_objectschema_lab_data -->|references| data_model_objectschema_gateway
    data_model_objectschema_lab_data -->|references| data_model_objectschema_server
    data_model_objectschema_topology_data -->|references| data_model_objectschema_topology_edge
    data_model_objectschema_topology_data -->|references| data_model_objectschema_topology_node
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
  application --> data_model
  class data_model current
```

## Inter-Layer Relationships Table

| Relationship ID                                                     | Source Node                                              | Dest Node                                   | Dest Layer   | Predicate  | Cardinality  | Strength |
| ------------------------------------------------------------------- | -------------------------------------------------------- | ------------------------------------------- | ------------ | ---------- | ------------ | -------- |
| `application.applicationcomponent.accesses.data-model.objectschema` | `application.applicationcomponent.dashboard-server`      | `data-model.objectschema.lab-data`          | `data-model` | `accesses` | many-to-many | medium   |
| `application.applicationcomponent.accesses.data-model.objectschema` | `application.applicationcomponent.dashboard-server`      | `data-model.objectschema.logs-data`         | `data-model` | `accesses` | many-to-many | medium   |
| `application.applicationcomponent.accesses.data-model.objectschema` | `application.applicationcomponent.dashboard-server`      | `data-model.objectschema.status-data`       | `data-model` | `accesses` | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.build-applications`     | `data-model.objectschema.application`       | `data-model` | `accesses` | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.build-applications`     | `data-model.objectschema.applications-data` | `data-model` | `accesses` | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.build-applications`     | `data-model.objectschema.docker-data`       | `data-model` | `accesses` | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.build-applications`     | `data-model.objectschema.edge-manifest`     | `data-model` | `accesses` | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.build-applications`     | `data-model.objectschema.lab-data`          | `data-model` | `accesses` | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.build-topology`         | `data-model.objectschema.container`         | `data-model` | `accesses` | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.build-topology`         | `data-model.objectschema.docker-data`       | `data-model` | `accesses` | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.build-topology`         | `data-model.objectschema.edge-manifest`     | `data-model` | `accesses` | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.build-topology`         | `data-model.objectschema.lab-data`          | `data-model` | `accesses` | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.build-topology`         | `data-model.objectschema.topology-data`     | `data-model` | `accesses` | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.build-topology`         | `data-model.objectschema.topology-edge`     | `data-model` | `accesses` | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.build-topology`         | `data-model.objectschema.topology-node`     | `data-model` | `accesses` | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.load-manifest`          | `data-model.objectschema.edge-manifest`     | `data-model` | `accesses` | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.to-lan-graph`           | `data-model.objectschema.network-data`      | `data-model` | `accesses` | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.transform-docker-data`  | `data-model.objectschema.docker-data`       | `data-model` | `accesses` | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.transform-log-records`  | `data-model.objectschema.logs-data`         | `data-model` | `accesses` | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.transform-metrics`      | `data-model.objectschema.container`         | `data-model` | `accesses` | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.transform-metrics`      | `data-model.objectschema.container-summary` | `data-model` | `accesses` | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.transform-metrics`      | `data-model.objectschema.docker-data`       | `data-model` | `accesses` | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.transform-metrics`      | `data-model.objectschema.lab-data`          | `data-model` | `accesses` | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.transform-metrics`      | `data-model.objectschema.server`            | `data-model` | `accesses` | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.transform-network-data` | `data-model.objectschema.network-data`      | `data-model` | `accesses` | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`   | `application.applicationservice.storage-service`         | `data-model.objectschema.storage-data`      | `data-model` | `accesses` | many-to-many | medium   |

## Element Reference

### Application {#application}

**ID**: `data-model.objectschema.application`

**Type**: `objectschema`

A service people use, defined by need, not by having a hostname: its id, its hostname if it has one, how it is reached (Cloudflare tunnel, tailnet, LAN), its host and upstream or LAN address, the containers behind it and its health.

#### Attributes

| Name | Value  |
| ---- | ------ |
| type | object |

#### Relationships

| Type        | Related Element                                      | Predicate    | Direction |
| ----------- | ---------------------------------------------------- | ------------ | --------- |
| inter-layer | `application.applicationfunction.build-applications` | `accesses`   | inbound   |
| intra-layer | `data-model.objectschema.applications-data`          | `references` | inbound   |

### APPLICATIONS_DATA {#applications-data}

**ID**: `data-model.objectschema.applications-data`

**Type**: `objectschema`

The applications list from GET /api/applications, with degraded sources.

#### Attributes

| Name | Value  |
| ---- | ------ |
| type | object |

#### Relationships

| Type        | Related Element                                      | Predicate    | Direction |
| ----------- | ---------------------------------------------------- | ------------ | --------- |
| inter-layer | `application.applicationfunction.build-applications` | `accesses`   | inbound   |
| intra-layer | `data-model.objectschema.application`                | `references` | outbound  |

### Container {#container}

**ID**: `data-model.objectschema.container`

**Type**: `objectschema`

One container's state, health, ports, mounts.

#### Attributes

| Name | Value  |
| ---- | ------ |
| type | object |

#### Relationships

| Type        | Related Element                                     | Predicate    | Direction |
| ----------- | --------------------------------------------------- | ------------ | --------- |
| inter-layer | `application.applicationfunction.build-topology`    | `accesses`   | inbound   |
| inter-layer | `application.applicationfunction.transform-metrics` | `accesses`   | inbound   |
| intra-layer | `data-model.objectschema.docker-data`               | `references` | inbound   |

### ContainerSummary {#containersummary}

**ID**: `data-model.objectschema.container-summary`

**Type**: `objectschema`

A container from the Docker inventory, summarised for the cluster payload: name, host, image, tag, state.

#### Attributes

| Name | Value  |
| ---- | ------ |
| type | object |

#### Relationships

| Type        | Related Element                                     | Predicate    | Direction |
| ----------- | --------------------------------------------------- | ------------ | --------- |
| inter-layer | `application.applicationfunction.transform-metrics` | `accesses`   | inbound   |
| intra-layer | `data-model.objectschema.lab-data`                  | `references` | inbound   |

### DOCKER_DATA {#docker-data}

**ID**: `data-model.objectschema.docker-data`

**Type**: `objectschema`

Docker inventory per host.

#### Attributes

| Name | Value  |
| ---- | ------ |
| type | object |

#### Relationships

| Type        | Related Element                                         | Predicate    | Direction |
| ----------- | ------------------------------------------------------- | ------------ | --------- |
| inter-layer | `application.applicationfunction.build-applications`    | `accesses`   | inbound   |
| inter-layer | `application.applicationfunction.build-topology`        | `accesses`   | inbound   |
| inter-layer | `application.applicationfunction.transform-docker-data` | `accesses`   | inbound   |
| inter-layer | `application.applicationfunction.transform-metrics`     | `accesses`   | inbound   |
| intra-layer | `data-model.objectschema.container`                     | `references` | outbound  |

### EdgeManifest {#edgemanifest}

**ID**: `data-model.objectschema.edge-manifest`

**Type**: `objectschema`

The edge manifest Ansible writes: hosts, services, declared applications (with or without a hostname), Caddy vhosts, tunnels, tailnet.

#### Attributes

| Name | Value  |
| ---- | ------ |
| type | object |

#### Relationships

| Type        | Related Element                                      | Predicate  | Direction |
| ----------- | ---------------------------------------------------- | ---------- | --------- |
| inter-layer | `application.applicationfunction.build-applications` | `accesses` | inbound   |
| inter-layer | `application.applicationfunction.build-topology`     | `accesses` | inbound   |
| inter-layer | `application.applicationfunction.load-manifest`      | `accesses` | inbound   |

### Gateway {#gateway}

**ID**: `data-model.objectschema.gateway`

**Type**: `objectschema`

The UDM WAN link, gateway load and last speedtest.

#### Attributes

| Name | Value  |
| ---- | ------ |
| type | object |

#### Relationships

| Type        | Related Element                    | Predicate    | Direction |
| ----------- | ---------------------------------- | ------------ | --------- |
| intra-layer | `data-model.objectschema.lab-data` | `references` | inbound   |

### LAB_DATA {#lab-data}

**ID**: `data-model.objectschema.lab-data`

**Type**: `objectschema`

The cluster payload: identity, hosts with metrics, gateway, and the container summaries from Docker.

#### Attributes

| Name | Value  |
| ---- | ------ |
| type | object |

#### Relationships

| Type        | Related Element                                      | Predicate    | Direction |
| ----------- | ---------------------------------------------------- | ------------ | --------- |
| inter-layer | `application.applicationcomponent.dashboard-server`  | `accesses`   | inbound   |
| inter-layer | `application.applicationfunction.build-applications` | `accesses`   | inbound   |
| inter-layer | `application.applicationfunction.build-topology`     | `accesses`   | inbound   |
| inter-layer | `application.applicationfunction.transform-metrics`  | `accesses`   | inbound   |
| intra-layer | `data-model.objectschema.container-summary`          | `references` | outbound  |
| intra-layer | `data-model.objectschema.gateway`                    | `references` | outbound  |
| intra-layer | `data-model.objectschema.server`                     | `references` | outbound  |

### LOGS_DATA {#logs-data}

**ID**: `data-model.objectschema.logs-data`

**Type**: `objectschema`

Log entries.

#### Attributes

| Name | Value  |
| ---- | ------ |
| type | object |

#### Relationships

| Type        | Related Element                                         | Predicate  | Direction |
| ----------- | ------------------------------------------------------- | ---------- | --------- |
| inter-layer | `application.applicationcomponent.dashboard-server`     | `accesses` | inbound   |
| inter-layer | `application.applicationfunction.transform-log-records` | `accesses` | inbound   |

### NETWORK_DATA {#network-data}

**ID**: `data-model.objectschema.network-data`

**Type**: `objectschema`

UDM subsystems, clients, events.

#### Attributes

| Name | Value  |
| ---- | ------ |
| type | object |

#### Relationships

| Type        | Related Element                                          | Predicate  | Direction |
| ----------- | -------------------------------------------------------- | ---------- | --------- |
| inter-layer | `application.applicationfunction.to-lan-graph`           | `accesses` | inbound   |
| inter-layer | `application.applicationfunction.transform-network-data` | `accesses` | inbound   |

### Server {#server}

**ID**: `data-model.objectschema.server`

**Type**: `objectschema`

One host: metrics, interfaces, OS, status, last seen.

#### Attributes

| Name | Value  |
| ---- | ------ |
| type | object |

#### Relationships

| Type        | Related Element                                     | Predicate    | Direction |
| ----------- | --------------------------------------------------- | ------------ | --------- |
| inter-layer | `application.applicationfunction.transform-metrics` | `accesses`   | inbound   |
| intra-layer | `data-model.objectschema.lab-data`                  | `references` | inbound   |

### STATUS_DATA {#status-data}

**ID**: `data-model.objectschema.status-data`

**Type**: `objectschema`

Statusbar numbers.

#### Attributes

| Name | Value  |
| ---- | ------ |
| type | object |

#### Relationships

| Type        | Related Element                                     | Predicate  | Direction |
| ----------- | --------------------------------------------------- | ---------- | --------- |
| inter-layer | `application.applicationcomponent.dashboard-server` | `accesses` | inbound   |

### STORAGE_DATA {#storage-data}

**ID**: `data-model.objectschema.storage-data`

**Type**: `objectschema`

Filesystem capacity per host.

#### Attributes

| Name | Value  |
| ---- | ------ |
| type | object |

#### Relationships

| Type        | Related Element                                  | Predicate  | Direction |
| ----------- | ------------------------------------------------ | ---------- | --------- |
| inter-layer | `application.applicationservice.storage-service` | `accesses` | inbound   |

### TOPOLOGY_DATA {#topology-data}

**ID**: `data-model.objectschema.topology-data`

**Type**: `objectschema`

Topology nodes and edges with health and traffic.

#### Attributes

| Name | Value  |
| ---- | ------ |
| type | object |

#### Relationships

| Type        | Related Element                                  | Predicate    | Direction |
| ----------- | ------------------------------------------------ | ------------ | --------- |
| inter-layer | `application.applicationfunction.build-topology` | `accesses`   | inbound   |
| intra-layer | `data-model.objectschema.topology-edge`          | `references` | outbound  |
| intra-layer | `data-model.objectschema.topology-node`          | `references` | outbound  |

### TopologyEdge {#topologyedge}

**ID**: `data-model.objectschema.topology-edge`

**Type**: `objectschema`

A wan, tunnel, tailnet, link, attach, runs (host to an application, or to a container in none), proxies, contains (application to its containers) or traffic edge.

#### Attributes

| Name | Value  |
| ---- | ------ |
| type | object |

#### Relationships

| Type        | Related Element                                  | Predicate    | Direction |
| ----------- | ------------------------------------------------ | ------------ | --------- |
| inter-layer | `application.applicationfunction.build-topology` | `accesses`   | inbound   |
| intra-layer | `data-model.objectschema.topology-data`          | `references` | inbound   |

### TopologyNode {#topologynode}

**ID**: `data-model.objectschema.topology-node`

**Type**: `objectschema`

A node on one of the eight layers: internet, edge, gateway, interface, host, application, container, external.

#### Attributes

| Name | Value  |
| ---- | ------ |
| type | object |

#### Relationships

| Type        | Related Element                                  | Predicate    | Direction |
| ----------- | ------------------------------------------------ | ------------ | --------- |
| inter-layer | `application.applicationfunction.build-topology` | `accesses`   | inbound   |
| intra-layer | `data-model.objectschema.topology-data`          | `references` | inbound   |

---

Generated: 2026-12-03T15:06:30.126Z | Model Version: 0.1.0
