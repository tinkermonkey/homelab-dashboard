# Product

[← Back to README](../README.md)

Product features, capabilities, personas, and milestones.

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
| Inter-Layer Relationships | 18    |
| Inbound Relationships     | 9     |
| Outbound Relationships    | 9     |

**Cross-Layer References**:

- **Upstream layers**: [UX](./10-ux-layer-report.md)
- **Downstream layers**: [Motivation](./01-motivation-layer-report.md)

## Intra-Layer Relationships

```mermaid
flowchart LR
  subgraph product
    product_feature_applications_page["Applications page"]
    product_feature_configuration_page["Configuration page"]
    product_feature_containers_page["Containers page"]
    product_feature_logs_page["Logs page"]
    product_feature_network_page["Network page"]
    product_feature_overview_page["Overview page"]
    product_feature_servers_page["Servers page"]
    product_feature_storage_page["Storage page"]
    product_feature_topology_page["Topology page"]
    product_persona_homelab_operator["Homelab operator"]
    product_feature_applications_page -->|serves| product_persona_homelab_operator
    product_feature_configuration_page -->|serves| product_persona_homelab_operator
    product_feature_containers_page -->|serves| product_persona_homelab_operator
    product_feature_logs_page -->|serves| product_persona_homelab_operator
    product_feature_network_page -->|serves| product_persona_homelab_operator
    product_feature_overview_page -->|serves| product_persona_homelab_operator
    product_feature_servers_page -->|serves| product_persona_homelab_operator
    product_feature_storage_page -->|serves| product_persona_homelab_operator
    product_feature_topology_page -->|serves| product_persona_homelab_operator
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
  product --> motivation
  ux --> product
  class product current
```

## Inter-Layer Relationships Table

| Relationship ID                                    | Source Node                          | Dest Node                                                    | Dest Layer   | Predicate   | Cardinality  | Strength |
| -------------------------------------------------- | ------------------------------------ | ------------------------------------------------------------ | ------------ | ----------- | ------------ | -------- |
| `product.feature.satisfies.motivation.requirement` | `product.feature.applications-page`  | `motivation.requirement.show-only-fields-with-a-real-source` | `motivation` | `satisfies` | many-to-many | medium   |
| `product.feature.satisfies.motivation.requirement` | `product.feature.configuration-page` | `motivation.requirement.show-only-fields-with-a-real-source` | `motivation` | `satisfies` | many-to-many | medium   |
| `product.feature.satisfies.motivation.requirement` | `product.feature.containers-page`    | `motivation.requirement.show-only-fields-with-a-real-source` | `motivation` | `satisfies` | many-to-many | medium   |
| `product.feature.satisfies.motivation.requirement` | `product.feature.logs-page`          | `motivation.requirement.show-only-fields-with-a-real-source` | `motivation` | `satisfies` | many-to-many | medium   |
| `product.feature.satisfies.motivation.requirement` | `product.feature.network-page`       | `motivation.requirement.show-only-fields-with-a-real-source` | `motivation` | `satisfies` | many-to-many | medium   |
| `product.feature.satisfies.motivation.requirement` | `product.feature.overview-page`      | `motivation.requirement.show-only-fields-with-a-real-source` | `motivation` | `satisfies` | many-to-many | medium   |
| `product.feature.satisfies.motivation.requirement` | `product.feature.servers-page`       | `motivation.requirement.show-only-fields-with-a-real-source` | `motivation` | `satisfies` | many-to-many | medium   |
| `product.feature.satisfies.motivation.requirement` | `product.feature.storage-page`       | `motivation.requirement.show-only-fields-with-a-real-source` | `motivation` | `satisfies` | many-to-many | medium   |
| `product.feature.satisfies.motivation.requirement` | `product.feature.topology-page`      | `motivation.requirement.show-only-fields-with-a-real-source` | `motivation` | `satisfies` | many-to-many | medium   |
| `ux.view.realizes.product.feature`                 | `ux.view.applications-view`          | `product.feature.applications-page`                          | `product`    | `realizes`  | many-to-many | medium   |
| `ux.view.realizes.product.feature`                 | `ux.view.configuration-view`         | `product.feature.configuration-page`                         | `product`    | `realizes`  | many-to-many | medium   |
| `ux.view.realizes.product.feature`                 | `ux.view.containers-view`            | `product.feature.containers-page`                            | `product`    | `realizes`  | many-to-many | medium   |
| `ux.view.realizes.product.feature`                 | `ux.view.logs-view`                  | `product.feature.logs-page`                                  | `product`    | `realizes`  | many-to-many | medium   |
| `ux.view.realizes.product.feature`                 | `ux.view.network-view`               | `product.feature.network-page`                               | `product`    | `realizes`  | many-to-many | medium   |
| `ux.view.realizes.product.feature`                 | `ux.view.overview-view`              | `product.feature.overview-page`                              | `product`    | `realizes`  | many-to-many | medium   |
| `ux.view.realizes.product.feature`                 | `ux.view.servers-view`               | `product.feature.servers-page`                               | `product`    | `realizes`  | many-to-many | medium   |
| `ux.view.realizes.product.feature`                 | `ux.view.storage-view`               | `product.feature.storage-page`                               | `product`    | `realizes`  | many-to-many | medium   |
| `ux.view.realizes.product.feature`                 | `ux.view.topology-view`              | `product.feature.topology-page`                              | `product`    | `realizes`  | many-to-many | medium   |

