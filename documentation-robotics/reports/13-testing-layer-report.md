# Testing

[← Back to README](../README.md)

Test strategies, test cases, test data, and test coverage.

## Report Index

- [Layer Introduction](#layer-introduction)
- [Intra-Layer Relationships](#intra-layer-relationships)
- [Inter-Layer Dependencies](#inter-layer-dependencies)
- [Inter-Layer Relationships Table](#inter-layer-relationships-table)
- [Element Reference](#element-reference)

## Layer Introduction

| Metric                    | Count |
| ------------------------- | ----- |
| Elements                  | 211   |
| Intra-Layer Relationships | 0     |
| Inter-Layer Relationships | 210   |
| Inbound Relationships     | 0     |
| Outbound Relationships    | 210   |

**Cross-Layer References**:

- **Downstream layers**: [API](./07-api-layer-report.md), [Application](./05-application-layer-report.md), [Navigation](./11-navigation-layer-report.md), [UX](./10-ux-layer-report.md)

## Intra-Layer Relationships

*This layer has >30 elements. Summary table shown instead of diagram.*

| Element                                                                                                                              | Type             | Relationships |
| ------------------------------------------------------------------------------------------------------------------------------------ | ---------------- | ------------- |
| `testing.testcasesketch.app-shell-opens-the-command-palette-on-k-and-navigates-to-the-chosen-view`                                   | `testcasesketch` | 0             |
| `testing.testcasesketch.app-shell-persists-the-sidebar-collapse-toggle`                                                              | `testcasesketch` | 0             |
| `testing.testcasesketch.app-shell-renders-the-routed-view-inside-the-shell-with-the-cluster-as-its-title`                            | `testcasesketch` | 0             |
| `testing.testcasesketch.build-applications-falls-back-to-the-host-when-no-container-serves-it`                                       | `testcasesketch` | 0             |
| `testing.testcasesketch.build-applications-has-no-applications-without-a-manifest`                                                   | `testcasesketch` | 0             |
| `testing.testcasesketch.build-applications-lists-every-hostname-once-by-name`                                                        | `testcasesketch` | 0             |
| `testing.testcasesketch.build-applications-maps-an-application-to-its-serving-container-and-alone-in-its-project-its-e11fae92`       | `testcasesketch` | 0             |
| `testing.testcasesketch.build-applications-reaches-a-declared-application-without-a-hostname-on-the-lan-with-its-compose-ce6515b1`   | `testcasesketch` | 0             |
| `testing.testcasesketch.build-applications-says-how-each-is-reached`                                                                 | `testcasesketch` | 0             |
| `testing.testcasesketch.build-topology-carries-the-wan-from-the-internet-to-the-gateway-with-its-throughput`                         | `testcasesketch` | 0             |
| `testing.testcasesketch.build-topology-draws-each-host-nic-off-the-gateway-and-the-tailnet-interface-off-tailscale`                  | `testcasesketch` | 0             |
| `testing.testcasesketch.build-topology-puts-each-application-on-its-own-lane-proxied-by-caddy-and-served-by-its-containers-e986dd90` | `testcasesketch` | 0             |
| `testing.testcasesketch.build-topology-puts-every-node-on-a-layer-and-every-edge-between-known-nodes`                                | `testcasesketch` | 0             |
| `testing.testcasesketch.build-topology-routes-the-cloudflare-tunnel-through-its-connector-to-the-mcp-servers`                        | `testcasesketch` | 0             |
| `testing.testcasesketch.build-topology-runs-a-lan-only-application-on-its-host-with-no-proxy-in-front`                               | `testcasesketch` | 0             |
| `testing.testcasesketch.build-topology-shows-what-each-host-reaches-outside-the-homelab`                                             | `testcasesketch` | 0             |
| `testing.testcasesketch.build-topology-still-draws-the-live-parts-without-a-manifest`                                                | `testcasesketch` | 0             |
| `testing.testcasesketch.build-topology-takes-app-health-from-docker-and-host-status-from-metrics`                                    | `testcasesketch` | 0             |
| `testing.testcasesketch.config-defaults-homelab-data-mcp-url-to-localhost-and-token-to-empty`                                        | `testcasesketch` | 0             |
| `testing.testcasesketch.config-defaults-host-to-localhost`                                                                           | `testcasesketch` | 0             |
| `testing.testcasesketch.config-defaults-port-to-3001`                                                                                | `testcasesketch` | 0             |
| `testing.testcasesketch.config-has-no-ntopng-settings-the-wan-comes-from-the-udm`                                                    | `testcasesketch` | 0             |
| `testing.testcasesketch.config-includes-all-expected-properties`                                                                     | `testcasesketch` | 0             |
| `testing.testcasesketch.config-no-longer-exposes-sig-noz-settings`                                                                   | `testcasesketch` | 0             |
| `testing.testcasesketch.config-reads-elasti-flow-credentials-from-environment`                                                       | `testcasesketch` | 0             |
| `testing.testcasesketch.config-reads-homelab-data-mcp-url-and-token-from-environment`                                                | `testcasesketch` | 0             |
| `testing.testcasesketch.config-reads-host-from-environment`                                                                          | `testcasesketch` | 0             |
| `testing.testcasesketch.config-reads-log-level-from-environment`                                                                     | `testcasesketch` | 0             |
| `testing.testcasesketch.config-reads-port-from-environment-with-numeric-parsing`                                                     | `testcasesketch` | 0             |
| `testing.testcasesketch.container-for-matches-by-name-by-compose-prefix-and-through-the-alias-table`                                 | `testcasesketch` | 0             |
| `testing.testcasesketch.container-state-apps-from-docker-lists-every-container-as-an-application-on-its-host`                        | `testcasesketch` | 0             |
| `testing.testcasesketch.container-state-apps-from-docker-maps-docker-state-and-health-onto-application-state`                        | `testcasesketch` | 0             |
| `testing.testcasesketch.drawn-interfaces-keeps-busy-nics-and-the-tailnet-interface-and-drops-docker-bridges`                         | `testcasesketch` | 0             |
| `testing.testcasesketch.drawn-interfaces-keeps-the-busiest-nic-when-every-nic-is-idle`                                               | `testcasesketch` | 0             |
| `testing.testcasesketch.edge-weight-scales-throughput-and-daily-volume-capped-at-full-width`                                         | `testcasesketch` | 0             |
| `testing.testcasesketch.elasti-flow-client-get-host-throughput-converts-bucket-bytes-into-mbps-averages-last-48-buckets`             | `testcasesketch` | 0             |
| `testing.testcasesketch.elasti-flow-client-get-host-throughput-derives-its-ip-map-from-server-registry-no-legacy-demo-ids`           | `testcasesketch` | 0             |
| `testing.testcasesketch.elasti-flow-client-get-host-throughput-matches-flows-by-every-address-of-registry-id-s`                      | `testcasesketch` | 0             |
| `testing.testcasesketch.elasti-flow-client-get-host-throughput-returns-for-an-unknown-host-id-not-in-the-registry`                   | `testcasesketch` | 0             |
| `testing.testcasesketch.elasti-flow-client-get-host-throughput-sends-basic-auth-header-when-credentials-are-configured`              | `testcasesketch` | 0             |
| `testing.testcasesketch.elasti-flow-client-get-host-throughput-throws-a-wrapped-error-on-http-failure`                               | `testcasesketch` | 0             |
| `testing.testcasesketch.elasti-flow-client-get-host-throughput-treats-null-bucket-values-as-0`                                       | `testcasesketch` | 0             |
| `testing.testcasesketch.get-cached-data-calls-error-handler-on-generator-failure`                                                    | `testcasesketch` | 0             |
| `testing.testcasesketch.get-cached-data-handles-missing-ttl-boundary-correctly`                                                      | `testcasesketch` | 0             |
| `testing.testcasesketch.get-cached-data-handles-multiple-independent-cache-keys`                                                     | `testcasesketch` | 0             |
| `testing.testcasesketch.get-cached-data-immediately-regenerates-data-exactly-at-ttl-boundary`                                        | `testcasesketch` | 0             |
| `testing.testcasesketch.get-cached-data-prevents-stale-data-from-being-returned-after-miss`                                          | `testcasesketch` | 0             |
| `testing.testcasesketch.get-cached-data-regenerates-data-when-cache-expires`                                                         | `testcasesketch` | 0             |
| `testing.testcasesketch.get-cached-data-returns-cached-data-when-within-ttl`                                                         | `testcasesketch` | 0             |
| `testing.testcasesketch.latest-fill-gaps-carries-values-across-empty-buckets-and-drops-leading-gaps`                                 | `testcasesketch` | 0             |
| `testing.testcasesketch.latest-fill-gaps-takes-the-newest-bucket-that-has-data`                                                      | `testcasesketch` | 0             |
| `testing.testcasesketch.mcp-client-call-tool-accepts-a-plain-json-response-instead-of-sse`                                           | `testcasesketch` | 0             |
| `testing.testcasesketch.mcp-client-call-tool-cancels-the-body-of-an-error-response`                                                  | `testcasesketch` | 0             |
| `testing.testcasesketch.mcp-client-call-tool-falls-back-to-content-array-when-structured-content-is-absent-and-no-type-field`        | `testcasesketch` | 0             |
| `testing.testcasesketch.mcp-client-call-tool-initializes-a-session-then-calls-the-tool-with-its-arguments`                           | `testcasesketch` | 0             |
| `testing.testcasesketch.mcp-client-call-tool-json-parses-a-single-text-content-item-when-structured-content-is-absent`               | `testcasesketch` | 0             |
| `testing.testcasesketch.mcp-client-call-tool-omits-auth-header-when-no-token-configured`                                             | `testcasesketch` | 0             |
| `testing.testcasesketch.mcp-client-call-tool-re-initializes-once-when-the-server-forgets-the-session-404`                            | `testcasesketch` | 0             |
| `testing.testcasesketch.mcp-client-call-tool-recovers-every-concurrent-call-after-a-server-restart-with-one-handshake`               | `testcasesketch` | 0             |
| `testing.testcasesketch.mcp-client-call-tool-returns-raw-string-when-single-text-item-is-not-valid-json`                             | `testcasesketch` | 0             |
| `testing.testcasesketch.mcp-client-call-tool-reuses-one-session-across-calls-including-concurrent-ones`                              | `testcasesketch` | 0             |
| `testing.testcasesketch.mcp-client-call-tool-sends-bearer-auth-accept-for-json-and-sse-and-the-session-id-after-initialize`          | `testcasesketch` | 0             |
| `testing.testcasesketch.mcp-client-call-tool-throws-on-a-json-rpc-error`                                                             | `testcasesketch` | 0             |
| `testing.testcasesketch.mcp-client-call-tool-throws-on-http-error-and-retries-the-handshake-next-time`                               | `testcasesketch` | 0             |
| `testing.testcasesketch.mcp-client-call-tool-throws-on-network-failure`                                                              | `testcasesketch` | 0             |
| `testing.testcasesketch.mcp-client-call-tool-throws-when-the-tool-result-has-is-error`                                               | `testcasesketch` | 0             |
| `testing.testcasesketch.mcp-client-call-tool-wraps-non-error-throws`                                                                 | `testcasesketch` | 0             |
| `testing.testcasesketch.mcp-client-parse-sse-messages-joins-multi-line-data-and-skips-non-json-events`                               | `testcasesketch` | 0             |
| `testing.testcasesketch.mcp-client-timeouts-times-out-while-the-tool-is-still-running-after-the-headers-arrived`                     | `testcasesketch` | 0             |
| `testing.testcasesketch.mcp-client-timeouts-waits-for-a-slow-tool-within-a-longer-budget`                                            | `testcasesketch` | 0             |
| `testing.testcasesketch.mcp-transformer-transform-docker-data-degrades-to-unavailable-when-the-mcp-tool-call-throws`                 | `testcasesketch` | 0             |
| `testing.testcasesketch.mcp-transformer-transform-docker-data-returns-empty-hosts-when-the-tool-result-has-no-hosts-array`           | `testcasesketch` | 0             |
| `testing.testcasesketch.mcp-transformer-transform-docker-data-returns-hosts-from-the-list-containers-mcp-tool`                       | `testcasesketch` | 0             |
| `testing.testcasesketch.metricbeat-client-get-cpu-history-keeps-empty-buckets-as-null-so-callers-can-tell-no-data-from-0`            | `testcasesketch` | 0             |
| `testing.testcasesketch.metricbeat-client-get-cpu-history-queries-metricbeat-index-with-cpu-metricset`                               | `testcasesketch` | 0             |
| `testing.testcasesketch.metricbeat-client-get-cpu-history-returns-percentage-array-from-norm-pct-values`                             | `testcasesketch` | 0             |
| `testing.testcasesketch.metricbeat-client-get-cpu-history-sends-basic-auth-header`                                                   | `testcasesketch` | 0             |
| `testing.testcasesketch.metricbeat-client-get-cpu-history-throws-on-http-error`                                                      | `testcasesketch` | 0             |
| `testing.testcasesketch.metricbeat-client-get-disk-history-queries-with-filesystem-metricset-and-mount-point-filter`                 | `testcasesketch` | 0             |
| `testing.testcasesketch.metricbeat-client-get-host-snapshot-returns-null-for-a-host-that-has-never-reported`                         | `testcasesketch` | 0             |
| `testing.testcasesketch.metricbeat-client-get-host-snapshot-returns-the-newest-sample-with-memory-lan-ip-and-a-short-os-name`        | `testcasesketch` | 0             |
| `testing.testcasesketch.metricbeat-client-get-interface-rates-turns-counter-deltas-into-mbps-and-leaves-out-loopback-veth-fdcff2a3`  | `testcasesketch` | 0             |
| `testing.testcasesketch.metricbeat-client-get-load-average-returns-formatted-load-string-from-latest-doc`                            | `testcasesketch` | 0             |
| `testing.testcasesketch.metricbeat-client-get-load-average-throws-when-no-data-returned`                                             | `testcasesketch` | 0             |
| `testing.testcasesketch.metricbeat-client-get-memory-history-queries-with-memory-metricset-and-correct-field`                        | `testcasesketch` | 0             |
| `testing.testcasesketch.normalize-log-level-maps-s-to-s`                                                                             | `testcasesketch` | 0             |
| `testing.testcasesketch.normalize-log-level-treats-null-and-undefined-severity-as-info`                                              | `testcasesketch` | 0             |
| `testing.testcasesketch.other-events-leaves-out-the-security-alerts-which-are-the-ips-detections`                                    | `testcasesketch` | 0             |
| `testing.testcasesketch.parse-log-timestamp-parses-iso-8601-strings-to-epoch-ms`                                                     | `testcasesketch` | 0             |
| `testing.testcasesketch.parse-log-timestamp-returns-null-for-missing-or-unparsable-values`                                           | `testcasesketch` | 0             |
| `testing.testcasesketch.parse-port-mapping-reads-published-ports-with-and-without-a-bind-address`                                    | `testcasesketch` | 0             |
| `testing.testcasesketch.parse-port-mapping-skips-ports-that-are-exposed-but-not-published`                                           | `testcasesketch` | 0             |
| `testing.testcasesketch.relationships-of-lists-both-directions-with-a-readable-predicate`                                            | `testcasesketch` | 0             |
| `testing.testcasesketch.security-panel-does-not-name-a-client-with-no-ip-as-the-target-of-a-detection-with-no-destination`           | `testcasesketch` | 0             |
| `testing.testcasesketch.security-panel-names-each-end-of-a-detection-when-it-is-a-known-client`                                      | `testcasesketch` | 0             |
| `testing.testcasesketch.server-routes-cache-behavior-passes-correct-cache-ttl-for-cluster-endpoint`                                  | `testcasesketch` | 0             |
| `testing.testcasesketch.server-routes-cache-behavior-passes-correct-cache-ttl-for-docker-endpoint`                                   | `testcasesketch` | 0             |
| `testing.testcasesketch.server-routes-cache-behavior-passes-correct-cache-ttl-for-network-endpoint`                                  | `testcasesketch` | 0             |
| `testing.testcasesketch.server-routes-cache-behavior-passes-correct-cache-ttl-for-status-endpoint`                                   | `testcasesketch` | 0             |
| `testing.testcasesketch.server-routes-degradation-signaling-returns-200-when-no-services-are-degraded`                               | `testcasesketch` | 0             |
| `testing.testcasesketch.server-routes-degradation-signaling-returns-206-when-multiple-services-are-degraded`                         | `testcasesketch` | 0             |
| `testing.testcasesketch.server-routes-get-api-alerts-is-gone-the-homelab-has-no-alert-source-since-sig-noz-was-retired`              | `testcasesketch` | 0             |
| `testing.testcasesketch.server-routes-get-api-applications-returns-206-when-the-manifest-is-missing`                                 | `testcasesketch` | 0             |
| `testing.testcasesketch.server-routes-get-api-applications-returns-500-when-cache-fails`                                             | `testcasesketch` | 0             |
| `testing.testcasesketch.server-routes-get-api-applications-returns-applications-with-status-200-when-no-degradation`                 | `testcasesketch` | 0             |
| `testing.testcasesketch.server-routes-get-api-cluster-returns-500-when-cache-fails`                                                  | `testcasesketch` | 0             |
| `testing.testcasesketch.server-routes-get-api-cluster-returns-cluster-data-with-status-200-when-no-degradation`                      | `testcasesketch` | 0             |
| `testing.testcasesketch.server-routes-get-api-cluster-returns-cluster-data-with-status-206-when-degraded`                            | `testcasesketch` | 0             |
| `testing.testcasesketch.server-routes-get-api-docker-returns-docker-data-with-status-200-when-no-degradation`                        | `testcasesketch` | 0             |
| `testing.testcasesketch.server-routes-get-api-docker-returns-docker-data-with-status-206-when-degraded`                              | `testcasesketch` | 0             |
| `testing.testcasesketch.server-routes-get-api-logs-queries-apm-query-logs-and-maps-iso-timestamps-to-entries`                        | `testcasesketch` | 0             |
| `testing.testcasesketch.server-routes-get-api-logs-returns-empty-entries-with-unavailable-source-on-error`                           | `testcasesketch` | 0             |
| `testing.testcasesketch.server-routes-get-api-logs-returns-log-entries-from-the-elasticsearch-source`                                | `testcasesketch` | 0             |
| `testing.testcasesketch.server-routes-get-api-logs-returns-unavailable-when-the-mcp-call-fails`                                      | `testcasesketch` | 0             |
| `testing.testcasesketch.server-routes-get-api-logs-uses-a-10s-cache-ttl`                                                             | `testcasesketch` | 0             |
| `testing.testcasesketch.server-routes-get-api-network-returns-500-when-cache-fails`                                                  | `testcasesketch` | 0             |
| `testing.testcasesketch.server-routes-get-api-network-returns-network-data-with-status-200-when-no-degradation`                      | `testcasesketch` | 0             |
| `testing.testcasesketch.server-routes-get-api-network-returns-network-data-with-status-206-when-degraded`                            | `testcasesketch` | 0             |
| `testing.testcasesketch.server-routes-get-api-status-marks-the-udm-degraded-when-its-health-call-fails`                              | `testcasesketch` | 0             |
| `testing.testcasesketch.server-routes-get-api-status-reads-wan-throughput-and-ping-from-the-udm`                                     | `testcasesketch` | 0             |
| `testing.testcasesketch.server-routes-get-api-status-returns-500-when-cache-fails`                                                   | `testcasesketch` | 0             |
| `testing.testcasesketch.server-routes-get-api-status-returns-status-data`                                                            | `testcasesketch` | 0             |
| `testing.testcasesketch.server-routes-get-api-storage-returns-206-when-storage-data-is-degraded`                                     | `testcasesketch` | 0             |
| `testing.testcasesketch.server-routes-get-api-storage-returns-empty-filesystems-with-unavailable-source-on-error`                    | `testcasesketch` | 0             |
| `testing.testcasesketch.server-routes-get-api-storage-returns-filesystems-with-status-200-when-not-degraded`                         | `testcasesketch` | 0             |
| `testing.testcasesketch.server-routes-get-api-storage-uses-a-30s-cache-ttl`                                                          | `testcasesketch` | 0             |
| `testing.testcasesketch.server-routes-get-api-topology-returns-topology-data-with-status-200-when-no-degradation`                    | `testcasesketch` | 0             |
| `testing.testcasesketch.server-routes-get-api-topology-returns-topology-data-with-status-206-when-degraded`                          | `testcasesketch` | 0             |
| `testing.testcasesketch.server-routes-get-health-returns-200-with-ok-status`                                                         | `testcasesketch` | 0             |
| `testing.testcasesketch.server-routes-retired-chat-routes-s-s-is-gone-404`                                                           | `testcasesketch` | 0             |
| `testing.testcasesketch.time-ago-formats-recent-and-older-times`                                                                     | `testcasesketch` | 0             |
| `testing.testcasesketch.time-ago-returns-a-dash-for-missing-or-invalid-times`                                                        | `testcasesketch` | 0             |
| `testing.testcasesketch.to-graph-puts-the-layer-and-status-on-node-attributes-and-the-kind-on-edge-attributes`                       | `testcasesketch` | 0             |
| `testing.testcasesketch.to-iso-gives-an-empty-string-for-a-missing-or-unreadable-time`                                               | `testcasesketch` | 0             |
| `testing.testcasesketch.to-iso-reads-epoch-milliseconds-epoch-seconds-and-iso-strings`                                               | `testcasesketch` | 0             |
| `testing.testcasesketch.to-lan-graph-draws-a-detection-a-client-sent-from-the-client-to-the-outside-address`                         | `testcasesketch` | 0             |
| `testing.testcasesketch.to-lan-graph-draws-an-ips-detection-to-the-client-it-hit`                                                    | `testcasesketch` | 0             |
| `testing.testcasesketch.to-lan-graph-gives-each-wi-fi-network-ssid-its-own-body-whatever-the-lan-is-called`                          | `testcasesketch` | 0             |
| `testing.testcasesketch.to-lan-graph-gives-every-node-and-edge-a-unique-id`                                                          | `testcasesketch` | 0             |
| `testing.testcasesketch.to-lan-graph-groups-clients-by-network-under-the-udm-and-weights-them-by-traffic`                            | `testcasesketch` | 0             |
| `testing.testcasesketch.to-lan-graph-keeps-the-layout-key-when-only-byte-counters-move-a-little`                                     | `testcasesketch` | 0             |
| `testing.testcasesketch.transform-log-records-accepts-a-bare-array`                                                                  | `testcasesketch` | 0             |
| `testing.testcasesketch.transform-log-records-builds-ids-from-timestamp-and-service-when-there-is-no-trace`                          | `testcasesketch` | 0             |
| `testing.testcasesketch.transform-log-records-falls-back-to-now-only-when-the-timestamp-is-missing-or-unparsable`                    | `testcasesketch` | 0             |
| `testing.testcasesketch.transform-log-records-gives-distinct-ids-to-lines-that-share-a-trace-and-span`                               | `testcasesketch` | 0             |
| `testing.testcasesketch.transform-log-records-keeps-an-entry-id-stable-when-newer-lines-arrive-ahead-of-it`                          | `testcasesketch` | 0             |
| `testing.testcasesketch.transform-log-records-maps-apm-query-logs-records-to-log-entries`                                            | `testcasesketch` | 0             |
| `testing.testcasesketch.transform-log-records-returns-no-entries-for-an-empty-or-missing-result`                                     | `testcasesketch` | 0             |
| `testing.testcasesketch.transform-log-records-uses-a-non-sig-noz-fallback-for-op-when-service-is-missing-and-passes-null-47f46fca`   | `testcasesketch` | 0             |
| `testing.testcasesketch.transform-metrics-counts-running-containers-per-host-and-lists-apps-from-docker`                             | `testcasesketch` | 0             |
| `testing.testcasesketch.transform-metrics-fills-current-values-memory-disk-and-nic-throughput-for-a-live-host`                       | `testcasesketch` | 0             |
| `testing.testcasesketch.transform-metrics-marks-docker-degraded-when-the-inventory-is-unavailable`                                   | `testcasesketch` | 0             |
| `testing.testcasesketch.transform-metrics-marks-metricbeat-degraded-when-a-host-query-fails`                                         | `testcasesketch` | 0             |
| `testing.testcasesketch.transform-metrics-marks-the-udm-degraded-when-its-tools-fail`                                                | `testcasesketch` | 0             |
| `testing.testcasesketch.transform-metrics-reads-the-wan-link-speedtest-and-gateway-from-the-udm`                                     | `testcasesketch` | 0             |
| `testing.testcasesketch.transform-metrics-reports-nothing-degraded-when-every-source-answers`                                        | `testcasesketch` | 0             |
| `testing.testcasesketch.transform-metrics-reports-the-shortest-uptime-among-online-hosts`                                            | `testcasesketch` | 0             |
| `testing.testcasesketch.transform-metrics-shows-a-host-whose-last-metricbeat-sample-is-stale-as-offline-with-no-current-d46a301c`    | `testcasesketch` | 0             |
| `testing.testcasesketch.transform-network-data-builds-subsystems-in-canonical-order-wan-wlan-lan-vpn-www`                            | `testcasesketch` | 0             |
| `testing.testcasesketch.transform-network-data-counts-total-wired-and-wireless-clients`                                              | `testcasesketch` | 0             |
| `testing.testcasesketch.transform-network-data-degrades-udm-health-independently-when-health-call-fails`                             | `testcasesketch` | 0             |
| `testing.testcasesketch.transform-network-data-degrades-udm-ips-gracefully-when-the-ips-call-fails`                                  | `testcasesketch` | 0             |
| `testing.testcasesketch.transform-network-data-extracts-gateway-cpu-and-mem-from-the-wan-subsystems-gw-system-stats`                 | `testcasesketch` | 0             |
| `testing.testcasesketch.transform-network-data-lists-every-client-busiest-first-with-its-network-and-ap`                             | `testcasesketch` | 0             |
| `testing.testcasesketch.transform-network-data-maps-lan-subsystem-with-error-status-and-disconnected-switches`                       | `testcasesketch` | 0             |
| `testing.testcasesketch.transform-network-data-maps-vpn-active-and-total-peer-counts`                                                | `testcasesketch` | 0             |
| `testing.testcasesketch.transform-network-data-maps-wan-subsystem-latency-and-client-count`                                          | `testcasesketch` | 0             |
| `testing.testcasesketch.transform-network-data-maps-wlan-subsystem-with-error-status-and-disconnected-count`                         | `testcasesketch` | 0             |
| `testing.testcasesketch.transform-network-data-maps-www-latency`                                                                     | `testcasesketch` | 0             |
| `testing.testcasesketch.transform-network-data-reads-ips-detections-as-the-tool-returns-them`                                        | `testcasesketch` | 0             |
| `testing.testcasesketch.transform-network-data-reads-network-events-as-the-tool-returns-them`                                        | `testcasesketch` | 0             |
| `testing.testcasesketch.transform-network-data-reads-null-fields-the-tools-return-for-wired-and-ip-less-clients-and-events`          | `testcasesketch` | 0             |
| `testing.testcasesketch.transform-network-data-returns-empty-ips-events-and-events-arrays-when-both-fail`                            | `testcasesketch` | 0             |
| `testing.testcasesketch.transform-network-data-returns-no-degraded-sources-when-all-calls-succeed`                                   | `testcasesketch` | 0             |
| `testing.testcasesketch.transform-network-data-sorts-top-talkers-by-total-bytes-descending`                                          | `testcasesketch` | 0             |
| `testing.testcasesketch.use-api-fetch-json-degraded-data-handling-handles-empty-degraded-array`                                      | `testcasesketch` | 0             |
| `testing.testcasesketch.use-api-fetch-json-degraded-data-handling-includes-degraded-array-from-206-response`                         | `testcasesketch` | 0             |
| `testing.testcasesketch.use-api-fetch-json-degraded-data-handling-preserves-multiple-degraded-sources`                               | `testcasesketch` | 0             |
| `testing.testcasesketch.use-api-fetch-json-degraded-data-handling-sets-degraded-to-undefined-for-200-response`                       | `testcasesketch` | 0             |
| `testing.testcasesketch.use-api-fetch-json-edge-cases-handles-large-json-responses`                                                  | `testcasesketch` | 0             |
| `testing.testcasesketch.use-api-fetch-json-edge-cases-handles-response-with-boolean-value`                                           | `testcasesketch` | 0             |
| `testing.testcasesketch.use-api-fetch-json-edge-cases-handles-response-with-null-data`                                               | `testcasesketch` | 0             |
| `testing.testcasesketch.use-api-fetch-json-edge-cases-handles-response-with-numeric-value`                                           | `testcasesketch` | 0             |
| `testing.testcasesketch.use-api-fetch-json-edge-cases-throws-error-when-200-response-has-invalid-json-body`                          | `testcasesketch` | 0             |
| `testing.testcasesketch.use-api-fetch-json-edge-cases-throws-error-when-206-response-has-invalid-json-body`                          | `testcasesketch` | 0             |
| `testing.testcasesketch.use-api-fetch-json-error-responses-does-not-throw-for-206-status-partial-content`                            | `testcasesketch` | 0             |
| `testing.testcasesketch.use-api-fetch-json-error-responses-extracts-json-error-message-and-preserves-status-code`                    | `testcasesketch` | 0             |
| `testing.testcasesketch.use-api-fetch-json-error-responses-extracts-plain-text-error-message-and-preserves-status-code`              | `testcasesketch` | 0             |
| `testing.testcasesketch.use-api-fetch-json-error-responses-falls-back-to-default-message-when-error-body-parsing-fails`              | `testcasesketch` | 0             |
| `testing.testcasesketch.use-api-fetch-json-error-responses-throws-error-for-401-response`                                            | `testcasesketch` | 0             |
| `testing.testcasesketch.use-api-fetch-json-error-responses-throws-error-for-404-response`                                            | `testcasesketch` | 0             |
| `testing.testcasesketch.use-api-fetch-json-error-responses-throws-error-for-500-response`                                            | `testcasesketch` | 0             |
| `testing.testcasesketch.use-api-fetch-json-error-responses-throws-error-when-fetch-itself-fails`                                     | `testcasesketch` | 0             |
| `testing.testcasesketch.use-api-fetch-json-error-responses-throws-error-with-status-code-for-various-http-errors`                    | `testcasesketch` | 0             |
| `testing.testcasesketch.use-api-fetch-json-error-responses-truncates-long-plain-text-error-messages-to-100-characters`               | `testcasesketch` | 0             |
| `testing.testcasesketch.use-api-fetch-json-successful-responses-handles-206-partial-content-response-with-degraded-flag`             | `testcasesketch` | 0             |
| `testing.testcasesketch.use-api-fetch-json-successful-responses-parses-json-response-correctly`                                      | `testcasesketch` | 0             |
| `testing.testcasesketch.use-api-fetch-json-successful-responses-passes-url-to-fetch`                                                 | `testcasesketch` | 0             |
| `testing.testcasesketch.use-api-fetch-json-successful-responses-returns-data-for-200-response`                                       | `testcasesketch` | 0             |
| `testing.testcasesketch.use-api-react-query-hooks-use-logs-hook-returns-entries-and-the-elasticsearch-source`                        | `testcasesketch` | 0             |
| `testing.testcasesketch.use-persisted-state-hook-falls-back-to-default-value-when-local-storage-is-empty`                            | `testcasesketch` | 0             |
| `testing.testcasesketch.use-persisted-state-hook-handles-various-json-serializable-types`                                            | `testcasesketch` | 0             |
| `testing.testcasesketch.use-persisted-state-hook-handles-write-errors-gracefully`                                                    | `testcasesketch` | 0             |
| `testing.testcasesketch.use-persisted-state-hook-maintains-separate-values-for-different-keys`                                       | `testcasesketch` | 0             |
| `testing.testcasesketch.use-persisted-state-hook-reads-persisted-value-on-init`                                                      | `testcasesketch` | 0             |
| `testing.testcasesketch.use-persisted-state-hook-recovers-from-corrupted-json-with-default-value`                                    | `testcasesketch` | 0             |
| `testing.testcasesketch.use-persisted-state-hook-set-persisted-updates-state-and-writes-to-local-storage`                            | `testcasesketch` | 0             |
| `testing.testcasesketch.wan-history-drops-samples-older-than-30-minutes`                                                             | `testcasesketch` | 0             |
| `testing.testcasesketch.wan-history-keeps-samples-at-least-10-s-apart`                                                               | `testcasesketch` | 0             |
| `testing.testcasesketch.wan-rates-converts-the-udm-wan-byte-rates-to-mbps`                                                           | `testcasesketch` | 0             |
| `testing.testcasesketch.wan-rates-returns-null-without-a-wan-subsystem-or-rates`                                                     | `testcasesketch` | 0             |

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
  testing --> api
  testing --> application
  testing --> navigation
  testing --> ux
  class testing current
```

## Inter-Layer Relationships Table

| Relationship ID                                                 | Source Node                                                                                                                          | Dest Node                                                | Dest Layer    | Predicate | Cardinality  | Strength |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------- | ------------- | --------- | ------------ | -------- |
| `testing.testcasesketch.tests.navigation.route`                 | `testing.testcasesketch.app-shell-opens-the-command-palette-on-k-and-navigates-to-the-chosen-view`                                   | `navigation.route.cluster-topology`                      | `navigation`  | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.navigation.route`                 | `testing.testcasesketch.app-shell-renders-the-routed-view-inside-the-shell-with-the-cluster-as-its-title`                            | `navigation.route.cluster-overview`                      | `navigation`  | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.build-applications-falls-back-to-the-host-when-no-container-serves-it`                                       | `application.applicationfunction.build-applications`     | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.build-applications-has-no-applications-without-a-manifest`                                                   | `application.applicationfunction.build-applications`     | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.build-applications-lists-every-hostname-once-by-name`                                                        | `application.applicationfunction.build-applications`     | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.build-applications-maps-an-application-to-its-serving-container-and-alone-in-its-project-its-e11fae92`       | `application.applicationfunction.build-applications`     | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.build-applications-reaches-a-declared-application-without-a-hostname-on-the-lan-with-its-compose-ce6515b1`   | `application.applicationfunction.build-applications`     | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.build-applications-says-how-each-is-reached`                                                                 | `application.applicationfunction.build-applications`     | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.build-topology-carries-the-wan-from-the-internet-to-the-gateway-with-its-throughput`                         | `application.applicationfunction.build-topology`         | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.build-topology-draws-each-host-nic-off-the-gateway-and-the-tailnet-interface-off-tailscale`                  | `application.applicationfunction.build-topology`         | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.build-topology-puts-each-application-on-its-own-lane-proxied-by-caddy-and-served-by-its-containers-e986dd90` | `application.applicationfunction.build-topology`         | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.build-topology-puts-every-node-on-a-layer-and-every-edge-between-known-nodes`                                | `application.applicationfunction.build-topology`         | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.build-topology-routes-the-cloudflare-tunnel-through-its-connector-to-the-mcp-servers`                        | `application.applicationfunction.build-topology`         | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.build-topology-runs-a-lan-only-application-on-its-host-with-no-proxy-in-front`                               | `application.applicationfunction.build-topology`         | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.build-topology-shows-what-each-host-reaches-outside-the-homelab`                                             | `application.applicationfunction.build-topology`         | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.build-topology-still-draws-the-live-parts-without-a-manifest`                                                | `application.applicationfunction.build-topology`         | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.build-topology-takes-app-health-from-docker-and-host-status-from-metrics`                                    | `application.applicationfunction.build-topology`         | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.config-defaults-homelab-data-mcp-url-to-localhost-and-token-to-empty`                                        | `application.applicationcomponent.dashboard-server`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.config-defaults-host-to-localhost`                                                                           | `application.applicationcomponent.dashboard-server`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.config-defaults-port-to-3001`                                                                                | `application.applicationcomponent.dashboard-server`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.config-has-no-ntopng-settings-the-wan-comes-from-the-udm`                                                    | `application.applicationcomponent.dashboard-server`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.config-includes-all-expected-properties`                                                                     | `application.applicationcomponent.dashboard-server`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.config-no-longer-exposes-sig-noz-settings`                                                                   | `application.applicationcomponent.dashboard-server`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.config-reads-elasti-flow-credentials-from-environment`                                                       | `application.applicationcomponent.dashboard-server`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.config-reads-homelab-data-mcp-url-and-token-from-environment`                                                | `application.applicationcomponent.dashboard-server`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.config-reads-host-from-environment`                                                                          | `application.applicationcomponent.dashboard-server`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.config-reads-log-level-from-environment`                                                                     | `application.applicationcomponent.dashboard-server`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.config-reads-port-from-environment-with-numeric-parsing`                                                     | `application.applicationcomponent.dashboard-server`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.container-for-matches-by-name-by-compose-prefix-and-through-the-alias-table`                                 | `application.applicationfunction.build-topology`         | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.container-state-apps-from-docker-lists-every-container-as-an-application-on-its-host`                        | `application.applicationfunction.transform-metrics`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.container-state-apps-from-docker-maps-docker-state-and-health-onto-application-state`                        | `application.applicationfunction.transform-metrics`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.drawn-interfaces-keeps-busy-nics-and-the-tailnet-interface-and-drops-docker-bridges`                         | `application.applicationfunction.build-topology`         | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.drawn-interfaces-keeps-the-busiest-nic-when-every-nic-is-idle`                                               | `application.applicationfunction.build-topology`         | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.edge-weight-scales-throughput-and-daily-volume-capped-at-full-width`                                         | `application.applicationfunction.to-graph`               | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.elasti-flow-client-get-host-throughput-converts-bucket-bytes-into-mbps-averages-last-48-buckets`             | `application.applicationcomponent.elasti-flow-client`    | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.elasti-flow-client-get-host-throughput-derives-its-ip-map-from-server-registry-no-legacy-demo-ids`           | `application.applicationcomponent.elasti-flow-client`    | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.elasti-flow-client-get-host-throughput-matches-flows-by-every-address-of-registry-id-s`                      | `application.applicationcomponent.elasti-flow-client`    | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.elasti-flow-client-get-host-throughput-returns-for-an-unknown-host-id-not-in-the-registry`                   | `application.applicationcomponent.elasti-flow-client`    | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.elasti-flow-client-get-host-throughput-sends-basic-auth-header-when-credentials-are-configured`              | `application.applicationcomponent.elasti-flow-client`    | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.elasti-flow-client-get-host-throughput-throws-a-wrapped-error-on-http-failure`                               | `application.applicationcomponent.elasti-flow-client`    | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.elasti-flow-client-get-host-throughput-treats-null-bucket-values-as-0`                                       | `application.applicationcomponent.elasti-flow-client`    | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.get-cached-data-calls-error-handler-on-generator-failure`                                                    | `application.applicationfunction.get-cached-data`        | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.get-cached-data-handles-missing-ttl-boundary-correctly`                                                      | `application.applicationfunction.get-cached-data`        | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.get-cached-data-handles-multiple-independent-cache-keys`                                                     | `application.applicationfunction.get-cached-data`        | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.get-cached-data-immediately-regenerates-data-exactly-at-ttl-boundary`                                        | `application.applicationfunction.get-cached-data`        | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.get-cached-data-prevents-stale-data-from-being-returned-after-miss`                                          | `application.applicationfunction.get-cached-data`        | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.get-cached-data-regenerates-data-when-cache-expires`                                                         | `application.applicationfunction.get-cached-data`        | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.get-cached-data-returns-cached-data-when-within-ttl`                                                         | `application.applicationfunction.get-cached-data`        | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.latest-fill-gaps-carries-values-across-empty-buckets-and-drops-leading-gaps`                                 | `application.applicationfunction.transform-metrics`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.latest-fill-gaps-takes-the-newest-bucket-that-has-data`                                                      | `application.applicationfunction.transform-metrics`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.mcp-client-call-tool-accepts-a-plain-json-response-instead-of-sse`                                           | `application.applicationcomponent.mcp-client`            | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.mcp-client-call-tool-cancels-the-body-of-an-error-response`                                                  | `application.applicationcomponent.mcp-client`            | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.mcp-client-call-tool-falls-back-to-content-array-when-structured-content-is-absent-and-no-type-field`        | `application.applicationcomponent.mcp-client`            | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.mcp-client-call-tool-initializes-a-session-then-calls-the-tool-with-its-arguments`                           | `application.applicationcomponent.mcp-client`            | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.mcp-client-call-tool-json-parses-a-single-text-content-item-when-structured-content-is-absent`               | `application.applicationcomponent.mcp-client`            | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.mcp-client-call-tool-omits-auth-header-when-no-token-configured`                                             | `application.applicationcomponent.mcp-client`            | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.mcp-client-call-tool-re-initializes-once-when-the-server-forgets-the-session-404`                            | `application.applicationcomponent.mcp-client`            | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.mcp-client-call-tool-recovers-every-concurrent-call-after-a-server-restart-with-one-handshake`               | `application.applicationcomponent.mcp-client`            | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.mcp-client-call-tool-returns-raw-string-when-single-text-item-is-not-valid-json`                             | `application.applicationcomponent.mcp-client`            | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.mcp-client-call-tool-reuses-one-session-across-calls-including-concurrent-ones`                              | `application.applicationcomponent.mcp-client`            | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.mcp-client-call-tool-sends-bearer-auth-accept-for-json-and-sse-and-the-session-id-after-initialize`          | `application.applicationcomponent.mcp-client`            | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.mcp-client-call-tool-throws-on-a-json-rpc-error`                                                             | `application.applicationcomponent.mcp-client`            | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.mcp-client-call-tool-throws-on-http-error-and-retries-the-handshake-next-time`                               | `application.applicationcomponent.mcp-client`            | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.mcp-client-call-tool-throws-on-network-failure`                                                              | `application.applicationcomponent.mcp-client`            | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.mcp-client-call-tool-throws-when-the-tool-result-has-is-error`                                               | `application.applicationcomponent.mcp-client`            | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.mcp-client-call-tool-wraps-non-error-throws`                                                                 | `application.applicationcomponent.mcp-client`            | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.mcp-client-parse-sse-messages-joins-multi-line-data-and-skips-non-json-events`                               | `application.applicationcomponent.mcp-client`            | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.mcp-client-timeouts-times-out-while-the-tool-is-still-running-after-the-headers-arrived`                     | `application.applicationcomponent.mcp-client`            | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.mcp-client-timeouts-waits-for-a-slow-tool-within-a-longer-budget`                                            | `application.applicationcomponent.mcp-client`            | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.mcp-transformer-transform-docker-data-degrades-to-unavailable-when-the-mcp-tool-call-throws`                 | `application.applicationfunction.transform-docker-data`  | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.mcp-transformer-transform-docker-data-returns-empty-hosts-when-the-tool-result-has-no-hosts-array`           | `application.applicationfunction.transform-docker-data`  | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.mcp-transformer-transform-docker-data-returns-hosts-from-the-list-containers-mcp-tool`                       | `application.applicationfunction.transform-docker-data`  | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.metricbeat-client-get-cpu-history-keeps-empty-buckets-as-null-so-callers-can-tell-no-data-from-0`            | `application.applicationcomponent.metricbeat-client`     | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.metricbeat-client-get-cpu-history-queries-metricbeat-index-with-cpu-metricset`                               | `application.applicationcomponent.metricbeat-client`     | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.metricbeat-client-get-cpu-history-returns-percentage-array-from-norm-pct-values`                             | `application.applicationcomponent.metricbeat-client`     | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.metricbeat-client-get-cpu-history-sends-basic-auth-header`                                                   | `application.applicationcomponent.metricbeat-client`     | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.metricbeat-client-get-cpu-history-throws-on-http-error`                                                      | `application.applicationcomponent.metricbeat-client`     | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.metricbeat-client-get-disk-history-queries-with-filesystem-metricset-and-mount-point-filter`                 | `application.applicationcomponent.metricbeat-client`     | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.metricbeat-client-get-host-snapshot-returns-null-for-a-host-that-has-never-reported`                         | `application.applicationcomponent.metricbeat-client`     | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.metricbeat-client-get-host-snapshot-returns-the-newest-sample-with-memory-lan-ip-and-a-short-os-name`        | `application.applicationcomponent.metricbeat-client`     | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.metricbeat-client-get-interface-rates-turns-counter-deltas-into-mbps-and-leaves-out-loopback-veth-fdcff2a3`  | `application.applicationcomponent.metricbeat-client`     | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.metricbeat-client-get-load-average-returns-formatted-load-string-from-latest-doc`                            | `application.applicationcomponent.metricbeat-client`     | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.metricbeat-client-get-load-average-throws-when-no-data-returned`                                             | `application.applicationcomponent.metricbeat-client`     | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.metricbeat-client-get-memory-history-queries-with-memory-metricset-and-correct-field`                        | `application.applicationcomponent.metricbeat-client`     | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.normalize-log-level-maps-s-to-s`                                                                             | `application.applicationfunction.transform-log-records`  | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.normalize-log-level-treats-null-and-undefined-severity-as-info`                                              | `application.applicationfunction.transform-log-records`  | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                       | `testing.testcasesketch.other-events-leaves-out-the-security-alerts-which-are-the-ips-detections`                                    | `ux.subview.security-panel`                              | `ux`          | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.parse-log-timestamp-parses-iso-8601-strings-to-epoch-ms`                                                     | `application.applicationfunction.transform-log-records`  | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.parse-log-timestamp-returns-null-for-missing-or-unparsable-values`                                           | `application.applicationfunction.transform-log-records`  | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.parse-port-mapping-reads-published-ports-with-and-without-a-bind-address`                                    | `application.applicationcomponent.dashboard-client`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.parse-port-mapping-skips-ports-that-are-exposed-but-not-published`                                           | `application.applicationcomponent.dashboard-client`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.relationships-of-lists-both-directions-with-a-readable-predicate`                                            | `application.applicationfunction.relationships-of`       | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                       | `testing.testcasesketch.security-panel-does-not-name-a-client-with-no-ip-as-the-target-of-a-detection-with-no-destination`           | `ux.subview.security-panel`                              | `ux`          | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                       | `testing.testcasesketch.security-panel-names-each-end-of-a-detection-when-it-is-a-known-client`                                      | `ux.subview.security-panel`                              | `ux`          | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`                    | `testing.testcasesketch.server-routes-cache-behavior-passes-correct-cache-ttl-for-cluster-endpoint`                                  | `api.operation.get-api-cluster`                          | `api`         | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`                    | `testing.testcasesketch.server-routes-cache-behavior-passes-correct-cache-ttl-for-docker-endpoint`                                   | `api.operation.get-api-docker`                           | `api`         | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`                    | `testing.testcasesketch.server-routes-cache-behavior-passes-correct-cache-ttl-for-network-endpoint`                                  | `api.operation.get-api-network`                          | `api`         | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`                    | `testing.testcasesketch.server-routes-cache-behavior-passes-correct-cache-ttl-for-status-endpoint`                                   | `api.operation.get-api-status`                           | `api`         | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.server-routes-degradation-signaling-returns-200-when-no-services-are-degraded`                               | `application.applicationcomponent.dashboard-server`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.server-routes-degradation-signaling-returns-206-when-multiple-services-are-degraded`                         | `application.applicationcomponent.dashboard-server`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.server-routes-get-api-alerts-is-gone-the-homelab-has-no-alert-source-since-sig-noz-was-retired`              | `application.applicationcomponent.dashboard-server`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`                    | `testing.testcasesketch.server-routes-get-api-applications-returns-206-when-the-manifest-is-missing`                                 | `api.operation.get-api-applications`                     | `api`         | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`                    | `testing.testcasesketch.server-routes-get-api-applications-returns-500-when-cache-fails`                                             | `api.operation.get-api-applications`                     | `api`         | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`                    | `testing.testcasesketch.server-routes-get-api-applications-returns-applications-with-status-200-when-no-degradation`                 | `api.operation.get-api-applications`                     | `api`         | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`                    | `testing.testcasesketch.server-routes-get-api-cluster-returns-500-when-cache-fails`                                                  | `api.operation.get-api-cluster`                          | `api`         | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`                    | `testing.testcasesketch.server-routes-get-api-cluster-returns-cluster-data-with-status-200-when-no-degradation`                      | `api.operation.get-api-cluster`                          | `api`         | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`                    | `testing.testcasesketch.server-routes-get-api-cluster-returns-cluster-data-with-status-206-when-degraded`                            | `api.operation.get-api-cluster`                          | `api`         | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`                    | `testing.testcasesketch.server-routes-get-api-docker-returns-docker-data-with-status-200-when-no-degradation`                        | `api.operation.get-api-docker`                           | `api`         | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`                    | `testing.testcasesketch.server-routes-get-api-docker-returns-docker-data-with-status-206-when-degraded`                              | `api.operation.get-api-docker`                           | `api`         | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`                    | `testing.testcasesketch.server-routes-get-api-logs-queries-apm-query-logs-and-maps-iso-timestamps-to-entries`                        | `api.operation.get-api-logs`                             | `api`         | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`                    | `testing.testcasesketch.server-routes-get-api-logs-returns-empty-entries-with-unavailable-source-on-error`                           | `api.operation.get-api-logs`                             | `api`         | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`                    | `testing.testcasesketch.server-routes-get-api-logs-returns-log-entries-from-the-elasticsearch-source`                                | `api.operation.get-api-logs`                             | `api`         | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`                    | `testing.testcasesketch.server-routes-get-api-logs-returns-unavailable-when-the-mcp-call-fails`                                      | `api.operation.get-api-logs`                             | `api`         | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`                    | `testing.testcasesketch.server-routes-get-api-logs-uses-a-10s-cache-ttl`                                                             | `api.operation.get-api-logs`                             | `api`         | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`                    | `testing.testcasesketch.server-routes-get-api-network-returns-500-when-cache-fails`                                                  | `api.operation.get-api-network`                          | `api`         | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`                    | `testing.testcasesketch.server-routes-get-api-network-returns-network-data-with-status-200-when-no-degradation`                      | `api.operation.get-api-network`                          | `api`         | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`                    | `testing.testcasesketch.server-routes-get-api-network-returns-network-data-with-status-206-when-degraded`                            | `api.operation.get-api-network`                          | `api`         | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`                    | `testing.testcasesketch.server-routes-get-api-status-marks-the-udm-degraded-when-its-health-call-fails`                              | `api.operation.get-api-status`                           | `api`         | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`                    | `testing.testcasesketch.server-routes-get-api-status-reads-wan-throughput-and-ping-from-the-udm`                                     | `api.operation.get-api-status`                           | `api`         | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`                    | `testing.testcasesketch.server-routes-get-api-status-returns-500-when-cache-fails`                                                   | `api.operation.get-api-status`                           | `api`         | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`                    | `testing.testcasesketch.server-routes-get-api-status-returns-status-data`                                                            | `api.operation.get-api-status`                           | `api`         | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`                    | `testing.testcasesketch.server-routes-get-api-storage-returns-206-when-storage-data-is-degraded`                                     | `api.operation.get-api-storage`                          | `api`         | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`                    | `testing.testcasesketch.server-routes-get-api-storage-returns-empty-filesystems-with-unavailable-source-on-error`                    | `api.operation.get-api-storage`                          | `api`         | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`                    | `testing.testcasesketch.server-routes-get-api-storage-returns-filesystems-with-status-200-when-not-degraded`                         | `api.operation.get-api-storage`                          | `api`         | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`                    | `testing.testcasesketch.server-routes-get-api-storage-uses-a-30s-cache-ttl`                                                          | `api.operation.get-api-storage`                          | `api`         | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`                    | `testing.testcasesketch.server-routes-get-api-topology-returns-topology-data-with-status-200-when-no-degradation`                    | `api.operation.get-api-topology`                         | `api`         | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`                    | `testing.testcasesketch.server-routes-get-api-topology-returns-topology-data-with-status-206-when-degraded`                          | `api.operation.get-api-topology`                         | `api`         | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.api.operation`                    | `testing.testcasesketch.server-routes-get-health-returns-200-with-ok-status`                                                         | `api.operation.get-health`                               | `api`         | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.server-routes-retired-chat-routes-s-s-is-gone-404`                                                           | `application.applicationcomponent.dashboard-server`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.time-ago-formats-recent-and-older-times`                                                                     | `application.applicationcomponent.dashboard-client`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.time-ago-returns-a-dash-for-missing-or-invalid-times`                                                        | `application.applicationcomponent.dashboard-client`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.to-graph-puts-the-layer-and-status-on-node-attributes-and-the-kind-on-edge-attributes`                       | `application.applicationfunction.to-graph`               | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.to-iso-gives-an-empty-string-for-a-missing-or-unreadable-time`                                               | `application.applicationfunction.transform-network-data` | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.to-iso-reads-epoch-milliseconds-epoch-seconds-and-iso-strings`                                               | `application.applicationfunction.transform-network-data` | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.to-lan-graph-draws-a-detection-a-client-sent-from-the-client-to-the-outside-address`                         | `application.applicationfunction.to-lan-graph`           | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.to-lan-graph-draws-an-ips-detection-to-the-client-it-hit`                                                    | `application.applicationfunction.to-lan-graph`           | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.to-lan-graph-gives-each-wi-fi-network-ssid-its-own-body-whatever-the-lan-is-called`                          | `application.applicationfunction.to-lan-graph`           | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.to-lan-graph-gives-every-node-and-edge-a-unique-id`                                                          | `application.applicationfunction.to-lan-graph`           | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.to-lan-graph-groups-clients-by-network-under-the-udm-and-weights-them-by-traffic`                            | `application.applicationfunction.to-lan-graph`           | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.to-lan-graph-keeps-the-layout-key-when-only-byte-counters-move-a-little`                                     | `application.applicationfunction.to-lan-graph`           | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.transform-log-records-accepts-a-bare-array`                                                                  | `application.applicationfunction.transform-log-records`  | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.transform-log-records-builds-ids-from-timestamp-and-service-when-there-is-no-trace`                          | `application.applicationfunction.transform-log-records`  | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.transform-log-records-falls-back-to-now-only-when-the-timestamp-is-missing-or-unparsable`                    | `application.applicationfunction.transform-log-records`  | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.transform-log-records-gives-distinct-ids-to-lines-that-share-a-trace-and-span`                               | `application.applicationfunction.transform-log-records`  | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.transform-log-records-keeps-an-entry-id-stable-when-newer-lines-arrive-ahead-of-it`                          | `application.applicationfunction.transform-log-records`  | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.transform-log-records-maps-apm-query-logs-records-to-log-entries`                                            | `application.applicationfunction.transform-log-records`  | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.transform-log-records-returns-no-entries-for-an-empty-or-missing-result`                                     | `application.applicationfunction.transform-log-records`  | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.transform-log-records-uses-a-non-sig-noz-fallback-for-op-when-service-is-missing-and-passes-null-47f46fca`   | `application.applicationfunction.transform-log-records`  | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.transform-metrics-counts-running-containers-per-host-and-lists-apps-from-docker`                             | `application.applicationfunction.transform-metrics`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.transform-metrics-fills-current-values-memory-disk-and-nic-throughput-for-a-live-host`                       | `application.applicationfunction.transform-metrics`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.transform-metrics-marks-docker-degraded-when-the-inventory-is-unavailable`                                   | `application.applicationfunction.transform-metrics`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.transform-metrics-marks-metricbeat-degraded-when-a-host-query-fails`                                         | `application.applicationfunction.transform-metrics`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.transform-metrics-marks-the-udm-degraded-when-its-tools-fail`                                                | `application.applicationfunction.transform-metrics`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.transform-metrics-reads-the-wan-link-speedtest-and-gateway-from-the-udm`                                     | `application.applicationfunction.transform-metrics`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.transform-metrics-reports-nothing-degraded-when-every-source-answers`                                        | `application.applicationfunction.transform-metrics`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.transform-metrics-reports-the-shortest-uptime-among-online-hosts`                                            | `application.applicationfunction.transform-metrics`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.transform-metrics-shows-a-host-whose-last-metricbeat-sample-is-stale-as-offline-with-no-current-d46a301c`    | `application.applicationfunction.transform-metrics`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.transform-network-data-builds-subsystems-in-canonical-order-wan-wlan-lan-vpn-www`                            | `application.applicationfunction.transform-network-data` | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.transform-network-data-counts-total-wired-and-wireless-clients`                                              | `application.applicationfunction.transform-network-data` | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.transform-network-data-degrades-udm-health-independently-when-health-call-fails`                             | `application.applicationfunction.transform-network-data` | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.transform-network-data-degrades-udm-ips-gracefully-when-the-ips-call-fails`                                  | `application.applicationfunction.transform-network-data` | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.transform-network-data-extracts-gateway-cpu-and-mem-from-the-wan-subsystems-gw-system-stats`                 | `application.applicationfunction.transform-network-data` | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.transform-network-data-lists-every-client-busiest-first-with-its-network-and-ap`                             | `application.applicationfunction.transform-network-data` | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.transform-network-data-maps-lan-subsystem-with-error-status-and-disconnected-switches`                       | `application.applicationfunction.transform-network-data` | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.transform-network-data-maps-vpn-active-and-total-peer-counts`                                                | `application.applicationfunction.transform-network-data` | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.transform-network-data-maps-wan-subsystem-latency-and-client-count`                                          | `application.applicationfunction.transform-network-data` | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.transform-network-data-maps-wlan-subsystem-with-error-status-and-disconnected-count`                         | `application.applicationfunction.transform-network-data` | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.transform-network-data-maps-www-latency`                                                                     | `application.applicationfunction.transform-network-data` | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.transform-network-data-reads-ips-detections-as-the-tool-returns-them`                                        | `application.applicationfunction.transform-network-data` | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.transform-network-data-reads-network-events-as-the-tool-returns-them`                                        | `application.applicationfunction.transform-network-data` | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.transform-network-data-reads-null-fields-the-tools-return-for-wired-and-ip-less-clients-and-events`          | `application.applicationfunction.transform-network-data` | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.transform-network-data-returns-empty-ips-events-and-events-arrays-when-both-fail`                            | `application.applicationfunction.transform-network-data` | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.transform-network-data-returns-no-degraded-sources-when-all-calls-succeed`                                   | `application.applicationfunction.transform-network-data` | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.transform-network-data-sorts-top-talkers-by-total-bytes-descending`                                          | `application.applicationfunction.transform-network-data` | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.use-api-fetch-json-degraded-data-handling-handles-empty-degraded-array`                                      | `application.applicationfunction.fetch-json`             | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.use-api-fetch-json-degraded-data-handling-includes-degraded-array-from-206-response`                         | `application.applicationfunction.fetch-json`             | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.use-api-fetch-json-degraded-data-handling-preserves-multiple-degraded-sources`                               | `application.applicationfunction.fetch-json`             | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.use-api-fetch-json-degraded-data-handling-sets-degraded-to-undefined-for-200-response`                       | `application.applicationfunction.fetch-json`             | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.use-api-fetch-json-edge-cases-handles-large-json-responses`                                                  | `application.applicationfunction.fetch-json`             | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.use-api-fetch-json-edge-cases-handles-response-with-boolean-value`                                           | `application.applicationfunction.fetch-json`             | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.use-api-fetch-json-edge-cases-handles-response-with-null-data`                                               | `application.applicationfunction.fetch-json`             | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.use-api-fetch-json-edge-cases-handles-response-with-numeric-value`                                           | `application.applicationfunction.fetch-json`             | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.use-api-fetch-json-edge-cases-throws-error-when-200-response-has-invalid-json-body`                          | `application.applicationfunction.fetch-json`             | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.use-api-fetch-json-edge-cases-throws-error-when-206-response-has-invalid-json-body`                          | `application.applicationfunction.fetch-json`             | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.use-api-fetch-json-error-responses-does-not-throw-for-206-status-partial-content`                            | `application.applicationfunction.fetch-json`             | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.use-api-fetch-json-error-responses-extracts-json-error-message-and-preserves-status-code`                    | `application.applicationfunction.fetch-json`             | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.use-api-fetch-json-error-responses-extracts-plain-text-error-message-and-preserves-status-code`              | `application.applicationfunction.fetch-json`             | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.use-api-fetch-json-error-responses-falls-back-to-default-message-when-error-body-parsing-fails`              | `application.applicationfunction.fetch-json`             | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.use-api-fetch-json-error-responses-throws-error-for-401-response`                                            | `application.applicationfunction.fetch-json`             | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.use-api-fetch-json-error-responses-throws-error-for-404-response`                                            | `application.applicationfunction.fetch-json`             | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.use-api-fetch-json-error-responses-throws-error-for-500-response`                                            | `application.applicationfunction.fetch-json`             | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.use-api-fetch-json-error-responses-throws-error-when-fetch-itself-fails`                                     | `application.applicationfunction.fetch-json`             | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.use-api-fetch-json-error-responses-throws-error-with-status-code-for-various-http-errors`                    | `application.applicationfunction.fetch-json`             | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.use-api-fetch-json-error-responses-truncates-long-plain-text-error-messages-to-100-characters`               | `application.applicationfunction.fetch-json`             | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.use-api-fetch-json-successful-responses-handles-206-partial-content-response-with-degraded-flag`             | `application.applicationfunction.fetch-json`             | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.use-api-fetch-json-successful-responses-parses-json-response-correctly`                                      | `application.applicationfunction.fetch-json`             | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.use-api-fetch-json-successful-responses-passes-url-to-fetch`                                                 | `application.applicationfunction.fetch-json`             | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.use-api-fetch-json-successful-responses-returns-data-for-200-response`                                       | `application.applicationfunction.fetch-json`             | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.use-api-react-query-hooks-use-logs-hook-returns-entries-and-the-elasticsearch-source`                        | `application.applicationfunction.use-logs`               | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.use-persisted-state-hook-falls-back-to-default-value-when-local-storage-is-empty`                            | `application.applicationcomponent.dashboard-client`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.use-persisted-state-hook-handles-various-json-serializable-types`                                            | `application.applicationcomponent.dashboard-client`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.use-persisted-state-hook-handles-write-errors-gracefully`                                                    | `application.applicationcomponent.dashboard-client`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.use-persisted-state-hook-maintains-separate-values-for-different-keys`                                       | `application.applicationcomponent.dashboard-client`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.use-persisted-state-hook-reads-persisted-value-on-init`                                                      | `application.applicationcomponent.dashboard-client`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.use-persisted-state-hook-recovers-from-corrupted-json-with-default-value`                                    | `application.applicationcomponent.dashboard-client`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationcomponent` | `testing.testcasesketch.use-persisted-state-hook-set-persisted-updates-state-and-writes-to-local-storage`                            | `application.applicationcomponent.dashboard-client`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.wan-history-drops-samples-older-than-30-minutes`                                                             | `application.applicationfunction.record-wan-sample`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.wan-history-keeps-samples-at-least-10-s-apart`                                                               | `application.applicationfunction.record-wan-sample`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.wan-rates-converts-the-udm-wan-byte-rates-to-mbps`                                                           | `application.applicationfunction.record-wan-sample`      | `application` | `tests`   | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`  | `testing.testcasesketch.wan-rates-returns-null-without-a-wan-subsystem-or-rates`                                                     | `application.applicationfunction.record-wan-sample`      | `application` | `tests`   | many-to-many | medium   |

## Element Reference

### App shell &gt; opens the command palette on ⌘K and navigates to the chosen view {#app-shell-opens-the-command-palette-on-k-and-navigates-to-the-chosen-view}

**ID**: `testing.testcasesketch.app-shell-opens-the-command-palette-on-k-and-navigates-to-the-chosen-view`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                     | Predicate | Direction |
| ----------- | ----------------------------------- | --------- | --------- |
| inter-layer | `navigation.route.cluster-topology` | `tests`   | outbound  |

### App shell &gt; persists the sidebar collapse toggle {#app-shell-persists-the-sidebar-collapse-toggle}

**ID**: `testing.testcasesketch.app-shell-persists-the-sidebar-collapse-toggle`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

### App shell &gt; renders the routed view inside the shell with the cluster as its title {#app-shell-renders-the-routed-view-inside-the-shell-with-the-cluster-as-its-title}

**ID**: `testing.testcasesketch.app-shell-renders-the-routed-view-inside-the-shell-with-the-cluster-as-its-title`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                     | Predicate | Direction |
| ----------- | ----------------------------------- | --------- | --------- |
| inter-layer | `navigation.route.cluster-overview` | `tests`   | outbound  |

### buildApplications &gt; falls back to the host when no container serves it {#buildapplications-falls-back-to-the-host-when-no-container-serves-it}

**ID**: `testing.testcasesketch.build-applications-falls-back-to-the-host-when-no-container-serves-it`

**Type**: `testcasesketch`

An application outside Docker takes its host's state: offline for an offline host, unknown otherwise or for an unknown address.

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                      | Predicate | Direction |
| ----------- | ---------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.build-applications` | `tests`   | outbound  |

### buildApplications &gt; has no applications without a manifest {#buildapplications-has-no-applications-without-a-manifest}

**ID**: `testing.testcasesketch.build-applications-has-no-applications-without-a-manifest`

**Type**: `testcasesketch`

Without the edge manifest the list is empty.

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                      | Predicate | Direction |
| ----------- | ---------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.build-applications` | `tests`   | outbound  |

### buildApplications &gt; lists every hostname and declared application once, by name {#buildapplications-lists-every-hostname-and-declared-application-once-by-name}

**ID**: `testing.testcasesketch.build-applications-lists-every-hostname-once-by-name`

**Type**: `testcasesketch`

Caddy virtual hosts, tunnel routes and declared applications become one application each, sorted by name; a declared application reached at a hostname (kibana) stays one entry, keyed by its hostname.

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                      | Predicate | Direction |
| ----------- | ---------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.build-applications` | `tests`   | outbound  |

### buildApplications &gt; maps an application to its serving container and, alone in its project, its Compose neighbours {#buildapplications-maps-an-application-to-its-serving-container-and-alone-in-its-project-its-compose-neighbours}

**ID**: `testing.testcasesketch.build-applications-maps-an-application-to-its-serving-container-and-alone-in-its-project-its-e11fae92`

**Type**: `testcasesketch`

kibana brings elasticsearch from its project; phone-home's routes each show only their own MCP server; an unhealthy server makes the application err.

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                      | Predicate | Direction |
| ----------- | ---------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.build-applications` | `tests`   | outbound  |

### buildApplications &gt; reaches a declared application without a hostname on the LAN, with its Compose project {#buildapplications-reaches-a-declared-application-without-a-hostname-on-the-lan-with-its-compose-project}

**ID**: `testing.testcasesketch.build-applications-reaches-a-declared-application-without-a-hostname-on-the-lan-with-its-compose-ce6515b1`

**Type**: `testcasesketch`

infisical, declared with no hostname, is reached on the LAN at hp7052's address and port, with its db and redis containers.

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                      | Predicate | Direction |
| ----------- | ---------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.build-applications` | `tests`   | outbound  |

### buildApplications &gt; says how each is reached {#buildapplications-says-how-each-is-reached}

**ID**: `testing.testcasesketch.build-applications-says-how-each-is-reached`

**Type**: `testcasesketch`

Tailnet and LAN virtual hosts and Cloudflare routes carry their access, host and upstream.

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                      | Predicate | Direction |
| ----------- | ---------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.build-applications` | `tests`   | outbound  |

### buildTopology &gt; carries the WAN from the internet to the gateway with its throughput {#buildtopology-carries-the-wan-from-the-internet-to-the-gateway-with-its-throughput}

**ID**: `testing.testcasesketch.build-topology-carries-the-wan-from-the-internet-to-the-gateway-with-its-throughput`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                  | Predicate | Direction |
| ----------- | ------------------------------------------------ | --------- | --------- |
| inter-layer | `application.applicationfunction.build-topology` | `tests`   | outbound  |

### buildTopology &gt; draws each host NIC off the gateway and the tailnet interface off Tailscale {#buildtopology-draws-each-host-nic-off-the-gateway-and-the-tailnet-interface-off-tailscale}

**ID**: `testing.testcasesketch.build-topology-draws-each-host-nic-off-the-gateway-and-the-tailnet-interface-off-tailscale`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                  | Predicate | Direction |
| ----------- | ------------------------------------------------ | --------- | --------- |
| inter-layer | `application.applicationfunction.build-topology` | `tests`   | outbound  |

### buildTopology &gt; runs each application on its host, proxied by Caddy, with its containers under it {#buildtopology-runs-each-application-on-its-host-proxied-by-caddy-with-its-containers-under-it}

**ID**: `testing.testcasesketch.build-topology-puts-each-application-on-its-own-lane-proxied-by-caddy-and-served-by-its-containers-e986dd90`

**Type**: `testcasesketch`

kibana and dashboard run on their hosts and contain their containers, which no longer hang off the host; context-helpers runs on its host with no containers and is proxied as LAN; matrix has nothing running it.

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                  | Predicate | Direction |
| ----------- | ------------------------------------------------ | --------- | --------- |
| inter-layer | `application.applicationfunction.build-topology` | `tests`   | outbound  |

### buildTopology &gt; puts every node on a layer and every edge between known nodes {#buildtopology-puts-every-node-on-a-layer-and-every-edge-between-known-nodes}

**ID**: `testing.testcasesketch.build-topology-puts-every-node-on-a-layer-and-every-edge-between-known-nodes`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                  | Predicate | Direction |
| ----------- | ------------------------------------------------ | --------- | --------- |
| inter-layer | `application.applicationfunction.build-topology` | `tests`   | outbound  |

### buildTopology &gt; runs the Cloudflare tunnel to its connector, which proxies the tunnel's applications {#buildtopology-runs-the-cloudflare-tunnel-to-its-connector-which-proxies-the-tunnel-s-applications}

**ID**: `testing.testcasesketch.build-topology-routes-the-cloudflare-tunnel-through-its-connector-to-the-mcp-servers`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                  | Predicate | Direction |
| ----------- | ------------------------------------------------ | --------- | --------- |
| inter-layer | `application.applicationfunction.build-topology` | `tests`   | outbound  |

### buildTopology &gt; runs a LAN-only application on its host, with no proxy in front {#buildtopology-runs-a-lan-only-application-on-its-host-with-no-proxy-in-front}

**ID**: `testing.testcasesketch.build-topology-runs-a-lan-only-application-on-its-host-with-no-proxy-in-front`

**Type**: `testcasesketch`

ntopng, declared with no hostname, runs on t5610 and contains its container, and nothing proxies it.

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                  | Predicate | Direction |
| ----------- | ------------------------------------------------ | --------- | --------- |
| inter-layer | `application.applicationfunction.build-topology` | `tests`   | outbound  |

### buildTopology &gt; shows what each host reaches outside the homelab {#buildtopology-shows-what-each-host-reaches-outside-the-homelab}

**ID**: `testing.testcasesketch.build-topology-shows-what-each-host-reaches-outside-the-homelab`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                  | Predicate | Direction |
| ----------- | ------------------------------------------------ | --------- | --------- |
| inter-layer | `application.applicationfunction.build-topology` | `tests`   | outbound  |

### buildTopology &gt; still draws the live parts without a manifest {#buildtopology-still-draws-the-live-parts-without-a-manifest}

**ID**: `testing.testcasesketch.build-topology-still-draws-the-live-parts-without-a-manifest`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                  | Predicate | Direction |
| ----------- | ------------------------------------------------ | --------- | --------- |
| inter-layer | `application.applicationfunction.build-topology` | `tests`   | outbound  |

### buildTopology &gt; takes container health from Docker and host status from metrics {#buildtopology-takes-container-health-from-docker-and-host-status-from-metrics}

**ID**: `testing.testcasesketch.build-topology-takes-app-health-from-docker-and-host-status-from-metrics`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                  | Predicate | Direction |
| ----------- | ------------------------------------------------ | --------- | --------- |
| inter-layer | `application.applicationfunction.build-topology` | `tests`   | outbound  |

### config &gt; defaults homelab-data MCP URL to localhost and token to empty {#config-defaults-homelab-data-mcp-url-to-localhost-and-token-to-empty}

**ID**: `testing.testcasesketch.config-defaults-homelab-data-mcp-url-to-localhost-and-token-to-empty`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.dashboard-server` | `tests`   | outbound  |

### config &gt; defaults HOST to localhost {#config-defaults-host-to-localhost}

**ID**: `testing.testcasesketch.config-defaults-host-to-localhost`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.dashboard-server` | `tests`   | outbound  |

### config &gt; defaults PORT to 3001 {#config-defaults-port-to-3001}

**ID**: `testing.testcasesketch.config-defaults-port-to-3001`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.dashboard-server` | `tests`   | outbound  |

### config &gt; has no ntopng settings (the WAN comes from the UDM) {#config-has-no-ntopng-settings-the-wan-comes-from-the-udm}

**ID**: `testing.testcasesketch.config-has-no-ntopng-settings-the-wan-comes-from-the-udm`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.dashboard-server` | `tests`   | outbound  |

### config &gt; includes all expected properties {#config-includes-all-expected-properties}

**ID**: `testing.testcasesketch.config-includes-all-expected-properties`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.dashboard-server` | `tests`   | outbound  |

### config &gt; no longer exposes SigNoz settings {#config-no-longer-exposes-signoz-settings}

**ID**: `testing.testcasesketch.config-no-longer-exposes-sig-noz-settings`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.dashboard-server` | `tests`   | outbound  |

### config &gt; reads ElastiFlow credentials from environment {#config-reads-elastiflow-credentials-from-environment}

**ID**: `testing.testcasesketch.config-reads-elasti-flow-credentials-from-environment`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.dashboard-server` | `tests`   | outbound  |

### config &gt; reads homelab-data MCP URL and token from environment {#config-reads-homelab-data-mcp-url-and-token-from-environment}

**ID**: `testing.testcasesketch.config-reads-homelab-data-mcp-url-and-token-from-environment`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.dashboard-server` | `tests`   | outbound  |

### config &gt; reads HOST from environment {#config-reads-host-from-environment}

**ID**: `testing.testcasesketch.config-reads-host-from-environment`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.dashboard-server` | `tests`   | outbound  |

### config &gt; reads LOG_LEVEL from environment {#config-reads-log-level-from-environment}

**ID**: `testing.testcasesketch.config-reads-log-level-from-environment`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.dashboard-server` | `tests`   | outbound  |

### config &gt; reads PORT from environment with numeric parsing {#config-reads-port-from-environment-with-numeric-parsing}

**ID**: `testing.testcasesketch.config-reads-port-from-environment-with-numeric-parsing`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.dashboard-server` | `tests`   | outbound  |

### containerFor &gt; matches by name, by compose prefix, and through the alias table {#containerfor-matches-by-name-by-compose-prefix-and-through-the-alias-table}

**ID**: `testing.testcasesketch.container-for-matches-by-name-by-compose-prefix-and-through-the-alias-table`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                  | Predicate | Direction |
| ----------- | ------------------------------------------------ | --------- | --------- |
| inter-layer | `application.applicationfunction.build-topology` | `tests`   | outbound  |

### containerState / containersFromDocker &gt; lists every container on its host {#containerstate-containersfromdocker-lists-every-container-on-its-host}

**ID**: `testing.testcasesketch.container-state-apps-from-docker-lists-every-container-as-an-application-on-its-host`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-metrics` | `tests`   | outbound  |

### containerState / containersFromDocker &gt; maps Docker state and health onto a container state {#containerstate-containersfromdocker-maps-docker-state-and-health-onto-a-container-state}

**ID**: `testing.testcasesketch.container-state-apps-from-docker-maps-docker-state-and-health-onto-application-state`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-metrics` | `tests`   | outbound  |

### drawnInterfaces &gt; keeps busy NICs and the tailnet interface, and drops Docker bridges {#drawninterfaces-keeps-busy-nics-and-the-tailnet-interface-and-drops-docker-bridges}

**ID**: `testing.testcasesketch.drawn-interfaces-keeps-busy-nics-and-the-tailnet-interface-and-drops-docker-bridges`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                  | Predicate | Direction |
| ----------- | ------------------------------------------------ | --------- | --------- |
| inter-layer | `application.applicationfunction.build-topology` | `tests`   | outbound  |

### drawnInterfaces &gt; keeps the busiest NIC when every NIC is idle {#drawninterfaces-keeps-the-busiest-nic-when-every-nic-is-idle}

**ID**: `testing.testcasesketch.drawn-interfaces-keeps-the-busiest-nic-when-every-nic-is-idle`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                  | Predicate | Direction |
| ----------- | ------------------------------------------------ | --------- | --------- |
| inter-layer | `application.applicationfunction.build-topology` | `tests`   | outbound  |

### edgeWeight &gt; scales throughput and daily volume, capped at full width {#edgeweight-scales-throughput-and-daily-volume-capped-at-full-width}

**ID**: `testing.testcasesketch.edge-weight-scales-throughput-and-daily-volume-capped-at-full-width`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                            | Predicate | Direction |
| ----------- | ------------------------------------------ | --------- | --------- |
| inter-layer | `application.applicationfunction.to-graph` | `tests`   | outbound  |

### ElastiFlowClient &gt; getHostThroughput &gt; converts bucket bytes into Mbps averages (last 48 buckets) {#elastiflowclient-gethostthroughput-converts-bucket-bytes-into-mbps-averages-last-48-buckets}

**ID**: `testing.testcasesketch.elasti-flow-client-get-host-throughput-converts-bucket-bytes-into-mbps-averages-last-48-buckets`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                       | Predicate | Direction |
| ----------- | ----------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.elasti-flow-client` | `tests`   | outbound  |

### ElastiFlowClient &gt; getHostThroughput &gt; derives its IP map from SERVER_REGISTRY (no legacy demo ids) {#elastiflowclient-gethostthroughput-derives-its-ip-map-from-server-registry-no-legacy-demo-ids}

**ID**: `testing.testcasesketch.elasti-flow-client-get-host-throughput-derives-its-ip-map-from-server-registry-no-legacy-demo-ids`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                       | Predicate | Direction |
| ----------- | ----------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.elasti-flow-client` | `tests`   | outbound  |

### ElastiFlowClient &gt; getHostThroughput &gt; matches flows by every address of registry id %s {#elastiflowclient-gethostthroughput-matches-flows-by-every-address-of-registry-id-s}

**ID**: `testing.testcasesketch.elasti-flow-client-get-host-throughput-matches-flows-by-every-address-of-registry-id-s`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                       | Predicate | Direction |
| ----------- | ----------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.elasti-flow-client` | `tests`   | outbound  |

### ElastiFlowClient &gt; getHostThroughput &gt; returns \[\] for an unknown host id (not in the registry) {#elastiflowclient-gethostthroughput-returns-for-an-unknown-host-id-not-in-the-registry}

**ID**: `testing.testcasesketch.elasti-flow-client-get-host-throughput-returns-for-an-unknown-host-id-not-in-the-registry`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                       | Predicate | Direction |
| ----------- | ----------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.elasti-flow-client` | `tests`   | outbound  |

### ElastiFlowClient &gt; getHostThroughput &gt; sends Basic auth header when credentials are configured {#elastiflowclient-gethostthroughput-sends-basic-auth-header-when-credentials-are-configured}

**ID**: `testing.testcasesketch.elasti-flow-client-get-host-throughput-sends-basic-auth-header-when-credentials-are-configured`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                       | Predicate | Direction |
| ----------- | ----------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.elasti-flow-client` | `tests`   | outbound  |

### ElastiFlowClient &gt; getHostThroughput &gt; throws a wrapped error on HTTP failure {#elastiflowclient-gethostthroughput-throws-a-wrapped-error-on-http-failure}

**ID**: `testing.testcasesketch.elasti-flow-client-get-host-throughput-throws-a-wrapped-error-on-http-failure`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                       | Predicate | Direction |
| ----------- | ----------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.elasti-flow-client` | `tests`   | outbound  |

### ElastiFlowClient &gt; getHostThroughput &gt; treats null bucket values as 0 {#elastiflowclient-gethostthroughput-treats-null-bucket-values-as-0}

**ID**: `testing.testcasesketch.elasti-flow-client-get-host-throughput-treats-null-bucket-values-as-0`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                       | Predicate | Direction |
| ----------- | ----------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.elasti-flow-client` | `tests`   | outbound  |

### getCachedData &gt; calls error handler on generator failure {#getcacheddata-calls-error-handler-on-generator-failure}

**ID**: `testing.testcasesketch.get-cached-data-calls-error-handler-on-generator-failure`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                   | Predicate | Direction |
| ----------- | ------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.get-cached-data` | `tests`   | outbound  |

### getCachedData &gt; handles missing TTL boundary correctly {#getcacheddata-handles-missing-ttl-boundary-correctly}

**ID**: `testing.testcasesketch.get-cached-data-handles-missing-ttl-boundary-correctly`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                   | Predicate | Direction |
| ----------- | ------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.get-cached-data` | `tests`   | outbound  |

### getCachedData &gt; handles multiple independent cache keys {#getcacheddata-handles-multiple-independent-cache-keys}

**ID**: `testing.testcasesketch.get-cached-data-handles-multiple-independent-cache-keys`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                   | Predicate | Direction |
| ----------- | ------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.get-cached-data` | `tests`   | outbound  |

### getCachedData &gt; immediately regenerates data exactly at TTL boundary {#getcacheddata-immediately-regenerates-data-exactly-at-ttl-boundary}

**ID**: `testing.testcasesketch.get-cached-data-immediately-regenerates-data-exactly-at-ttl-boundary`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                   | Predicate | Direction |
| ----------- | ------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.get-cached-data` | `tests`   | outbound  |

### getCachedData &gt; prevents stale data from being returned after miss {#getcacheddata-prevents-stale-data-from-being-returned-after-miss}

**ID**: `testing.testcasesketch.get-cached-data-prevents-stale-data-from-being-returned-after-miss`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                   | Predicate | Direction |
| ----------- | ------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.get-cached-data` | `tests`   | outbound  |

### getCachedData &gt; regenerates data when cache expires {#getcacheddata-regenerates-data-when-cache-expires}

**ID**: `testing.testcasesketch.get-cached-data-regenerates-data-when-cache-expires`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                   | Predicate | Direction |
| ----------- | ------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.get-cached-data` | `tests`   | outbound  |

### getCachedData &gt; returns cached data when within TTL {#getcacheddata-returns-cached-data-when-within-ttl}

**ID**: `testing.testcasesketch.get-cached-data-returns-cached-data-when-within-ttl`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                   | Predicate | Direction |
| ----------- | ------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.get-cached-data` | `tests`   | outbound  |

### latest / fillGaps &gt; carries values across empty buckets and drops leading gaps {#latest-fillgaps-carries-values-across-empty-buckets-and-drops-leading-gaps}

**ID**: `testing.testcasesketch.latest-fill-gaps-carries-values-across-empty-buckets-and-drops-leading-gaps`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-metrics` | `tests`   | outbound  |

### latest / fillGaps &gt; takes the newest bucket that has data {#latest-fillgaps-takes-the-newest-bucket-that-has-data}

**ID**: `testing.testcasesketch.latest-fill-gaps-takes-the-newest-bucket-that-has-data`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-metrics` | `tests`   | outbound  |

### MCPClient &gt; callTool &gt; accepts a plain JSON response instead of SSE {#mcpclient-calltool-accepts-a-plain-json-response-instead-of-sse}

**ID**: `testing.testcasesketch.mcp-client-call-tool-accepts-a-plain-json-response-instead-of-sse`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                               | Predicate | Direction |
| ----------- | --------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.mcp-client` | `tests`   | outbound  |

### MCPClient &gt; callTool &gt; cancels the body of an error response {#mcpclient-calltool-cancels-the-body-of-an-error-response}

**ID**: `testing.testcasesketch.mcp-client-call-tool-cancels-the-body-of-an-error-response`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                               | Predicate | Direction |
| ----------- | --------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.mcp-client` | `tests`   | outbound  |

### MCPClient &gt; callTool &gt; falls back to content array when structuredContent is absent and no type field {#mcpclient-calltool-falls-back-to-content-array-when-structuredcontent-is-absent-and-no-type-field}

**ID**: `testing.testcasesketch.mcp-client-call-tool-falls-back-to-content-array-when-structured-content-is-absent-and-no-type-field`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                               | Predicate | Direction |
| ----------- | --------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.mcp-client` | `tests`   | outbound  |

### MCPClient &gt; callTool &gt; initializes a session, then calls the tool with its arguments {#mcpclient-calltool-initializes-a-session-then-calls-the-tool-with-its-arguments}

**ID**: `testing.testcasesketch.mcp-client-call-tool-initializes-a-session-then-calls-the-tool-with-its-arguments`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                               | Predicate | Direction |
| ----------- | --------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.mcp-client` | `tests`   | outbound  |

### MCPClient &gt; callTool &gt; JSON-parses a single text content item when structuredContent is absent {#mcpclient-calltool-json-parses-a-single-text-content-item-when-structuredcontent-is-absent}

**ID**: `testing.testcasesketch.mcp-client-call-tool-json-parses-a-single-text-content-item-when-structured-content-is-absent`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                               | Predicate | Direction |
| ----------- | --------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.mcp-client` | `tests`   | outbound  |

### MCPClient &gt; callTool &gt; omits auth header when no token configured {#mcpclient-calltool-omits-auth-header-when-no-token-configured}

**ID**: `testing.testcasesketch.mcp-client-call-tool-omits-auth-header-when-no-token-configured`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                               | Predicate | Direction |
| ----------- | --------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.mcp-client` | `tests`   | outbound  |

### MCPClient &gt; callTool &gt; re-initializes once when the server forgets the session (404) {#mcpclient-calltool-re-initializes-once-when-the-server-forgets-the-session-404}

**ID**: `testing.testcasesketch.mcp-client-call-tool-re-initializes-once-when-the-server-forgets-the-session-404`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                               | Predicate | Direction |
| ----------- | --------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.mcp-client` | `tests`   | outbound  |

### MCPClient &gt; callTool &gt; recovers every concurrent call after a server restart with one handshake {#mcpclient-calltool-recovers-every-concurrent-call-after-a-server-restart-with-one-handshake}

**ID**: `testing.testcasesketch.mcp-client-call-tool-recovers-every-concurrent-call-after-a-server-restart-with-one-handshake`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                               | Predicate | Direction |
| ----------- | --------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.mcp-client` | `tests`   | outbound  |

### MCPClient &gt; callTool &gt; returns raw string when single text item is not valid JSON {#mcpclient-calltool-returns-raw-string-when-single-text-item-is-not-valid-json}

**ID**: `testing.testcasesketch.mcp-client-call-tool-returns-raw-string-when-single-text-item-is-not-valid-json`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                               | Predicate | Direction |
| ----------- | --------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.mcp-client` | `tests`   | outbound  |

### MCPClient &gt; callTool &gt; reuses one session across calls, including concurrent ones {#mcpclient-calltool-reuses-one-session-across-calls-including-concurrent-ones}

**ID**: `testing.testcasesketch.mcp-client-call-tool-reuses-one-session-across-calls-including-concurrent-ones`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                               | Predicate | Direction |
| ----------- | --------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.mcp-client` | `tests`   | outbound  |

### MCPClient &gt; callTool &gt; sends bearer auth, Accept for JSON and SSE, and the session id after initialize {#mcpclient-calltool-sends-bearer-auth-accept-for-json-and-sse-and-the-session-id-after-initialize}

**ID**: `testing.testcasesketch.mcp-client-call-tool-sends-bearer-auth-accept-for-json-and-sse-and-the-session-id-after-initialize`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                               | Predicate | Direction |
| ----------- | --------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.mcp-client` | `tests`   | outbound  |

### MCPClient &gt; callTool &gt; throws on a JSON-RPC error {#mcpclient-calltool-throws-on-a-json-rpc-error}

**ID**: `testing.testcasesketch.mcp-client-call-tool-throws-on-a-json-rpc-error`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                               | Predicate | Direction |
| ----------- | --------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.mcp-client` | `tests`   | outbound  |

### MCPClient &gt; callTool &gt; throws on HTTP error and retries the handshake next time {#mcpclient-calltool-throws-on-http-error-and-retries-the-handshake-next-time}

**ID**: `testing.testcasesketch.mcp-client-call-tool-throws-on-http-error-and-retries-the-handshake-next-time`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                               | Predicate | Direction |
| ----------- | --------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.mcp-client` | `tests`   | outbound  |

### MCPClient &gt; callTool &gt; throws on network failure {#mcpclient-calltool-throws-on-network-failure}

**ID**: `testing.testcasesketch.mcp-client-call-tool-throws-on-network-failure`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                               | Predicate | Direction |
| ----------- | --------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.mcp-client` | `tests`   | outbound  |

### MCPClient &gt; callTool &gt; throws when the tool result has isError {#mcpclient-calltool-throws-when-the-tool-result-has-iserror}

**ID**: `testing.testcasesketch.mcp-client-call-tool-throws-when-the-tool-result-has-is-error`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                               | Predicate | Direction |
| ----------- | --------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.mcp-client` | `tests`   | outbound  |

### MCPClient &gt; callTool &gt; wraps non-Error throws {#mcpclient-calltool-wraps-non-error-throws}

**ID**: `testing.testcasesketch.mcp-client-call-tool-wraps-non-error-throws`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                               | Predicate | Direction |
| ----------- | --------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.mcp-client` | `tests`   | outbound  |

### MCPClient &gt; parseSseMessages &gt; joins multi-line data and skips non-JSON events {#mcpclient-parsessemessages-joins-multi-line-data-and-skips-non-json-events}

**ID**: `testing.testcasesketch.mcp-client-parse-sse-messages-joins-multi-line-data-and-skips-non-json-events`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                               | Predicate | Direction |
| ----------- | --------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.mcp-client` | `tests`   | outbound  |

### MCPClient &gt; timeouts &gt; times out while the tool is still running, after the headers arrived {#mcpclient-timeouts-times-out-while-the-tool-is-still-running-after-the-headers-arrived}

**ID**: `testing.testcasesketch.mcp-client-timeouts-times-out-while-the-tool-is-still-running-after-the-headers-arrived`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                               | Predicate | Direction |
| ----------- | --------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.mcp-client` | `tests`   | outbound  |

### MCPClient &gt; timeouts &gt; waits for a slow tool within a longer budget {#mcpclient-timeouts-waits-for-a-slow-tool-within-a-longer-budget}

**ID**: `testing.testcasesketch.mcp-client-timeouts-waits-for-a-slow-tool-within-a-longer-budget`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                               | Predicate | Direction |
| ----------- | --------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.mcp-client` | `tests`   | outbound  |

### MCP Transformer &gt; transformDockerData &gt; degrades to unavailable when the MCP tool call throws {#mcp-transformer-transformdockerdata-degrades-to-unavailable-when-the-mcp-tool-call-throws}

**ID**: `testing.testcasesketch.mcp-transformer-transform-docker-data-degrades-to-unavailable-when-the-mcp-tool-call-throws`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                         | Predicate | Direction |
| ----------- | ------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-docker-data` | `tests`   | outbound  |

### MCP Transformer &gt; transformDockerData &gt; returns empty hosts when the tool result has no hosts array {#mcp-transformer-transformdockerdata-returns-empty-hosts-when-the-tool-result-has-no-hosts-array}

**ID**: `testing.testcasesketch.mcp-transformer-transform-docker-data-returns-empty-hosts-when-the-tool-result-has-no-hosts-array`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                         | Predicate | Direction |
| ----------- | ------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-docker-data` | `tests`   | outbound  |

### MCP Transformer &gt; transformDockerData &gt; returns hosts from the list_containers MCP tool {#mcp-transformer-transformdockerdata-returns-hosts-from-the-list-containers-mcp-tool}

**ID**: `testing.testcasesketch.mcp-transformer-transform-docker-data-returns-hosts-from-the-list-containers-mcp-tool`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                         | Predicate | Direction |
| ----------- | ------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-docker-data` | `tests`   | outbound  |

### MetricbeatClient &gt; getCpuHistory &gt; keeps empty buckets as null so callers can tell no data from 0 {#metricbeatclient-getcpuhistory-keeps-empty-buckets-as-null-so-callers-can-tell-no-data-from-0}

**ID**: `testing.testcasesketch.metricbeat-client-get-cpu-history-keeps-empty-buckets-as-null-so-callers-can-tell-no-data-from-0`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                      | Predicate | Direction |
| ----------- | ---------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.metricbeat-client` | `tests`   | outbound  |

### MetricbeatClient &gt; getCpuHistory &gt; queries metricbeat-\* index with cpu metricset {#metricbeatclient-getcpuhistory-queries-metricbeat-index-with-cpu-metricset}

**ID**: `testing.testcasesketch.metricbeat-client-get-cpu-history-queries-metricbeat-index-with-cpu-metricset`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                      | Predicate | Direction |
| ----------- | ---------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.metricbeat-client` | `tests`   | outbound  |

### MetricbeatClient &gt; getCpuHistory &gt; returns percentage array from norm.pct values {#metricbeatclient-getcpuhistory-returns-percentage-array-from-norm-pct-values}

**ID**: `testing.testcasesketch.metricbeat-client-get-cpu-history-returns-percentage-array-from-norm-pct-values`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                      | Predicate | Direction |
| ----------- | ---------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.metricbeat-client` | `tests`   | outbound  |

### MetricbeatClient &gt; getCpuHistory &gt; sends Basic auth header {#metricbeatclient-getcpuhistory-sends-basic-auth-header}

**ID**: `testing.testcasesketch.metricbeat-client-get-cpu-history-sends-basic-auth-header`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                      | Predicate | Direction |
| ----------- | ---------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.metricbeat-client` | `tests`   | outbound  |

### MetricbeatClient &gt; getCpuHistory &gt; throws on HTTP error {#metricbeatclient-getcpuhistory-throws-on-http-error}

**ID**: `testing.testcasesketch.metricbeat-client-get-cpu-history-throws-on-http-error`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                      | Predicate | Direction |
| ----------- | ---------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.metricbeat-client` | `tests`   | outbound  |

### MetricbeatClient &gt; getDiskHistory &gt; queries with filesystem metricset and mount_point filter {#metricbeatclient-getdiskhistory-queries-with-filesystem-metricset-and-mount-point-filter}

**ID**: `testing.testcasesketch.metricbeat-client-get-disk-history-queries-with-filesystem-metricset-and-mount-point-filter`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                      | Predicate | Direction |
| ----------- | ---------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.metricbeat-client` | `tests`   | outbound  |

### MetricbeatClient &gt; getHostSnapshot &gt; returns null for a host that has never reported {#metricbeatclient-gethostsnapshot-returns-null-for-a-host-that-has-never-reported}

**ID**: `testing.testcasesketch.metricbeat-client-get-host-snapshot-returns-null-for-a-host-that-has-never-reported`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                      | Predicate | Direction |
| ----------- | ---------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.metricbeat-client` | `tests`   | outbound  |

### MetricbeatClient &gt; getHostSnapshot &gt; returns the newest sample with memory, LAN IP and a short OS name {#metricbeatclient-gethostsnapshot-returns-the-newest-sample-with-memory-lan-ip-and-a-short-os-name}

**ID**: `testing.testcasesketch.metricbeat-client-get-host-snapshot-returns-the-newest-sample-with-memory-lan-ip-and-a-short-os-name`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                      | Predicate | Direction |
| ----------- | ---------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.metricbeat-client` | `tests`   | outbound  |

### MetricbeatClient &gt; getInterfaceRates &gt; turns counter deltas into Mbps and leaves out loopback, veth and macOS virtual interfaces {#metricbeatclient-getinterfacerates-turns-counter-deltas-into-mbps-and-leaves-out-loopback-veth-and-macos-virtual-interfaces}

**ID**: `testing.testcasesketch.metricbeat-client-get-interface-rates-turns-counter-deltas-into-mbps-and-leaves-out-loopback-veth-fdcff2a3`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                      | Predicate | Direction |
| ----------- | ---------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.metricbeat-client` | `tests`   | outbound  |

### MetricbeatClient &gt; getLoadAverage &gt; returns formatted load string from latest doc {#metricbeatclient-getloadaverage-returns-formatted-load-string-from-latest-doc}

**ID**: `testing.testcasesketch.metricbeat-client-get-load-average-returns-formatted-load-string-from-latest-doc`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                      | Predicate | Direction |
| ----------- | ---------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.metricbeat-client` | `tests`   | outbound  |

### MetricbeatClient &gt; getLoadAverage &gt; throws when no data returned {#metricbeatclient-getloadaverage-throws-when-no-data-returned}

**ID**: `testing.testcasesketch.metricbeat-client-get-load-average-throws-when-no-data-returned`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                      | Predicate | Direction |
| ----------- | ---------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.metricbeat-client` | `tests`   | outbound  |

### MetricbeatClient &gt; getMemoryHistory &gt; queries with memory metricset and correct field {#metricbeatclient-getmemoryhistory-queries-with-memory-metricset-and-correct-field}

**ID**: `testing.testcasesketch.metricbeat-client-get-memory-history-queries-with-memory-metricset-and-correct-field`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                      | Predicate | Direction |
| ----------- | ---------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.metricbeat-client` | `tests`   | outbound  |

### normalizeLogLevel &gt; maps %s to %s {#normalizeloglevel-maps-s-to-s}

**ID**: `testing.testcasesketch.normalize-log-level-maps-s-to-s`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                         | Predicate | Direction |
| ----------- | ------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-log-records` | `tests`   | outbound  |

### normalizeLogLevel &gt; treats null and undefined severity as INFO {#normalizeloglevel-treats-null-and-undefined-severity-as-info}

**ID**: `testing.testcasesketch.normalize-log-level-treats-null-and-undefined-severity-as-info`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                         | Predicate | Direction |
| ----------- | ------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-log-records` | `tests`   | outbound  |

### otherEvents &gt; leaves out the SECURITY alerts, which are the IPS detections {#otherevents-leaves-out-the-security-alerts-which-are-the-ips-detections}

**ID**: `testing.testcasesketch.other-events-leaves-out-the-security-alerts-which-are-the-ips-detections`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element             | Predicate | Direction |
| ----------- | --------------------------- | --------- | --------- |
| inter-layer | `ux.subview.security-panel` | `tests`   | outbound  |

### parseLogTimestamp &gt; parses ISO 8601 strings to epoch ms {#parselogtimestamp-parses-iso-8601-strings-to-epoch-ms}

**ID**: `testing.testcasesketch.parse-log-timestamp-parses-iso-8601-strings-to-epoch-ms`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                         | Predicate | Direction |
| ----------- | ------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-log-records` | `tests`   | outbound  |

### parseLogTimestamp &gt; returns null for missing or unparsable values {#parselogtimestamp-returns-null-for-missing-or-unparsable-values}

**ID**: `testing.testcasesketch.parse-log-timestamp-returns-null-for-missing-or-unparsable-values`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                         | Predicate | Direction |
| ----------- | ------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-log-records` | `tests`   | outbound  |

### parsePortMapping &gt; reads published ports with and without a bind address {#parseportmapping-reads-published-ports-with-and-without-a-bind-address}

**ID**: `testing.testcasesketch.parse-port-mapping-reads-published-ports-with-and-without-a-bind-address`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.dashboard-client` | `tests`   | outbound  |

### parsePortMapping &gt; skips ports that are exposed but not published {#parseportmapping-skips-ports-that-are-exposed-but-not-published}

**ID**: `testing.testcasesketch.parse-port-mapping-skips-ports-that-are-exposed-but-not-published`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.dashboard-client` | `tests`   | outbound  |

### relationshipsOf &gt; lists both directions with a readable predicate {#relationshipsof-lists-both-directions-with-a-readable-predicate}

**ID**: `testing.testcasesketch.relationships-of-lists-both-directions-with-a-readable-predicate`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                    | Predicate | Direction |
| ----------- | -------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.relationships-of` | `tests`   | outbound  |

### SecurityPanel &gt; does not name a client with no IP as the target of a detection with no destination {#securitypanel-does-not-name-a-client-with-no-ip-as-the-target-of-a-detection-with-no-destination}

**ID**: `testing.testcasesketch.security-panel-does-not-name-a-client-with-no-ip-as-the-target-of-a-detection-with-no-destination`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element             | Predicate | Direction |
| ----------- | --------------------------- | --------- | --------- |
| inter-layer | `ux.subview.security-panel` | `tests`   | outbound  |

### SecurityPanel &gt; names each end of a detection when it is a known client {#securitypanel-names-each-end-of-a-detection-when-it-is-a-known-client}

**ID**: `testing.testcasesketch.security-panel-names-each-end-of-a-detection-when-it-is-a-known-client`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element             | Predicate | Direction |
| ----------- | --------------------------- | --------- | --------- |
| inter-layer | `ux.subview.security-panel` | `tests`   | outbound  |

### Server Routes &gt; Cache behavior &gt; passes correct cache TTL for cluster endpoint {#server-routes-cache-behavior-passes-correct-cache-ttl-for-cluster-endpoint}

**ID**: `testing.testcasesketch.server-routes-cache-behavior-passes-correct-cache-ttl-for-cluster-endpoint`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                 | Predicate | Direction |
| ----------- | ------------------------------- | --------- | --------- |
| inter-layer | `api.operation.get-api-cluster` | `tests`   | outbound  |

### Server Routes &gt; Cache behavior &gt; passes correct cache TTL for docker endpoint {#server-routes-cache-behavior-passes-correct-cache-ttl-for-docker-endpoint}

**ID**: `testing.testcasesketch.server-routes-cache-behavior-passes-correct-cache-ttl-for-docker-endpoint`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                | Predicate | Direction |
| ----------- | ------------------------------ | --------- | --------- |
| inter-layer | `api.operation.get-api-docker` | `tests`   | outbound  |

### Server Routes &gt; Cache behavior &gt; passes correct cache TTL for network endpoint {#server-routes-cache-behavior-passes-correct-cache-ttl-for-network-endpoint}

**ID**: `testing.testcasesketch.server-routes-cache-behavior-passes-correct-cache-ttl-for-network-endpoint`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                 | Predicate | Direction |
| ----------- | ------------------------------- | --------- | --------- |
| inter-layer | `api.operation.get-api-network` | `tests`   | outbound  |

### Server Routes &gt; Cache behavior &gt; passes correct cache TTL for status endpoint {#server-routes-cache-behavior-passes-correct-cache-ttl-for-status-endpoint}

**ID**: `testing.testcasesketch.server-routes-cache-behavior-passes-correct-cache-ttl-for-status-endpoint`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                | Predicate | Direction |
| ----------- | ------------------------------ | --------- | --------- |
| inter-layer | `api.operation.get-api-status` | `tests`   | outbound  |

### Server Routes &gt; Degradation signaling &gt; returns 200 when no services are degraded {#server-routes-degradation-signaling-returns-200-when-no-services-are-degraded}

**ID**: `testing.testcasesketch.server-routes-degradation-signaling-returns-200-when-no-services-are-degraded`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.dashboard-server` | `tests`   | outbound  |

### Server Routes &gt; Degradation signaling &gt; returns 206 when multiple services are degraded {#server-routes-degradation-signaling-returns-206-when-multiple-services-are-degraded}

**ID**: `testing.testcasesketch.server-routes-degradation-signaling-returns-206-when-multiple-services-are-degraded`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.dashboard-server` | `tests`   | outbound  |

### Server Routes &gt; GET /api/alerts &gt; is gone: the homelab has no alert source since SigNoz was retired {#server-routes-get-api-alerts-is-gone-the-homelab-has-no-alert-source-since-signoz-was-retired}

**ID**: `testing.testcasesketch.server-routes-get-api-alerts-is-gone-the-homelab-has-no-alert-source-since-sig-noz-was-retired`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.dashboard-server` | `tests`   | outbound  |

### Server Routes &gt; GET /api/applications &gt; returns 206 when the manifest is missing {#server-routes-get-api-applications-returns-206-when-the-manifest-is-missing}

**ID**: `testing.testcasesketch.server-routes-get-api-applications-returns-206-when-the-manifest-is-missing`

**Type**: `testcasesketch`

A missing manifest is a degraded response.

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                      | Predicate | Direction |
| ----------- | ------------------------------------ | --------- | --------- |
| inter-layer | `api.operation.get-api-applications` | `tests`   | outbound  |

### Server Routes &gt; GET /api/applications &gt; returns 500 when cache fails {#server-routes-get-api-applications-returns-500-when-cache-fails}

**ID**: `testing.testcasesketch.server-routes-get-api-applications-returns-500-when-cache-fails`

**Type**: `testcasesketch`

A failed build is a 500.

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                      | Predicate | Direction |
| ----------- | ------------------------------------ | --------- | --------- |
| inter-layer | `api.operation.get-api-applications` | `tests`   | outbound  |

### Server Routes &gt; GET /api/applications &gt; returns applications with status 200 when no degradation {#server-routes-get-api-applications-returns-applications-with-status-200-when-no-degradation}

**ID**: `testing.testcasesketch.server-routes-get-api-applications-returns-applications-with-status-200-when-no-degradation`

**Type**: `testcasesketch`

With every source answering, 200 and source real.

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                      | Predicate | Direction |
| ----------- | ------------------------------------ | --------- | --------- |
| inter-layer | `api.operation.get-api-applications` | `tests`   | outbound  |

### Server Routes &gt; GET /api/cluster &gt; returns 500 when cache fails {#server-routes-get-api-cluster-returns-500-when-cache-fails}

**ID**: `testing.testcasesketch.server-routes-get-api-cluster-returns-500-when-cache-fails`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                 | Predicate | Direction |
| ----------- | ------------------------------- | --------- | --------- |
| inter-layer | `api.operation.get-api-cluster` | `tests`   | outbound  |

### Server Routes &gt; GET /api/cluster &gt; returns cluster data with status 200 when no degradation {#server-routes-get-api-cluster-returns-cluster-data-with-status-200-when-no-degradation}

**ID**: `testing.testcasesketch.server-routes-get-api-cluster-returns-cluster-data-with-status-200-when-no-degradation`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                 | Predicate | Direction |
| ----------- | ------------------------------- | --------- | --------- |
| inter-layer | `api.operation.get-api-cluster` | `tests`   | outbound  |

### Server Routes &gt; GET /api/cluster &gt; returns cluster data with status 206 when degraded {#server-routes-get-api-cluster-returns-cluster-data-with-status-206-when-degraded}

**ID**: `testing.testcasesketch.server-routes-get-api-cluster-returns-cluster-data-with-status-206-when-degraded`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                 | Predicate | Direction |
| ----------- | ------------------------------- | --------- | --------- |
| inter-layer | `api.operation.get-api-cluster` | `tests`   | outbound  |

### Server Routes &gt; GET /api/docker &gt; returns docker data with status 200 when no degradation {#server-routes-get-api-docker-returns-docker-data-with-status-200-when-no-degradation}

**ID**: `testing.testcasesketch.server-routes-get-api-docker-returns-docker-data-with-status-200-when-no-degradation`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                | Predicate | Direction |
| ----------- | ------------------------------ | --------- | --------- |
| inter-layer | `api.operation.get-api-docker` | `tests`   | outbound  |

### Server Routes &gt; GET /api/docker &gt; returns docker data with status 206 when degraded {#server-routes-get-api-docker-returns-docker-data-with-status-206-when-degraded}

**ID**: `testing.testcasesketch.server-routes-get-api-docker-returns-docker-data-with-status-206-when-degraded`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                | Predicate | Direction |
| ----------- | ------------------------------ | --------- | --------- |
| inter-layer | `api.operation.get-api-docker` | `tests`   | outbound  |

### Server Routes &gt; GET /api/logs &gt; queries apm_query_logs and maps ISO timestamps to entries {#server-routes-get-api-logs-queries-apm-query-logs-and-maps-iso-timestamps-to-entries}

**ID**: `testing.testcasesketch.server-routes-get-api-logs-queries-apm-query-logs-and-maps-iso-timestamps-to-entries`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element              | Predicate | Direction |
| ----------- | ---------------------------- | --------- | --------- |
| inter-layer | `api.operation.get-api-logs` | `tests`   | outbound  |

### Server Routes &gt; GET /api/logs &gt; returns empty entries with unavailable source on error {#server-routes-get-api-logs-returns-empty-entries-with-unavailable-source-on-error}

**ID**: `testing.testcasesketch.server-routes-get-api-logs-returns-empty-entries-with-unavailable-source-on-error`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element              | Predicate | Direction |
| ----------- | ---------------------------- | --------- | --------- |
| inter-layer | `api.operation.get-api-logs` | `tests`   | outbound  |

### Server Routes &gt; GET /api/logs &gt; returns log entries from the elasticsearch source {#server-routes-get-api-logs-returns-log-entries-from-the-elasticsearch-source}

**ID**: `testing.testcasesketch.server-routes-get-api-logs-returns-log-entries-from-the-elasticsearch-source`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element              | Predicate | Direction |
| ----------- | ---------------------------- | --------- | --------- |
| inter-layer | `api.operation.get-api-logs` | `tests`   | outbound  |

### Server Routes &gt; GET /api/logs &gt; returns unavailable when the MCP call fails {#server-routes-get-api-logs-returns-unavailable-when-the-mcp-call-fails}

**ID**: `testing.testcasesketch.server-routes-get-api-logs-returns-unavailable-when-the-mcp-call-fails`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element              | Predicate | Direction |
| ----------- | ---------------------------- | --------- | --------- |
| inter-layer | `api.operation.get-api-logs` | `tests`   | outbound  |

### Server Routes &gt; GET /api/logs &gt; uses a 10s cache TTL {#server-routes-get-api-logs-uses-a-10s-cache-ttl}

**ID**: `testing.testcasesketch.server-routes-get-api-logs-uses-a-10s-cache-ttl`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element              | Predicate | Direction |
| ----------- | ---------------------------- | --------- | --------- |
| inter-layer | `api.operation.get-api-logs` | `tests`   | outbound  |

### Server Routes &gt; GET /api/network &gt; returns 500 when cache fails {#server-routes-get-api-network-returns-500-when-cache-fails}

**ID**: `testing.testcasesketch.server-routes-get-api-network-returns-500-when-cache-fails`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                 | Predicate | Direction |
| ----------- | ------------------------------- | --------- | --------- |
| inter-layer | `api.operation.get-api-network` | `tests`   | outbound  |

### Server Routes &gt; GET /api/network &gt; returns network data with status 200 when no degradation {#server-routes-get-api-network-returns-network-data-with-status-200-when-no-degradation}

**ID**: `testing.testcasesketch.server-routes-get-api-network-returns-network-data-with-status-200-when-no-degradation`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                 | Predicate | Direction |
| ----------- | ------------------------------- | --------- | --------- |
| inter-layer | `api.operation.get-api-network` | `tests`   | outbound  |

### Server Routes &gt; GET /api/network &gt; returns network data with status 206 when degraded {#server-routes-get-api-network-returns-network-data-with-status-206-when-degraded}

**ID**: `testing.testcasesketch.server-routes-get-api-network-returns-network-data-with-status-206-when-degraded`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                 | Predicate | Direction |
| ----------- | ------------------------------- | --------- | --------- |
| inter-layer | `api.operation.get-api-network` | `tests`   | outbound  |

### Server Routes &gt; GET /api/status &gt; marks the UDM degraded when its health call fails {#server-routes-get-api-status-marks-the-udm-degraded-when-its-health-call-fails}

**ID**: `testing.testcasesketch.server-routes-get-api-status-marks-the-udm-degraded-when-its-health-call-fails`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                | Predicate | Direction |
| ----------- | ------------------------------ | --------- | --------- |
| inter-layer | `api.operation.get-api-status` | `tests`   | outbound  |

### Server Routes &gt; GET /api/status &gt; reads WAN throughput and ping from the UDM {#server-routes-get-api-status-reads-wan-throughput-and-ping-from-the-udm}

**ID**: `testing.testcasesketch.server-routes-get-api-status-reads-wan-throughput-and-ping-from-the-udm`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                | Predicate | Direction |
| ----------- | ------------------------------ | --------- | --------- |
| inter-layer | `api.operation.get-api-status` | `tests`   | outbound  |

### Server Routes &gt; GET /api/status &gt; returns 500 when cache fails {#server-routes-get-api-status-returns-500-when-cache-fails}

**ID**: `testing.testcasesketch.server-routes-get-api-status-returns-500-when-cache-fails`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                | Predicate | Direction |
| ----------- | ------------------------------ | --------- | --------- |
| inter-layer | `api.operation.get-api-status` | `tests`   | outbound  |

### Server Routes &gt; GET /api/status &gt; returns status data {#server-routes-get-api-status-returns-status-data}

**ID**: `testing.testcasesketch.server-routes-get-api-status-returns-status-data`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                | Predicate | Direction |
| ----------- | ------------------------------ | --------- | --------- |
| inter-layer | `api.operation.get-api-status` | `tests`   | outbound  |

### Server Routes &gt; GET /api/storage &gt; returns 206 when storage data is degraded {#server-routes-get-api-storage-returns-206-when-storage-data-is-degraded}

**ID**: `testing.testcasesketch.server-routes-get-api-storage-returns-206-when-storage-data-is-degraded`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                 | Predicate | Direction |
| ----------- | ------------------------------- | --------- | --------- |
| inter-layer | `api.operation.get-api-storage` | `tests`   | outbound  |

### Server Routes &gt; GET /api/storage &gt; returns empty filesystems with unavailable source on error {#server-routes-get-api-storage-returns-empty-filesystems-with-unavailable-source-on-error}

**ID**: `testing.testcasesketch.server-routes-get-api-storage-returns-empty-filesystems-with-unavailable-source-on-error`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                 | Predicate | Direction |
| ----------- | ------------------------------- | --------- | --------- |
| inter-layer | `api.operation.get-api-storage` | `tests`   | outbound  |

### Server Routes &gt; GET /api/storage &gt; returns filesystems with status 200 when not degraded {#server-routes-get-api-storage-returns-filesystems-with-status-200-when-not-degraded}

**ID**: `testing.testcasesketch.server-routes-get-api-storage-returns-filesystems-with-status-200-when-not-degraded`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                 | Predicate | Direction |
| ----------- | ------------------------------- | --------- | --------- |
| inter-layer | `api.operation.get-api-storage` | `tests`   | outbound  |

### Server Routes &gt; GET /api/storage &gt; uses a 30s cache TTL {#server-routes-get-api-storage-uses-a-30s-cache-ttl}

**ID**: `testing.testcasesketch.server-routes-get-api-storage-uses-a-30s-cache-ttl`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                 | Predicate | Direction |
| ----------- | ------------------------------- | --------- | --------- |
| inter-layer | `api.operation.get-api-storage` | `tests`   | outbound  |

### Server Routes &gt; GET /api/topology &gt; returns topology data with status 200 when no degradation {#server-routes-get-api-topology-returns-topology-data-with-status-200-when-no-degradation}

**ID**: `testing.testcasesketch.server-routes-get-api-topology-returns-topology-data-with-status-200-when-no-degradation`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                  | Predicate | Direction |
| ----------- | -------------------------------- | --------- | --------- |
| inter-layer | `api.operation.get-api-topology` | `tests`   | outbound  |

### Server Routes &gt; GET /api/topology &gt; returns topology data with status 206 when degraded {#server-routes-get-api-topology-returns-topology-data-with-status-206-when-degraded}

**ID**: `testing.testcasesketch.server-routes-get-api-topology-returns-topology-data-with-status-206-when-degraded`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                  | Predicate | Direction |
| ----------- | -------------------------------- | --------- | --------- |
| inter-layer | `api.operation.get-api-topology` | `tests`   | outbound  |

### Server Routes &gt; GET /health &gt; returns 200 with ok status {#server-routes-get-health-returns-200-with-ok-status}

**ID**: `testing.testcasesketch.server-routes-get-health-returns-200-with-ok-status`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element            | Predicate | Direction |
| ----------- | -------------------------- | --------- | --------- |
| inter-layer | `api.operation.get-health` | `tests`   | outbound  |

### Server Routes &gt; retired chat routes &gt; %s %s is gone (404) {#server-routes-retired-chat-routes-s-s-is-gone-404}

**ID**: `testing.testcasesketch.server-routes-retired-chat-routes-s-s-is-gone-404`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.dashboard-server` | `tests`   | outbound  |

### timeAgo &gt; formats recent and older times {#timeago-formats-recent-and-older-times}

**ID**: `testing.testcasesketch.time-ago-formats-recent-and-older-times`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.dashboard-client` | `tests`   | outbound  |

### timeAgo &gt; returns a dash for missing or invalid times {#timeago-returns-a-dash-for-missing-or-invalid-times}

**ID**: `testing.testcasesketch.time-ago-returns-a-dash-for-missing-or-invalid-times`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.dashboard-client` | `tests`   | outbound  |

### toGraph &gt; puts the layer and status on node attributes and the kind on edge attributes {#tograph-puts-the-layer-and-status-on-node-attributes-and-the-kind-on-edge-attributes}

**ID**: `testing.testcasesketch.to-graph-puts-the-layer-and-status-on-node-attributes-and-the-kind-on-edge-attributes`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                            | Predicate | Direction |
| ----------- | ------------------------------------------ | --------- | --------- |
| inter-layer | `application.applicationfunction.to-graph` | `tests`   | outbound  |

### toIso &gt; gives an empty string for a missing or unreadable time {#toiso-gives-an-empty-string-for-a-missing-or-unreadable-time}

**ID**: `testing.testcasesketch.to-iso-gives-an-empty-string-for-a-missing-or-unreadable-time`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                          | Predicate | Direction |
| ----------- | -------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-network-data` | `tests`   | outbound  |

### toIso &gt; reads epoch milliseconds, epoch seconds and ISO strings {#toiso-reads-epoch-milliseconds-epoch-seconds-and-iso-strings}

**ID**: `testing.testcasesketch.to-iso-reads-epoch-milliseconds-epoch-seconds-and-iso-strings`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                          | Predicate | Direction |
| ----------- | -------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-network-data` | `tests`   | outbound  |

### toLanGraph &gt; draws a detection a client sent from the client to the outside address {#tolangraph-draws-a-detection-a-client-sent-from-the-client-to-the-outside-address}

**ID**: `testing.testcasesketch.to-lan-graph-draws-a-detection-a-client-sent-from-the-client-to-the-outside-address`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                | Predicate | Direction |
| ----------- | ---------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.to-lan-graph` | `tests`   | outbound  |

### toLanGraph draws an IPS detection to the client it hit {#tolangraph-draws-an-ips-detection-to-the-client-it-hit}

**ID**: `testing.testcasesketch.to-lan-graph-draws-an-ips-detection-to-the-client-it-hit`

**Type**: `testcasesketch`

An IPS event whose destination IP is a known client adds a source node and an edge to that client; one with an unknown target attaches to the UDM.

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                | Predicate | Direction |
| ----------- | ---------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.to-lan-graph` | `tests`   | outbound  |

### toLanGraph gives each Wi-Fi network (SSID) its own body, whatever the LAN is called {#tolangraph-gives-each-wi-fi-network-ssid-its-own-body-whatever-the-lan-is-called}

**ID**: `testing.testcasesketch.to-lan-graph-gives-each-wi-fi-network-ssid-its-own-body-whatever-the-lan-is-called`

**Type**: `testcasesketch`

Given Wi-Fi clients on hoth and tatooine, both on the Default LAN, the graph has one network node per SSID under the UDM, each client under its SSID, and wired clients under the LAN.

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                | Predicate | Direction |
| ----------- | ---------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.to-lan-graph` | `tests`   | outbound  |

### toLanGraph &gt; gives every node and edge a unique id {#tolangraph-gives-every-node-and-edge-a-unique-id}

**ID**: `testing.testcasesketch.to-lan-graph-gives-every-node-and-edge-a-unique-id`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                | Predicate | Direction |
| ----------- | ---------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.to-lan-graph` | `tests`   | outbound  |

### toLanGraph groups clients by network under the UDM and weights them by traffic {#tolangraph-groups-clients-by-network-under-the-udm-and-weights-them-by-traffic}

**ID**: `testing.testcasesketch.to-lan-graph-groups-clients-by-network-under-the-udm-and-weights-them-by-traffic`

**Type**: `testcasesketch`

Given clients on two networks, one wired and one Wi-Fi, the graph has the UDM, one node per network and each client under its network with weight from bytes.

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                | Predicate | Direction |
| ----------- | ---------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.to-lan-graph` | `tests`   | outbound  |

### toLanGraph &gt; keeps the layout key when only byte counters move a little {#tolangraph-keeps-the-layout-key-when-only-byte-counters-move-a-little}

**ID**: `testing.testcasesketch.to-lan-graph-keeps-the-layout-key-when-only-byte-counters-move-a-little`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                | Predicate | Direction |
| ----------- | ---------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.to-lan-graph` | `tests`   | outbound  |

### transformLogRecords &gt; accepts a bare array {#transformlogrecords-accepts-a-bare-array}

**ID**: `testing.testcasesketch.transform-log-records-accepts-a-bare-array`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                         | Predicate | Direction |
| ----------- | ------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-log-records` | `tests`   | outbound  |

### transformLogRecords &gt; builds ids from timestamp and service when there is no trace {#transformlogrecords-builds-ids-from-timestamp-and-service-when-there-is-no-trace}

**ID**: `testing.testcasesketch.transform-log-records-builds-ids-from-timestamp-and-service-when-there-is-no-trace`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                         | Predicate | Direction |
| ----------- | ------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-log-records` | `tests`   | outbound  |

### transformLogRecords &gt; falls back to now() only when the timestamp is missing or unparsable {#transformlogrecords-falls-back-to-now-only-when-the-timestamp-is-missing-or-unparsable}

**ID**: `testing.testcasesketch.transform-log-records-falls-back-to-now-only-when-the-timestamp-is-missing-or-unparsable`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                         | Predicate | Direction |
| ----------- | ------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-log-records` | `tests`   | outbound  |

### transformLogRecords &gt; gives distinct ids to lines that share a trace and span {#transformlogrecords-gives-distinct-ids-to-lines-that-share-a-trace-and-span}

**ID**: `testing.testcasesketch.transform-log-records-gives-distinct-ids-to-lines-that-share-a-trace-and-span`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                         | Predicate | Direction |
| ----------- | ------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-log-records` | `tests`   | outbound  |

### transformLogRecords &gt; keeps an entry id stable when newer lines arrive ahead of it {#transformlogrecords-keeps-an-entry-id-stable-when-newer-lines-arrive-ahead-of-it}

**ID**: `testing.testcasesketch.transform-log-records-keeps-an-entry-id-stable-when-newer-lines-arrive-ahead-of-it`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                         | Predicate | Direction |
| ----------- | ------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-log-records` | `tests`   | outbound  |

### transformLogRecords &gt; maps apm_query_logs records to log entries {#transformlogrecords-maps-apm-query-logs-records-to-log-entries}

**ID**: `testing.testcasesketch.transform-log-records-maps-apm-query-logs-records-to-log-entries`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                         | Predicate | Direction |
| ----------- | ------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-log-records` | `tests`   | outbound  |

### transformLogRecords &gt; returns no entries for an empty or missing result {#transformlogrecords-returns-no-entries-for-an-empty-or-missing-result}

**ID**: `testing.testcasesketch.transform-log-records-returns-no-entries-for-an-empty-or-missing-result`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                         | Predicate | Direction |
| ----------- | ------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-log-records` | `tests`   | outbound  |

### transformLogRecords &gt; uses a non-SigNoz fallback for op when service is missing, and passes null severity as INFO {#transformlogrecords-uses-a-non-signoz-fallback-for-op-when-service-is-missing-and-passes-null-severity-as-info}

**ID**: `testing.testcasesketch.transform-log-records-uses-a-non-sig-noz-fallback-for-op-when-service-is-missing-and-passes-null-47f46fca`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                         | Predicate | Direction |
| ----------- | ------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-log-records` | `tests`   | outbound  |

### transformMetrics &gt; counts running containers per host and lists containers from Docker {#transformmetrics-counts-running-containers-per-host-and-lists-containers-from-docker}

**ID**: `testing.testcasesketch.transform-metrics-counts-running-containers-per-host-and-lists-apps-from-docker`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-metrics` | `tests`   | outbound  |

### transformMetrics &gt; fills current values, memory, disk and NIC throughput for a live host {#transformmetrics-fills-current-values-memory-disk-and-nic-throughput-for-a-live-host}

**ID**: `testing.testcasesketch.transform-metrics-fills-current-values-memory-disk-and-nic-throughput-for-a-live-host`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-metrics` | `tests`   | outbound  |

### transformMetrics &gt; marks docker degraded when the inventory is unavailable {#transformmetrics-marks-docker-degraded-when-the-inventory-is-unavailable}

**ID**: `testing.testcasesketch.transform-metrics-marks-docker-degraded-when-the-inventory-is-unavailable`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-metrics` | `tests`   | outbound  |

### transformMetrics &gt; marks metricbeat degraded when a host query fails {#transformmetrics-marks-metricbeat-degraded-when-a-host-query-fails}

**ID**: `testing.testcasesketch.transform-metrics-marks-metricbeat-degraded-when-a-host-query-fails`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-metrics` | `tests`   | outbound  |

### transformMetrics &gt; marks the UDM degraded when its tools fail {#transformmetrics-marks-the-udm-degraded-when-its-tools-fail}

**ID**: `testing.testcasesketch.transform-metrics-marks-the-udm-degraded-when-its-tools-fail`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-metrics` | `tests`   | outbound  |

### transformMetrics &gt; reads the WAN link, speedtest and gateway from the UDM {#transformmetrics-reads-the-wan-link-speedtest-and-gateway-from-the-udm}

**ID**: `testing.testcasesketch.transform-metrics-reads-the-wan-link-speedtest-and-gateway-from-the-udm`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-metrics` | `tests`   | outbound  |

### transformMetrics &gt; reports nothing degraded when every source answers {#transformmetrics-reports-nothing-degraded-when-every-source-answers}

**ID**: `testing.testcasesketch.transform-metrics-reports-nothing-degraded-when-every-source-answers`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-metrics` | `tests`   | outbound  |

### transformMetrics &gt; reports the shortest uptime among online hosts {#transformmetrics-reports-the-shortest-uptime-among-online-hosts}

**ID**: `testing.testcasesketch.transform-metrics-reports-the-shortest-uptime-among-online-hosts`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-metrics` | `tests`   | outbound  |

### transformMetrics &gt; shows a host whose last Metricbeat sample is stale as offline, with no current values {#transformmetrics-shows-a-host-whose-last-metricbeat-sample-is-stale-as-offline-with-no-current-values}

**ID**: `testing.testcasesketch.transform-metrics-shows-a-host-whose-last-metricbeat-sample-is-stale-as-offline-with-no-current-d46a301c`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-metrics` | `tests`   | outbound  |

### transformNetworkData &gt; builds subsystems in canonical order: wan, wlan, lan, vpn, www {#transformnetworkdata-builds-subsystems-in-canonical-order-wan-wlan-lan-vpn-www}

**ID**: `testing.testcasesketch.transform-network-data-builds-subsystems-in-canonical-order-wan-wlan-lan-vpn-www`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                          | Predicate | Direction |
| ----------- | -------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-network-data` | `tests`   | outbound  |

### transformNetworkData &gt; counts total, wired, and wireless clients {#transformnetworkdata-counts-total-wired-and-wireless-clients}

**ID**: `testing.testcasesketch.transform-network-data-counts-total-wired-and-wireless-clients`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                          | Predicate | Direction |
| ----------- | -------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-network-data` | `tests`   | outbound  |

### transformNetworkData &gt; degrades udm-health independently when health call fails {#transformnetworkdata-degrades-udm-health-independently-when-health-call-fails}

**ID**: `testing.testcasesketch.transform-network-data-degrades-udm-health-independently-when-health-call-fails`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                          | Predicate | Direction |
| ----------- | -------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-network-data` | `tests`   | outbound  |

### transformNetworkData &gt; degrades udm-ips gracefully when the IPS call fails {#transformnetworkdata-degrades-udm-ips-gracefully-when-the-ips-call-fails}

**ID**: `testing.testcasesketch.transform-network-data-degrades-udm-ips-gracefully-when-the-ips-call-fails`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                          | Predicate | Direction |
| ----------- | -------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-network-data` | `tests`   | outbound  |

### transformNetworkData &gt; extracts gateway CPU and mem from the wan subsystem's gw_system-stats {#transformnetworkdata-extracts-gateway-cpu-and-mem-from-the-wan-subsystem-s-gw-system-stats}

**ID**: `testing.testcasesketch.transform-network-data-extracts-gateway-cpu-and-mem-from-the-wan-subsystems-gw-system-stats`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                          | Predicate | Direction |
| ----------- | -------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-network-data` | `tests`   | outbound  |

### transformNetworkData &gt; lists every client busiest first, with its network and AP {#transformnetworkdata-lists-every-client-busiest-first-with-its-network-and-ap}

**ID**: `testing.testcasesketch.transform-network-data-lists-every-client-busiest-first-with-its-network-and-ap`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                          | Predicate | Direction |
| ----------- | -------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-network-data` | `tests`   | outbound  |

### transformNetworkData &gt; maps LAN subsystem with error status and disconnected switches {#transformnetworkdata-maps-lan-subsystem-with-error-status-and-disconnected-switches}

**ID**: `testing.testcasesketch.transform-network-data-maps-lan-subsystem-with-error-status-and-disconnected-switches`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                          | Predicate | Direction |
| ----------- | -------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-network-data` | `tests`   | outbound  |

### transformNetworkData &gt; maps VPN active and total peer counts {#transformnetworkdata-maps-vpn-active-and-total-peer-counts}

**ID**: `testing.testcasesketch.transform-network-data-maps-vpn-active-and-total-peer-counts`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                          | Predicate | Direction |
| ----------- | -------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-network-data` | `tests`   | outbound  |

### transformNetworkData &gt; maps WAN subsystem latency and client count {#transformnetworkdata-maps-wan-subsystem-latency-and-client-count}

**ID**: `testing.testcasesketch.transform-network-data-maps-wan-subsystem-latency-and-client-count`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                          | Predicate | Direction |
| ----------- | -------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-network-data` | `tests`   | outbound  |

### transformNetworkData &gt; maps WLAN subsystem with error status and disconnected count {#transformnetworkdata-maps-wlan-subsystem-with-error-status-and-disconnected-count}

**ID**: `testing.testcasesketch.transform-network-data-maps-wlan-subsystem-with-error-status-and-disconnected-count`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                          | Predicate | Direction |
| ----------- | -------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-network-data` | `tests`   | outbound  |

### transformNetworkData &gt; maps WWW latency {#transformnetworkdata-maps-www-latency}

**ID**: `testing.testcasesketch.transform-network-data-maps-www-latency`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                          | Predicate | Direction |
| ----------- | -------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-network-data` | `tests`   | outbound  |

### transformNetworkData &gt; reads IPS detections as the tool returns them {#transformnetworkdata-reads-ips-detections-as-the-tool-returns-them}

**ID**: `testing.testcasesketch.transform-network-data-reads-ips-detections-as-the-tool-returns-them`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                          | Predicate | Direction |
| ----------- | -------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-network-data` | `tests`   | outbound  |

### transformNetworkData &gt; reads network events as the tool returns them {#transformnetworkdata-reads-network-events-as-the-tool-returns-them}

**ID**: `testing.testcasesketch.transform-network-data-reads-network-events-as-the-tool-returns-them`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                          | Predicate | Direction |
| ----------- | -------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-network-data` | `tests`   | outbound  |

### transformNetworkData &gt; reads null fields the tools return for wired and IP-less clients and events {#transformnetworkdata-reads-null-fields-the-tools-return-for-wired-and-ip-less-clients-and-events}

**ID**: `testing.testcasesketch.transform-network-data-reads-null-fields-the-tools-return-for-wired-and-ip-less-clients-and-events`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                          | Predicate | Direction |
| ----------- | -------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-network-data` | `tests`   | outbound  |

### transformNetworkData &gt; returns empty ipsEvents and events arrays when both fail {#transformnetworkdata-returns-empty-ipsevents-and-events-arrays-when-both-fail}

**ID**: `testing.testcasesketch.transform-network-data-returns-empty-ips-events-and-events-arrays-when-both-fail`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                          | Predicate | Direction |
| ----------- | -------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-network-data` | `tests`   | outbound  |

### transformNetworkData &gt; returns no degraded sources when all calls succeed {#transformnetworkdata-returns-no-degraded-sources-when-all-calls-succeed}

**ID**: `testing.testcasesketch.transform-network-data-returns-no-degraded-sources-when-all-calls-succeed`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                          | Predicate | Direction |
| ----------- | -------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-network-data` | `tests`   | outbound  |

### transformNetworkData &gt; sorts top talkers by total bytes descending {#transformnetworkdata-sorts-top-talkers-by-total-bytes-descending}

**ID**: `testing.testcasesketch.transform-network-data-sorts-top-talkers-by-total-bytes-descending`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                          | Predicate | Direction |
| ----------- | -------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.transform-network-data` | `tests`   | outbound  |

### useAPI - fetchJSON &gt; degraded data handling &gt; handles empty degraded array {#useapi-fetchjson-degraded-data-handling-handles-empty-degraded-array}

**ID**: `testing.testcasesketch.use-api-fetch-json-degraded-data-handling-handles-empty-degraded-array`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                              | Predicate | Direction |
| ----------- | -------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.fetch-json` | `tests`   | outbound  |

### useAPI - fetchJSON &gt; degraded data handling &gt; includes degraded array from 206 response {#useapi-fetchjson-degraded-data-handling-includes-degraded-array-from-206-response}

**ID**: `testing.testcasesketch.use-api-fetch-json-degraded-data-handling-includes-degraded-array-from-206-response`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                              | Predicate | Direction |
| ----------- | -------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.fetch-json` | `tests`   | outbound  |

### useAPI - fetchJSON &gt; degraded data handling &gt; preserves multiple degraded sources {#useapi-fetchjson-degraded-data-handling-preserves-multiple-degraded-sources}

**ID**: `testing.testcasesketch.use-api-fetch-json-degraded-data-handling-preserves-multiple-degraded-sources`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                              | Predicate | Direction |
| ----------- | -------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.fetch-json` | `tests`   | outbound  |

### useAPI - fetchJSON &gt; degraded data handling &gt; sets degraded to undefined for 200 response {#useapi-fetchjson-degraded-data-handling-sets-degraded-to-undefined-for-200-response}

**ID**: `testing.testcasesketch.use-api-fetch-json-degraded-data-handling-sets-degraded-to-undefined-for-200-response`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                              | Predicate | Direction |
| ----------- | -------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.fetch-json` | `tests`   | outbound  |

### useAPI - fetchJSON &gt; edge cases &gt; handles large JSON responses {#useapi-fetchjson-edge-cases-handles-large-json-responses}

**ID**: `testing.testcasesketch.use-api-fetch-json-edge-cases-handles-large-json-responses`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                              | Predicate | Direction |
| ----------- | -------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.fetch-json` | `tests`   | outbound  |

### useAPI - fetchJSON &gt; edge cases &gt; handles response with boolean value {#useapi-fetchjson-edge-cases-handles-response-with-boolean-value}

**ID**: `testing.testcasesketch.use-api-fetch-json-edge-cases-handles-response-with-boolean-value`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                              | Predicate | Direction |
| ----------- | -------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.fetch-json` | `tests`   | outbound  |

### useAPI - fetchJSON &gt; edge cases &gt; handles response with null data {#useapi-fetchjson-edge-cases-handles-response-with-null-data}

**ID**: `testing.testcasesketch.use-api-fetch-json-edge-cases-handles-response-with-null-data`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                              | Predicate | Direction |
| ----------- | -------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.fetch-json` | `tests`   | outbound  |

### useAPI - fetchJSON &gt; edge cases &gt; handles response with numeric value {#useapi-fetchjson-edge-cases-handles-response-with-numeric-value}

**ID**: `testing.testcasesketch.use-api-fetch-json-edge-cases-handles-response-with-numeric-value`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                              | Predicate | Direction |
| ----------- | -------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.fetch-json` | `tests`   | outbound  |

### useAPI - fetchJSON &gt; edge cases &gt; throws error when 200 response has invalid JSON body {#useapi-fetchjson-edge-cases-throws-error-when-200-response-has-invalid-json-body}

**ID**: `testing.testcasesketch.use-api-fetch-json-edge-cases-throws-error-when-200-response-has-invalid-json-body`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                              | Predicate | Direction |
| ----------- | -------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.fetch-json` | `tests`   | outbound  |

### useAPI - fetchJSON &gt; edge cases &gt; throws error when 206 response has invalid JSON body {#useapi-fetchjson-edge-cases-throws-error-when-206-response-has-invalid-json-body}

**ID**: `testing.testcasesketch.use-api-fetch-json-edge-cases-throws-error-when-206-response-has-invalid-json-body`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                              | Predicate | Direction |
| ----------- | -------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.fetch-json` | `tests`   | outbound  |

### useAPI - fetchJSON &gt; error responses &gt; does not throw for 206 status (partial content) {#useapi-fetchjson-error-responses-does-not-throw-for-206-status-partial-content}

**ID**: `testing.testcasesketch.use-api-fetch-json-error-responses-does-not-throw-for-206-status-partial-content`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                              | Predicate | Direction |
| ----------- | -------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.fetch-json` | `tests`   | outbound  |

### useAPI - fetchJSON &gt; error responses &gt; extracts JSON error message and preserves status code {#useapi-fetchjson-error-responses-extracts-json-error-message-and-preserves-status-code}

**ID**: `testing.testcasesketch.use-api-fetch-json-error-responses-extracts-json-error-message-and-preserves-status-code`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                              | Predicate | Direction |
| ----------- | -------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.fetch-json` | `tests`   | outbound  |

### useAPI - fetchJSON &gt; error responses &gt; extracts plain-text error message and preserves status code {#useapi-fetchjson-error-responses-extracts-plain-text-error-message-and-preserves-status-code}

**ID**: `testing.testcasesketch.use-api-fetch-json-error-responses-extracts-plain-text-error-message-and-preserves-status-code`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                              | Predicate | Direction |
| ----------- | -------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.fetch-json` | `tests`   | outbound  |

### useAPI - fetchJSON &gt; error responses &gt; falls back to default message when error body parsing fails {#useapi-fetchjson-error-responses-falls-back-to-default-message-when-error-body-parsing-fails}

**ID**: `testing.testcasesketch.use-api-fetch-json-error-responses-falls-back-to-default-message-when-error-body-parsing-fails`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                              | Predicate | Direction |
| ----------- | -------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.fetch-json` | `tests`   | outbound  |

### useAPI - fetchJSON &gt; error responses &gt; throws error for 401 response {#useapi-fetchjson-error-responses-throws-error-for-401-response}

**ID**: `testing.testcasesketch.use-api-fetch-json-error-responses-throws-error-for-401-response`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                              | Predicate | Direction |
| ----------- | -------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.fetch-json` | `tests`   | outbound  |

### useAPI - fetchJSON &gt; error responses &gt; throws error for 404 response {#useapi-fetchjson-error-responses-throws-error-for-404-response}

**ID**: `testing.testcasesketch.use-api-fetch-json-error-responses-throws-error-for-404-response`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                              | Predicate | Direction |
| ----------- | -------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.fetch-json` | `tests`   | outbound  |

### useAPI - fetchJSON &gt; error responses &gt; throws error for 500 response {#useapi-fetchjson-error-responses-throws-error-for-500-response}

**ID**: `testing.testcasesketch.use-api-fetch-json-error-responses-throws-error-for-500-response`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                              | Predicate | Direction |
| ----------- | -------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.fetch-json` | `tests`   | outbound  |

### useAPI - fetchJSON &gt; error responses &gt; throws error when fetch itself fails {#useapi-fetchjson-error-responses-throws-error-when-fetch-itself-fails}

**ID**: `testing.testcasesketch.use-api-fetch-json-error-responses-throws-error-when-fetch-itself-fails`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                              | Predicate | Direction |
| ----------- | -------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.fetch-json` | `tests`   | outbound  |

### useAPI - fetchJSON &gt; error responses &gt; throws error with status code for various HTTP errors {#useapi-fetchjson-error-responses-throws-error-with-status-code-for-various-http-errors}

**ID**: `testing.testcasesketch.use-api-fetch-json-error-responses-throws-error-with-status-code-for-various-http-errors`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                              | Predicate | Direction |
| ----------- | -------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.fetch-json` | `tests`   | outbound  |

### useAPI - fetchJSON &gt; error responses &gt; truncates long plain-text error messages to 100 characters {#useapi-fetchjson-error-responses-truncates-long-plain-text-error-messages-to-100-characters}

**ID**: `testing.testcasesketch.use-api-fetch-json-error-responses-truncates-long-plain-text-error-messages-to-100-characters`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                              | Predicate | Direction |
| ----------- | -------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.fetch-json` | `tests`   | outbound  |

### useAPI - fetchJSON &gt; successful responses &gt; handles 206 partial content response with degraded flag {#useapi-fetchjson-successful-responses-handles-206-partial-content-response-with-degraded-flag}

**ID**: `testing.testcasesketch.use-api-fetch-json-successful-responses-handles-206-partial-content-response-with-degraded-flag`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                              | Predicate | Direction |
| ----------- | -------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.fetch-json` | `tests`   | outbound  |

### useAPI - fetchJSON &gt; successful responses &gt; parses JSON response correctly {#useapi-fetchjson-successful-responses-parses-json-response-correctly}

**ID**: `testing.testcasesketch.use-api-fetch-json-successful-responses-parses-json-response-correctly`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                              | Predicate | Direction |
| ----------- | -------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.fetch-json` | `tests`   | outbound  |

### useAPI - fetchJSON &gt; successful responses &gt; passes URL to fetch {#useapi-fetchjson-successful-responses-passes-url-to-fetch}

**ID**: `testing.testcasesketch.use-api-fetch-json-successful-responses-passes-url-to-fetch`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                              | Predicate | Direction |
| ----------- | -------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.fetch-json` | `tests`   | outbound  |

### useAPI - fetchJSON &gt; successful responses &gt; returns data for 200 response {#useapi-fetchjson-successful-responses-returns-data-for-200-response}

**ID**: `testing.testcasesketch.use-api-fetch-json-successful-responses-returns-data-for-200-response`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                              | Predicate | Direction |
| ----------- | -------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.fetch-json` | `tests`   | outbound  |

### useAPI - React Query Hooks &gt; useLogs hook &gt; returns entries and the elasticsearch source {#useapi-react-query-hooks-uselogs-hook-returns-entries-and-the-elasticsearch-source}

**ID**: `testing.testcasesketch.use-api-react-query-hooks-use-logs-hook-returns-entries-and-the-elasticsearch-source`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                            | Predicate | Direction |
| ----------- | ------------------------------------------ | --------- | --------- |
| inter-layer | `application.applicationfunction.use-logs` | `tests`   | outbound  |

### usePersistedState hook &gt; falls back to default value when localStorage is empty {#usepersistedstate-hook-falls-back-to-default-value-when-localstorage-is-empty}

**ID**: `testing.testcasesketch.use-persisted-state-hook-falls-back-to-default-value-when-local-storage-is-empty`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.dashboard-client` | `tests`   | outbound  |

### usePersistedState hook &gt; handles various JSON-serializable types {#usepersistedstate-hook-handles-various-json-serializable-types}

**ID**: `testing.testcasesketch.use-persisted-state-hook-handles-various-json-serializable-types`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.dashboard-client` | `tests`   | outbound  |

### usePersistedState hook &gt; handles write errors gracefully {#usepersistedstate-hook-handles-write-errors-gracefully}

**ID**: `testing.testcasesketch.use-persisted-state-hook-handles-write-errors-gracefully`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.dashboard-client` | `tests`   | outbound  |

### usePersistedState hook &gt; maintains separate values for different keys {#usepersistedstate-hook-maintains-separate-values-for-different-keys}

**ID**: `testing.testcasesketch.use-persisted-state-hook-maintains-separate-values-for-different-keys`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.dashboard-client` | `tests`   | outbound  |

### usePersistedState hook &gt; reads persisted value on init {#usepersistedstate-hook-reads-persisted-value-on-init}

**ID**: `testing.testcasesketch.use-persisted-state-hook-reads-persisted-value-on-init`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.dashboard-client` | `tests`   | outbound  |

### usePersistedState hook &gt; recovers from corrupted JSON with default value {#usepersistedstate-hook-recovers-from-corrupted-json-with-default-value}

**ID**: `testing.testcasesketch.use-persisted-state-hook-recovers-from-corrupted-json-with-default-value`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.dashboard-client` | `tests`   | outbound  |

### usePersistedState hook &gt; setPersisted updates state and writes to localStorage {#usepersistedstate-hook-setpersisted-updates-state-and-writes-to-localstorage}

**ID**: `testing.testcasesketch.use-persisted-state-hook-set-persisted-updates-state-and-writes-to-local-storage`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationcomponent.dashboard-client` | `tests`   | outbound  |

### WAN history &gt; drops samples older than 30 minutes {#wan-history-drops-samples-older-than-30-minutes}

**ID**: `testing.testcasesketch.wan-history-drops-samples-older-than-30-minutes`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.record-wan-sample` | `tests`   | outbound  |

### WAN history &gt; keeps samples at least 10 s apart {#wan-history-keeps-samples-at-least-10-s-apart}

**ID**: `testing.testcasesketch.wan-history-keeps-samples-at-least-10-s-apart`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.record-wan-sample` | `tests`   | outbound  |

### wanRates &gt; converts the UDM WAN byte rates to Mbps {#wanrates-converts-the-udm-wan-byte-rates-to-mbps}

**ID**: `testing.testcasesketch.wan-rates-converts-the-udm-wan-byte-rates-to-mbps`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.record-wan-sample` | `tests`   | outbound  |

### wanRates &gt; returns null without a WAN subsystem or rates {#wanrates-returns-null-without-a-wan-subsystem-or-rates}

**ID**: `testing.testcasesketch.wan-rates-returns-null-without-a-wan-subsystem-or-rates`

**Type**: `testcasesketch`

#### Attributes

| Name   | Value     |
| ------ | --------- |
| status | automated |

#### Relationships

| Type        | Related Element                                     | Predicate | Direction |
| ----------- | --------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationfunction.record-wan-sample` | `tests`   | outbound  |

---

Generated: 2026-12-03T15:06:30.126Z | Model Version: 0.1.0
