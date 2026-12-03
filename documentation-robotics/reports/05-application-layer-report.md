# Application

[← Back to README](../README.md)

Application components, services, and interactions.

## Report Index

- [Layer Introduction](#layer-introduction)
- [Intra-Layer Relationships](#intra-layer-relationships)
- [Inter-Layer Dependencies](#inter-layer-dependencies)
- [Inter-Layer Relationships Table](#inter-layer-relationships-table)
- [Element Reference](#element-reference)

## Layer Introduction

| Metric                    | Count |
| ------------------------- | ----- |
| Elements                  | 35    |
| Intra-Layer Relationships | 51    |
| Inter-Layer Relationships | 250   |
| Inbound Relationships     | 197   |
| Outbound Relationships    | 53    |

**Cross-Layer References**:

- **Upstream layers**: [API](./07-api-layer-report.md), [Technology](./06-technology-layer-report.md), [Testing](./13-testing-layer-report.md)
- **Downstream layers**: [Data Model](./08-data-model-layer-report.md), [Data Store](./09-data-store-layer-report.md), [Motivation](./01-motivation-layer-report.md), [UX](./10-ux-layer-report.md)

## Intra-Layer Relationships

*This layer has >30 elements. Summary table shown instead of diagram.*

| Element                                                   | Type                   | Relationships |
| --------------------------------------------------------- | ---------------------- | ------------- |
| `application.applicationcomponent.dashboard-client`       | `applicationcomponent` | 13            |
| `application.applicationcomponent.dashboard-server`       | `applicationcomponent` | 16            |
| `application.applicationcomponent.elasti-flow-client`     | `applicationcomponent` | 2             |
| `application.applicationcomponent.homelab-data-mcp`       | `applicationcomponent` | 1             |
| `application.applicationcomponent.mcp-client`             | `applicationcomponent` | 3             |
| `application.applicationcomponent.metricbeat-client`      | `applicationcomponent` | 2             |
| `application.applicationfunction.build-applications`      | `applicationfunction`  | 4             |
| `application.applicationfunction.build-topology`          | `applicationfunction`  | 4             |
| `application.applicationfunction.fetch-json`              | `applicationfunction`  | 1             |
| `application.applicationfunction.get-cached-data`         | `applicationfunction`  | 1             |
| `application.applicationfunction.load-manifest`           | `applicationfunction`  | 3             |
| `application.applicationfunction.record-wan-sample`       | `applicationfunction`  | 3             |
| `application.applicationfunction.relationships-of`        | `applicationfunction`  | 1             |
| `application.applicationfunction.to-graph`                | `applicationfunction`  | 1             |
| `application.applicationfunction.to-lan-graph`            | `applicationfunction`  | 2             |
| `application.applicationfunction.transform-docker-data`   | `applicationfunction`  | 2             |
| `application.applicationfunction.transform-log-records`   | `applicationfunction`  | 2             |
| `application.applicationfunction.transform-metrics`       | `applicationfunction`  | 5             |
| `application.applicationfunction.transform-network-data`  | `applicationfunction`  | 2             |
| `application.applicationfunction.use-applications`        | `applicationfunction`  | 2             |
| `application.applicationfunction.use-cluster`             | `applicationfunction`  | 2             |
| `application.applicationfunction.use-docker`              | `applicationfunction`  | 2             |
| `application.applicationfunction.use-logs`                | `applicationfunction`  | 2             |
| `application.applicationfunction.use-network`             | `applicationfunction`  | 2             |
| `application.applicationfunction.use-status`              | `applicationfunction`  | 2             |
| `application.applicationfunction.use-storage`             | `applicationfunction`  | 2             |
| `application.applicationfunction.use-topology`            | `applicationfunction`  | 2             |
| `application.applicationservice.applications-service`     | `applicationservice`   | 3             |
| `application.applicationservice.cluster-service`          | `applicationservice`   | 2             |
| `application.applicationservice.docker-inventory-service` | `applicationservice`   | 2             |
| `application.applicationservice.logs-service`             | `applicationservice`   | 2             |
| `application.applicationservice.network-service`          | `applicationservice`   | 3             |
| `application.applicationservice.status-service`           | `applicationservice`   | 2             |
| `application.applicationservice.storage-service`          | `applicationservice`   | 1             |
| `application.applicationservice.topology-service`         | `applicationservice`   | 3             |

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
  application --> data_model
  application --> data_store
  application --> motivation
  application --> ux
  technology --> application
  testing --> application
  class application current
```

## Inter-Layer Relationships Table

| Relationship ID                                                     | Source Node                                                                                                                          | Dest Node                                                 | Dest Layer    | Predicate    | Cardinality  | Strength |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------- | ------------- | ------------ | ------------ | -------- |
| `api.operation.references.application.applicationservice`           | `api.operation.get-api-applications`                                                                                                 | `application.applicationservice.applications-service`     | `application` | `references` | many-to-many | medium   |
| `api.operation.serves.application.applicationcomponent`             | `api.operation.get-api-applications`                                                                                                 | `application.applicationcomponent.dashboard-client`       | `application` | `serves`     | many-to-many | medium   |
| `api.operation.references.application.applicationservice`           | `api.operation.get-api-cluster`                                                                                                      | `application.applicationservice.cluster-service`          | `application` | `references` | many-to-many | medium   |
| `api.operation.serves.application.applicationcomponent`             | `api.operation.get-api-cluster`                                                                                                      | `application.applicationcomponent.dashboard-client`       | `application` | `serves`     | many-to-many | medium   |
| `api.operation.references.application.applicationservice`           | `api.operation.get-api-docker`                                                                                                       | `application.applicationservice.docker-inventory-service` | `application` | `references` | many-to-many | medium   |
| `api.operation.serves.application.applicationcomponent`             | `api.operation.get-api-docker`                                                                                                       | `application.applicationcomponent.dashboard-client`       | `application` | `serves`     | many-to-many | medium   |
| `api.operation.references.application.applicationservice`           | `api.operation.get-api-logs`                                                                                                         | `application.applicationservice.logs-service`             | `application` | `references` | many-to-many | medium   |
| `api.operation.serves.application.applicationcomponent`             | `api.operation.get-api-logs`                                                                                                         | `application.applicationcomponent.dashboard-client`       | `application` | `serves`     | many-to-many | medium   |
| `api.operation.references.application.applicationservice`           | `api.operation.get-api-network`                                                                                                      | `application.applicationservice.network-service`          | `application` | `references` | many-to-many | medium   |
| `api.operation.serves.application.applicationcomponent`             | `api.operation.get-api-network`                                                                                                      | `application.applicationcomponent.dashboard-client`       | `application` | `serves`     | many-to-many | medium   |
| `api.operation.references.application.applicationservice`           | `api.operation.get-api-status`                                                                                                       | `application.applicationservice.status-service`           | `application` | `references` | many-to-many | medium   |
| `api.operation.serves.application.applicationcomponent`             | `api.operation.get-api-status`                                                                                                       | `application.applicationcomponent.dashboard-client`       | `application` | `serves`     | many-to-many | medium   |
| `api.operation.references.application.applicationservice`           | `api.operation.get-api-storage`                                                                                                      | `application.applicationservice.storage-service`          | `application` | `references` | many-to-many | medium   |
| `api.operation.serves.application.applicationcomponent`             | `api.operation.get-api-storage`                                                                                                      | `application.applicationcomponent.dashboard-client`       | `application` | `serves`     | many-to-many | medium   |
| `api.operation.references.application.applicationservice`           | `api.operation.get-api-topology`                                                                                                     | `application.applicationservice.topology-service`         | `application` | `references` | many-to-many | medium   |
| `api.operation.serves.application.applicationcomponent`             | `api.operation.get-api-topology`                                                                                                     | `application.applicationcomponent.dashboard-client`       | `application` | `serves`     | many-to-many | medium   |
| `api.operation.serves.application.applicationcomponent`             | `api.operation.get-health`                                                                                                           | `application.applicationcomponent.dashboard-client`       | `application` | `serves`     | many-to-many | medium   |
| `application.applicationcomponent.accesses.data-model.objectschema` | `application.applicationcomponent.dashboard-server`                                                                                  | `data-model.objectschema.lab-data`                        | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationcomponent.accesses.data-model.objectschema` | `application.applicationcomponent.dashboard-server`                                                                                  | `data-model.objectschema.logs-data`                       | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationcomponent.accesses.data-model.objectschema` | `application.applicationcomponent.dashboard-server`                                                                                  | `data-model.objectschema.status-data`                     | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationcomponent.accesses.data-store.collection`   | `application.applicationcomponent.elasti-flow-client`                                                                                | `data-store.collection.elastiflow-flow-ecs`               | `data-store`  | `accesses`   | many-to-many | medium   |
| `application.applicationcomponent.accesses.data-store.collection`   | `application.applicationcomponent.metricbeat-client`                                                                                 | `data-store.collection.metricbeat`                        | `data-store`  | `accesses`   | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.build-applications`                                                                                 | `data-model.objectschema.application`                     | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.build-applications`                                                                                 | `data-model.objectschema.applications-data`               | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.build-applications`                                                                                 | `data-model.objectschema.docker-data`                     | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.build-applications`                                                                                 | `data-model.objectschema.edge-manifest`                   | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.build-applications`                                                                                 | `data-model.objectschema.lab-data`                        | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.build-topology`                                                                                     | `data-model.objectschema.container`                       | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.build-topology`                                                                                     | `data-model.objectschema.docker-data`                     | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.build-topology`                                                                                     | `data-model.objectschema.edge-manifest`                   | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.build-topology`                                                                                     | `data-model.objectschema.lab-data`                        | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.build-topology`                                                                                     | `data-model.objectschema.topology-data`                   | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.build-topology`                                                                                     | `data-model.objectschema.topology-edge`                   | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.build-topology`                                                                                     | `data-model.objectschema.topology-node`                   | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.load-manifest`                                                                                      | `data-model.objectschema.edge-manifest`                   | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.to-lan-graph`                                                                                       | `data-model.objectschema.network-data`                    | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.transform-docker-data`                                                                              | `data-model.objectschema.docker-data`                     | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.transform-log-records`                                                                              | `data-model.objectschema.logs-data`                       | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.transform-metrics`                                                                                  | `data-model.objectschema.container`                       | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.transform-metrics`                                                                                  | `data-model.objectschema.container-summary`               | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.transform-metrics`                                                                                  | `data-model.objectschema.docker-data`                     | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.transform-metrics`                                                                                  | `data-model.objectschema.lab-data`                        | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.transform-metrics`                                                                                  | `data-model.objectschema.server`                          | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`  | `application.applicationfunction.transform-network-data`                                                                             | `data-model.objectschema.network-data`                    | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.realizes.motivation.goal`           | `application.applicationservice.applications-service`                                                                                | `motivation.goal.see-homelab-health-from-real-data`       | `motivation`  | `realizes`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                     | `application.applicationservice.applications-service`                                                                                | `ux.view.applications-view`                               | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                     | `application.applicationservice.applications-service`                                                                                | `ux.view.overview-view`                                   | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.realizes.motivation.goal`           | `application.applicationservice.cluster-service`                                                                                     | `motivation.goal.see-homelab-health-from-real-data`       | `motivation`  | `realizes`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                     | `application.applicationservice.cluster-service`                                                                                     | `ux.view.configuration-view`                              | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                     | `application.applicationservice.cluster-service`                                                                                     | `ux.view.containers-view`                                 | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                     | `application.applicationservice.cluster-service`                                                                                     | `ux.view.logs-view`                                       | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                     | `application.applicationservice.cluster-service`                                                                                     | `ux.view.network-view`                                    | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                     | `application.applicationservice.cluster-service`                                                                                     | `ux.view.overview-view`                                   | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                     | `application.applicationservice.cluster-service`                                                                                     | `ux.view.servers-view`                                    | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                     | `application.applicationservice.cluster-service`                                                                                     | `ux.view.storage-view`                                    | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                     | `application.applicationservice.cluster-service`                                                                                     | `ux.view.topology-view`                                   | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.realizes.motivation.goal`           | `application.applicationservice.docker-inventory-service`                                                                            | `motivation.goal.see-homelab-health-from-real-data`       | `motivation`  | `realizes`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                     | `application.applicationservice.docker-inventory-service`                                                                            | `ux.view.containers-view`                                 | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                     | `application.applicationservice.docker-inventory-service`                                                                            | `ux.view.network-view`                                    | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                     | `application.applicationservice.docker-inventory-service`                                                                            | `ux.view.storage-view`                                    | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.realizes.motivation.goal`           | `application.applicationservice.logs-service`                                                                                        | `motivation.goal.see-homelab-health-from-real-data`       | `motivation`  | `realizes`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                     | `application.applicationservice.logs-service`                                                                                        | `ux.view.logs-view`                                       | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.realizes.motivation.goal`           | `application.applicationservice.network-service`                                                                                     | `motivation.goal.see-homelab-health-from-real-data`       | `motivation`  | `realizes`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                     | `application.applicationservice.network-service`                                                                                     | `ux.view.network-view`                                    | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.realizes.motivation.goal`           | `application.applicationservice.status-service`                                                                                      | `motivation.goal.see-homelab-health-from-real-data`       | `motivation`  | `realizes`   | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`   | `application.applicationservice.storage-service`                                                                                     | `data-model.objectschema.storage-data`                    | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.realizes.motivation.goal`           | `application.applicationservice.storage-service`                                                                                     | `motivation.goal.see-homelab-health-from-real-data`       | `motivation`  | `realizes`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                     | `application.applicationservice.storage-service`                                                                                     | `ux.view.storage-view`                                    | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.realizes.motivation.goal`           | `application.applicationservice.topology-service`                                                                                    | `motivation.goal.see-homelab-health-from-real-data`       | `motivation`  | `realizes`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                     | `application.applicationservice.topology-service`                                                                                    | `ux.view.topology-view`                                   | `ux`          | `serves`     | many-to-many | medium   |
| `technology.artifact.realizes.application.applicationcomponent`     | `technology.artifact.homelab-dashboard-image`                                                                                        | `application.applicationcomponent.dashboard-client`       | `application` | `realizes`   | many-to-many | medium   |
| `technology.artifact.realizes.application.applicationcomponent`     | `technology.artifact.homelab-dashboard-image`                                                                                        | `application.applicationcomponent.dashboard-server`       | `application` | `realizes`   | many-to-many | medium   |
| `technology.device.serves.application.applicationcomponent`         | `technology.device.udm-pro`                                                                                                          | `application.applicationcomponent.homelab-data-mcp`       | `application` | `serves`     | many-to-many | medium   |
| `technology.systemsoftware.serves.application.applicationcomponent` | `technology.systemsoftware.fastify`                                                                                                  | `application.applicationcomponent.dashboard-server`       | `application` | `serves`     | many-to-many | medium   |
| `technology.systemsoftware.serves.application.applicationcomponent` | `technology.systemsoftware.heimdall-ui`                                                                                              | `application.applicationcomponent.dashboard-client`       | `application` | `serves`     | many-to-many | medium   |
| `technology.systemsoftware.serves.application.applicationcomponent` | `technology.systemsoftware.node-js`                                                                                                  | `application.applicationcomponent.dashboard-server`       | `application` | `serves`     | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.build-applications-falls-back-to-the-host-when-no-container-serves-it`                                       | `application.applicationfunction.build-applications`      | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.build-applications-has-no-applications-without-a-manifest`                                                   | `application.applicationfunction.build-applications`      | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.build-applications-lists-every-hostname-once-by-name`                                                        | `application.applicationfunction.build-applications`      | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.build-applications-maps-an-application-to-its-serving-container-and-alone-in-its-project-its-e11fae92`       | `application.applicationfunction.build-applications`      | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.build-applications-reaches-a-declared-application-without-a-hostname-on-the-lan-with-its-compose-ce6515b1`   | `application.applicationfunction.build-applications`      | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.build-applications-says-how-each-is-reached`                                                                 | `application.applicationfunction.build-applications`      | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.build-topology-carries-the-wan-from-the-internet-to-the-gateway-with-its-throughput`                         | `application.applicationfunction.build-topology`          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.build-topology-draws-each-host-nic-off-the-gateway-and-the-tailnet-interface-off-tailscale`                  | `application.applicationfunction.build-topology`          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.build-topology-puts-each-application-on-its-own-lane-proxied-by-caddy-and-served-by-its-containers-e986dd90` | `application.applicationfunction.build-topology`          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.build-topology-puts-every-node-on-a-layer-and-every-edge-between-known-nodes`                                | `application.applicationfunction.build-topology`          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.build-topology-routes-the-cloudflare-tunnel-through-its-connector-to-the-mcp-servers`                        | `application.applicationfunction.build-topology`          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.build-topology-runs-a-lan-only-application-on-its-host-with-no-proxy-in-front`                               | `application.applicationfunction.build-topology`          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.build-topology-shows-what-each-host-reaches-outside-the-homelab`                                             | `application.applicationfunction.build-topology`          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.build-topology-still-draws-the-live-parts-without-a-manifest`                                                | `application.applicationfunction.build-topology`          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.build-topology-takes-app-health-from-docker-and-host-status-from-metrics`                                    | `application.applicationfunction.build-topology`          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.config-defaults-homelab-data-mcp-url-to-localhost-and-token-to-empty`                                        | `application.applicationcomponent.dashboard-server`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.config-defaults-host-to-localhost`                                                                           | `application.applicationcomponent.dashboard-server`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.config-defaults-port-to-3001`                                                                                | `application.applicationcomponent.dashboard-server`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.config-has-no-ntopng-settings-the-wan-comes-from-the-udm`                                                    | `application.applicationcomponent.dashboard-server`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.config-includes-all-expected-properties`                                                                     | `application.applicationcomponent.dashboard-server`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.config-no-longer-exposes-sig-noz-settings`                                                                   | `application.applicationcomponent.dashboard-server`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.config-reads-elasti-flow-credentials-from-environment`                                                       | `application.applicationcomponent.dashboard-server`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.config-reads-homelab-data-mcp-url-and-token-from-environment`                                                | `application.applicationcomponent.dashboard-server`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.config-reads-host-from-environment`                                                                          | `application.applicationcomponent.dashboard-server`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.config-reads-log-level-from-environment`                                                                     | `application.applicationcomponent.dashboard-server`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.config-reads-port-from-environment-with-numeric-parsing`                                                     | `application.applicationcomponent.dashboard-server`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.container-for-matches-by-name-by-compose-prefix-and-through-the-alias-table`                                 | `application.applicationfunction.build-topology`          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.container-state-apps-from-docker-lists-every-container-as-an-application-on-its-host`                        | `application.applicationfunction.transform-metrics`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.container-state-apps-from-docker-maps-docker-state-and-health-onto-application-state`                        | `application.applicationfunction.transform-metrics`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.drawn-interfaces-keeps-busy-nics-and-the-tailnet-interface-and-drops-docker-bridges`                         | `application.applicationfunction.build-topology`          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.drawn-interfaces-keeps-the-busiest-nic-when-every-nic-is-idle`                                               | `application.applicationfunction.build-topology`          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.edge-weight-scales-throughput-and-daily-volume-capped-at-full-width`                                         | `application.applicationfunction.to-graph`                | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.elasti-flow-client-get-host-throughput-converts-bucket-bytes-into-mbps-averages-last-48-buckets`             | `application.applicationcomponent.elasti-flow-client`     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.elasti-flow-client-get-host-throughput-derives-its-ip-map-from-server-registry-no-legacy-demo-ids`           | `application.applicationcomponent.elasti-flow-client`     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.elasti-flow-client-get-host-throughput-matches-flows-by-every-address-of-registry-id-s`                      | `application.applicationcomponent.elasti-flow-client`     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.elasti-flow-client-get-host-throughput-returns-for-an-unknown-host-id-not-in-the-registry`                   | `application.applicationcomponent.elasti-flow-client`     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.elasti-flow-client-get-host-throughput-sends-basic-auth-header-when-credentials-are-configured`              | `application.applicationcomponent.elasti-flow-client`     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.elasti-flow-client-get-host-throughput-throws-a-wrapped-error-on-http-failure`                               | `application.applicationcomponent.elasti-flow-client`     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.elasti-flow-client-get-host-throughput-treats-null-bucket-values-as-0`                                       | `application.applicationcomponent.elasti-flow-client`     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.get-cached-data-calls-error-handler-on-generator-failure`                                                    | `application.applicationfunction.get-cached-data`         | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.get-cached-data-handles-missing-ttl-boundary-correctly`                                                      | `application.applicationfunction.get-cached-data`         | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.get-cached-data-handles-multiple-independent-cache-keys`                                                     | `application.applicationfunction.get-cached-data`         | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.get-cached-data-immediately-regenerates-data-exactly-at-ttl-boundary`                                        | `application.applicationfunction.get-cached-data`         | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.get-cached-data-prevents-stale-data-from-being-returned-after-miss`                                          | `application.applicationfunction.get-cached-data`         | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.get-cached-data-regenerates-data-when-cache-expires`                                                         | `application.applicationfunction.get-cached-data`         | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.get-cached-data-returns-cached-data-when-within-ttl`                                                         | `application.applicationfunction.get-cached-data`         | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.latest-fill-gaps-carries-values-across-empty-buckets-and-drops-leading-gaps`                                 | `application.applicationfunction.transform-metrics`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.latest-fill-gaps-takes-the-newest-bucket-that-has-data`                                                      | `application.applicationfunction.transform-metrics`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.mcp-client-call-tool-accepts-a-plain-json-response-instead-of-sse`                                           | `application.applicationcomponent.mcp-client`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.mcp-client-call-tool-cancels-the-body-of-an-error-response`                                                  | `application.applicationcomponent.mcp-client`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.mcp-client-call-tool-falls-back-to-content-array-when-structured-content-is-absent-and-no-type-field`        | `application.applicationcomponent.mcp-client`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.mcp-client-call-tool-initializes-a-session-then-calls-the-tool-with-its-arguments`                           | `application.applicationcomponent.mcp-client`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.mcp-client-call-tool-json-parses-a-single-text-content-item-when-structured-content-is-absent`               | `application.applicationcomponent.mcp-client`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.mcp-client-call-tool-omits-auth-header-when-no-token-configured`                                             | `application.applicationcomponent.mcp-client`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.mcp-client-call-tool-re-initializes-once-when-the-server-forgets-the-session-404`                            | `application.applicationcomponent.mcp-client`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.mcp-client-call-tool-recovers-every-concurrent-call-after-a-server-restart-with-one-handshake`               | `application.applicationcomponent.mcp-client`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.mcp-client-call-tool-returns-raw-string-when-single-text-item-is-not-valid-json`                             | `application.applicationcomponent.mcp-client`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.mcp-client-call-tool-reuses-one-session-across-calls-including-concurrent-ones`                              | `application.applicationcomponent.mcp-client`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.mcp-client-call-tool-sends-bearer-auth-accept-for-json-and-sse-and-the-session-id-after-initialize`          | `application.applicationcomponent.mcp-client`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.mcp-client-call-tool-throws-on-a-json-rpc-error`                                                             | `application.applicationcomponent.mcp-client`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.mcp-client-call-tool-throws-on-http-error-and-retries-the-handshake-next-time`                               | `application.applicationcomponent.mcp-client`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.mcp-client-call-tool-throws-on-network-failure`                                                              | `application.applicationcomponent.mcp-client`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.mcp-client-call-tool-throws-when-the-tool-result-has-is-error`                                               | `application.applicationcomponent.mcp-client`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.mcp-client-call-tool-wraps-non-error-throws`                                                                 | `application.applicationcomponent.mcp-client`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.mcp-client-parse-sse-messages-joins-multi-line-data-and-skips-non-json-events`                               | `application.applicationcomponent.mcp-client`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.mcp-client-timeouts-times-out-while-the-tool-is-still-running-after-the-headers-arrived`                     | `application.applicationcomponent.mcp-client`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.mcp-client-timeouts-waits-for-a-slow-tool-within-a-longer-budget`                                            | `application.applicationcomponent.mcp-client`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.mcp-transformer-transform-docker-data-degrades-to-unavailable-when-the-mcp-tool-call-throws`                 | `application.applicationfunction.transform-docker-data`   | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.mcp-transformer-transform-docker-data-returns-empty-hosts-when-the-tool-result-has-no-hosts-array`           | `application.applicationfunction.transform-docker-data`   | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.mcp-transformer-transform-docker-data-returns-hosts-from-the-list-containers-mcp-tool`                       | `application.applicationfunction.transform-docker-data`   | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.metricbeat-client-get-cpu-history-keeps-empty-buckets-as-null-so-callers-can-tell-no-data-from-0`            | `application.applicationcomponent.metricbeat-client`      | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.metricbeat-client-get-cpu-history-queries-metricbeat-index-with-cpu-metricset`                               | `application.applicationcomponent.metricbeat-client`      | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.metricbeat-client-get-cpu-history-returns-percentage-array-from-norm-pct-values`                             | `application.applicationcomponent.metricbeat-client`      | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.metricbeat-client-get-cpu-history-sends-basic-auth-header`                                                   | `application.applicationcomponent.metricbeat-client`      | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.metricbeat-client-get-cpu-history-throws-on-http-error`                                                      | `application.applicationcomponent.metricbeat-client`      | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.metricbeat-client-get-disk-history-queries-with-filesystem-metricset-and-mount-point-filter`                 | `application.applicationcomponent.metricbeat-client`      | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.metricbeat-client-get-host-snapshot-returns-null-for-a-host-that-has-never-reported`                         | `application.applicationcomponent.metricbeat-client`      | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.metricbeat-client-get-host-snapshot-returns-the-newest-sample-with-memory-lan-ip-and-a-short-os-name`        | `application.applicationcomponent.metricbeat-client`      | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.metricbeat-client-get-interface-rates-turns-counter-deltas-into-mbps-and-leaves-out-loopback-veth-fdcff2a3`  | `application.applicationcomponent.metricbeat-client`      | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.metricbeat-client-get-load-average-returns-formatted-load-string-from-latest-doc`                            | `application.applicationcomponent.metricbeat-client`      | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.metricbeat-client-get-load-average-throws-when-no-data-returned`                                             | `application.applicationcomponent.metricbeat-client`      | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.metricbeat-client-get-memory-history-queries-with-memory-metricset-and-correct-field`                        | `application.applicationcomponent.metricbeat-client`      | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.normalize-log-level-maps-s-to-s`                                                                             | `application.applicationfunction.transform-log-records`   | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.normalize-log-level-treats-null-and-undefined-severity-as-info`                                              | `application.applicationfunction.transform-log-records`   | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.parse-log-timestamp-parses-iso-8601-strings-to-epoch-ms`                                                     | `application.applicationfunction.transform-log-records`   | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.parse-log-timestamp-returns-null-for-missing-or-unparsable-values`                                           | `application.applicationfunction.transform-log-records`   | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.parse-port-mapping-reads-published-ports-with-and-without-a-bind-address`                                    | `application.applicationcomponent.dashboard-client`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.parse-port-mapping-skips-ports-that-are-exposed-but-not-published`                                           | `application.applicationcomponent.dashboard-client`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.relationships-of-lists-both-directions-with-a-readable-predicate`                                            | `application.applicationfunction.relationships-of`        | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.server-routes-degradation-signaling-returns-200-when-no-services-are-degraded`                               | `application.applicationcomponent.dashboard-server`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.server-routes-degradation-signaling-returns-206-when-multiple-services-are-degraded`                         | `application.applicationcomponent.dashboard-server`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.server-routes-get-api-alerts-is-gone-the-homelab-has-no-alert-source-since-sig-noz-was-retired`              | `application.applicationcomponent.dashboard-server`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.server-routes-retired-chat-routes-s-s-is-gone-404`                                                           | `application.applicationcomponent.dashboard-server`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.time-ago-formats-recent-and-older-times`                                                                     | `application.applicationcomponent.dashboard-client`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.time-ago-returns-a-dash-for-missing-or-invalid-times`                                                        | `application.applicationcomponent.dashboard-client`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.to-graph-puts-the-layer-and-status-on-node-attributes-and-the-kind-on-edge-attributes`                       | `application.applicationfunction.to-graph`                | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.to-iso-gives-an-empty-string-for-a-missing-or-unreadable-time`                                               | `application.applicationfunction.transform-network-data`  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.to-iso-reads-epoch-milliseconds-epoch-seconds-and-iso-strings`                                               | `application.applicationfunction.transform-network-data`  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.to-lan-graph-draws-a-detection-a-client-sent-from-the-client-to-the-outside-address`                         | `application.applicationfunction.to-lan-graph`            | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.to-lan-graph-draws-an-ips-detection-to-the-client-it-hit`                                                    | `application.applicationfunction.to-lan-graph`            | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.to-lan-graph-gives-each-wi-fi-network-ssid-its-own-body-whatever-the-lan-is-called`                          | `application.applicationfunction.to-lan-graph`            | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.to-lan-graph-gives-every-node-and-edge-a-unique-id`                                                          | `application.applicationfunction.to-lan-graph`            | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.to-lan-graph-groups-clients-by-network-under-the-udm-and-weights-them-by-traffic`                            | `application.applicationfunction.to-lan-graph`            | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.to-lan-graph-keeps-the-layout-key-when-only-byte-counters-move-a-little`                                     | `application.applicationfunction.to-lan-graph`            | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.transform-log-records-accepts-a-bare-array`                                                                  | `application.applicationfunction.transform-log-records`   | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.transform-log-records-builds-ids-from-timestamp-and-service-when-there-is-no-trace`                          | `application.applicationfunction.transform-log-records`   | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.transform-log-records-falls-back-to-now-only-when-the-timestamp-is-missing-or-unparsable`                    | `application.applicationfunction.transform-log-records`   | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.transform-log-records-gives-distinct-ids-to-lines-that-share-a-trace-and-span`                               | `application.applicationfunction.transform-log-records`   | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.transform-log-records-keeps-an-entry-id-stable-when-newer-lines-arrive-ahead-of-it`                          | `application.applicationfunction.transform-log-records`   | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.transform-log-records-maps-apm-query-logs-records-to-log-entries`                                            | `application.applicationfunction.transform-log-records`   | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.transform-log-records-returns-no-entries-for-an-empty-or-missing-result`                                     | `application.applicationfunction.transform-log-records`   | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.transform-log-records-uses-a-non-sig-noz-fallback-for-op-when-service-is-missing-and-passes-null-47f46fca`   | `application.applicationfunction.transform-log-records`   | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.transform-metrics-counts-running-containers-per-host-and-lists-apps-from-docker`                             | `application.applicationfunction.transform-metrics`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.transform-metrics-fills-current-values-memory-disk-and-nic-throughput-for-a-live-host`                       | `application.applicationfunction.transform-metrics`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.transform-metrics-marks-docker-degraded-when-the-inventory-is-unavailable`                                   | `application.applicationfunction.transform-metrics`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.transform-metrics-marks-metricbeat-degraded-when-a-host-query-fails`                                         | `application.applicationfunction.transform-metrics`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.transform-metrics-marks-the-udm-degraded-when-its-tools-fail`                                                | `application.applicationfunction.transform-metrics`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.transform-metrics-reads-the-wan-link-speedtest-and-gateway-from-the-udm`                                     | `application.applicationfunction.transform-metrics`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.transform-metrics-reports-nothing-degraded-when-every-source-answers`                                        | `application.applicationfunction.transform-metrics`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.transform-metrics-reports-the-shortest-uptime-among-online-hosts`                                            | `application.applicationfunction.transform-metrics`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.transform-metrics-shows-a-host-whose-last-metricbeat-sample-is-stale-as-offline-with-no-current-d46a301c`    | `application.applicationfunction.transform-metrics`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.transform-network-data-builds-subsystems-in-canonical-order-wan-wlan-lan-vpn-www`                            | `application.applicationfunction.transform-network-data`  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.transform-network-data-counts-total-wired-and-wireless-clients`                                              | `application.applicationfunction.transform-network-data`  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.transform-network-data-degrades-udm-health-independently-when-health-call-fails`                             | `application.applicationfunction.transform-network-data`  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.transform-network-data-degrades-udm-ips-gracefully-when-the-ips-call-fails`                                  | `application.applicationfunction.transform-network-data`  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.transform-network-data-extracts-gateway-cpu-and-mem-from-the-wan-subsystems-gw-system-stats`                 | `application.applicationfunction.transform-network-data`  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.transform-network-data-lists-every-client-busiest-first-with-its-network-and-ap`                             | `application.applicationfunction.transform-network-data`  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.transform-network-data-maps-lan-subsystem-with-error-status-and-disconnected-switches`                       | `application.applicationfunction.transform-network-data`  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.transform-network-data-maps-vpn-active-and-total-peer-counts`                                                | `application.applicationfunction.transform-network-data`  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.transform-network-data-maps-wan-subsystem-latency-and-client-count`                                          | `application.applicationfunction.transform-network-data`  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.transform-network-data-maps-wlan-subsystem-with-error-status-and-disconnected-count`                         | `application.applicationfunction.transform-network-data`  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.transform-network-data-maps-www-latency`                                                                     | `application.applicationfunction.transform-network-data`  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.transform-network-data-reads-ips-detections-as-the-tool-returns-them`                                        | `application.applicationfunction.transform-network-data`  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.transform-network-data-reads-network-events-as-the-tool-returns-them`                                        | `application.applicationfunction.transform-network-data`  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.transform-network-data-reads-null-fields-the-tools-return-for-wired-and-ip-less-clients-and-events`          | `application.applicationfunction.transform-network-data`  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.transform-network-data-returns-empty-ips-events-and-events-arrays-when-both-fail`                            | `application.applicationfunction.transform-network-data`  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.transform-network-data-returns-no-degraded-sources-when-all-calls-succeed`                                   | `application.applicationfunction.transform-network-data`  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.transform-network-data-sorts-top-talkers-by-total-bytes-descending`                                          | `application.applicationfunction.transform-network-data`  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.use-api-fetch-json-degraded-data-handling-handles-empty-degraded-array`                                      | `application.applicationfunction.fetch-json`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.use-api-fetch-json-degraded-data-handling-includes-degraded-array-from-206-response`                         | `application.applicationfunction.fetch-json`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.use-api-fetch-json-degraded-data-handling-preserves-multiple-degraded-sources`                               | `application.applicationfunction.fetch-json`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.use-api-fetch-json-degraded-data-handling-sets-degraded-to-undefined-for-200-response`                       | `application.applicationfunction.fetch-json`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.use-api-fetch-json-edge-cases-handles-large-json-responses`                                                  | `application.applicationfunction.fetch-json`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.use-api-fetch-json-edge-cases-handles-response-with-boolean-value`                                           | `application.applicationfunction.fetch-json`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.use-api-fetch-json-edge-cases-handles-response-with-null-data`                                               | `application.applicationfunction.fetch-json`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.use-api-fetch-json-edge-cases-handles-response-with-numeric-value`                                           | `application.applicationfunction.fetch-json`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.use-api-fetch-json-edge-cases-throws-error-when-200-response-has-invalid-json-body`                          | `application.applicationfunction.fetch-json`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.use-api-fetch-json-edge-cases-throws-error-when-206-response-has-invalid-json-body`                          | `application.applicationfunction.fetch-json`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.use-api-fetch-json-error-responses-does-not-throw-for-206-status-partial-content`                            | `application.applicationfunction.fetch-json`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.use-api-fetch-json-error-responses-extracts-json-error-message-and-preserves-status-code`                    | `application.applicationfunction.fetch-json`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.use-api-fetch-json-error-responses-extracts-plain-text-error-message-and-preserves-status-code`              | `application.applicationfunction.fetch-json`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.use-api-fetch-json-error-responses-falls-back-to-default-message-when-error-body-parsing-fails`              | `application.applicationfunction.fetch-json`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.use-api-fetch-json-error-responses-throws-error-for-401-response`                                            | `application.applicationfunction.fetch-json`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.use-api-fetch-json-error-responses-throws-error-for-404-response`                                            | `application.applicationfunction.fetch-json`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.use-api-fetch-json-error-responses-throws-error-for-500-response`                                            | `application.applicationfunction.fetch-json`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.use-api-fetch-json-error-responses-throws-error-when-fetch-itself-fails`                                     | `application.applicationfunction.fetch-json`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.use-api-fetch-json-error-responses-throws-error-with-status-code-for-various-http-errors`                    | `application.applicationfunction.fetch-json`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.use-api-fetch-json-error-responses-truncates-long-plain-text-error-messages-to-100-characters`               | `application.applicationfunction.fetch-json`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.use-api-fetch-json-successful-responses-handles-206-partial-content-response-with-degraded-flag`             | `application.applicationfunction.fetch-json`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.use-api-fetch-json-successful-responses-parses-json-response-correctly`                                      | `application.applicationfunction.fetch-json`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.use-api-fetch-json-successful-responses-passes-url-to-fetch`                                                 | `application.applicationfunction.fetch-json`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.use-api-fetch-json-successful-responses-returns-data-for-200-response`                                       | `application.applicationfunction.fetch-json`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.use-api-react-query-hooks-use-logs-hook-returns-entries-and-the-elasticsearch-source`                        | `application.applicationfunction.use-logs`                | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.use-persisted-state-hook-falls-back-to-default-value-when-local-storage-is-empty`                            | `application.applicationcomponent.dashboard-client`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.use-persisted-state-hook-handles-various-json-serializable-types`                                            | `application.applicationcomponent.dashboard-client`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.use-persisted-state-hook-handles-write-errors-gracefully`                                                    | `application.applicationcomponent.dashboard-client`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.use-persisted-state-hook-maintains-separate-values-for-different-keys`                                       | `application.applicationcomponent.dashboard-client`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.use-persisted-state-hook-reads-persisted-value-on-init`                                                      | `application.applicationcomponent.dashboard-client`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.use-persisted-state-hook-recovers-from-corrupted-json-with-default-value`                                    | `application.applicationcomponent.dashboard-client`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent`     | `testing.testcasesketch.use-persisted-state-hook-set-persisted-updates-state-and-writes-to-local-storage`                            | `application.applicationcomponent.dashboard-client`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.wan-history-drops-samples-older-than-30-minutes`                                                             | `application.applicationfunction.record-wan-sample`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.wan-history-keeps-samples-at-least-10-s-apart`                                                               | `application.applicationfunction.record-wan-sample`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.wan-rates-converts-the-udm-wan-byte-rates-to-mbps`                                                           | `application.applicationfunction.record-wan-sample`       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`      | `testing.testcasesketch.wan-rates-returns-null-without-a-wan-subsystem-or-rates`                                                     | `application.applicationfunction.record-wan-sample`       | `application` | `tests`      | many-to-many | medium   |

## Element Reference

### Dashboard client {#dashboard-client}

**ID**: `application.applicationcomponent.dashboard-client`

**Type**: `applicationcomponent`

React SPA built with Vite; polls the server's /api endpoints with React Query.

#### Attributes

| Name | Value    |
| ---- | -------- |
| type | internal |

#### Relationships

| Type        | Related Element                                                                                           | Predicate     | Direction |
| ----------- | --------------------------------------------------------------------------------------------------------- | ------------- | --------- |
| inter-layer | `api.operation.get-api-applications`                                                                      | `serves`      | inbound   |
| inter-layer | `api.operation.get-api-cluster`                                                                           | `serves`      | inbound   |
| inter-layer | `api.operation.get-api-docker`                                                                            | `serves`      | inbound   |
| inter-layer | `api.operation.get-api-logs`                                                                              | `serves`      | inbound   |
| inter-layer | `api.operation.get-api-network`                                                                           | `serves`      | inbound   |
| inter-layer | `api.operation.get-api-status`                                                                            | `serves`      | inbound   |
| inter-layer | `api.operation.get-api-storage`                                                                           | `serves`      | inbound   |
| inter-layer | `api.operation.get-api-topology`                                                                          | `serves`      | inbound   |
| inter-layer | `api.operation.get-health`                                                                                | `serves`      | inbound   |
| inter-layer | `technology.artifact.homelab-dashboard-image`                                                             | `realizes`    | inbound   |
| inter-layer | `technology.systemsoftware.heimdall-ui`                                                                   | `serves`      | inbound   |
| inter-layer | `testing.testcasesketch.parse-port-mapping-reads-published-ports-with-and-without-a-bind-address`         | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.parse-port-mapping-skips-ports-that-are-exposed-but-not-published`                | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.time-ago-formats-recent-and-older-times`                                          | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.time-ago-returns-a-dash-for-missing-or-invalid-times`                             | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.use-persisted-state-hook-falls-back-to-default-value-when-local-storage-is-empty` | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.use-persisted-state-hook-handles-various-json-serializable-types`                 | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.use-persisted-state-hook-handles-write-errors-gracefully`                         | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.use-persisted-state-hook-maintains-separate-values-for-different-keys`            | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.use-persisted-state-hook-reads-persisted-value-on-init`                           | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.use-persisted-state-hook-recovers-from-corrupted-json-with-default-value`         | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.use-persisted-state-hook-set-persisted-updates-state-and-writes-to-local-storage` | `tests`       | inbound   |
| intra-layer | `application.applicationfunction.fetch-json`                                                              | `assigned-to` | outbound  |
| intra-layer | `application.applicationfunction.relationships-of`                                                        | `assigned-to` | outbound  |
| intra-layer | `application.applicationfunction.to-graph`                                                                | `assigned-to` | outbound  |
| intra-layer | `application.applicationfunction.to-lan-graph`                                                            | `assigned-to` | outbound  |
| intra-layer | `application.applicationfunction.use-applications`                                                        | `assigned-to` | outbound  |
| intra-layer | `application.applicationfunction.use-cluster`                                                             | `assigned-to` | outbound  |
| intra-layer | `application.applicationfunction.use-docker`                                                              | `assigned-to` | outbound  |
| intra-layer | `application.applicationfunction.use-logs`                                                                | `assigned-to` | outbound  |
| intra-layer | `application.applicationfunction.use-network`                                                             | `assigned-to` | outbound  |
| intra-layer | `application.applicationfunction.use-status`                                                              | `assigned-to` | outbound  |
| intra-layer | `application.applicationfunction.use-storage`                                                             | `assigned-to` | outbound  |
| intra-layer | `application.applicationfunction.use-topology`                                                            | `assigned-to` | outbound  |
| intra-layer | `application.applicationcomponent.dashboard-server`                                                       | `uses`        | outbound  |

### Dashboard server {#dashboard-server}

**ID**: `application.applicationcomponent.dashboard-server`

**Type**: `applicationcomponent`

Fastify backend-for-frontend: joins Elasticsearch, homelab-data-mcp and the edge manifest into the /api payloads, with a short TTL cache.

#### Attributes

| Name | Value    |
| ---- | -------- |
| type | internal |

#### Relationships

| Type        | Related Element                                                                                                         | Predicate     | Direction |
| ----------- | ----------------------------------------------------------------------------------------------------------------------- | ------------- | --------- |
| inter-layer | `data-model.objectschema.lab-data`                                                                                      | `accesses`    | outbound  |
| inter-layer | `data-model.objectschema.logs-data`                                                                                     | `accesses`    | outbound  |
| inter-layer | `data-model.objectschema.status-data`                                                                                   | `accesses`    | outbound  |
| inter-layer | `technology.artifact.homelab-dashboard-image`                                                                           | `realizes`    | inbound   |
| inter-layer | `technology.systemsoftware.fastify`                                                                                     | `serves`      | inbound   |
| inter-layer | `technology.systemsoftware.node-js`                                                                                     | `serves`      | inbound   |
| inter-layer | `testing.testcasesketch.config-defaults-homelab-data-mcp-url-to-localhost-and-token-to-empty`                           | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.config-defaults-host-to-localhost`                                                              | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.config-defaults-port-to-3001`                                                                   | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.config-has-no-ntopng-settings-the-wan-comes-from-the-udm`                                       | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.config-includes-all-expected-properties`                                                        | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.config-no-longer-exposes-sig-noz-settings`                                                      | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.config-reads-elasti-flow-credentials-from-environment`                                          | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.config-reads-homelab-data-mcp-url-and-token-from-environment`                                   | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.config-reads-host-from-environment`                                                             | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.config-reads-log-level-from-environment`                                                        | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.config-reads-port-from-environment-with-numeric-parsing`                                        | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.server-routes-degradation-signaling-returns-200-when-no-services-are-degraded`                  | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.server-routes-degradation-signaling-returns-206-when-multiple-services-are-degraded`            | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.server-routes-get-api-alerts-is-gone-the-homelab-has-no-alert-source-since-sig-noz-was-retired` | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.server-routes-retired-chat-routes-s-s-is-gone-404`                                              | `tests`       | inbound   |
| intra-layer | `application.applicationcomponent.dashboard-client`                                                                     | `uses`        | inbound   |
| intra-layer | `application.applicationfunction.build-applications`                                                                    | `assigned-to` | outbound  |
| intra-layer | `application.applicationfunction.build-topology`                                                                        | `assigned-to` | outbound  |
| intra-layer | `application.applicationfunction.get-cached-data`                                                                       | `assigned-to` | outbound  |
| intra-layer | `application.applicationfunction.load-manifest`                                                                         | `assigned-to` | outbound  |
| intra-layer | `application.applicationfunction.record-wan-sample`                                                                     | `assigned-to` | outbound  |
| intra-layer | `application.applicationfunction.transform-docker-data`                                                                 | `assigned-to` | outbound  |
| intra-layer | `application.applicationfunction.transform-log-records`                                                                 | `assigned-to` | outbound  |
| intra-layer | `application.applicationfunction.transform-metrics`                                                                     | `assigned-to` | outbound  |
| intra-layer | `application.applicationfunction.transform-network-data`                                                                | `assigned-to` | outbound  |
| intra-layer | `application.applicationcomponent.elasti-flow-client`                                                                   | `composes`    | outbound  |
| intra-layer | `application.applicationcomponent.mcp-client`                                                                           | `composes`    | outbound  |
| intra-layer | `application.applicationcomponent.metricbeat-client`                                                                    | `composes`    | outbound  |
| intra-layer | `application.applicationcomponent.elasti-flow-client`                                                                   | `uses`        | outbound  |
| intra-layer | `application.applicationcomponent.mcp-client`                                                                           | `uses`        | outbound  |
| intra-layer | `application.applicationcomponent.metricbeat-client`                                                                    | `uses`        | outbound  |

### ElastiFlow client {#elastiflow-client}

**ID**: `application.applicationcomponent.elasti-flow-client`

**Type**: `applicationcomponent`

Queries ElastiFlow flows: per-host throughput history and the external networks each host reaches.

#### Attributes

| Name | Value    |
| ---- | -------- |
| type | internal |

#### Relationships

| Type        | Related Element                                                                                                            | Predicate  | Direction |
| ----------- | -------------------------------------------------------------------------------------------------------------------------- | ---------- | --------- |
| inter-layer | `data-store.collection.elastiflow-flow-ecs`                                                                                | `accesses` | outbound  |
| inter-layer | `testing.testcasesketch.elasti-flow-client-get-host-throughput-converts-bucket-bytes-into-mbps-averages-last-48-buckets`   | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.elasti-flow-client-get-host-throughput-derives-its-ip-map-from-server-registry-no-legacy-demo-ids` | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.elasti-flow-client-get-host-throughput-matches-flows-by-every-address-of-registry-id-s`            | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.elasti-flow-client-get-host-throughput-returns-for-an-unknown-host-id-not-in-the-registry`         | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.elasti-flow-client-get-host-throughput-sends-basic-auth-header-when-credentials-are-configured`    | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.elasti-flow-client-get-host-throughput-throws-a-wrapped-error-on-http-failure`                     | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.elasti-flow-client-get-host-throughput-treats-null-bucket-values-as-0`                             | `tests`    | inbound   |
| intra-layer | `application.applicationcomponent.dashboard-server`                                                                        | `composes` | inbound   |
| intra-layer | `application.applicationcomponent.dashboard-server`                                                                        | `uses`     | inbound   |

### homelab-data-mcp {#homelab-data-mcp}

**ID**: `application.applicationcomponent.homelab-data-mcp`

**Type**: `applicationcomponent`

phone-home's MCP server on t5610: UDM health and clients, Docker inventory, log queries. Firewalled to hp7052.

#### Attributes

| Name | Value    |
| ---- | -------- |
| type | external |

#### Relationships

| Type        | Related Element                               | Predicate | Direction |
| ----------- | --------------------------------------------- | --------- | --------- |
| inter-layer | `technology.device.udm-pro`                   | `serves`  | inbound   |
| intra-layer | `application.applicationcomponent.mcp-client` | `uses`    | inbound   |

### MCP client {#mcp-client}

**ID**: `application.applicationcomponent.mcp-client`

**Type**: `applicationcomponent`

MCP Streamable HTTP client for homelab-data-mcp, with session recovery and per-call timeouts.

#### Attributes

| Name | Value    |
| ---- | -------- |
| type | internal |

#### Relationships

| Type        | Related Element                                                                                                               | Predicate  | Direction |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------- | ---------- | --------- |
| inter-layer | `testing.testcasesketch.mcp-client-call-tool-accepts-a-plain-json-response-instead-of-sse`                                    | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.mcp-client-call-tool-cancels-the-body-of-an-error-response`                                           | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.mcp-client-call-tool-falls-back-to-content-array-when-structured-content-is-absent-and-no-type-field` | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.mcp-client-call-tool-initializes-a-session-then-calls-the-tool-with-its-arguments`                    | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.mcp-client-call-tool-json-parses-a-single-text-content-item-when-structured-content-is-absent`        | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.mcp-client-call-tool-omits-auth-header-when-no-token-configured`                                      | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.mcp-client-call-tool-re-initializes-once-when-the-server-forgets-the-session-404`                     | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.mcp-client-call-tool-recovers-every-concurrent-call-after-a-server-restart-with-one-handshake`        | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.mcp-client-call-tool-returns-raw-string-when-single-text-item-is-not-valid-json`                      | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.mcp-client-call-tool-reuses-one-session-across-calls-including-concurrent-ones`                       | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.mcp-client-call-tool-sends-bearer-auth-accept-for-json-and-sse-and-the-session-id-after-initialize`   | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.mcp-client-call-tool-throws-on-a-json-rpc-error`                                                      | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.mcp-client-call-tool-throws-on-http-error-and-retries-the-handshake-next-time`                        | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.mcp-client-call-tool-throws-on-network-failure`                                                       | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.mcp-client-call-tool-throws-when-the-tool-result-has-is-error`                                        | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.mcp-client-call-tool-wraps-non-error-throws`                                                          | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.mcp-client-parse-sse-messages-joins-multi-line-data-and-skips-non-json-events`                        | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.mcp-client-timeouts-times-out-while-the-tool-is-still-running-after-the-headers-arrived`              | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.mcp-client-timeouts-waits-for-a-slow-tool-within-a-longer-budget`                                     | `tests`    | inbound   |
| intra-layer | `application.applicationcomponent.dashboard-server`                                                                           | `composes` | inbound   |
| intra-layer | `application.applicationcomponent.dashboard-server`                                                                           | `uses`     | inbound   |
| intra-layer | `application.applicationcomponent.homelab-data-mcp`                                                                           | `uses`     | outbound  |

### Metricbeat client {#metricbeat-client}

**ID**: `application.applicationcomponent.metricbeat-client`

**Type**: `applicationcomponent`

Queries Metricbeat data in Elasticsearch: CPU, memory, disk histories, host snapshot (last seen, memory, LAN IP, OS), interface rates, filesystem capacity, load.

#### Attributes

| Name | Value    |
| ---- | -------- |
| type | internal |

#### Relationships

| Type        | Related Element                                                                                                                     | Predicate  | Direction |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------- | ---------- | --------- |
| inter-layer | `data-store.collection.metricbeat`                                                                                                  | `accesses` | outbound  |
| inter-layer | `testing.testcasesketch.metricbeat-client-get-cpu-history-keeps-empty-buckets-as-null-so-callers-can-tell-no-data-from-0`           | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.metricbeat-client-get-cpu-history-queries-metricbeat-index-with-cpu-metricset`                              | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.metricbeat-client-get-cpu-history-returns-percentage-array-from-norm-pct-values`                            | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.metricbeat-client-get-cpu-history-sends-basic-auth-header`                                                  | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.metricbeat-client-get-cpu-history-throws-on-http-error`                                                     | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.metricbeat-client-get-disk-history-queries-with-filesystem-metricset-and-mount-point-filter`                | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.metricbeat-client-get-host-snapshot-returns-null-for-a-host-that-has-never-reported`                        | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.metricbeat-client-get-host-snapshot-returns-the-newest-sample-with-memory-lan-ip-and-a-short-os-name`       | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.metricbeat-client-get-interface-rates-turns-counter-deltas-into-mbps-and-leaves-out-loopback-veth-fdcff2a3` | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.metricbeat-client-get-load-average-returns-formatted-load-string-from-latest-doc`                           | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.metricbeat-client-get-load-average-throws-when-no-data-returned`                                            | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.metricbeat-client-get-memory-history-queries-with-memory-metricset-and-correct-field`                       | `tests`    | inbound   |
| intra-layer | `application.applicationcomponent.dashboard-server`                                                                                 | `composes` | inbound   |
| intra-layer | `application.applicationcomponent.dashboard-server`                                                                                 | `uses`     | inbound   |

### buildApplications {#buildapplications}

**ID**: `application.applicationfunction.build-applications`

**Type**: `applicationfunction`

Builds the applications from the edge manifest: every hostname (Caddy vhosts, tunnel routes) and every declared application, merged by service, resolving each to its host and serving container; a declared application no hostname reaches is reached on the LAN at its host's address. A Compose project that serves only that application contributes its other containers too.

#### Relationships

| Type        | Related Element                                                                                                                    | Predicate     | Direction |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------- | ------------- | --------- |
| inter-layer | `data-model.objectschema.application`                                                                                              | `accesses`    | outbound  |
| inter-layer | `data-model.objectschema.applications-data`                                                                                        | `accesses`    | outbound  |
| inter-layer | `data-model.objectschema.docker-data`                                                                                              | `accesses`    | outbound  |
| inter-layer | `data-model.objectschema.edge-manifest`                                                                                            | `accesses`    | outbound  |
| inter-layer | `data-model.objectschema.lab-data`                                                                                                 | `accesses`    | outbound  |
| inter-layer | `testing.testcasesketch.build-applications-falls-back-to-the-host-when-no-container-serves-it`                                     | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.build-applications-has-no-applications-without-a-manifest`                                                 | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.build-applications-lists-every-hostname-once-by-name`                                                      | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.build-applications-maps-an-application-to-its-serving-container-and-alone-in-its-project-its-e11fae92`     | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.build-applications-reaches-a-declared-application-without-a-hostname-on-the-lan-with-its-compose-ce6515b1` | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.build-applications-says-how-each-is-reached`                                                               | `tests`       | inbound   |
| intra-layer | `application.applicationcomponent.dashboard-server`                                                                                | `assigned-to` | inbound   |
| intra-layer | `application.applicationfunction.transform-metrics`                                                                                | `depends-on`  | outbound  |
| intra-layer | `application.applicationservice.applications-service`                                                                              | `realizes`    | outbound  |
| intra-layer | `application.applicationfunction.build-topology`                                                                                   | `depends-on`  | inbound   |

### buildTopology {#buildtopology}

**ID**: `application.applicationfunction.build-topology`

**Type**: `applicationfunction`

Builds the topology model's nodes and edges on eight layers from the edge manifest and live data: each host runs its applications (buildApplications), proxied by Caddy or the tunnel connector, and each application contains its containers; a container that belongs to no application is run straight off its host.

#### Relationships

| Type        | Related Element                                                                                                                      | Predicate     | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------ | ------------- | --------- |
| inter-layer | `data-model.objectschema.container`                                                                                                  | `accesses`    | outbound  |
| inter-layer | `data-model.objectschema.docker-data`                                                                                                | `accesses`    | outbound  |
| inter-layer | `data-model.objectschema.edge-manifest`                                                                                              | `accesses`    | outbound  |
| inter-layer | `data-model.objectschema.lab-data`                                                                                                   | `accesses`    | outbound  |
| inter-layer | `data-model.objectschema.topology-data`                                                                                              | `accesses`    | outbound  |
| inter-layer | `data-model.objectschema.topology-edge`                                                                                              | `accesses`    | outbound  |
| inter-layer | `data-model.objectschema.topology-node`                                                                                              | `accesses`    | outbound  |
| inter-layer | `testing.testcasesketch.build-topology-carries-the-wan-from-the-internet-to-the-gateway-with-its-throughput`                         | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.build-topology-draws-each-host-nic-off-the-gateway-and-the-tailnet-interface-off-tailscale`                  | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.build-topology-puts-each-application-on-its-own-lane-proxied-by-caddy-and-served-by-its-containers-e986dd90` | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.build-topology-puts-every-node-on-a-layer-and-every-edge-between-known-nodes`                                | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.build-topology-routes-the-cloudflare-tunnel-through-its-connector-to-the-mcp-servers`                        | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.build-topology-runs-a-lan-only-application-on-its-host-with-no-proxy-in-front`                               | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.build-topology-shows-what-each-host-reaches-outside-the-homelab`                                             | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.build-topology-still-draws-the-live-parts-without-a-manifest`                                                | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.build-topology-takes-app-health-from-docker-and-host-status-from-metrics`                                    | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.container-for-matches-by-name-by-compose-prefix-and-through-the-alias-table`                                 | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.drawn-interfaces-keeps-busy-nics-and-the-tailnet-interface-and-drops-docker-bridges`                         | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.drawn-interfaces-keeps-the-busiest-nic-when-every-nic-is-idle`                                               | `tests`       | inbound   |
| intra-layer | `application.applicationcomponent.dashboard-server`                                                                                  | `assigned-to` | inbound   |
| intra-layer | `application.applicationfunction.build-applications`                                                                                 | `depends-on`  | outbound  |
| intra-layer | `application.applicationfunction.transform-metrics`                                                                                  | `depends-on`  | outbound  |
| intra-layer | `application.applicationservice.topology-service`                                                                                    | `realizes`    | outbound  |

### fetchJSON {#fetchjson}

**ID**: `application.applicationfunction.fetch-json`

**Type**: `applicationfunction`

Fetches an /api endpoint and reads its degraded list and source.

#### Relationships

| Type        | Related Element                                                                                                          | Predicate     | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------ | ------------- | --------- |
| inter-layer | `testing.testcasesketch.use-api-fetch-json-degraded-data-handling-handles-empty-degraded-array`                          | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.use-api-fetch-json-degraded-data-handling-includes-degraded-array-from-206-response`             | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.use-api-fetch-json-degraded-data-handling-preserves-multiple-degraded-sources`                   | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.use-api-fetch-json-degraded-data-handling-sets-degraded-to-undefined-for-200-response`           | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.use-api-fetch-json-edge-cases-handles-large-json-responses`                                      | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.use-api-fetch-json-edge-cases-handles-response-with-boolean-value`                               | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.use-api-fetch-json-edge-cases-handles-response-with-null-data`                                   | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.use-api-fetch-json-edge-cases-handles-response-with-numeric-value`                               | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.use-api-fetch-json-edge-cases-throws-error-when-200-response-has-invalid-json-body`              | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.use-api-fetch-json-edge-cases-throws-error-when-206-response-has-invalid-json-body`              | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.use-api-fetch-json-error-responses-does-not-throw-for-206-status-partial-content`                | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.use-api-fetch-json-error-responses-extracts-json-error-message-and-preserves-status-code`        | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.use-api-fetch-json-error-responses-extracts-plain-text-error-message-and-preserves-status-code`  | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.use-api-fetch-json-error-responses-falls-back-to-default-message-when-error-body-parsing-fails`  | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.use-api-fetch-json-error-responses-throws-error-for-401-response`                                | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.use-api-fetch-json-error-responses-throws-error-for-404-response`                                | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.use-api-fetch-json-error-responses-throws-error-for-500-response`                                | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.use-api-fetch-json-error-responses-throws-error-when-fetch-itself-fails`                         | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.use-api-fetch-json-error-responses-throws-error-with-status-code-for-various-http-errors`        | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.use-api-fetch-json-error-responses-truncates-long-plain-text-error-messages-to-100-characters`   | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.use-api-fetch-json-successful-responses-handles-206-partial-content-response-with-degraded-flag` | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.use-api-fetch-json-successful-responses-parses-json-response-correctly`                          | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.use-api-fetch-json-successful-responses-passes-url-to-fetch`                                     | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.use-api-fetch-json-successful-responses-returns-data-for-200-response`                           | `tests`       | inbound   |
| intra-layer | `application.applicationcomponent.dashboard-client`                                                                      | `assigned-to` | inbound   |

### getCachedData {#getcacheddata}

**ID**: `application.applicationfunction.get-cached-data`

**Type**: `applicationfunction`

Per-key TTL cache in front of every route.

#### Relationships

| Type        | Related Element                                                                               | Predicate     | Direction |
| ----------- | --------------------------------------------------------------------------------------------- | ------------- | --------- |
| inter-layer | `testing.testcasesketch.get-cached-data-calls-error-handler-on-generator-failure`             | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.get-cached-data-handles-missing-ttl-boundary-correctly`               | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.get-cached-data-handles-multiple-independent-cache-keys`              | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.get-cached-data-immediately-regenerates-data-exactly-at-ttl-boundary` | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.get-cached-data-prevents-stale-data-from-being-returned-after-miss`   | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.get-cached-data-regenerates-data-when-cache-expires`                  | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.get-cached-data-returns-cached-data-when-within-ttl`                  | `tests`       | inbound   |
| intra-layer | `application.applicationcomponent.dashboard-server`                                           | `assigned-to` | inbound   |

### loadManifest {#loadmanifest}

**ID**: `application.applicationfunction.load-manifest`

**Type**: `applicationfunction`

Reads the edge manifest at TOPOLOGY_MANIFEST on each topology rebuild.

#### Relationships

| Type        | Related Element                                       | Predicate     | Direction |
| ----------- | ----------------------------------------------------- | ------------- | --------- |
| inter-layer | `data-model.objectschema.edge-manifest`               | `accesses`    | outbound  |
| intra-layer | `application.applicationcomponent.dashboard-server`   | `assigned-to` | inbound   |
| intra-layer | `application.applicationservice.applications-service` | `realizes`    | outbound  |
| intra-layer | `application.applicationservice.topology-service`     | `realizes`    | outbound  |

### recordWanSample {#recordwansample}

**ID**: `application.applicationfunction.record-wan-sample`

**Type**: `applicationfunction`

Samples UDM WAN throughput every 10 s and keeps 30 minutes in memory, since the UDM keeps no history.

#### Relationships

| Type        | Related Element                                                                  | Predicate     | Direction |
| ----------- | -------------------------------------------------------------------------------- | ------------- | --------- |
| inter-layer | `testing.testcasesketch.wan-history-drops-samples-older-than-30-minutes`         | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.wan-history-keeps-samples-at-least-10-s-apart`           | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.wan-rates-converts-the-udm-wan-byte-rates-to-mbps`       | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.wan-rates-returns-null-without-a-wan-subsystem-or-rates` | `tests`       | inbound   |
| intra-layer | `application.applicationcomponent.dashboard-server`                              | `assigned-to` | inbound   |
| intra-layer | `application.applicationservice.status-service`                                  | `realizes`    | outbound  |
| intra-layer | `application.applicationfunction.transform-metrics`                              | `depends-on`  | inbound   |

### relationshipsOf {#relationshipsof}

**ID**: `application.applicationfunction.relationships-of`

**Type**: `applicationfunction`

Lists a topology node's connections in both directions for the inspector.

#### Relationships

| Type        | Related Element                                                                           | Predicate     | Direction |
| ----------- | ----------------------------------------------------------------------------------------- | ------------- | --------- |
| inter-layer | `testing.testcasesketch.relationships-of-lists-both-directions-with-a-readable-predicate` | `tests`       | inbound   |
| intra-layer | `application.applicationcomponent.dashboard-client`                                       | `assigned-to` | inbound   |

### toGraph {#tograph}

**ID**: `application.applicationfunction.to-graph`

**Type**: `applicationfunction`

Maps the topology model onto Heimdall GraphCanvas nodes and edges: layer attribute, health, edge width from throughput.

#### Relationships

| Type        | Related Element                                                                                                | Predicate     | Direction |
| ----------- | -------------------------------------------------------------------------------------------------------------- | ------------- | --------- |
| inter-layer | `testing.testcasesketch.edge-weight-scales-throughput-and-daily-volume-capped-at-full-width`                   | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.to-graph-puts-the-layer-and-status-on-node-attributes-and-the-kind-on-edge-attributes` | `tests`       | inbound   |
| intra-layer | `application.applicationcomponent.dashboard-client`                                                            | `assigned-to` | inbound   |

### toLanGraph {#tolangraph}

**ID**: `application.applicationfunction.to-lan-graph`

**Type**: `applicationfunction`

Client function that turns NETWORK_DATA into the LAN map's nodes and edges: structural edges UDM → network → client, where a Wi-Fi client's network is its SSID (essid) and a wired client's is the LAN; client weight from traffic; IPS edges from source to target.

#### Relationships

| Type        | Related Element                                                                                              | Predicate     | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------ | ------------- | --------- |
| inter-layer | `data-model.objectschema.network-data`                                                                       | `accesses`    | outbound  |
| inter-layer | `testing.testcasesketch.to-lan-graph-draws-a-detection-a-client-sent-from-the-client-to-the-outside-address` | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.to-lan-graph-draws-an-ips-detection-to-the-client-it-hit`                            | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.to-lan-graph-gives-each-wi-fi-network-ssid-its-own-body-whatever-the-lan-is-called`  | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.to-lan-graph-gives-every-node-and-edge-a-unique-id`                                  | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.to-lan-graph-groups-clients-by-network-under-the-udm-and-weights-them-by-traffic`    | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.to-lan-graph-keeps-the-layout-key-when-only-byte-counters-move-a-little`             | `tests`       | inbound   |
| intra-layer | `application.applicationcomponent.dashboard-client`                                                          | `assigned-to` | inbound   |
| intra-layer | `application.applicationservice.network-service`                                                             | `serves`      | inbound   |

### transformDockerData {#transformdockerdata}

**ID**: `application.applicationfunction.transform-docker-data`

**Type**: `applicationfunction`

Reads the Docker inventory through list_containers.

#### Relationships

| Type        | Related Element                                                                                                            | Predicate     | Direction |
| ----------- | -------------------------------------------------------------------------------------------------------------------------- | ------------- | --------- |
| inter-layer | `data-model.objectschema.docker-data`                                                                                      | `accesses`    | outbound  |
| inter-layer | `testing.testcasesketch.mcp-transformer-transform-docker-data-degrades-to-unavailable-when-the-mcp-tool-call-throws`       | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.mcp-transformer-transform-docker-data-returns-empty-hosts-when-the-tool-result-has-no-hosts-array` | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.mcp-transformer-transform-docker-data-returns-hosts-from-the-list-containers-mcp-tool`             | `tests`       | inbound   |
| intra-layer | `application.applicationcomponent.dashboard-server`                                                                        | `assigned-to` | inbound   |
| intra-layer | `application.applicationservice.docker-inventory-service`                                                                  | `realizes`    | outbound  |

### transformLogRecords {#transformlogrecords}

**ID**: `application.applicationfunction.transform-log-records`

**Type**: `applicationfunction`

Maps apm_query_logs records onto log entries.

#### Relationships

| Type        | Related Element                                                                                                                    | Predicate     | Direction |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------- | ------------- | --------- |
| inter-layer | `data-model.objectschema.logs-data`                                                                                                | `accesses`    | outbound  |
| inter-layer | `testing.testcasesketch.normalize-log-level-maps-s-to-s`                                                                           | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.normalize-log-level-treats-null-and-undefined-severity-as-info`                                            | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.parse-log-timestamp-parses-iso-8601-strings-to-epoch-ms`                                                   | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.parse-log-timestamp-returns-null-for-missing-or-unparsable-values`                                         | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.transform-log-records-accepts-a-bare-array`                                                                | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.transform-log-records-builds-ids-from-timestamp-and-service-when-there-is-no-trace`                        | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.transform-log-records-falls-back-to-now-only-when-the-timestamp-is-missing-or-unparsable`                  | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.transform-log-records-gives-distinct-ids-to-lines-that-share-a-trace-and-span`                             | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.transform-log-records-keeps-an-entry-id-stable-when-newer-lines-arrive-ahead-of-it`                        | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.transform-log-records-maps-apm-query-logs-records-to-log-entries`                                          | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.transform-log-records-returns-no-entries-for-an-empty-or-missing-result`                                   | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.transform-log-records-uses-a-non-sig-noz-fallback-for-op-when-service-is-missing-and-passes-null-47f46fca` | `tests`       | inbound   |
| intra-layer | `application.applicationcomponent.dashboard-server`                                                                                | `assigned-to` | inbound   |
| intra-layer | `application.applicationservice.logs-service`                                                                                      | `realizes`    | outbound  |

### transformMetrics {#transformmetrics}

**ID**: `application.applicationfunction.transform-metrics`

**Type**: `applicationfunction`

Builds the cluster payload: host metrics and offline state from Metricbeat, gateway and WAN from the UDM, container summaries and counts from Docker.

#### Relationships

| Type        | Related Element                                                                                                                   | Predicate     | Direction |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------- | ------------- | --------- |
| inter-layer | `data-model.objectschema.container`                                                                                               | `accesses`    | outbound  |
| inter-layer | `data-model.objectschema.container-summary`                                                                                       | `accesses`    | outbound  |
| inter-layer | `data-model.objectschema.docker-data`                                                                                             | `accesses`    | outbound  |
| inter-layer | `data-model.objectschema.lab-data`                                                                                                | `accesses`    | outbound  |
| inter-layer | `data-model.objectschema.server`                                                                                                  | `accesses`    | outbound  |
| inter-layer | `testing.testcasesketch.container-state-apps-from-docker-lists-every-container-as-an-application-on-its-host`                     | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.container-state-apps-from-docker-maps-docker-state-and-health-onto-application-state`                     | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.latest-fill-gaps-carries-values-across-empty-buckets-and-drops-leading-gaps`                              | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.latest-fill-gaps-takes-the-newest-bucket-that-has-data`                                                   | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.transform-metrics-counts-running-containers-per-host-and-lists-apps-from-docker`                          | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.transform-metrics-fills-current-values-memory-disk-and-nic-throughput-for-a-live-host`                    | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.transform-metrics-marks-docker-degraded-when-the-inventory-is-unavailable`                                | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.transform-metrics-marks-metricbeat-degraded-when-a-host-query-fails`                                      | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.transform-metrics-marks-the-udm-degraded-when-its-tools-fail`                                             | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.transform-metrics-reads-the-wan-link-speedtest-and-gateway-from-the-udm`                                  | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.transform-metrics-reports-nothing-degraded-when-every-source-answers`                                     | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.transform-metrics-reports-the-shortest-uptime-among-online-hosts`                                         | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.transform-metrics-shows-a-host-whose-last-metricbeat-sample-is-stale-as-offline-with-no-current-d46a301c` | `tests`       | inbound   |
| intra-layer | `application.applicationcomponent.dashboard-server`                                                                               | `assigned-to` | inbound   |
| intra-layer | `application.applicationfunction.build-applications`                                                                              | `depends-on`  | inbound   |
| intra-layer | `application.applicationfunction.build-topology`                                                                                  | `depends-on`  | inbound   |
| intra-layer | `application.applicationfunction.record-wan-sample`                                                                               | `depends-on`  | outbound  |
| intra-layer | `application.applicationservice.cluster-service`                                                                                  | `realizes`    | outbound  |

### transformNetworkData {#transformnetworkdata}

**ID**: `application.applicationfunction.transform-network-data`

**Type**: `applicationfunction`

Builds the network payload from the UDM tools' real output: subsystems, gateway CPU and memory (from the WAN subsystem), clients with their network and AP, IPS detections and network events.

#### Relationships

| Type        | Related Element                                                                                                             | Predicate     | Direction |
| ----------- | --------------------------------------------------------------------------------------------------------------------------- | ------------- | --------- |
| inter-layer | `data-model.objectschema.network-data`                                                                                      | `accesses`    | outbound  |
| inter-layer | `testing.testcasesketch.to-iso-gives-an-empty-string-for-a-missing-or-unreadable-time`                                      | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.to-iso-reads-epoch-milliseconds-epoch-seconds-and-iso-strings`                                      | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.transform-network-data-builds-subsystems-in-canonical-order-wan-wlan-lan-vpn-www`                   | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.transform-network-data-counts-total-wired-and-wireless-clients`                                     | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.transform-network-data-degrades-udm-health-independently-when-health-call-fails`                    | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.transform-network-data-degrades-udm-ips-gracefully-when-the-ips-call-fails`                         | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.transform-network-data-extracts-gateway-cpu-and-mem-from-the-wan-subsystems-gw-system-stats`        | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.transform-network-data-lists-every-client-busiest-first-with-its-network-and-ap`                    | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.transform-network-data-maps-lan-subsystem-with-error-status-and-disconnected-switches`              | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.transform-network-data-maps-vpn-active-and-total-peer-counts`                                       | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.transform-network-data-maps-wan-subsystem-latency-and-client-count`                                 | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.transform-network-data-maps-wlan-subsystem-with-error-status-and-disconnected-count`                | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.transform-network-data-maps-www-latency`                                                            | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.transform-network-data-reads-ips-detections-as-the-tool-returns-them`                               | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.transform-network-data-reads-network-events-as-the-tool-returns-them`                               | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.transform-network-data-reads-null-fields-the-tools-return-for-wired-and-ip-less-clients-and-events` | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.transform-network-data-returns-empty-ips-events-and-events-arrays-when-both-fail`                   | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.transform-network-data-returns-no-degraded-sources-when-all-calls-succeed`                          | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.transform-network-data-sorts-top-talkers-by-total-bytes-descending`                                 | `tests`       | inbound   |
| intra-layer | `application.applicationcomponent.dashboard-server`                                                                         | `assigned-to` | inbound   |
| intra-layer | `application.applicationservice.network-service`                                                                            | `realizes`    | outbound  |

### useApplications {#useapplications}

**ID**: `application.applicationfunction.use-applications`

**Type**: `applicationfunction`

React Query hook polling the Applications service.

#### Relationships

| Type        | Related Element                                       | Predicate     | Direction |
| ----------- | ----------------------------------------------------- | ------------- | --------- |
| intra-layer | `application.applicationcomponent.dashboard-client`   | `assigned-to` | inbound   |
| intra-layer | `application.applicationservice.applications-service` | `serves`      | inbound   |

### useCluster {#usecluster}

**ID**: `application.applicationfunction.use-cluster`

**Type**: `applicationfunction`

React Query hook polling the Cluster service.

#### Relationships

| Type        | Related Element                                     | Predicate     | Direction |
| ----------- | --------------------------------------------------- | ------------- | --------- |
| intra-layer | `application.applicationcomponent.dashboard-client` | `assigned-to` | inbound   |
| intra-layer | `application.applicationservice.cluster-service`    | `serves`      | inbound   |

### useDocker {#usedocker}

**ID**: `application.applicationfunction.use-docker`

**Type**: `applicationfunction`

React Query hook polling the Docker inventory service.

#### Relationships

| Type        | Related Element                                           | Predicate     | Direction |
| ----------- | --------------------------------------------------------- | ------------- | --------- |
| intra-layer | `application.applicationcomponent.dashboard-client`       | `assigned-to` | inbound   |
| intra-layer | `application.applicationservice.docker-inventory-service` | `serves`      | inbound   |

### useLogs {#uselogs}

**ID**: `application.applicationfunction.use-logs`

**Type**: `applicationfunction`

React Query hook polling the Logs service.

#### Relationships

| Type        | Related Element                                                                                               | Predicate     | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------- | ------------- | --------- |
| inter-layer | `testing.testcasesketch.use-api-react-query-hooks-use-logs-hook-returns-entries-and-the-elasticsearch-source` | `tests`       | inbound   |
| intra-layer | `application.applicationcomponent.dashboard-client`                                                           | `assigned-to` | inbound   |
| intra-layer | `application.applicationservice.logs-service`                                                                 | `serves`      | inbound   |

### useNetwork {#usenetwork}

**ID**: `application.applicationfunction.use-network`

**Type**: `applicationfunction`

React Query hook polling the Network service.

#### Relationships

| Type        | Related Element                                     | Predicate     | Direction |
| ----------- | --------------------------------------------------- | ------------- | --------- |
| intra-layer | `application.applicationcomponent.dashboard-client` | `assigned-to` | inbound   |
| intra-layer | `application.applicationservice.network-service`    | `serves`      | inbound   |

### useStatus {#usestatus}

**ID**: `application.applicationfunction.use-status`

**Type**: `applicationfunction`

React Query hook polling the Status service.

#### Relationships

| Type        | Related Element                                     | Predicate     | Direction |
| ----------- | --------------------------------------------------- | ------------- | --------- |
| intra-layer | `application.applicationcomponent.dashboard-client` | `assigned-to` | inbound   |
| intra-layer | `application.applicationservice.status-service`     | `serves`      | inbound   |

### useStorage {#usestorage}

**ID**: `application.applicationfunction.use-storage`

**Type**: `applicationfunction`

React Query hook polling the Storage service.

#### Relationships

| Type        | Related Element                                     | Predicate     | Direction |
| ----------- | --------------------------------------------------- | ------------- | --------- |
| intra-layer | `application.applicationcomponent.dashboard-client` | `assigned-to` | inbound   |
| intra-layer | `application.applicationservice.storage-service`    | `serves`      | inbound   |

### useTopology {#usetopology}

**ID**: `application.applicationfunction.use-topology`

**Type**: `applicationfunction`

React Query hook polling the Topology service.

#### Relationships

| Type        | Related Element                                     | Predicate     | Direction |
| ----------- | --------------------------------------------------- | ------------- | --------- |
| intra-layer | `application.applicationcomponent.dashboard-client` | `assigned-to` | inbound   |
| intra-layer | `application.applicationservice.topology-service`   | `serves`      | inbound   |

### Applications service {#applications-service}

**ID**: `application.applicationservice.applications-service`

**Type**: `applicationservice`

The applications people use, declared in the edge manifest or reached at a hostname (LAN-only ones at their host's address), with the host and containers that run each and their health.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                      | Predicate    | Direction |
| ----------- | ---------------------------------------------------- | ------------ | --------- |
| inter-layer | `api.operation.get-api-applications`                 | `references` | inbound   |
| inter-layer | `motivation.goal.see-homelab-health-from-real-data`  | `realizes`   | outbound  |
| inter-layer | `ux.view.applications-view`                          | `serves`     | outbound  |
| inter-layer | `ux.view.overview-view`                              | `serves`     | outbound  |
| intra-layer | `application.applicationfunction.build-applications` | `realizes`   | inbound   |
| intra-layer | `application.applicationfunction.load-manifest`      | `realizes`   | inbound   |
| intra-layer | `application.applicationfunction.use-applications`   | `serves`     | outbound  |

### Cluster service {#cluster-service}

**ID**: `application.applicationservice.cluster-service`

**Type**: `applicationservice`

Hosts, gateway, WAN, apps and cluster summary.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                     | Predicate    | Direction |
| ----------- | --------------------------------------------------- | ------------ | --------- |
| inter-layer | `api.operation.get-api-cluster`                     | `references` | inbound   |
| inter-layer | `motivation.goal.see-homelab-health-from-real-data` | `realizes`   | outbound  |
| inter-layer | `ux.view.configuration-view`                        | `serves`     | outbound  |
| inter-layer | `ux.view.containers-view`                           | `serves`     | outbound  |
| inter-layer | `ux.view.logs-view`                                 | `serves`     | outbound  |
| inter-layer | `ux.view.network-view`                              | `serves`     | outbound  |
| inter-layer | `ux.view.overview-view`                             | `serves`     | outbound  |
| inter-layer | `ux.view.servers-view`                              | `serves`     | outbound  |
| inter-layer | `ux.view.storage-view`                              | `serves`     | outbound  |
| inter-layer | `ux.view.topology-view`                             | `serves`     | outbound  |
| intra-layer | `application.applicationfunction.transform-metrics` | `realizes`   | inbound   |
| intra-layer | `application.applicationfunction.use-cluster`       | `serves`     | outbound  |

### Docker inventory service {#docker-inventory-service}

**ID**: `application.applicationservice.docker-inventory-service`

**Type**: `applicationservice`

Containers, networks and volumes per host.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                         | Predicate    | Direction |
| ----------- | ------------------------------------------------------- | ------------ | --------- |
| inter-layer | `api.operation.get-api-docker`                          | `references` | inbound   |
| inter-layer | `motivation.goal.see-homelab-health-from-real-data`     | `realizes`   | outbound  |
| inter-layer | `ux.view.containers-view`                               | `serves`     | outbound  |
| inter-layer | `ux.view.network-view`                                  | `serves`     | outbound  |
| inter-layer | `ux.view.storage-view`                                  | `serves`     | outbound  |
| intra-layer | `application.applicationfunction.transform-docker-data` | `realizes`   | inbound   |
| intra-layer | `application.applicationfunction.use-docker`            | `serves`     | outbound  |

### Logs service {#logs-service}

**ID**: `application.applicationservice.logs-service`

**Type**: `applicationservice`

The last hour of OpenTelemetry logs.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                         | Predicate    | Direction |
| ----------- | ------------------------------------------------------- | ------------ | --------- |
| inter-layer | `api.operation.get-api-logs`                            | `references` | inbound   |
| inter-layer | `motivation.goal.see-homelab-health-from-real-data`     | `realizes`   | outbound  |
| inter-layer | `ux.view.logs-view`                                     | `serves`     | outbound  |
| intra-layer | `application.applicationfunction.transform-log-records` | `realizes`   | inbound   |
| intra-layer | `application.applicationfunction.use-logs`              | `serves`     | outbound  |

### Network service {#network-service}

**ID**: `application.applicationservice.network-service`

**Type**: `applicationservice`

UDM subsystems, clients, IPS and network events. No view reads it today: useNetwork is defined but unused, and the Network view reads /api/cluster and /api/docker.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                          | Predicate    | Direction |
| ----------- | -------------------------------------------------------- | ------------ | --------- |
| inter-layer | `api.operation.get-api-network`                          | `references` | inbound   |
| inter-layer | `motivation.goal.see-homelab-health-from-real-data`      | `realizes`   | outbound  |
| inter-layer | `ux.view.network-view`                                   | `serves`     | outbound  |
| intra-layer | `application.applicationfunction.transform-network-data` | `realizes`   | inbound   |
| intra-layer | `application.applicationfunction.to-lan-graph`           | `serves`     | outbound  |
| intra-layer | `application.applicationfunction.use-network`            | `serves`     | outbound  |

### Status service {#status-service}

**ID**: `application.applicationservice.status-service`

**Type**: `applicationservice`

Statusbar numbers: WAN rates from the UDM (recording WAN samples), ping and cluster CPU. Read by the app shell's statusbar.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                     | Predicate    | Direction |
| ----------- | --------------------------------------------------- | ------------ | --------- |
| inter-layer | `api.operation.get-api-status`                      | `references` | inbound   |
| inter-layer | `motivation.goal.see-homelab-health-from-real-data` | `realizes`   | outbound  |
| intra-layer | `application.applicationfunction.record-wan-sample` | `realizes`   | inbound   |
| intra-layer | `application.applicationfunction.use-status`        | `serves`     | outbound  |

### Storage service {#storage-service}

**ID**: `application.applicationservice.storage-service`

**Type**: `applicationservice`

Root filesystem capacity per host.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                     | Predicate    | Direction |
| ----------- | --------------------------------------------------- | ------------ | --------- |
| inter-layer | `api.operation.get-api-storage`                     | `references` | inbound   |
| inter-layer | `data-model.objectschema.storage-data`              | `accesses`   | outbound  |
| inter-layer | `motivation.goal.see-homelab-health-from-real-data` | `realizes`   | outbound  |
| inter-layer | `ux.view.storage-view`                              | `serves`     | outbound  |
| intra-layer | `application.applicationfunction.use-storage`       | `serves`     | outbound  |

### Topology service {#topology-service}

**ID**: `application.applicationservice.topology-service`

**Type**: `applicationservice`

The topology model: nodes, edges, health and traffic.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                     | Predicate    | Direction |
| ----------- | --------------------------------------------------- | ------------ | --------- |
| inter-layer | `api.operation.get-api-topology`                    | `references` | inbound   |
| inter-layer | `motivation.goal.see-homelab-health-from-real-data` | `realizes`   | outbound  |
| inter-layer | `ux.view.topology-view`                             | `serves`     | outbound  |
| intra-layer | `application.applicationfunction.build-topology`    | `realizes`   | inbound   |
| intra-layer | `application.applicationfunction.load-manifest`     | `realizes`   | inbound   |
| intra-layer | `application.applicationfunction.use-topology`      | `serves`     | outbound  |

---

Generated: 2026-12-03T15:06:30.126Z | Model Version: 0.1.0
