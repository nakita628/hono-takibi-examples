# Candidates

Backlog for the [daily routine](./daily-routine.md). The README table is the source of truth for what has
been added. This file only holds what is still to do and what has been ruled out.

## Pending

One line per document: `name | raw URL | note`. Take them from the top, at most three a day.
The first three were checked with `node scripts/probe-spec.mjs` on 2026-11-25. Later lines name the day they were checked.

- microcks | https://raw.githubusercontent.com/microcks/microcks/master/api/microcks-openapi-v1.7.yaml | OpenAPI 3.0.2, 44 operations, 1 file. Checked 2026-12-02
- redhat-catalog-inventory | https://raw.githubusercontent.com/RedHatInsights/catalog_inventory-api/master/public/doc/openapi-3-v1.0.json | OpenAPI 3.0.0, 38 operations, 1 file. Checked 2026-12-02
- mbus | https://raw.githubusercontent.com/packom/mbus-api/master/api/openapi.yaml | OpenAPI 3.0.3, 7 operations, 1 file. Checked 2026-12-02
- seerr | https://raw.githubusercontent.com/seerr-team/seerr/develop/seerr-api.yml | OpenAPI 3.0.2, 217 operations, 1 file. Checked 2026-12-08
- firefly-iii | https://raw.githubusercontent.com/firefly-iii/api-docs/v6.7.8/dist/firefly-iii-v6.7.8-v1.yaml | OpenAPI 3.0.0, 244 operations, 1 file. Checked 2026-12-08
- dependency-track | https://raw.githubusercontent.com/DependencyTrack/dependency-track/main/api/src/main/openapi/openapi.yaml | OpenAPI 3.0.3, 56 operations, 155 files. WARN: 43 deep $refs. Checked 2026-12-08
- stac-api-features | https://raw.githubusercontent.com/radiantearth/stac-api-spec/release/v1.0.0/ogcapi-features/openapi-features.yaml | OpenAPI 3.0.3, 6 operations, 3 files. WARN: 8 deep $refs. Checked 2026-12-08
- stac-api-collections | https://raw.githubusercontent.com/radiantearth/stac-api-spec/release/v1.0.0/ogcapi-features/openapi-collections.yaml | OpenAPI 3.0.3, 3 operations, 3 files. WARN: 5 deep $refs. Checked 2026-12-08
- stac-api-item-search | https://raw.githubusercontent.com/radiantearth/stac-api-spec/release/v1.0.0/item-search/openapi.yaml | OpenAPI 3.0.3, 2 operations, 3 files. WARN: 5 deep $refs. Checked 2026-12-08
- stac-api-core | https://raw.githubusercontent.com/radiantearth/stac-api-spec/release/v1.0.0/core/openapi.yaml | OpenAPI 3.0.3, 1 operation, 2 files. WARN: 1 deep $ref. Checked 2026-12-08
- ga4gh-service-info | https://raw.githubusercontent.com/ga4gh-discovery/ga4gh-service-info/develop/service-info.yaml | OpenAPI 3.0.2, 1 operation, 1 file. Checked 2026-12-08

## Rejected

Do not investigate these again.

- Swagger 2.0, which hono-takibi does not read by design: Mailchimp Marketing, Slack web API, DocuSign eSignature, Harbor, Argo CD, Gotify, Woodpecker CI, Weaviate, Prometheus Alertmanager, Argo Workflows, Casdoor, OpenFGA, SpiceDB (authzed-go), Sigstore Rekor, Cilium (agent and operator), Vikunja, Photoprism, LND REST (`lnrpc/lightning.swagger.json`), HashiCorp Boundary, HashiCorp Waypoint, Internet Archive search and Wayback, Flickr, Authentiq, Clever, Anchore Engine, Docker Engine (`moby/moby` `api/swagger.yaml`), New York Times `public_api_specs`
- No self-contained OpenAPI 3 document in the vendor's GitHub organisation: Mux, Zitadel, Kestra, Postmark, Plane, Infisical, PostHog, Fastly, Zoom
- External `$ref`s that do not resolve on `raw.githubusercontent.com`: ethereum/builder-specs `builder-oapi.yaml` (the `beacon-apis/` it points into is a git submodule: HTTP 404)
- Not a complete API definition:
  - flowise: `packages/api-documentation/src/yml/swagger.yml` starts at `tags:` and has no `openapi` or `info`
  - stac-api item collection: `fragments/itemcollection/openapi.yaml` is a schema fragment (0 operations)
  - ogcapi-features: `core/openapi/ogcapi-features-1.yaml` is a set of building blocks ("is not a valid Openapi API definition")
  - ogcapi-processes: `openapi/ogcapi-processes.yaml` has an invalid `$ref` (`definitions/Context`, not a JSON pointer). PyYAML reads the file; swagger-parser does not
  - htsget: `pub/htsget-openapi.yaml` is valid YAML, and the external service-info file defines `ServiceType`, but resolving that `$ref` fails with `Missing $ref pointer "#/components/schemas/ServiceType"`. Not filed: the failure is in swagger-parser's resolve, the same class as the closed not-planned parser issues
  - mattermost: `api/v4/source/introduction.yaml` is only the introduction (0 paths). The operations live in sibling files it does not reference
  - camunda: the `rest-api.yaml` path I tried returns a 90-byte stub
- Already in the README through APIs-guru: rebilly, Open Banking UK Confirmation of Funds (`confirmation-funds-openapi.yaml`)
- Already in the README from the same document: Temporal (`temporalio/api` `openapiv3.yaml`)
- Not official, so outside "official OpenAPI specs": mastodon (abraham/mastodon-openapi), plex (LukeHagar/plex-api-spec)

## Finding more

Refill when fewer than six are pending, about ten at a time.

- Prefer APIs people actually use: well-known SaaS APIs, popular self-hosted projects, standards and foundation projects (Apache, CNCF, OGC, GA4GH, Ethereum).
- The document must be committed in the vendor's or project's own GitHub repository and reachable as `https://raw.githubusercontent.com/<owner>/<repo>/<ref>/<path>`.
- `WebSearch` works for discovery, for example `<name> openapi.yaml github`. `api.github.com` and `github.com` pages are not reachable from the sandbox, but `git ls-remote https://github.com/<owner>/<repo>.git` is.
- Verify each one with `node scripts/probe-spec.mjs <raw URL>` before adding it here. Guessing a path from memory failed for 12 of 30 candidates (404, or a stub file).