## Element Reference

### Applications page {#applications-page}

**ID**: `product.feature.applications-page`

**Type**: `feature`

The homelab's applications: the services it declares as applications and every hostname it serves, LAN-only ones included, with how each is reached, the host and containers that run it, and their health (#104).

#### Attributes

| Name     | Value     |
| -------- | --------- |
| priority | high      |
| status   | delivered |

#### Relationships

| Type        | Related Element                                              | Predicate   | Direction |
| ----------- | ------------------------------------------------------------ | ----------- | --------- |
| inter-layer | `motivation.requirement.show-only-fields-with-a-real-source` | `satisfies` | outbound  |
| inter-layer | `ux.view.applications-view`                                  | `realizes`  | inbound   |
| intra-layer | `product.persona.homelab-operator`                           | `serves`    | outbound  |

### Configuration page {#configuration-page}

**ID**: `product.feature.configuration-page`

**Type**: `feature`

Display preferences saved to the browser.

#### Attributes

| Name     | Value     |
| -------- | --------- |
| priority | high      |
| status   | delivered |

#### Relationships

| Type        | Related Element                                              | Predicate   | Direction |
| ----------- | ------------------------------------------------------------ | ----------- | --------- |
| inter-layer | `motivation.requirement.show-only-fields-with-a-real-source` | `satisfies` | outbound  |
| inter-layer | `ux.view.configuration-view`                                 | `realizes`  | inbound   |
| intra-layer | `product.persona.homelab-operator`                           | `serves`    | outbound  |

### Containers page {#containers-page}

**ID**: `product.feature.containers-page`

**Type**: `feature`

Docker inventory per host: containers, networks, volumes.

#### Attributes

| Name     | Value     |
| -------- | --------- |
| priority | high      |
| status   | delivered |

#### Relationships

| Type        | Related Element                                              | Predicate   | Direction |
| ----------- | ------------------------------------------------------------ | ----------- | --------- |
| inter-layer | `motivation.requirement.show-only-fields-with-a-real-source` | `satisfies` | outbound  |
| inter-layer | `ux.view.containers-view`                                    | `realizes`  | inbound   |
| intra-layer | `product.persona.homelab-operator`                           | `serves`    | outbound  |

### Logs page {#logs-page}

**ID**: `product.feature.logs-page`

**Type**: `feature`

OpenTelemetry log stream from Elasticsearch.

#### Attributes

| Name     | Value     |
| -------- | --------- |
| priority | high      |
| status   | delivered |

#### Relationships

| Type        | Related Element                                              | Predicate   | Direction |
| ----------- | ------------------------------------------------------------ | ----------- | --------- |
| inter-layer | `motivation.requirement.show-only-fields-with-a-real-source` | `satisfies` | outbound  |
| inter-layer | `ux.view.logs-view`                                          | `realizes`  | inbound   |
| intra-layer | `product.persona.homelab-operator`                           | `serves`    | outbound  |

### Network page {#network-page}

**ID**: `product.feature.network-page`

**Type**: `feature`

WAN link and speedtest from the UDM, the LAN's clients and security events, published services.

#### Attributes

| Name     | Value     |
| -------- | --------- |
| priority | high      |
| status   | delivered |

#### Relationships

