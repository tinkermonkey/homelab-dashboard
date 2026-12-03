# UX

[← Back to README](../README.md)

User interface components, screens, and user experience elements.

## Report Index

- [Layer Introduction](#layer-introduction)
- [Intra-Layer Relationships](#intra-layer-relationships)
- [Inter-Layer Dependencies](#inter-layer-dependencies)
- [Inter-Layer Relationships Table](#inter-layer-relationships-table)
- [Element Reference](#element-reference)

## Layer Introduction

| Metric                    | Count |
| ------------------------- | ----- |
| Elements                  | 23    |
| Intra-Layer Relationships | 22    |
| Inter-Layer Relationships | 38    |
| Inbound Relationships     | 29    |
| Outbound Relationships    | 9     |

**Cross-Layer References**:

- **Upstream layers**: [Application](./05-application-layer-report.md), [Navigation](./11-navigation-layer-report.md), [Testing](./13-testing-layer-report.md)
- **Downstream layers**: [Product](./03-product-layer-report.md)

## Intra-Layer Relationships

```mermaid
flowchart LR
  subgraph ux
    ux_librarysubview_error_boundary["ErrorBoundary"]
    ux_librarysubview_error_view["ErrorView"]
    ux_subview_applications_panel["ApplicationsPanel"]
    ux_subview_containers_tab["ContainersTab"]
    ux_subview_gateway_panel["GatewayPanel"]
    ux_subview_host_card["HostCard"]
    ux_subview_host_containers_panel["HostContainersPanel"]
    ux_subview_lan_map["LAN map"]
    ux_subview_networks_tab["NetworksTab"]
    ux_subview_security_panel["Security panel"]
    ux_subview_volumes_tab["VolumesTab"]
    ux_uxapplication_homelab_dashboard["Homelab Dashboard"]
    ux_uxlibrary_dashboard_shared_components["Dashboard shared components"]
    ux_uxspec_homelab_monitoring["Homelab monitoring"]
    ux_view_applications_view["Applications view"]
    ux_view_configuration_view["Configuration view"]
    ux_view_containers_view["Containers view"]
    ux_view_logs_view["Logs view"]
    ux_view_network_view["Network view"]
    ux_view_overview_view["Overview view"]
    ux_view_servers_view["Servers view"]
    ux_view_storage_view["Storage view"]
    ux_view_topology_view["Topology view"]
    ux_uxapplication_homelab_dashboard -->|aggregates| ux_uxspec_homelab_monitoring
    ux_uxlibrary_dashboard_shared_components -->|aggregates| ux_librarysubview_error_boundary
    ux_uxlibrary_dashboard_shared_components -->|aggregates| ux_librarysubview_error_view
    ux_uxspec_homelab_monitoring -->|aggregates| ux_view_applications_view
    ux_uxspec_homelab_monitoring -->|aggregates| ux_view_configuration_view
    ux_uxspec_homelab_monitoring -->|aggregates| ux_view_containers_view
    ux_uxspec_homelab_monitoring -->|aggregates| ux_view_logs_view
    ux_uxspec_homelab_monitoring -->|aggregates| ux_view_network_view
    ux_uxspec_homelab_monitoring -->|aggregates| ux_view_overview_view
    ux_uxspec_homelab_monitoring -->|aggregates| ux_view_servers_view
    ux_uxspec_homelab_monitoring -->|aggregates| ux_view_storage_view
    ux_uxspec_homelab_monitoring -->|aggregates| ux_view_topology_view
    ux_view_applications_view -->|composes| ux_subview_applications_panel
    ux_view_containers_view -->|composes| ux_subview_containers_tab
    ux_view_containers_view -->|composes| ux_subview_host_containers_panel
    ux_view_containers_view -->|composes| ux_subview_networks_tab
    ux_view_containers_view -->|composes| ux_subview_volumes_tab
    ux_view_network_view -->|composes| ux_subview_lan_map
    ux_view_network_view -->|composes| ux_subview_security_panel
    ux_view_overview_view -->|composes| ux_subview_applications_panel
    ux_view_overview_view -->|composes| ux_subview_gateway_panel
    ux_view_overview_view -->|composes| ux_subview_host_card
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
  application --> ux
  navigation --> ux
  testing --> ux
  ux --> product
  class ux current
```

## Inter-Layer Relationships Table

| Relationship ID                                 | Source Node                                                                                                                | Dest Node                            | Dest Layer | Predicate  | Cardinality  | Strength |
| ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ | ---------- | ---------- | ------------ | -------- |
| `application.applicationservice.serves.ux.view` | `application.applicationservice.applications-service`                                                                      | `ux.view.applications-view`          | `ux`       | `serves`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view` | `application.applicationservice.applications-service`                                                                      | `ux.view.overview-view`              | `ux`       | `serves`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view` | `application.applicationservice.cluster-service`                                                                           | `ux.view.configuration-view`         | `ux`       | `serves`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view` | `application.applicationservice.cluster-service`                                                                           | `ux.view.containers-view`            | `ux`       | `serves`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view` | `application.applicationservice.cluster-service`                                                                           | `ux.view.logs-view`                  | `ux`       | `serves`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view` | `application.applicationservice.cluster-service`                                                                           | `ux.view.network-view`               | `ux`       | `serves`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view` | `application.applicationservice.cluster-service`                                                                           | `ux.view.overview-view`              | `ux`       | `serves`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view` | `application.applicationservice.cluster-service`                                                                           | `ux.view.servers-view`               | `ux`       | `serves`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view` | `application.applicationservice.cluster-service`                                                                           | `ux.view.storage-view`               | `ux`       | `serves`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view` | `application.applicationservice.cluster-service`                                                                           | `ux.view.topology-view`              | `ux`       | `serves`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view` | `application.applicationservice.docker-inventory-service`                                                                  | `ux.view.containers-view`            | `ux`       | `serves`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view` | `application.applicationservice.docker-inventory-service`                                                                  | `ux.view.network-view`               | `ux`       | `serves`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view` | `application.applicationservice.docker-inventory-service`                                                                  | `ux.view.storage-view`               | `ux`       | `serves`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view` | `application.applicationservice.logs-service`                                                                              | `ux.view.logs-view`                  | `ux`       | `serves`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view` | `application.applicationservice.network-service`                                                                           | `ux.view.network-view`               | `ux`       | `serves`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view` | `application.applicationservice.storage-service`                                                                           | `ux.view.storage-view`               | `ux`       | `serves`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view` | `application.applicationservice.topology-service`                                                                          | `ux.view.topology-view`              | `ux`       | `serves`   | many-to-many | medium   |
| `navigation.route.maps-to.ux.view`              | `navigation.route.cluster-applications`                                                                                    | `ux.view.applications-view`          | `ux`       | `maps-to`  | many-to-many | medium   |
| `navigation.route.maps-to.ux.view`              | `navigation.route.cluster-configuration`                                                                                   | `ux.view.configuration-view`         | `ux`       | `maps-to`  | many-to-many | medium   |
| `navigation.route.maps-to.ux.view`              | `navigation.route.cluster-containers`                                                                                      | `ux.view.containers-view`            | `ux`       | `maps-to`  | many-to-many | medium   |
| `navigation.route.maps-to.ux.view`              | `navigation.route.cluster-logs`                                                                                            | `ux.view.logs-view`                  | `ux`       | `maps-to`  | many-to-many | medium   |
| `navigation.route.maps-to.ux.view`              | `navigation.route.cluster-network`                                                                                         | `ux.view.network-view`               | `ux`       | `maps-to`  | many-to-many | medium   |
| `navigation.route.maps-to.ux.view`              | `navigation.route.cluster-overview`                                                                                        | `ux.view.overview-view`              | `ux`       | `maps-to`  | many-to-many | medium   |
| `navigation.route.maps-to.ux.view`              | `navigation.route.cluster-servers`                                                                                         | `ux.view.servers-view`               | `ux`       | `maps-to`  | many-to-many | medium   |
| `navigation.route.maps-to.ux.view`              | `navigation.route.cluster-storage`                                                                                         | `ux.view.storage-view`               | `ux`       | `maps-to`  | many-to-many | medium   |
| `navigation.route.maps-to.ux.view`              | `navigation.route.cluster-topology`                                                                                        | `ux.view.topology-view`              | `ux`       | `maps-to`  | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`       | `testing.testcasesketch.other-events-leaves-out-the-security-alerts-which-are-the-ips-detections`                          | `ux.subview.security-panel`          | `ux`       | `tests`    | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`       | `testing.testcasesketch.security-panel-does-not-name-a-client-with-no-ip-as-the-target-of-a-detection-with-no-destination` | `ux.subview.security-panel`          | `ux`       | `tests`    | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`       | `testing.testcasesketch.security-panel-names-each-end-of-a-detection-when-it-is-a-known-client`                            | `ux.subview.security-panel`          | `ux`       | `tests`    | many-to-many | medium   |
| `ux.view.realizes.product.feature`              | `ux.view.applications-view`                                                                                                | `product.feature.applications-page`  | `product`  | `realizes` | many-to-many | medium   |
| `ux.view.realizes.product.feature`              | `ux.view.configuration-view`                                                                                               | `product.feature.configuration-page` | `product`  | `realizes` | many-to-many | medium   |
| `ux.view.realizes.product.feature`              | `ux.view.containers-view`                                                                                                  | `product.feature.containers-page`    | `product`  | `realizes` | many-to-many | medium   |
| `ux.view.realizes.product.feature`              | `ux.view.logs-view`                                                                                                        | `product.feature.logs-page`          | `product`  | `realizes` | many-to-many | medium   |
| `ux.view.realizes.product.feature`              | `ux.view.network-view`                                                                                                     | `product.feature.network-page`       | `product`  | `realizes` | many-to-many | medium   |
| `ux.view.realizes.product.feature`              | `ux.view.overview-view`                                                                                                    | `product.feature.overview-page`      | `product`  | `realizes` | many-to-many | medium   |
| `ux.view.realizes.product.feature`              | `ux.view.servers-view`                                                                                                     | `product.feature.servers-page`       | `product`  | `realizes` | many-to-many | medium   |
| `ux.view.realizes.product.feature`              | `ux.view.storage-view`                                                                                                     | `product.feature.storage-page`       | `product`  | `realizes` | many-to-many | medium   |
| `ux.view.realizes.product.feature`              | `ux.view.topology-view`                                                                                                    | `product.feature.topology-page`      | `product`  | `realizes` | many-to-many | medium   |

## Element Reference

### ErrorBoundary {#errorboundary}

**ID**: `ux.librarysubview.error-boundary`

**Type**: `librarysubview`

Catches render errors and shows ErrorView.

#### Relationships

| Type        | Related Element                            | Predicate    | Direction |
| ----------- | ------------------------------------------ | ------------ | --------- |
| intra-layer | `ux.uxlibrary.dashboard-shared-components` | `aggregates` | inbound   |

### ErrorView {#errorview}

**ID**: `ux.librarysubview.error-view`

**Type**: `librarysubview`

Full-view error and degraded message.

#### Relationships

| Type        | Related Element                            | Predicate    | Direction |
| ----------- | ------------------------------------------ | ------------ | --------- |
| intra-layer | `ux.uxlibrary.dashboard-shared-components` | `aggregates` | inbound   |

### ApplicationsPanel {#applicationspanel}

**ID**: `ux.subview.applications-panel`

**Type**: `subview`

One row per application: its hostname or LAN address, how it is reached (tabs), host, containers and health.

#### Relationships

| Type        | Related Element             | Predicate  | Direction |
| ----------- | --------------------------- | ---------- | --------- |
| intra-layer | `ux.view.applications-view` | `composes` | inbound   |
| intra-layer | `ux.view.overview-view`     | `composes` | inbound   |

### ContainersTab {#containerstab}

**ID**: `ux.subview.containers-tab`

**Type**: `subview`

All containers, per host.

#### Relationships

| Type        | Related Element           | Predicate  | Direction |
| ----------- | ------------------------- | ---------- | --------- |
| intra-layer | `ux.view.containers-view` | `composes` | inbound   |

### GatewayPanel {#gatewaypanel}

**ID**: `ux.subview.gateway-panel`

**Type**: `subview`

Internet connection: ISP, public IP, ping, clients, last speedtest, WAN throughput.

#### Relationships

| Type        | Related Element         | Predicate  | Direction |
| ----------- | ----------------------- | ---------- | --------- |
| intra-layer | `ux.view.overview-view` | `composes` | inbound   |

### HostCard {#hostcard}

**ID**: `ux.subview.host-card`

**Type**: `subview`

One host: CPU, memory, disk, NET, OS, load, containers; offline with last seen.

#### Relationships

| Type        | Related Element         | Predicate  | Direction |
| ----------- | ----------------------- | ---------- | --------- |
| intra-layer | `ux.view.overview-view` | `composes` | inbound   |

### HostContainersPanel {#hostcontainerspanel}

**ID**: `ux.subview.host-containers-panel`

**Type**: `subview`

One host's containers table.

#### Relationships

| Type        | Related Element           | Predicate  | Direction |
| ----------- | ------------------------- | ---------- | --------- |
| intra-layer | `ux.view.containers-view` | `composes` | inbound   |

### LAN map {#lan-map}

**ID**: `ux.subview.lan-map`

**Type**: `subview`

Network view panel: a galaxy graph of the LAN from the UDM Pro. The UDM at the centre, a body for the wired LAN and one per Wi-Fi network (SSID: hoth for utility devices, tatooine for user devices), each client sized by its traffic and coloured by signal; IPS detections drawn from their source to the client they hit. A GraphInspector shows the selected node; fullscreen takes the map and its inspector (#100, #105, #106).

#### Relationships

| Type        | Related Element        | Predicate  | Direction |
| ----------- | ---------------------- | ---------- | --------- |
| intra-layer | `ux.view.network-view` | `composes` | inbound   |

### NetworksTab {#networkstab}

**ID**: `ux.subview.networks-tab`

**Type**: `subview`

Docker networks per host.

#### Relationships

| Type        | Related Element           | Predicate  | Direction |
| ----------- | ------------------------- | ---------- | --------- |
| intra-layer | `ux.view.containers-view` | `composes` | inbound   |

### Security panel {#security-panel}

**ID**: `ux.subview.security-panel`

**Type**: `subview`

Network view panel: the UDM's IPS detections and its recent network events (clients joining and leaving, device and VPN events), newest first (#100).

#### Relationships

| Type        | Related Element                                                                                                            | Predicate  | Direction |
| ----------- | -------------------------------------------------------------------------------------------------------------------------- | ---------- | --------- |
| inter-layer | `testing.testcasesketch.other-events-leaves-out-the-security-alerts-which-are-the-ips-detections`                          | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.security-panel-does-not-name-a-client-with-no-ip-as-the-target-of-a-detection-with-no-destination` | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.security-panel-names-each-end-of-a-detection-when-it-is-a-known-client`                            | `tests`    | inbound   |
| intra-layer | `ux.view.network-view`                                                                                                     | `composes` | inbound   |

### VolumesTab {#volumestab}

**ID**: `ux.subview.volumes-tab`

**Type**: `subview`

Docker volumes per host.

#### Relationships

| Type        | Related Element           | Predicate  | Direction |
| ----------- | ------------------------- | ---------- | --------- |
| intra-layer | `ux.view.containers-view` | `composes` | inbound   |

### Homelab Dashboard {#homelab-dashboard}

**ID**: `ux.uxapplication.homelab-dashboard`

**Type**: `uxapplication`

The web client: Heimdall's ShellLayout (app title and collapsible sidebar, topbar, statusbar; the sidebar is a drawer below 768px) and Heimdall's command palette on ⌘K, around nine routed views.

#### Attributes

| Name    | Value |
| ------- | ----- |
| channel | web   |

#### Relationships

| Type        | Related Element                | Predicate    | Direction |
| ----------- | ------------------------------ | ------------ | --------- |
| intra-layer | `ux.uxspec.homelab-monitoring` | `aggregates` | outbound  |

### Dashboard shared components {#dashboard-shared-components}

**ID**: `ux.uxlibrary.dashboard-shared-components`

**Type**: `uxlibrary`

The client's own shared building blocks: the error view and the error boundary.

#### Attributes

| Name    | Value |
| ------- | ----- |
| version | 1.0.0 |

#### Relationships

| Type        | Related Element                    | Predicate    | Direction |
| ----------- | ---------------------------------- | ------------ | --------- |
| intra-layer | `ux.librarysubview.error-boundary` | `aggregates` | outbound  |
| intra-layer | `ux.librarysubview.error-view`     | `aggregates` | outbound  |

### Homelab monitoring {#homelab-monitoring}

**ID**: `ux.uxspec.homelab-monitoring`

**Type**: `uxspec`

The dashboard's one user experience: nine routed views of the homelab's health.

#### Relationships

| Type        | Related Element                      | Predicate    | Direction |
| ----------- | ------------------------------------ | ------------ | --------- |
| intra-layer | `ux.uxapplication.homelab-dashboard` | `aggregates` | inbound   |
| intra-layer | `ux.view.applications-view`          | `aggregates` | outbound  |
| intra-layer | `ux.view.configuration-view`         | `aggregates` | outbound  |
| intra-layer | `ux.view.containers-view`            | `aggregates` | outbound  |
| intra-layer | `ux.view.logs-view`                  | `aggregates` | outbound  |
| intra-layer | `ux.view.network-view`               | `aggregates` | outbound  |
| intra-layer | `ux.view.overview-view`              | `aggregates` | outbound  |
| intra-layer | `ux.view.servers-view`               | `aggregates` | outbound  |
| intra-layer | `ux.view.storage-view`               | `aggregates` | outbound  |
| intra-layer | `ux.view.topology-view`              | `aggregates` | outbound  |

### Applications view {#applications-view}

**ID**: `ux.view.applications-view`

**Type**: `view`

The homelab's applications, with or without a hostname: how each is reached, the host and containers that run it, and their health.

#### Attributes

| Name | Value |
| ---- | ----- |
| type | page  |

#### Relationships

| Type        | Related Element                                       | Predicate    | Direction |
| ----------- | ----------------------------------------------------- | ------------ | --------- |
| inter-layer | `application.applicationservice.applications-service` | `serves`     | inbound   |
| inter-layer | `navigation.route.cluster-applications`               | `maps-to`    | inbound   |
| inter-layer | `product.feature.applications-page`                   | `realizes`   | outbound  |
| intra-layer | `ux.uxspec.homelab-monitoring`                        | `aggregates` | inbound   |
| intra-layer | `ux.subview.applications-panel`                       | `composes`   | outbound  |

### Configuration view {#configuration-view}

**ID**: `ux.view.configuration-view`

**Type**: `view`

Display preferences saved to the browser.

#### Attributes

| Name | Value |
| ---- | ----- |
| type | page  |

#### Relationships

| Type        | Related Element                                  | Predicate    | Direction |
| ----------- | ------------------------------------------------ | ------------ | --------- |
| inter-layer | `application.applicationservice.cluster-service` | `serves`     | inbound   |
| inter-layer | `navigation.route.cluster-configuration`         | `maps-to`    | inbound   |
| inter-layer | `product.feature.configuration-page`             | `realizes`   | outbound  |
| intra-layer | `ux.uxspec.homelab-monitoring`                   | `aggregates` | inbound   |

### Containers view {#containers-view}

**ID**: `ux.view.containers-view`

**Type**: `view`

Docker inventory per host: containers, networks, volumes.

#### Attributes

| Name | Value |
| ---- | ----- |
| type | page  |

#### Relationships

| Type        | Related Element                                           | Predicate    | Direction |
| ----------- | --------------------------------------------------------- | ------------ | --------- |
| inter-layer | `application.applicationservice.cluster-service`          | `serves`     | inbound   |
| inter-layer | `application.applicationservice.docker-inventory-service` | `serves`     | inbound   |
| inter-layer | `navigation.route.cluster-containers`                     | `maps-to`    | inbound   |
| inter-layer | `product.feature.containers-page`                         | `realizes`   | outbound  |
| intra-layer | `ux.uxspec.homelab-monitoring`                            | `aggregates` | inbound   |
| intra-layer | `ux.subview.containers-tab`                               | `composes`   | outbound  |
| intra-layer | `ux.subview.host-containers-panel`                        | `composes`   | outbound  |
| intra-layer | `ux.subview.networks-tab`                                 | `composes`   | outbound  |
| intra-layer | `ux.subview.volumes-tab`                                  | `composes`   | outbound  |

### Logs view {#logs-view}

**ID**: `ux.view.logs-view`

**Type**: `view`

OpenTelemetry log stream from Elasticsearch.

#### Attributes

| Name | Value |
| ---- | ----- |
| type | page  |

#### Relationships

| Type        | Related Element                                  | Predicate    | Direction |
| ----------- | ------------------------------------------------ | ------------ | --------- |
| inter-layer | `application.applicationservice.cluster-service` | `serves`     | inbound   |
| inter-layer | `application.applicationservice.logs-service`    | `serves`     | inbound   |
| inter-layer | `navigation.route.cluster-logs`                  | `maps-to`    | inbound   |
| inter-layer | `product.feature.logs-page`                      | `realizes`   | outbound  |
| intra-layer | `ux.uxspec.homelab-monitoring`                   | `aggregates` | inbound   |

### Network view {#network-view}

**ID**: `ux.view.network-view`

**Type**: `view`

WAN link and speedtest from the UDM, the LAN map of clients and IPS detections, the security panel, and published services.

#### Attributes

| Name | Value |
| ---- | ----- |
| type | page  |

#### Relationships

| Type        | Related Element                                           | Predicate    | Direction |
| ----------- | --------------------------------------------------------- | ------------ | --------- |
| inter-layer | `application.applicationservice.cluster-service`          | `serves`     | inbound   |
| inter-layer | `application.applicationservice.docker-inventory-service` | `serves`     | inbound   |
| inter-layer | `application.applicationservice.network-service`          | `serves`     | inbound   |
| inter-layer | `navigation.route.cluster-network`                        | `maps-to`    | inbound   |
| inter-layer | `product.feature.network-page`                            | `realizes`   | outbound  |
| intra-layer | `ux.uxspec.homelab-monitoring`                            | `aggregates` | inbound   |
| intra-layer | `ux.subview.lan-map`                                      | `composes`   | outbound  |
| intra-layer | `ux.subview.security-panel`                               | `composes`   | outbound  |

### Overview view {#overview-view}

**ID**: `ux.view.overview-view`

**Type**: `view`

Host cards, WAN, cluster summary and applications.

#### Attributes

| Name | Value |
| ---- | ----- |
| type | page  |

#### Relationships

| Type        | Related Element                                       | Predicate    | Direction |
| ----------- | ----------------------------------------------------- | ------------ | --------- |
| inter-layer | `application.applicationservice.applications-service` | `serves`     | inbound   |
| inter-layer | `application.applicationservice.cluster-service`      | `serves`     | inbound   |
| inter-layer | `navigation.route.cluster-overview`                   | `maps-to`    | inbound   |
| inter-layer | `product.feature.overview-page`                       | `realizes`   | outbound  |
| intra-layer | `ux.uxspec.homelab-monitoring`                        | `aggregates` | inbound   |
| intra-layer | `ux.subview.applications-panel`                       | `composes`   | outbound  |
| intra-layer | `ux.subview.gateway-panel`                            | `composes`   | outbound  |
| intra-layer | `ux.subview.host-card`                                | `composes`   | outbound  |

### Servers view {#servers-view}

**ID**: `ux.view.servers-view`

**Type**: `view`

Host table with CPU, memory, disk, OS, offline state.

#### Attributes

| Name | Value |
| ---- | ----- |
| type | page  |

#### Relationships

| Type        | Related Element                                  | Predicate    | Direction |
| ----------- | ------------------------------------------------ | ------------ | --------- |
| inter-layer | `application.applicationservice.cluster-service` | `serves`     | inbound   |
| inter-layer | `navigation.route.cluster-servers`               | `maps-to`    | inbound   |
| inter-layer | `product.feature.servers-page`                   | `realizes`   | outbound  |
| intra-layer | `ux.uxspec.homelab-monitoring`                   | `aggregates` | inbound   |

### Storage view {#storage-view}

**ID**: `ux.view.storage-view`

**Type**: `view`

Root filesystem capacity per host and Docker volumes.

#### Attributes

| Name | Value |
| ---- | ----- |
| type | page  |

#### Relationships

| Type        | Related Element                                           | Predicate    | Direction |
| ----------- | --------------------------------------------------------- | ------------ | --------- |
| inter-layer | `application.applicationservice.cluster-service`          | `serves`     | inbound   |
| inter-layer | `application.applicationservice.docker-inventory-service` | `serves`     | inbound   |
| inter-layer | `application.applicationservice.storage-service`          | `serves`     | inbound   |
| inter-layer | `navigation.route.cluster-storage`                        | `maps-to`    | inbound   |
| inter-layer | `product.feature.storage-page`                            | `realizes`   | outbound  |
| intra-layer | `ux.uxspec.homelab-monitoring`                            | `aggregates` | inbound   |

### Topology view {#topology-view}

**ID**: `ux.view.topology-view`

**Type**: `view`

Layer-lanes graph from the internet through the edge, gateway, interfaces and hosts to the applications they run, the containers each application is made of (and those in none), and what hosts reach. Clicking a node selects it and fills the inspector.

#### Attributes

| Name | Value |
| ---- | ----- |
| type | page  |

#### Relationships

| Type        | Related Element                                   | Predicate    | Direction |
| ----------- | ------------------------------------------------- | ------------ | --------- |
| inter-layer | `application.applicationservice.cluster-service`  | `serves`     | inbound   |
| inter-layer | `application.applicationservice.topology-service` | `serves`     | inbound   |
| inter-layer | `navigation.route.cluster-topology`               | `maps-to`    | inbound   |
| inter-layer | `product.feature.topology-page`                   | `realizes`   | outbound  |
| intra-layer | `ux.uxspec.homelab-monitoring`                    | `aggregates` | inbound   |

---

Generated: 2026-12-03T15:06:30.126Z | Model Version: 0.1.0
