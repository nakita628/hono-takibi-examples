# Candidates

Backlog for the [daily routine](./daily-routine.md). The README table is the source of truth for what has
been added. This file only holds what is still to do and what has been ruled out.

## Pending

One line per document: `name | raw URL | note`. Take them from the top, at most three a day.
The first three were checked with `node scripts/probe-spec.mjs` on 2026-11-25. Later lines name the day they were checked.

- stac-api-features | https://raw.githubusercontent.com/radiantearth/stac-api-spec/release/v1.0.0/ogcapi-features/openapi-features.yaml | OpenAPI 3.0.3, 6 operations, 3 files. WARN: 8 deep $refs. Checked 2026-12-08
- stac-api-collections | https://raw.githubusercontent.com/radiantearth/stac-api-spec/release/v1.0.0/ogcapi-features/openapi-collections.yaml | OpenAPI 3.0.3, 3 operations, 3 files. WARN: 5 deep $refs. Checked 2026-12-08
- stac-api-item-search | https://raw.githubusercontent.com/radiantearth/stac-api-spec/release/v1.0.0/item-search/openapi.yaml | OpenAPI 3.0.3, 2 operations, 3 files. WARN: 5 deep $refs. Checked 2026-12-08
- stac-api-core | https://raw.githubusercontent.com/radiantearth/stac-api-spec/release/v1.0.0/core/openapi.yaml | OpenAPI 3.0.3, 1 operation, 2 files. WARN: 1 deep $ref. Checked 2026-12-08
- ga4gh-service-info | https://raw.githubusercontent.com/ga4gh-discovery/ga4gh-service-info/develop/service-info.yaml | OpenAPI 3.0.2, 1 operation, 1 file. Checked 2026-12-08
- bitwarden | https://raw.githubusercontent.com/bitwarden/docs/master/api/specs/public/swagger.json | OpenAPI 3.0.1, 24 operations, 1 file. Checked 2026-12-10
- changedetection | https://raw.githubusercontent.com/dgtlmoon/changedetection.io/master/docs/api-spec.yaml | OpenAPI 3.1.0, 26 operations, 1 file. Checked 2026-12-10
- up-banking | https://raw.githubusercontent.com/up-banking/api/master/v1/openapi.json | OpenAPI 3.0.3, 24 operations, 1 file. Checked 2026-12-10
- shipengine | https://raw.githubusercontent.com/ShipEngine/shipengine-openapi/master/openapi.yaml | OpenAPI 3.0.0, 97 operations, 1 file. Checked 2026-12-10
- opa | https://raw.githubusercontent.com/open-policy-agent/contrib/master/open_api/openapi.yaml | OpenAPI 3.0.3, 16 operations, 1 file. Checked 2026-12-10
- pocketsmith | https://raw.githubusercontent.com/pocketsmith/api/master/openapi.json | OpenAPI 3.0.1, 56 operations, 1 file. Checked 2026-12-10
- seven | https://raw.githubusercontent.com/sms77io/api-schemes/master/json/openapi.json | OpenAPI 3.0.0, 54 operations, 1 file. Checked 2026-12-10
- seldon | https://raw.githubusercontent.com/SeldonIO/seldon-core/master/openapi/wrapper.oas3.json | OpenAPI 3.0.0, 12 operations, 1 file. Checked 2026-12-10
- shotstack | https://raw.githubusercontent.com/shotstack/oas-api-definition/main/api.oas3.yaml | OpenAPI 3.0.1, 23 operations, 148 files. WARN: 3 deep $refs. Checked 2026-12-10
- codat-accounting | https://raw.githubusercontent.com/codatio/oas/main/json/Codat-Accounting.json | OpenAPI 3.1.0, 135 operations, 1 file. WARN: 119 deep $refs. Checked 2026-12-10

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