| Type        | Related Element                                              | Predicate   | Direction |
| ----------- | ------------------------------------------------------------ | ----------- | --------- |
| inter-layer | `motivation.requirement.show-only-fields-with-a-real-source` | `satisfies` | outbound  |
| inter-layer | `ux.view.network-view`                                       | `realizes`  | inbound   |
| intra-layer | `product.persona.homelab-operator`                           | `serves`    | outbound  |

### Overview page {#overview-page}

**ID**: `product.feature.overview-page`

**Type**: `feature`

Host cards, WAN, cluster summary and applications.

#### Attributes

| Name     | Value     |
| -------- | --------- |
| priority | high      |
| status   | delivered |

#### Relationships

| Type        | Related Element                                              | Predicate   | Direction |
| ----------- | ------------------------------------------------------------ | ----------- | --------- |
| inter-layer | `motivation.requirement.show-only-fields-with-a-real-source` | `satisfies` | outbound  |
| inter-layer | `ux.view.overview-view`                                      | `realizes`  | inbound   |
| intra-layer | `product.persona.homelab-operator`                           | `serves`    | outbound  |

### Servers page {#servers-page}

**ID**: `product.feature.servers-page`

**Type**: `feature`

Host table with CPU, memory, disk, OS, offline state.

#### Attributes

| Name     | Value     |
| -------- | --------- |
| priority | high      |
| status   | delivered |

#### Relationships

| Type        | Related Element                                              | Predicate   | Direction |
| ----------- | ------------------------------------------------------------ | ----------- | --------- |
| inter-layer | `motivation.requirement.show-only-fields-with-a-real-source` | `satisfies` | outbound  |
| inter-layer | `ux.view.servers-view`                                       | `realizes`  | inbound   |
| intra-layer | `product.persona.homelab-operator`                           | `serves`    | outbound  |

### Storage page {#storage-page}

**ID**: `product.feature.storage-page`

**Type**: `feature`

Root filesystem capacity per host and Docker volumes.

#### Attributes

| Name     | Value     |
| -------- | --------- |
| priority | high      |
| status   | delivered |

#### Relationships

| Type        | Related Element                                              | Predicate   | Direction |
| ----------- | ------------------------------------------------------------ | ----------- | --------- |
| inter-layer | `motivation.requirement.show-only-fields-with-a-real-source` | `satisfies` | outbound  |
| inter-layer | `ux.view.storage-view`                                       | `realizes`  | inbound   |
| intra-layer | `product.persona.homelab-operator`                           | `serves`    | outbound  |

### Topology page {#topology-page}

**ID**: `product.feature.topology-page`

**Type**: `feature`

Layer-lanes graph from the internet through the edge, gateway, interfaces and hosts to apps and what they reach.

#### Attributes

| Name     | Value     |
| -------- | --------- |
| priority | high      |
| status   | delivered |

#### Relationships

| Type        | Related Element                                              | Predicate   | Direction |
| ----------- | ------------------------------------------------------------ | ----------- | --------- |
| inter-layer | `motivation.requirement.show-only-fields-with-a-real-source` | `satisfies` | outbound  |
| inter-layer | `ux.view.topology-view`                                      | `realizes`  | inbound   |
| intra-layer | `product.persona.homelab-operator`                           | `serves`    | outbound  |

### Homelab operator {#homelab-operator}

**ID**: `product.persona.homelab-operator`

**Type**: `persona`

The person who runs the homelab and checks its health, network and apps.

#### Attributes

| Name        | Value   |
| ----------- | ------- |
| category    | primary |
| proficiency | expert  |

#### Relationships

| Type        | Related Element                      | Predicate | Direction |
| ----------- | ------------------------------------ | --------- | --------- |
| intra-layer | `product.feature.applications-page`  | `serves`  | inbound   |
| intra-layer | `product.feature.configuration-page` | `serves`  | inbound   |
| intra-layer | `product.feature.containers-page`    | `serves`  | inbound   |
| intra-layer | `product.feature.logs-page`          | `serves`  | inbound   |
| intra-layer | `product.feature.network-page`       | `serves`  | inbound   |
| intra-layer | `product.feature.overview-page`      | `serves`  | inbound   |
| intra-layer | `product.feature.servers-page`       | `serves`  | inbound   |
| intra-layer | `product.feature.storage-page`       | `serves`  | inbound   |
| intra-layer | `product.feature.topology-page`      | `serves`  | inbound   |

---

Generated: 2026-12-03T15:06:30.126Z | Model Version: 0.1.0
