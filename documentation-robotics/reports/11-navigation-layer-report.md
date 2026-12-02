# Navigation

[← Back to README](../README.md)

Application routing, navigation flows, and page structures.

## Report Index

- [Layer Introduction](#layer-introduction)
- [Intra-Layer Relationships](#intra-layer-relationships)
- [Inter-Layer Dependencies](#inter-layer-dependencies)
- [Inter-Layer Relationships Table](#inter-layer-relationships-table)
- [Element Reference](#element-reference)

## Layer Introduction

| Metric                    | Count |
| ------------------------- | ----- |
| Elements                  | 10    |
| Intra-Layer Relationships | 9     |
| Inter-Layer Relationships | 11    |
| Inbound Relationships     | 2     |
| Outbound Relationships    | 9     |

**Cross-Layer References**:

- **Upstream layers**: [Testing](./13-testing-layer-report.md)
- **Downstream layers**: [UX](./10-ux-layer-report.md)

## Intra-Layer Relationships

```mermaid
flowchart LR
  subgraph navigation
    navigation_navigationgraph_dashboard_routes["Dashboard routes"]
    navigation_route_cluster_applications["/cluster/applications"]
    navigation_route_cluster_configuration["/cluster/configuration"]
    navigation_route_cluster_containers["/cluster/containers"]
    navigation_route_cluster_logs["/cluster/logs"]
    navigation_route_cluster_network["/cluster/network"]
    navigation_route_cluster_overview["/cluster/overview"]
    navigation_route_cluster_servers["/cluster/servers"]
    navigation_route_cluster_storage["/cluster/storage"]
    navigation_route_cluster_topology["/cluster/topology"]
    navigation_navigationgraph_dashboard_routes -->|composes| navigation_route_cluster_applications
    navigation_navigationgraph_dashboard_routes -->|composes| navigation_route_cluster_configuration
    navigation_navigationgraph_dashboard_routes -->|composes| navigation_route_cluster_containers
    navigation_navigationgraph_dashboard_routes -->|composes| navigation_route_cluster_logs
    navigation_navigationgraph_dashboard_routes -->|composes| navigation_route_cluster_network
    navigation_navigationgraph_dashboard_routes -->|composes| navigation_route_cluster_overview
    navigation_navigationgraph_dashboard_routes -->|composes| navigation_route_cluster_servers
    navigation_navigationgraph_dashboard_routes -->|composes| navigation_route_cluster_storage
    navigation_navigationgraph_dashboard_routes -->|composes| navigation_route_cluster_topology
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
  navigation --> ux
  testing --> navigation
  class navigation current
```

## Inter-Layer Relationships Table

| Relationship ID                                 | Source Node                                                                                               | Dest Node                           | Dest Layer   | Predicate | Cardinality  | Strength |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ----------------------------------- | ------------ | --------- | ------------ | -------- |
| `navigation.route.maps-to.ux.view`              | `navigation.route.cluster-applications`                                                                   | `ux.view.applications-view`         | `ux`         | `maps-to` | many-to-many | medium   |
| `navigation.route.maps-to.ux.view`              | `navigation.route.cluster-configuration`                                                                  | `ux.view.configuration-view`        | `ux`         | `maps-to` | many-to-many | medium   |
| `navigation.route.maps-to.ux.view`              | `navigation.route.cluster-containers`                                                                     | `ux.view.containers-view`           | `ux`         | `maps-to` | many-to-many | medium   |
| `navigation.route.maps-to.ux.view`              | `navigation.route.cluster-logs`                                                                           | `ux.view.logs-view`                 | `ux`         | `maps-to` | many-to-many | medium   |
| `navigation.route.maps-to.ux.view`              | `navigation.route.cluster-network`                                                                        | `ux.view.network-view`              | `ux`         | `maps-to` | many-to-many | medium   |
| `navigation.route.maps-to.ux.view`              | `navigation.route.cluster-overview`                                                                       | `ux.view.overview-view`             | `ux`         | `maps-to` | many-to-many | medium   |
| `navigation.route.maps-to.ux.view`              | `navigation.route.cluster-servers`                                                                        | `ux.view.servers-view`              | `ux`         | `maps-to` | many-to-many | medium   |
| `navigation.route.maps-to.ux.view`              | `navigation.route.cluster-storage`                                                                        | `ux.view.storage-view`              | `ux`         | `maps-to` | many-to-many | medium   |
| `navigation.route.maps-to.ux.view`              | `navigation.route.cluster-topology`                                                                       | `ux.view.topology-view`             | `ux`         | `maps-to` | many-to-many | medium   |
| `testing.testcasesketch.tests.navigation.route` | `testing.testcasesketch.app-shell-opens-the-command-palette-on-k-and-navigates-to-the-chosen-view`        | `navigation.route.cluster-topology` | `navigation` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.navigation.route` | `testing.testcasesketch.app-shell-renders-the-routed-view-inside-the-shell-with-the-cluster-as-its-title` | `navigation.route.cluster-overview` | `navigation` | `tests`   | many-to-many | medium   |

## Element Reference

### Dashboard routes {#dashboard-routes}

**ID**: `navigation.navigationgraph.dashboard-routes`

**Type**: `navigationgraph`

The client's React Router table under /cluster.

#### Attributes

| Name        | Value             |
| ----------- | ----------------- |
| application | homelab-dashboard |
| version     | 1                 |

#### Relationships

| Type        | Related Element                          | Predicate  | Direction |
| ----------- | ---------------------------------------- | ---------- | --------- |
| intra-layer | `navigation.route.cluster-applications`  | `composes` | outbound  |
| intra-layer | `navigation.route.cluster-configuration` | `composes` | outbound  |
| intra-layer | `navigation.route.cluster-containers`    | `composes` | outbound  |
| intra-layer | `navigation.route.cluster-logs`          | `composes` | outbound  |
| intra-layer | `navigation.route.cluster-network`       | `composes` | outbound  |
| intra-layer | `navigation.route.cluster-overview`      | `composes` | outbound  |
| intra-layer | `navigation.route.cluster-servers`       | `composes` | outbound  |
| intra-layer | `navigation.route.cluster-storage`       | `composes` | outbound  |
| intra-layer | `navigation.route.cluster-topology`      | `composes` | outbound  |

### /cluster/applications {#cluster-applications}

**ID**: `navigation.route.cluster-applications`

**Type**: `route`

Renders the Applications view.

#### Attributes

| Name | Value  |
| ---- | ------ |
| type | public |

#### Relationships

| Type        | Related Element                               | Predicate  | Direction |
| ----------- | --------------------------------------------- | ---------- | --------- |
| inter-layer | `ux.view.applications-view`                   | `maps-to`  | outbound  |
| intra-layer | `navigation.navigationgraph.dashboard-routes` | `composes` | inbound   |

### /cluster/configuration {#cluster-configuration}

**ID**: `navigation.route.cluster-configuration`

**Type**: `route`

Renders the Configuration view.

#### Attributes

| Name | Value  |
| ---- | ------ |
| type | public |

#### Relationships

| Type        | Related Element                               | Predicate  | Direction |
| ----------- | --------------------------------------------- | ---------- | --------- |
| inter-layer | `ux.view.configuration-view`                  | `maps-to`  | outbound  |
| intra-layer | `navigation.navigationgraph.dashboard-routes` | `composes` | inbound   |

### /cluster/containers {#cluster-containers}

**ID**: `navigation.route.cluster-containers`

**Type**: `route`

Renders the Containers view.

#### Attributes

| Name | Value  |
| ---- | ------ |
| type | public |

#### Relationships

| Type        | Related Element                               | Predicate  | Direction |
| ----------- | --------------------------------------------- | ---------- | --------- |
| inter-layer | `ux.view.containers-view`                     | `maps-to`  | outbound  |
| intra-layer | `navigation.navigationgraph.dashboard-routes` | `composes` | inbound   |

### /cluster/logs {#cluster-logs}

**ID**: `navigation.route.cluster-logs`

**Type**: `route`

Renders the Logs view.

#### Attributes

| Name | Value  |
| ---- | ------ |
| type | public |

#### Relationships

| Type        | Related Element                               | Predicate  | Direction |
| ----------- | --------------------------------------------- | ---------- | --------- |
| inter-layer | `ux.view.logs-view`                           | `maps-to`  | outbound  |
| intra-layer | `navigation.navigationgraph.dashboard-routes` | `composes` | inbound   |

### /cluster/network {#cluster-network}

**ID**: `navigation.route.cluster-network`

**Type**: `route`

Renders the Network view.

#### Attributes

| Name | Value  |
| ---- | ------ |
| type | public |

#### Relationships

| Type        | Related Element                               | Predicate  | Direction |
| ----------- | --------------------------------------------- | ---------- | --------- |
| inter-layer | `ux.view.network-view`                        | `maps-to`  | outbound  |
| intra-layer | `navigation.navigationgraph.dashboard-routes` | `composes` | inbound   |

### /cluster/overview {#cluster-overview}

**ID**: `navigation.route.cluster-overview`

**Type**: `route`

Renders the Overview view.

#### Attributes

| Name | Value  |
| ---- | ------ |
| type | public |

#### Relationships

| Type        | Related Element                                                                                           | Predicate  | Direction |
| ----------- | --------------------------------------------------------------------------------------------------------- | ---------- | --------- |
| inter-layer | `ux.view.overview-view`                                                                                   | `maps-to`  | outbound  |
| inter-layer | `testing.testcasesketch.app-shell-renders-the-routed-view-inside-the-shell-with-the-cluster-as-its-title` | `tests`    | inbound   |
| intra-layer | `navigation.navigationgraph.dashboard-routes`                                                             | `composes` | inbound   |

### /cluster/servers {#cluster-servers}

**ID**: `navigation.route.cluster-servers`

**Type**: `route`

Renders the Servers view.

#### Attributes

| Name | Value  |
| ---- | ------ |
| type | public |

#### Relationships

| Type        | Related Element                               | Predicate  | Direction |
| ----------- | --------------------------------------------- | ---------- | --------- |
| inter-layer | `ux.view.servers-view`                        | `maps-to`  | outbound  |
| intra-layer | `navigation.navigationgraph.dashboard-routes` | `composes` | inbound   |

### /cluster/storage {#cluster-storage}

**ID**: `navigation.route.cluster-storage`

**Type**: `route`

Renders the Storage view.

#### Attributes

| Name | Value  |
| ---- | ------ |
| type | public |

#### Relationships

| Type        | Related Element                               | Predicate  | Direction |
| ----------- | --------------------------------------------- | ---------- | --------- |
| inter-layer | `ux.view.storage-view`                        | `maps-to`  | outbound  |
| intra-layer | `navigation.navigationgraph.dashboard-routes` | `composes` | inbound   |

### /cluster/topology {#cluster-topology}

**ID**: `navigation.route.cluster-topology`

**Type**: `route`

Renders the Topology view.

#### Attributes

| Name | Value  |
| ---- | ------ |
| type | public |

#### Relationships

| Type        | Related Element                                                                                    | Predicate  | Direction |
| ----------- | -------------------------------------------------------------------------------------------------- | ---------- | --------- |
| inter-layer | `ux.view.topology-view`                                                                            | `maps-to`  | outbound  |
| inter-layer | `testing.testcasesketch.app-shell-opens-the-command-palette-on-k-and-navigates-to-the-chosen-view` | `tests`    | inbound   |
| intra-layer | `navigation.navigationgraph.dashboard-routes`                                                      | `composes` | inbound   |

---

Generated: 2026-12-02T11:02:06.089Z | Model Version: 0.1.0
