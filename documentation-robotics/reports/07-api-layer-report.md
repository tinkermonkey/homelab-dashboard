# API

[← Back to README](../README.md)

REST APIs, operations, endpoints, and API integrations.

## Report Index

- [Layer Introduction](#layer-introduction)
- [Intra-Layer Relationships](#intra-layer-relationships)
- [Inter-Layer Dependencies](#inter-layer-dependencies)
- [Inter-Layer Relationships Table](#inter-layer-relationships-table)
- [Element Reference](#element-reference)

## Layer Introduction

| Metric                    | Count |
| ------------------------- | ----- |
| Elements                  | 9     |
| Intra-Layer Relationships | 0     |
| Inter-Layer Relationships | 48    |
| Inbound Relationships     | 31    |
| Outbound Relationships    | 17    |

**Cross-Layer References**:

- **Upstream layers**: [Testing](./13-testing-layer-report.md)
- **Downstream layers**: [Application](./05-application-layer-report.md)

## Intra-Layer Relationships

```mermaid
flowchart LR
  subgraph api
    api_operation_get_api_applications["GET /api/applications"]
    api_operation_get_api_cluster["GET /api/cluster"]
    api_operation_get_api_docker["GET /api/docker"]
    api_operation_get_api_logs["GET /api/logs"]
    api_operation_get_api_network["GET /api/network"]
    api_operation_get_api_status["GET /api/status"]
    api_operation_get_api_storage["GET /api/storage"]
    api_operation_get_api_topology["GET /api/topology"]
    api_operation_get_health["GET /health"]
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
  api --> application
  testing --> api
  class api current
```

## Inter-Layer Relationships Table

| Relationship ID                                           | Source Node                                                                                                          | Dest Node                                                 | Dest Layer    | Predicate    | Cardinality  | Strength |
| --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- | ------------- | ------------ | ------------ | -------- |
| `api.operation.references.application.applicationservice` | `api.operation.get-api-applications`                                                                                 | `application.applicationservice.applications-service`     | `application` | `references` | many-to-many | medium   |
| `api.operation.serves.application.applicationcomponent`   | `api.operation.get-api-applications`                                                                                 | `application.applicationcomponent.dashboard-client`       | `application` | `serves`     | many-to-many | medium   |
| `api.operation.references.application.applicationservice` | `api.operation.get-api-cluster`                                                                                      | `application.applicationservice.cluster-service`          | `application` | `references` | many-to-many | medium   |
| `api.operation.serves.application.applicationcomponent`   | `api.operation.get-api-cluster`                                                                                      | `application.applicationcomponent.dashboard-client`       | `application` | `serves`     | many-to-many | medium   |
| `api.operation.references.application.applicationservice` | `api.operation.get-api-docker`                                                                                       | `application.applicationservice.docker-inventory-service` | `application` | `references` | many-to-many | medium   |
| `api.operation.serves.application.applicationcomponent`   | `api.operation.get-api-docker`                                                                                       | `application.applicationcomponent.dashboard-client`       | `application` | `serves`     | many-to-many | medium   |
| `api.operation.references.application.applicationservice` | `api.operation.get-api-logs`                                                                                         | `application.applicationservice.logs-service`             | `application` | `references` | many-to-many | medium   |
| `api.operation.serves.application.applicationcomponent`   | `api.operation.get-api-logs`                                                                                         | `application.applicationcomponent.dashboard-client`       | `application` | `serves`     | many-to-many | medium   |
| `api.operation.references.application.applicationservice` | `api.operation.get-api-network`                                                                                      | `application.applicationservice.network-service`          | `application` | `references` | many-to-many | medium   |
| `api.operation.serves.application.applicationcomponent`   | `api.operation.get-api-network`                                                                                      | `application.applicationcomponent.dashboard-client`       | `application` | `serves`     | many-to-many | medium   |
| `api.operation.references.application.applicationservice` | `api.operation.get-api-status`                                                                                       | `application.applicationservice.status-service`           | `application` | `references` | many-to-many | medium   |
| `api.operation.serves.application.applicationcomponent`   | `api.operation.get-api-status`                                                                                       | `application.applicationcomponent.dashboard-client`       | `application` | `serves`     | many-to-many | medium   |
| `api.operation.references.application.applicationservice` | `api.operation.get-api-storage`                                                                                      | `application.applicationservice.storage-service`          | `application` | `references` | many-to-many | medium   |
| `api.operation.serves.application.applicationcomponent`   | `api.operation.get-api-storage`                                                                                      | `application.applicationcomponent.dashboard-client`       | `application` | `serves`     | many-to-many | medium   |
| `api.operation.references.application.applicationservice` | `api.operation.get-api-topology`                                                                                     | `application.applicationservice.topology-service`         | `application` | `references` | many-to-many | medium   |
| `api.operation.serves.application.applicationcomponent`   | `api.operation.get-api-topology`                                                                                     | `application.applicationcomponent.dashboard-client`       | `application` | `serves`     | many-to-many | medium   |
| `api.operation.serves.application.applicationcomponent`   | `api.operation.get-health`                                                                                           | `application.applicationcomponent.dashboard-client`       | `application` | `serves`     | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`              | `testing.testcasesketch.server-routes-cache-behavior-passes-correct-cache-ttl-for-cluster-endpoint`                  | `api.operation.get-api-cluster`                           | `api`         | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`              | `testing.testcasesketch.server-routes-cache-behavior-passes-correct-cache-ttl-for-docker-endpoint`                   | `api.operation.get-api-docker`                            | `api`         | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`              | `testing.testcasesketch.server-routes-cache-behavior-passes-correct-cache-ttl-for-network-endpoint`                  | `api.operation.get-api-network`                           | `api`         | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`              | `testing.testcasesketch.server-routes-cache-behavior-passes-correct-cache-ttl-for-status-endpoint`                   | `api.operation.get-api-status`                            | `api`         | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`              | `testing.testcasesketch.server-routes-get-api-applications-returns-206-when-the-manifest-is-missing`                 | `api.operation.get-api-applications`                      | `api`         | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`              | `testing.testcasesketch.server-routes-get-api-applications-returns-500-when-cache-fails`                             | `api.operation.get-api-applications`                      | `api`         | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`              | `testing.testcasesketch.server-routes-get-api-applications-returns-applications-with-status-200-when-no-degradation` | `api.operation.get-api-applications`                      | `api`         | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`              | `testing.testcasesketch.server-routes-get-api-cluster-returns-500-when-cache-fails`                                  | `api.operation.get-api-cluster`                           | `api`         | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`              | `testing.testcasesketch.server-routes-get-api-cluster-returns-cluster-data-with-status-200-when-no-degradation`      | `api.operation.get-api-cluster`                           | `api`         | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`              | `testing.testcasesketch.server-routes-get-api-cluster-returns-cluster-data-with-status-206-when-degraded`            | `api.operation.get-api-cluster`                           | `api`         | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`              | `testing.testcasesketch.server-routes-get-api-docker-returns-docker-data-with-status-200-when-no-degradation`        | `api.operation.get-api-docker`                            | `api`         | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`              | `testing.testcasesketch.server-routes-get-api-docker-returns-docker-data-with-status-206-when-degraded`              | `api.operation.get-api-docker`                            | `api`         | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`              | `testing.testcasesketch.server-routes-get-api-logs-queries-apm-query-logs-and-maps-iso-timestamps-to-entries`        | `api.operation.get-api-logs`                              | `api`         | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`              | `testing.testcasesketch.server-routes-get-api-logs-returns-empty-entries-with-unavailable-source-on-error`           | `api.operation.get-api-logs`                              | `api`         | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`              | `testing.testcasesketch.server-routes-get-api-logs-returns-log-entries-from-the-elasticsearch-source`                | `api.operation.get-api-logs`                              | `api`         | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`              | `testing.testcasesketch.server-routes-get-api-logs-returns-unavailable-when-the-mcp-call-fails`                      | `api.operation.get-api-logs`                              | `api`         | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`              | `testing.testcasesketch.server-routes-get-api-logs-uses-a-10s-cache-ttl`                                             | `api.operation.get-api-logs`                              | `api`         | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`              | `testing.testcasesketch.server-routes-get-api-network-returns-500-when-cache-fails`                                  | `api.operation.get-api-network`                           | `api`         | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`              | `testing.testcasesketch.server-routes-get-api-network-returns-network-data-with-status-200-when-no-degradation`      | `api.operation.get-api-network`                           | `api`         | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`              | `testing.testcasesketch.server-routes-get-api-network-returns-network-data-with-status-206-when-degraded`            | `api.operation.get-api-network`                           | `api`         | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`              | `testing.testcasesketch.server-routes-get-api-status-marks-the-udm-degraded-when-its-health-call-fails`              | `api.operation.get-api-status`                            | `api`         | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`              | `testing.testcasesketch.server-routes-get-api-status-reads-wan-throughput-and-ping-from-the-udm`                     | `api.operation.get-api-status`                            | `api`         | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`              | `testing.testcasesketch.server-routes-get-api-status-returns-500-when-cache-fails`                                   | `api.operation.get-api-status`                            | `api`         | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`              | `testing.testcasesketch.server-routes-get-api-status-returns-status-data`                                            | `api.operation.get-api-status`                            | `api`         | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`              | `testing.testcasesketch.server-routes-get-api-storage-returns-206-when-storage-data-is-degraded`                     | `api.operation.get-api-storage`                           | `api`         | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`              | `testing.testcasesketch.server-routes-get-api-storage-returns-empty-filesystems-with-unavailable-source-on-error`    | `api.operation.get-api-storage`                           | `api`         | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`              | `testing.testcasesketch.server-routes-get-api-storage-returns-filesystems-with-status-200-when-not-degraded`         | `api.operation.get-api-storage`                           | `api`         | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`              | `testing.testcasesketch.server-routes-get-api-storage-uses-a-30s-cache-ttl`                                          | `api.operation.get-api-storage`                           | `api`         | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`              | `testing.testcasesketch.server-routes-get-api-topology-returns-topology-data-with-status-200-when-no-degradation`    | `api.operation.get-api-topology`                          | `api`         | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`              | `testing.testcasesketch.server-routes-get-api-topology-returns-topology-data-with-status-206-when-degraded`          | `api.operation.get-api-topology`                          | `api`         | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`              | `testing.testcasesketch.server-routes-get-health-returns-200-with-ok-status`                                         | `api.operation.get-health`                                | `api`         | `tests`      | many-to-many | medium   |

## Element Reference

### GET /api/applications {#get-api-applications}

**ID**: `api.operation.get-api-applications`

**Type**: `operation`

The applications: the edge manifest's declared applications and hostnames, with how each is reached, its host, containers and health.

#### Attributes

| Name        | Value                                                   |
| ----------- | ------------------------------------------------------- |
| http_method | GET                                                     |
| http_path   | /api/applications                                       |
| operationId | getApplications                                         |
| summary     | The homelab's applications, with or without a hostname. |
| tags        | dashboard                                               |

#### Relationships

| Type        | Related Element                                                                                                      | Predicate    | Direction |
| ----------- | -------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `application.applicationservice.applications-service`                                                                | `references` | outbound  |
| inter-layer | `application.applicationcomponent.dashboard-client`                                                                  | `serves`     | outbound  |
| inter-layer | `testing.testcasesketch.server-routes-get-api-applications-returns-206-when-the-manifest-is-missing`                 | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.server-routes-get-api-applications-returns-500-when-cache-fails`                             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.server-routes-get-api-applications-returns-applications-with-status-200-when-no-degradation` | `tests`      | inbound   |

### GET /api/cluster {#get-api-cluster}

**ID**: `api.operation.get-api-cluster`

**Type**: `operation`

Hosts, gateway, WAN, apps and cluster summary.

#### Attributes

| Name        | Value                                          |
| ----------- | ---------------------------------------------- |
| http_method | GET                                            |
| http_path   | /api/cluster                                   |
| operationId | getCluster                                     |
| summary     | Hosts, gateway, WAN, apps and cluster summary. |
| tags        | dashboard                                      |

#### Relationships

| Type        | Related Element                                                                                                 | Predicate    | Direction |
| ----------- | --------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `application.applicationservice.cluster-service`                                                                | `references` | outbound  |
| inter-layer | `application.applicationcomponent.dashboard-client`                                                             | `serves`     | outbound  |
| inter-layer | `testing.testcasesketch.server-routes-cache-behavior-passes-correct-cache-ttl-for-cluster-endpoint`             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.server-routes-get-api-cluster-returns-500-when-cache-fails`                             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.server-routes-get-api-cluster-returns-cluster-data-with-status-200-when-no-degradation` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.server-routes-get-api-cluster-returns-cluster-data-with-status-206-when-degraded`       | `tests`      | inbound   |

### GET /api/docker {#get-api-docker}

**ID**: `api.operation.get-api-docker`

**Type**: `operation`

Containers, networks and volumes per host.

#### Attributes

| Name        | Value                                      |
| ----------- | ------------------------------------------ |
| http_method | GET                                        |
| http_path   | /api/docker                                |
| operationId | getDocker                                  |
| summary     | Containers, networks and volumes per host. |
| tags        | dashboard                                  |

#### Relationships

| Type        | Related Element                                                                                               | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `application.applicationservice.docker-inventory-service`                                                     | `references` | outbound  |
| inter-layer | `application.applicationcomponent.dashboard-client`                                                           | `serves`     | outbound  |
| inter-layer | `testing.testcasesketch.server-routes-cache-behavior-passes-correct-cache-ttl-for-docker-endpoint`            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.server-routes-get-api-docker-returns-docker-data-with-status-200-when-no-degradation` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.server-routes-get-api-docker-returns-docker-data-with-status-206-when-degraded`       | `tests`      | inbound   |

### GET /api/logs {#get-api-logs}

**ID**: `api.operation.get-api-logs`

**Type**: `operation`

The last hour of OpenTelemetry logs.

#### Attributes

| Name        | Value                                |
| ----------- | ------------------------------------ |
| http_method | GET                                  |
| http_path   | /api/logs                            |
| operationId | getLogs                              |
| summary     | The last hour of OpenTelemetry logs. |
| tags        | dashboard                            |

#### Relationships

| Type        | Related Element                                                                                               | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `application.applicationservice.logs-service`                                                                 | `references` | outbound  |
| inter-layer | `application.applicationcomponent.dashboard-client`                                                           | `serves`     | outbound  |
| inter-layer | `testing.testcasesketch.server-routes-get-api-logs-queries-apm-query-logs-and-maps-iso-timestamps-to-entries` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.server-routes-get-api-logs-returns-empty-entries-with-unavailable-source-on-error`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.server-routes-get-api-logs-returns-log-entries-from-the-elasticsearch-source`         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.server-routes-get-api-logs-returns-unavailable-when-the-mcp-call-fails`               | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.server-routes-get-api-logs-uses-a-10s-cache-ttl`                                      | `tests`      | inbound   |

### GET /api/network {#get-api-network}

**ID**: `api.operation.get-api-network`

**Type**: `operation`

UDM subsystems, clients, IPS and network events.

#### Attributes

| Name        | Value                                            |
| ----------- | ------------------------------------------------ |
| http_method | GET                                              |
| http_path   | /api/network                                     |
| operationId | getNetwork                                       |
| summary     | UDM subsystems, clients, IPS and network events. |
| tags        | dashboard                                        |

#### Relationships

| Type        | Related Element                                                                                                 | Predicate    | Direction |
| ----------- | --------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `application.applicationservice.network-service`                                                                | `references` | outbound  |
| inter-layer | `application.applicationcomponent.dashboard-client`                                                             | `serves`     | outbound  |
| inter-layer | `testing.testcasesketch.server-routes-cache-behavior-passes-correct-cache-ttl-for-network-endpoint`             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.server-routes-get-api-network-returns-500-when-cache-fails`                             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.server-routes-get-api-network-returns-network-data-with-status-200-when-no-degradation` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.server-routes-get-api-network-returns-network-data-with-status-206-when-degraded`       | `tests`      | inbound   |

### GET /api/status {#get-api-status}

**ID**: `api.operation.get-api-status`

**Type**: `operation`

Statusbar numbers: WAN rates, ping, cluster CPU.

#### Attributes

| Name        | Value                                            |
| ----------- | ------------------------------------------------ |
| http_method | GET                                              |
| http_path   | /api/status                                      |
| operationId | getStatus                                        |
| summary     | Statusbar numbers: WAN rates, ping, cluster CPU. |
| tags        | dashboard                                        |

#### Relationships

| Type        | Related Element                                                                                         | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `application.applicationservice.status-service`                                                         | `references` | outbound  |
| inter-layer | `application.applicationcomponent.dashboard-client`                                                     | `serves`     | outbound  |
| inter-layer | `testing.testcasesketch.server-routes-cache-behavior-passes-correct-cache-ttl-for-status-endpoint`      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.server-routes-get-api-status-marks-the-udm-degraded-when-its-health-call-fails` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.server-routes-get-api-status-reads-wan-throughput-and-ping-from-the-udm`        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.server-routes-get-api-status-returns-500-when-cache-fails`                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.server-routes-get-api-status-returns-status-data`                               | `tests`      | inbound   |

### GET /api/storage {#get-api-storage}

**ID**: `api.operation.get-api-storage`

**Type**: `operation`

Root filesystem capacity per host.

#### Attributes

| Name        | Value                              |
| ----------- | ---------------------------------- |
| http_method | GET                                |
| http_path   | /api/storage                       |
| operationId | getStorage                         |
| summary     | Root filesystem capacity per host. |
| tags        | dashboard                          |

#### Relationships

| Type        | Related Element                                                                                                   | Predicate    | Direction |
| ----------- | ----------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `application.applicationservice.storage-service`                                                                  | `references` | outbound  |
| inter-layer | `application.applicationcomponent.dashboard-client`                                                               | `serves`     | outbound  |
| inter-layer | `testing.testcasesketch.server-routes-get-api-storage-returns-206-when-storage-data-is-degraded`                  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.server-routes-get-api-storage-returns-empty-filesystems-with-unavailable-source-on-error` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.server-routes-get-api-storage-returns-filesystems-with-status-200-when-not-degraded`      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.server-routes-get-api-storage-uses-a-30s-cache-ttl`                                       | `tests`      | inbound   |

### GET /api/topology {#get-api-topology}

**ID**: `api.operation.get-api-topology`

**Type**: `operation`

The topology model: nodes, edges, health and traffic.

#### Attributes

| Name        | Value                                                 |
| ----------- | ----------------------------------------------------- |
| http_method | GET                                                   |
| http_path   | /api/topology                                         |
| operationId | getTopology                                           |
| summary     | The topology model: nodes, edges, health and traffic. |
| tags        | dashboard                                             |

#### Relationships

| Type        | Related Element                                                                                                   | Predicate    | Direction |
| ----------- | ----------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `application.applicationservice.topology-service`                                                                 | `references` | outbound  |
| inter-layer | `application.applicationcomponent.dashboard-client`                                                               | `serves`     | outbound  |
| inter-layer | `testing.testcasesketch.server-routes-get-api-topology-returns-topology-data-with-status-200-when-no-degradation` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.server-routes-get-api-topology-returns-topology-data-with-status-206-when-degraded`       | `tests`      | inbound   |

### GET /health {#get-health}

**ID**: `api.operation.get-health`

**Type**: `operation`

Liveness check.

#### Attributes

| Name        | Value          |
| ----------- | -------------- |
| http_method | GET            |
| http_path   | /health        |
| operationId | health         |
| summary     | Liveness check |
| tags        | ops            |

#### Relationships

| Type        | Related Element                                                              | Predicate | Direction |
| ----------- | ---------------------------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.dashboard-client`                          | `serves`  | outbound  |
| inter-layer | `testing.testcasesketch.server-routes-get-health-returns-200-with-ok-status` | `tests`   | inbound   |

---

Generated: 2026-12-03T15:06:30.126Z | Model Version: 0.1.0
