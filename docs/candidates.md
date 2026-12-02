# Candidates

Backlog for the [daily routine](./daily-routine.md). The README table is the source of truth for what has
been added. This file only holds what is still to do and what has been ruled out.

## Pending

One line per document: `name | raw URL | note`. Take them from the top, at most three a day.
The first three were checked with `node scripts/probe-spec.mjs` on 2026-11-25. Later lines name the day they were checked.

- ory-oathkeeper | https://raw.githubusercontent.com/ory/oathkeeper/master/spec/api.json | OpenAPI 3.0.3, 7 operations, 1 file. Checked 2026-12-01
- readarr | https://raw.githubusercontent.com/Readarr/Readarr/develop/src/Readarr.Api.V1/openapi.json | OpenAPI 3.0.1, 234 operations, 1 file. Checked 2026-12-01
- sftpgo | https://raw.githubusercontent.com/drakkan/sftpgo/main/openapi/openapi.yaml | OpenAPI 3.0.3, 119 operations, 1 file. Checked 2026-12-01
- hts-refget | https://raw.githubusercontent.com/samtools/hts-specs/master/pub/refget-openapi.yaml | OpenAPI 3.0.0, 3 operations, 2 files. Checked 2026-12-01
- ogcapi-edr | https://raw.githubusercontent.com/opengeospatial/ogcapi-environmental-data-retrieval/master/core/standard/openapi/ogcapi-environmental-data-retrieval-1-oas30.yaml | OpenAPI 3.0.4, 41 operations, 129 files. `WARN`: 59 deep `$ref`s. Checked 2026-12-01
- apicurio-registry | https://raw.githubusercontent.com/Apicurio/apicurio-registry/master/app/src/main/resources-unfiltered/META-INF/resources/api-specifications/registry/v2/openapi.json | OpenAPI 3.0.2, 65 operations, 1 file. Checked 2026-12-02
- conjur | https://raw.githubusercontent.com/cyberark/conjur-openapi-spec/main/spec/openapi.yml | OpenAPI 3.1.0, 41 operations, 10 files. `WARN`: 13 deep `$ref`s. Checked 2026-12-02
- forem | https://raw.githubusercontent.com/forem/forem/main/swagger/v1/api_v1.json | OpenAPI 3.0.3, 164 operations, 1 file (Forem / DEV). Checked 2026-12-02
- apigee-registry | https://raw.githubusercontent.com/apigee/registry/main/openapi.yaml | OpenAPI 3.0.3, 35 operations, 1 file. Checked 2026-12-02
- color-name-api | https://raw.githubusercontent.com/meodai/color-name-api/main/color-names-v1-OpenAPI.yml | OpenAPI 3.0.3, 7 operations, 1 file. Checked 2026-12-02
- fire-business | https://raw.githubusercontent.com/firefinancialservices/fire-business-api-openapi/master/fire-business-api-v1.yaml | OpenAPI 3.1.0, 63 operations, 1 file. Checked 2026-12-02
- mercure | https://raw.githubusercontent.com/dunglas/mercure/main/spec/openapi.yaml | OpenAPI 3.0.2, 6 operations, 1 file. Checked 2026-12-02
- microcks | https://raw.githubusercontent.com/microcks/microcks/master/api/microcks-openapi-v1.7.yaml | OpenAPI 3.0.2, 44 operations, 1 file. Checked 2026-12-02
- redhat-catalog-inventory | https://raw.githubusercontent.com/RedHatInsights/catalog_inventory-api/master/public/doc/openapi-3-v1.0.json | OpenAPI 3.0.0, 38 operations, 1 file. Checked 2026-12-02
- mbus | https://raw.githubusercontent.com/packom/mbus-api/master/api/openapi.yaml | OpenAPI 3.0.3, 7 operations, 1 file. Checked 2026-12-02

## Rejected

Do not investigate these again.

- Swagger 2.0, which hono-takibi does not read by design: Mailchimp Marketing, Slack web API, DocuSign eSignature, Harbor, Argo CD, Gotify, Woodpecker CI, Weaviate, Prometheus Alertmanager, Argo Workflows, Casdoor, OpenFGA, SpiceDB (authzed-go), Sigstore Rekor, Cilium (agent and operator), Vikunja, Photoprism, LND REST (`lnrpc/lightning.swagger.json`), HashiCorp Boundary, HashiCorp Waypoint, Internet Archive search and Wayback, Flickr, Authentiq, Clever, Anchore Engine, Docker Engine (`moby/moby` `api/swagger.yaml`), New York Times `public_api_specs`
- No self-contained OpenAPI 3 document in the vendor's GitHub organisation: Mux, Zitadel, Kestra, Postmark, Plane, Infisical, PostHog, Fastly, Zoom
- External `$ref`s that do not resolve on `raw.githubusercontent.com`: ethereum/builder-specs `builder-oapi.yaml` (the `beacon-apis/` it points into is a git submodule: HTTP 404)
- Not a complete API definition:
  - flowise: `packages/api-documentation/src/yml/swagger.yml` starts at `tags:` and has no `openapi` or `info`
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
