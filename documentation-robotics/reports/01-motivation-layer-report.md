# Motivation

[← Back to README](../README.md)

Goals, requirements, drivers, and strategic outcomes of the architecture.

## Report Index

- [Layer Introduction](#layer-introduction)
- [Intra-Layer Relationships](#intra-layer-relationships)
- [Inter-Layer Dependencies](#inter-layer-dependencies)
- [Inter-Layer Relationships Table](#inter-layer-relationships-table)
- [Element Reference](#element-reference)

## Layer Introduction

| Metric                    | Count |
| ------------------------- | ----- |
| Elements                  | 2     |
| Intra-Layer Relationships | 1     |
| Inter-Layer Relationships | 17    |
| Inbound Relationships     | 17    |
| Outbound Relationships    | 0     |

**Cross-Layer References**:

- **Upstream layers**: [Application](./05-application-layer-report.md), [Product](./03-product-layer-report.md)

## Intra-Layer Relationships

```mermaid
flowchart LR
  subgraph motivation
    motivation_goal_see_homelab_health_from_real_data["See homelab health from real data"]
    motivation_requirement_show_only_fields_with_a_real_source["Show only fields with a real source"]
    motivation_requirement_show_only_fields_with_a_real_source -->|realizes| motivation_goal_see_homelab_health_from_real_data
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
  application --> motivation
  product --> motivation
  class motivation current
```

## Inter-Layer Relationships Table

| Relationship ID                                           | Source Node                                               | Dest Node                                                    | Dest Layer   | Predicate   | Cardinality  | Strength |
| --------------------------------------------------------- | --------------------------------------------------------- | ------------------------------------------------------------ | ------------ | ----------- | ------------ | -------- |
| `application.applicationservice.realizes.motivation.goal` | `application.applicationservice.applications-service`     | `motivation.goal.see-homelab-health-from-real-data`          | `motivation` | `realizes`  | many-to-many | medium   |
| `application.applicationservice.realizes.motivation.goal` | `application.applicationservice.cluster-service`          | `motivation.goal.see-homelab-health-from-real-data`          | `motivation` | `realizes`  | many-to-many | medium   |
| `application.applicationservice.realizes.motivation.goal` | `application.applicationservice.docker-inventory-service` | `motivation.goal.see-homelab-health-from-real-data`          | `motivation` | `realizes`  | many-to-many | medium   |
| `application.applicationservice.realizes.motivation.goal` | `application.applicationservice.logs-service`             | `motivation.goal.see-homelab-health-from-real-data`          | `motivation` | `realizes`  | many-to-many | medium   |
| `application.applicationservice.realizes.motivation.goal` | `application.applicationservice.network-service`          | `motivation.goal.see-homelab-health-from-real-data`          | `motivation` | `realizes`  | many-to-many | medium   |
| `application.applicationservice.realizes.motivation.goal` | `application.applicationservice.status-service`           | `motivation.goal.see-homelab-health-from-real-data`          | `motivation` | `realizes`  | many-to-many | medium   |
| `application.applicationservice.realizes.motivation.goal` | `application.applicationservice.storage-service`          | `motivation.goal.see-homelab-health-from-real-data`          | `motivation` | `realizes`  | many-to-many | medium   |
| `application.applicationservice.realizes.motivation.goal` | `application.applicationservice.topology-service`         | `motivation.goal.see-homelab-health-from-real-data`          | `motivation` | `realizes`  | many-to-many | medium   |
| `product.feature.satisfies.motivation.requirement`        | `product.feature.applications-page`                       | `motivation.requirement.show-only-fields-with-a-real-source` | `motivation` | `satisfies` | many-to-many | medium   |
| `product.feature.satisfies.motivation.requirement`        | `product.feature.configuration-page`                      | `motivation.requirement.show-only-fields-with-a-real-source` | `motivation` | `satisfies` | many-to-many | medium   |
| `product.feature.satisfies.motivation.requirement`        | `product.feature.containers-page`                         | `motivation.requirement.show-only-fields-with-a-real-source` | `motivation` | `satisfies` | many-to-many | medium   |
| `product.feature.satisfies.motivation.requirement`        | `product.feature.logs-page`                               | `motivation.requirement.show-only-fields-with-a-real-source` | `motivation` | `satisfies` | many-to-many | medium   |
| `product.feature.satisfies.motivation.requirement`        | `product.feature.network-page`                            | `motivation.requirement.show-only-fields-with-a-real-source` | `motivation` | `satisfies` | many-to-many | medium   |
| `product.feature.satisfies.motivation.requirement`        | `product.feature.overview-page`                           | `motivation.requirement.show-only-fields-with-a-real-source` | `motivation` | `satisfies` | many-to-many | medium   |
| `product.feature.satisfies.motivation.requirement`        | `product.feature.servers-page`                            | `motivation.requirement.show-only-fields-with-a-real-source` | `motivation` | `satisfies` | many-to-many | medium   |
| `product.feature.satisfies.motivation.requirement`        | `product.feature.storage-page`                            | `motivation.requirement.show-only-fields-with-a-real-source` | `motivation` | `satisfies` | many-to-many | medium   |
| `product.feature.satisfies.motivation.requirement`        | `product.feature.topology-page`                           | `motivation.requirement.show-only-fields-with-a-real-source` | `motivation` | `satisfies` | many-to-many | medium   |

## Element Reference

### See homelab health from real data {#see-homelab-health-from-real-data}

**ID**: `motivation.goal.see-homelab-health-from-real-data`

**Type**: `goal`

Show the homelab's hosts, network, apps and traffic in one place, from live monitoring sources only.

#### Attributes

| Name     | Value |
| -------- | ----- |
| priority | high  |

#### Relationships

| Type        | Related Element                                              | Predicate  | Direction |
| ----------- | ------------------------------------------------------------ | ---------- | --------- |
| inter-layer | `application.applicationservice.applications-service`        | `realizes` | inbound   |
| inter-layer | `application.applicationservice.cluster-service`             | `realizes` | inbound   |
| inter-layer | `application.applicationservice.docker-inventory-service`    | `realizes` | inbound   |
| inter-layer | `application.applicationservice.logs-service`                | `realizes` | inbound   |
| inter-layer | `application.applicationservice.network-service`             | `realizes` | inbound   |
| inter-layer | `application.applicationservice.status-service`              | `realizes` | inbound   |
| inter-layer | `application.applicationservice.storage-service`             | `realizes` | inbound   |
| inter-layer | `application.applicationservice.topology-service`            | `realizes` | inbound   |
| intra-layer | `motivation.requirement.show-only-fields-with-a-real-source` | `realizes` | inbound   |

### Show only fields with a real source {#show-only-fields-with-a-real-source}

**ID**: `motivation.requirement.show-only-fields-with-a-real-source`

**Type**: `requirement`

Every value the dashboard shows comes from a live source (Metricbeat, ElastiFlow, the UDM, Docker, the edge manifest); a field without one is removed, not shown as zero.

#### Attributes

| Name            | Value      |
| --------------- | ---------- |
| priority        | high       |
| requirementType | functional |

#### Relationships

| Type        | Related Element                                     | Predicate   | Direction |
| ----------- | --------------------------------------------------- | ----------- | --------- |
| inter-layer | `product.feature.applications-page`                 | `satisfies` | inbound   |
| inter-layer | `product.feature.configuration-page`                | `satisfies` | inbound   |
| inter-layer | `product.feature.containers-page`                   | `satisfies` | inbound   |
| inter-layer | `product.feature.logs-page`                         | `satisfies` | inbound   |
| inter-layer | `product.feature.network-page`                      | `satisfies` | inbound   |
| inter-layer | `product.feature.overview-page`                     | `satisfies` | inbound   |
| inter-layer | `product.feature.servers-page`                      | `satisfies` | inbound   |
| inter-layer | `product.feature.storage-page`                      | `satisfies` | inbound   |
| inter-layer | `product.feature.topology-page`                     | `satisfies` | inbound   |
| intra-layer | `motivation.goal.see-homelab-health-from-real-data` | `realizes`  | outbound  |

---

Generated: 2026-12-02T11:29:10.627Z | Model Version: 0.1.0
