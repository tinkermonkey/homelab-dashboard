# Data Store

[← Back to README](../README.md)

Databases, data stores, and persistence mechanisms.

## Report Index

- [Layer Introduction](#layer-introduction)
- [Intra-Layer Relationships](#intra-layer-relationships)
- [Inter-Layer Dependencies](#inter-layer-dependencies)
- [Inter-Layer Relationships Table](#inter-layer-relationships-table)
- [Element Reference](#element-reference)

## Layer Introduction

| Metric                    | Count |
| ------------------------- | ----- |
| Elements                  | 3     |
| Intra-Layer Relationships | 2     |
| Inter-Layer Relationships | 2     |
| Inbound Relationships     | 2     |
| Outbound Relationships    | 0     |

**Cross-Layer References**:

- **Upstream layers**: [Application](./05-application-layer-report.md)

## Intra-Layer Relationships

```mermaid
flowchart LR
  subgraph data_store
    data_store_collection_elastiflow_flow_ecs["elastiflow-flow-ecs-*"]
    data_store_collection_metricbeat["metricbeat-*"]
    data_store_database_elasticsearch["Elasticsearch"]
    data_store_database_elasticsearch -->|composes| data_store_collection_elastiflow_flow_ecs
    data_store_database_elasticsearch -->|composes| data_store_collection_metricbeat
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
  application --> data_store
  class data_store current
```

## Inter-Layer Relationships Table

| Relationship ID                                                   | Source Node                                           | Dest Node                                   | Dest Layer   | Predicate  | Cardinality  | Strength |
| ----------------------------------------------------------------- | ----------------------------------------------------- | ------------------------------------------- | ------------ | ---------- | ------------ | -------- |
| `application.applicationcomponent.accesses.data-store.collection` | `application.applicationcomponent.elasti-flow-client` | `data-store.collection.elastiflow-flow-ecs` | `data-store` | `accesses` | many-to-many | medium   |
| `application.applicationcomponent.accesses.data-store.collection` | `application.applicationcomponent.metricbeat-client`  | `data-store.collection.metricbeat`          | `data-store` | `accesses` | many-to-many | medium   |

## Element Reference

### elastiflow-flow-ecs-\* {#elastiflow-flow-ecs}

**ID**: `data-store.collection.elastiflow-flow-ecs`

**Type**: `collection`

Flow records the UDM exports over IPFIX.

#### Relationships

| Type        | Related Element                                       | Predicate  | Direction |
| ----------- | ----------------------------------------------------- | ---------- | --------- |
| inter-layer | `application.applicationcomponent.elasti-flow-client` | `accesses` | inbound   |
| intra-layer | `data-store.database.elasticsearch`                   | `composes` | inbound   |

### metricbeat-\* {#metricbeat}

**ID**: `data-store.collection.metricbeat`

**Type**: `collection`

Metricbeat system and docker metricsets per host.

#### Relationships

| Type        | Related Element                                      | Predicate  | Direction |
| ----------- | ---------------------------------------------------- | ---------- | --------- |
| inter-layer | `application.applicationcomponent.metricbeat-client` | `accesses` | inbound   |
| intra-layer | `data-store.database.elasticsearch`                  | `composes` | inbound   |

### Elasticsearch {#elasticsearch}

**ID**: `data-store.database.elasticsearch`

**Type**: `database`

The homelab's Elasticsearch on t5610 (9200): Metricbeat, ElastiFlow, Unbound DNS and log indices.

#### Attributes

| Name     | Value         |
| -------- | ------------- |
| engine   | elasticsearch |
| paradigm | SEARCH_ENGINE |

#### Relationships

| Type        | Related Element                             | Predicate  | Direction |
| ----------- | ------------------------------------------- | ---------- | --------- |
| intra-layer | `data-store.collection.elastiflow-flow-ecs` | `composes` | outbound  |
| intra-layer | `data-store.collection.metricbeat`          | `composes` | outbound  |

---

Generated: 2026-12-01T18:48:49.078Z | Model Version: 0.1.0
