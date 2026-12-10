<h1 id="owasp-dependency-track">OWASP Dependency-Track v2.0.0</h1>

> Scroll down for code samples, example requests and responses. Select a language for code samples from the tabs above or the mobile navigation menu.

# REST API of OWASP Dependency-Track

## Pagination

This API implements token-based pagination.
Collection responses have the following structure:

```json
{
  "items": [...],
  "next_page_token": "abcdefg",
  "total": {
    "count": 100,
    "type": "EXACT"
  }
}
```

`next_page_token` is present when more items exist, and absent otherwise.
To fetch the next page, pass it as the `page_token` query parameter.

To navigate backwards, clients should keep track of previous page tokens
as they paginate through collections. The API does *not* provide
backward navigation!

Collections that support sorting will only consider the `sort_by`
and `sort_direction` query parameters for the request of the first
page. For subsequent pages, sorting preferences are bound to the
page token.

Page tokens are opaque strings. Clients should not try to interpret
or generate them. Their format may change without notice.

The `total` object discloses how many items exist in the collection
*across all pages*. Because counting is expensive, some collections
that hold *a lot* of items may return partial counts (type `AT_LEAST`)
instead of exact counts (type `EXACT`). Which type to expect is usually
documented in the operation's description.

## Filtering

Items in a collection can be filtered using query parameters.
When multiple filter parameters are given, an item must match all of them.

Filters that accept multiple values take them as repeated parameters,
e.g. `?<field>=a&<field>=b`. How the values are combined depends on the field:

- If the field holds a single value, an item matches when it has *any* of the given values.
- If the field holds multiple values, the parameter name states how they are combined:
  `<field>_all` requires every given value, `<field>_any` at least one.

Time range filters are named `<field>_since` and `<field>_before`.
`_since` is inclusive and `_before` is exclusive, so adjacent ranges neither overlap nor leave gaps.

Text filters state how they match with a suffix: `<field>_contains` matches a substring,
`<field>_prefix` the start of the value. A filter without a suffix matches the exact value.
Which filter types are available depends on the operation.

## Sorting

Items in a collection can be sorted using the `sort_by` and `sort_direction`
query parameters. Which fields are sortable is documented in the respective
operation's description.

Note that if no sortable fields are documented for an operation,
sorting is not supported *at all*.

## Field expansion

Some collection endpoints support an `expand` query parameter.
Passing an expand value includes optional fields in each response item
that are omitted by default, typically because they are expensive to compute
and only needed in specific contexts.

Valid `expand` values for an endpoint are listed in its operation description.
Unknown values are silently ignored.

## Errors

All error responses use the `application/problem+json` media type
as defined in [RFC 9457](https://www.rfc-editor.org/rfc/rfc9457.html).

Example:

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Resource Not Found",
  "detail": "No project with UUID 0976ef46-e4a0-4be4-8b0e-00e9d3625c1f exists"
}
```

A request that takes too long to complete is aborted and rejected
with `504 Gateway Timeout`. Any operation can time out, so operations
do not document it individually.

## Authentication

Two credential types are accepted:

- **API key** via the `X-Api-Key` request header. API keys are
  long-lived and intended for machine-to-machine integrations.
- **Bearer token** via the `Authorization: Bearer <token>` request
  header. Bearer tokens are short-lived, user-bound, and opaque
  server-issued session tokens.

Bearer tokens are obtained from one of the following endpoints:

- `POST /api/v1/user/login`
- `POST /api/v1/user/oidc/login`
- `POST /api/v2/oauth/token`

API v2 does not yet provide its own login endpoints; users log in
through the v1 endpoints above and then call v2 with the token.

Tokens are valid for 8 hours by default and **cannot be refreshed**.
Clients must re-authenticate once a token expires.

Requests with missing or invalid credentials are rejected with
`401 Unauthorized`.

## Authorization

Access is gated by named permissions. Operations document
the permission(s) they require; operations without a documented
permission requirement only require authentication.

When the *Portfolio Access Control* feature is enabled
(disabled by default), project-scoped operations additionally enforce
per-project access via team membership. The `PORTFOLIO_ACCESS_CONTROL_BYPASS`
permission grants access to all projects regardless of team mappings.
When the feature is disabled, all authenticated callers holding the required
permission can access all projects.

Authenticated requests that lack the required permission, or that
target a project the caller cannot access, are rejected with
`403 Forbidden`.

## HTTP Methods

| Method   | Semantics                  |
|----------|----------------------------|
| `GET`    | Retrieve a resource        |
| `POST`   | Create a new resource      |
| `PUT`    | Update a resource          |
| `PATCH`  | Partially update a resource|
| `DELETE` | Delete a resource          |

## Response Conventions

Create and update operations (`POST`, `PUT`, `PATCH`) do not return
the full resource in the response. They return either no body,
or only server-generated identifiers (e.g. a UUID).
`POST` responses may include a `Location` header linking to the
created resource.

Delete operations return `204 No Content` with no body.

## Deprecations

Operations may be removed or replaced over time. When a response
carries the `X-API-Deprecated: true` header, the operation that
produced it is deprecated and may be removed in a future release.
Clients should check for this header on every response and surface
it (e.g. via a log warning) so that operators are aware of upcoming
breakages. The respective operation's description points out which
alternative operation(s) to use.

## Internal operations

Operations under the `/internal` path prefix expose system internals
and are reserved for first-party use. They are **not** part of the
stable v2 API contract and may change or be removed without notice.
Third-party clients should not depend on them.

Base URLs:

* <a href="https://raw.githubusercontent.com/api/v2">https://raw.githubusercontent.com/api/v2</a>

Email: <a href="mailto:dependencytrack@owasp.org">The Dependency-Track Authors</a> 
Web: <a href="https://github.com/DependencyTrack/dependency-track">The Dependency-Track Authors</a> 
License: <a href="https://www.apache.org/licenses/LICENSE-2.0.html">Apache-2.0</a>

# Authentication

* API Key (apiKeyAuth)
    - Parameter Name: **X-Api-Key**, in: header. Authentication via API key.

- HTTP Authentication, scheme: bearer Authentication via opaque server-issued session token.
Tokens are obtained from `POST /api/v1/user/login`,
`POST /api/v1/user/oidc/login`, or `POST /api/v2/oauth/token`.

<h1 id="owasp-dependency-track-components">Components</h1>

Endpoints related to components

## List all components

<a id="opIdlistComponents"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/components \
  -H 'Accept: application/json' \
  -H "X-Api-Key: ${API_KEY}"
```

`GET /components`

Retrieves a list of all components matching the provided filter criteria.

Text filters are case-insensitive.

### Sortable fields

Sorting is supported for the following fields:

* `name`
* `group`
* `last_inherited_risk_score`

### Expandable fields

The following fields can be included via `expand`:

* `metrics`
* `package_metadata`
* `package_artifact_metadata`

Requires permission `VIEW_PORTFOLIO`

<h3 id="list-all-components-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|group_contains|query|string|false|Filter by group (substring match)|
|name_contains|query|string|false|Filter by name (substring match)|
|version_contains|query|string|false|Filter by version (substring match)|
|purl_prefix|query|string|false|Filter by PURL (prefix match).<br><br>Must be a valid PURL, with at least `pkg:<ecosystem>/<name>` populated.|
|cpe|query|string|false|Filter by CPE (exact match).<br><br>Must be a valid CPE.|
|swid_tag_id_contains|query|string|false|Filter by SWID Tag ID (substring match)|
|hash_type|query|string|false|The hash type to filter by|
|hash|query|string|false|Filter by hash value (exact match).<br><br>Requires `hash_type` to be set.|
|package_artifact_published_since|query|integer(int64)|false|Filter by package artifact publish date (inclusive lower bound).<br><br>Note that components without resolved package artifact metadata,<br>or whose upstream repository did not report a publication date,<br>are excluded whenever `package_artifact_published_since` or<br>`package_artifact_published_before` is set.|
|package_artifact_published_before|query|integer(int64)|false|Filter by package artifact publish date (exclusive upper bound).|
|project_state|query|string|false|Filter by the state of the project that the component belongs to.<br><br>Omit to include components from projects in any state.|
|project_latest_version|query|boolean|false|Filter by whether the project the component belongs to is flagged as the latest version.<br><br>When `true`, only components from latest-version projects are returned.<br>When `false`, only components from non-latest projects are returned.<br>Omit to include components regardless of the flag.|
|expand|query|[string]|false|Optional fields to include in each component response item. Unknown values are silently ignored.|
|limit|query|integer(int32)|false|Maximum number of items to retrieve from the collection|
|page_token|query|string|false|Opaque token pointing to a specific position in a collection|
|sort_direction|query|string|false|Direction to sort in.|
|sort_by|query|string|false|Field to sort by. Refer to the operation description for information about which fields are sortable.|

#### Enumerated Values

|Parameter|Value|
|---|---|
|hash_type|MD5|
|hash_type|SHA1|
|hash_type|SHA_256|
|hash_type|SHA_384|
|hash_type|SHA_512|
|hash_type|SHA3_256|
|hash_type|SHA3_384|
|hash_type|SHA3_512|
|hash_type|BLAKE2B_256|
|hash_type|BLAKE2B_384|
|hash_type|BLAKE2B_512|
|hash_type|BLAKE3|
|hash_type|STREEBOG_256|
|hash_type|STREEBOG_512|
|project_state|ACTIVE|
|project_state|INACTIVE|
|sort_direction|ASC|
|sort_direction|DESC|

> Example responses

> 200 Response

```json
{
  "next_page_token": "string",
  "total": {
    "count": 0,
    "type": "AT_LEAST"
  },
  "items": [
    {
      "name": "string",
      "version": "string",
      "group": "string",
      "classifier": "string",
      "scope": "REQUIRED",
      "hashes": {
        "sha1": "string",
        "sha256": "string",
        "sha384": "string",
        "sha512": "string",
        "sha3_256": "string",
        "sha3_384": "string",
        "sha3_512": "string",
        "blake2b_256": "string",
        "blake2b_384": "string",
        "blake2b_512": "string",
        "blake3": "string",
        "streebog_256": "string",
        "streebog_512": "string",
        "md5": "string"
      },
      "cpe": "string",
      "purl": "string",
      "swid_tag_id": "string",
      "internal": true,
      "copyright": "string",
      "license": "string",
      "license_expression": "string",
      "license_url": "string",
      "resolved_license": {
        "name": "string",
        "license_id": "string",
        "uuid": "497f6eca-6276-4993-bfeb-53cbbbba6f08",
        "osi_approved": true,
        "fsf_libre": true,
        "custom_license": true
      },
      "last_inherited_risk_score": 0,
      "uuid": "497f6eca-6276-4993-bfeb-53cbbbba6f08",
      "project": {
        "name": "string",
        "version": "string",
        "uuid": "497f6eca-6276-4993-bfeb-53cbbbba6f08"
      },
      "metrics": {
        "critical": 0,
        "high": 0,
        "medium": 0,
        "low": 0,
        "unassigned": 0,
        "kev": 0,
        "vulnerabilities": 0,
        "suppressed": 0,
        "inherited_risk_score": 0,
        "findings_total": 0,
        "findings_audited": 0,
        "findings_unaudited": 0,
        "policy_violations_fail": 0,
        "policy_violations_warn": 0,
        "policy_violations_info": 0,
        "policy_violations_total": 0,
        "policy_violations_audited": 0,
        "policy_violations_unaudited": 0,
        "policy_violations_security_total": 0,
        "policy_violations_security_audited": 0,
        "policy_violations_security_unaudited": 0,
        "policy_violations_license_total": 0,
        "policy_violations_license_audited": 0,
        "policy_violations_license_unaudited": 0,
        "policy_violations_operational_total": 0,
        "policy_violations_operational_audited": 0,
        "policy_violations_operational_unaudited": 0
      },
      "package_metadata": {
        "latest_version": "string",
        "latest_version_published_at": {},
        "resolved_at": {}
      },
      "package_artifact_metadata": {
        "hashes": {
          "sha1": "string",
          "sha256": "string",
          "sha384": "string",
          "sha512": "string",
          "sha3_256": "string",
          "sha3_384": "string",
          "sha3_512": "string",
          "blake2b_256": "string",
          "blake2b_384": "string",
          "blake2b_512": "string",
          "blake3": "string",
          "streebog_256": "string",
          "streebog_512": "string",
          "md5": "string"
        },
        "published_at": {},
        "resolved_from": "string",
        "resolved_at": {}
      }
    }
  ]
}
```

> 400 Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string",
  "invalid_field": "string",
  "supported_fields": [
    "string"
  ]
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="list-all-components-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A list of components matching the provided filters|Inline|
|400|Bad Request|Bad Request|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="list-all-components-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|next_page_token|string|false|none|Token to retrieve the next page. Absent when no more items exist.|
|total|object|true|none|none|
|» count|integer(int64)|true|none|The total number of records across all pages. Might be an exact count, or a lower bound. Refer to the `type` field for the applicable semantics.|
|» type|string|true|none|none|
|items|[object]|true|none|none|
|» name|string|true|none|none|
|» version|string|false|none|none|
|» group|string|false|none|none|
|» classifier|string|false|none|none|
|» scope|string|false|none|none|
|» hashes|object|false|none|none|
|» » sha1|string|false|none|none|
|» » sha256|string|false|none|none|
|» » sha384|string|false|none|none|
|» » sha512|string|false|none|none|
|» » sha3_256|string|false|none|none|
|» » sha3_384|string|false|none|none|
|» » sha3_512|string|false|none|none|
|» » blake2b_256|string|false|none|none|
|» » blake2b_384|string|false|none|none|
|» » blake2b_512|string|false|none|none|
|» » blake3|string|false|none|none|
|» » streebog_256|string|false|none|none|
|» » streebog_512|string|false|none|none|
|» » md5|string|false|none|none|
|» cpe|string|false|none|none|
|» purl|string|false|none|none|
|» swid_tag_id|string|false|none|none|
|» internal|boolean|false|none|none|
|» copyright|string|false|none|none|
|» license|string|false|none|none|
|» license_expression|string|false|none|none|
|» license_url|string|false|none|none|
|» resolved_license|object|false|none|none|
|» » name|string|false|none|none|
|» » license_id|string|false|none|none|
|» » uuid|string(uuid)|false|none|none|
|» » osi_approved|boolean|false|none|none|
|» » fsf_libre|boolean|false|none|none|
|» » custom_license|boolean|false|none|none|
|» last_inherited_risk_score|number(double)|false|none|none|
|» uuid|string(uuid)|true|none|none|
|» project|object|false|none|none|
|» » name|string|false|none|none|
|» » version|string|false|none|none|
|» » uuid|string(uuid)|false|none|none|
|» metrics|object|false|none|none|
|» » critical|integer(int32)|false|none|none|
|» » high|integer(int32)|false|none|none|
|» » medium|integer(int32)|false|none|none|
|» » low|integer(int32)|false|none|none|
|» » unassigned|integer(int32)|false|none|none|
|» » kev|integer(int32)|false|none|none|
|» » vulnerabilities|integer(int32)|false|none|none|
|» » suppressed|integer(int32)|false|none|none|
|» » inherited_risk_score|number(double)|false|none|none|
|» » findings_total|integer(int32)|false|none|none|
|» » findings_audited|integer(int32)|false|none|none|
|» » findings_unaudited|integer(int32)|false|none|none|
|» » policy_violations_fail|integer(int32)|false|none|none|
|» » policy_violations_warn|integer(int32)|false|none|none|
|» » policy_violations_info|integer(int32)|false|none|none|
|» » policy_violations_total|integer(int32)|false|none|none|
|» » policy_violations_audited|integer(int32)|false|none|none|
|» » policy_violations_unaudited|integer(int32)|false|none|none|
|» » policy_violations_security_total|integer(int32)|false|none|none|
|» » policy_violations_security_audited|integer(int32)|false|none|none|
|» » policy_violations_security_unaudited|integer(int32)|false|none|none|
|» » policy_violations_license_total|integer(int32)|false|none|none|
|» » policy_violations_license_audited|integer(int32)|false|none|none|
|» » policy_violations_license_unaudited|integer(int32)|false|none|none|
|» » policy_violations_operational_total|integer(int32)|false|none|none|
|» » policy_violations_operational_audited|integer(int32)|false|none|none|
|» » policy_violations_operational_unaudited|integer(int32)|false|none|none|
|» package_metadata|object|false|none|Latest version information from configured package registries. Only present when the component has a PURL with a type supported by at least one configured repository, and metadata has been successfully resolved from an upstream repository. Metadata resolution is asynchronous and runs in the background after a component is created or updated. This field may be absent for recently created components until resolution completes.<br>|
|» » latest_version|string \| null|false|none|Latest known version in the configured registries. Null when the resolver ran but returned no version.<br>|
|» » latest_version_published_at|object \| null|false|none|When the latest version was published. May be null even when latest_version is non-null, as some registries do not report publication dates.<br>|
|» » resolved_at|object|true|none|When package metadata was last resolved from the upstream repository.|
|» package_artifact_metadata|object|false|none|Artifact-level metadata for the component's exact version from configured package repositories. Only present when the component has a PURL with a version, the PURL type is supported by at least one configured repository, and artifact metadata has been successfully resolved from an upstream repository. Metadata resolution is asynchronous and runs in the background after a component is created or updated. This field may be absent for recently created components until resolution completes.<br>|
|» » hashes|object|false|none|none|
|» » » sha1|string|false|none|none|
|» » » sha256|string|false|none|none|
|» » » sha384|string|false|none|none|
|» » » sha512|string|false|none|none|
|» » » sha3_256|string|false|none|none|
|» » » sha3_384|string|false|none|none|
|» » » sha3_512|string|false|none|none|
|» » » blake2b_256|string|false|none|none|
|» » » blake2b_384|string|false|none|none|
|» » » blake2b_512|string|false|none|none|
|» » » blake3|string|false|none|none|
|» » » streebog_256|string|false|none|none|
|» » » streebog_512|string|false|none|none|
|» » » md5|string|false|none|none|
|» » published_at|object \| null|false|none|When this artifact was published to the repository.|
|» » resolved_from|string \| null|false|none|Identifier of the repository from which artifact metadata was fetched.|
|» » resolved_at|object \| null|false|none|When artifact metadata was last resolved from the upstream repository.|

#### Enumerated Values

|Property|Value|
|---|---|
|» type|AT_LEAST|
|» type|EXACT|
|» scope|REQUIRED|
|» scope|OPTIONAL|
|» scope|EXCLUDED|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anyOf*|object|false|none|none|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|
|invalid_field|string|true|none|Name of the field for which sorting is not supported.|
|supported_fields|[string]|false|none|Names of fields for which sorting is supported.<br>When empty, sorting is explicitly *not* supported.<br>When absent, sorting may be supported, but no definitive guarantees exist.<br>Consult the operation's description.|
|*anyOf*|object|false|none|An RFC 9457 problem object.|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Creates a new component for the project

<a id="opIdcreateComponent"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/components \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/problem+json' \
  -H "X-Api-Key: ${API_KEY}" \
  -d '{
    "project_uuid": "497f6eca-6276-4993-bfeb-53cbbbba6f08",
    "name": "string",
    "description": "string",
    "group": "string",
    "version": "string",
    "classifier": "APPLICATION",
    "filename": "string",
    "extension": "string",
    "hashes": {
      "sha1": "string",
      "sha256": "string",
      "sha384": "string",
      "sha512": "string",
      "sha3_256": "string",
      "sha3_384": "string",
      "sha3_512": "string",
      "blake2b_256": "string",
      "blake2b_384": "string",
      "blake2b_512": "string",
      "blake3": "string",
      "streebog_256": "string",
      "streebog_512": "string",
      "md5": "string"
    },
    "cpe": "string",
    "publisher": "string",
    "supplier": {
      "name": "string",
      "urls": [
        "string"
      ],
      "contacts": [
        {
          "name": "string",
          "email": "string",
          "phone": "string"
        }
      ]
    },
    "authors": [
      {
        "name": "string",
        "email": "string",
        "phone": "string"
      }
    ],
    "purl": "string",
    "swid_tag_id": "string",
    "internal": true,
    "copyright": "string",
    "license": "string",
    "license_expression": "string",
    "license_url": "string",
    "notes": "string"
  }'
```

`POST /components`

Requires permission `PORTFOLIO_MANAGEMENT` or `PORTFOLIO_MANAGEMENT_UPDATE`

> Body parameter

```json
{
  "project_uuid": "497f6eca-6276-4993-bfeb-53cbbbba6f08",
  "name": "string",
  "description": "string",
  "group": "string",
  "version": "string",
  "classifier": "APPLICATION",
  "filename": "string",
  "extension": "string",
  "hashes": {
    "sha1": "string",
    "sha256": "string",
    "sha384": "string",
    "sha512": "string",
    "sha3_256": "string",
    "sha3_384": "string",
    "sha3_512": "string",
    "blake2b_256": "string",
    "blake2b_384": "string",
    "blake2b_512": "string",
    "blake3": "string",
    "streebog_256": "string",
    "streebog_512": "string",
    "md5": "string"
  },
  "cpe": "string",
  "publisher": "string",
  "supplier": {
    "name": "string",
    "urls": [
      "string"
    ],
    "contacts": [
      {
        "name": "string",
        "email": "string",
        "phone": "string"
      }
    ]
  },
  "authors": [
    {
      "name": "string",
      "email": "string",
      "phone": "string"
    }
  ],
  "purl": "string",
  "swid_tag_id": "string",
  "internal": true,
  "copyright": "string",
  "license": "string",
  "license_expression": "string",
  "license_url": "string",
  "notes": "string"
}
```

<h3 id="creates-a-new-component-for-the-project-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|true|none|
|» project_uuid|body|string(uuid)|true|none|
|» name|body|string|true|none|
|» description|body|string|false|none|
|» group|body|string|false|none|
|» version|body|string|false|none|
|» classifier|body|string|false|none|
|» filename|body|string|false|none|
|» extension|body|string|false|none|
|» hashes|body|object|false|none|
|» » sha1|body|string|false|none|
|» » sha256|body|string|false|none|
|» » sha384|body|string|false|none|
|» » sha512|body|string|false|none|
|» » sha3_256|body|string|false|none|
|» » sha3_384|body|string|false|none|
|» » sha3_512|body|string|false|none|
|» » blake2b_256|body|string|false|none|
|» » blake2b_384|body|string|false|none|
|» » blake2b_512|body|string|false|none|
|» » blake3|body|string|false|none|
|» » streebog_256|body|string|false|none|
|» » streebog_512|body|string|false|none|
|» » md5|body|string|false|none|
|» cpe|body|string|false|none|
|» publisher|body|string|false|none|
|» supplier|body|object|false|none|
|» » name|body|string|false|Name of the organizational entity|
|» » urls|body|[string]|false|none|
|» » contacts|body|[object]|false|none|
|» » » name|body|string|false|Name of the organizational contact|
|» » » email|body|string|false|Email of the organizational contact|
|» » » phone|body|string|false|Phone of the organizational contact|
|» authors|body|[object]|false|none|
|» » name|body|string|false|Name of the organizational contact|
|» » email|body|string|false|Email of the organizational contact|
|» » phone|body|string|false|Phone of the organizational contact|
|» purl|body|string|false|none|
|» swid_tag_id|body|string|false|none|
|» internal|body|boolean|false|none|
|» copyright|body|string|false|none|
|» license|body|string|false|none|
|» license_expression|body|string|false|none|
|» license_url|body|string|false|none|
|» notes|body|string|false|none|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» classifier|APPLICATION|
|» classifier|FRAMEWORK|
|» classifier|LIBRARY|
|» classifier|CONTAINER|
|» classifier|OPERATING_SYSTEM|
|» classifier|DEVICE|
|» classifier|FIRMWARE|
|» classifier|FILE|
|» classifier|PLATFORM|
|» classifier|DEVICE_DRIVER|
|» classifier|MACHINE_LEARNING_MODEL|
|» classifier|DATA|
|» classifier|CRYPTOGRAPHIC_ASSET|

> Example responses

> 400 Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string",
  "errors": [
    {
      "path": "string",
      "value": "string",
      "message": "string"
    }
  ]
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 409 Response

```json
{
  "type": "about:blank",
  "status": 409,
  "title": "Conflict",
  "detail": "The resource already exists."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="creates-a-new-component-for-the-project-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Component Created|None|
|400|Bad Request|Bad Request|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|409|Conflict|Forbidden|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="creates-a-new-component-for-the-project-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anyOf*|object|false|none|none|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|
|errors|[object]|true|none|none|
|» path|string|false|none|Path to the invalid field in the request|
|» value|string|false|none|The invalid value|
|» message|string|true|none|Message explaining the error|
|*anyOf*|object|false|none|An RFC 9457 problem object.|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **409**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|201|Location|string|uri|URL of the created component|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

<h1 id="owasp-dependency-track-extensions">Extensions</h1>

Endpoints related to extensions

## List all extension points

<a id="opIdlistExtensionPoints"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/extension-points \
  -H 'Accept: application/json' \
  -H "X-Api-Key: ${API_KEY}"
```

`GET /extension-points`

Returns a list of extension points, sorted by name in ascending order.

Requires the `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_READ` permission.

> Example responses

> 200 Response

```json
{
  "next_page_token": "string",
  "total": {
    "count": 0,
    "type": "AT_LEAST"
  },
  "items": [
    {
      "name": "string"
    }
  ]
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="list-all-extension-points-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|List of extension points|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="list-all-extension-points-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|next_page_token|string|false|none|Token to retrieve the next page. Absent when no more items exist.|
|total|object|true|none|none|
|» count|integer(int64)|true|none|The total number of records across all pages. Might be an exact count, or a lower bound. Refer to the `type` field for the applicable semantics.|
|» type|string|true|none|none|
|items|[object]|true|none|none|
|» name|string|true|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|» type|AT_LEAST|
|» type|EXACT|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## List all extensions

<a id="opIdlistExtensions"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/extension-points/string/extensions \
  -H 'Accept: application/json' \
  -H "X-Api-Key: ${API_KEY}"
```

`GET /extension-points/{extension_point_name}/extensions`

Returns a list of extensions for a given extension point, sorted by name in ascending order.

Requires the `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_READ` permission.

<h3 id="list-all-extensions-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|extension_point_name|path|string|true|Name of the extension point|

> Example responses

> 200 Response

```json
{
  "next_page_token": "string",
  "total": {
    "count": 0,
    "type": "AT_LEAST"
  },
  "items": [
    {
      "name": "string",
      "display_name": "string",
      "configurable": true,
      "testable": true
    }
  ]
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="list-all-extensions-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|List of extensions|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="list-all-extensions-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|next_page_token|string|false|none|Token to retrieve the next page. Absent when no more items exist.|
|total|object|true|none|none|
|» count|integer(int64)|true|none|The total number of records across all pages. Might be an exact count, or a lower bound. Refer to the `type` field for the applicable semantics.|
|» type|string|true|none|none|
|items|[object]|true|none|none|
|» name|string|true|none|none|
|» display_name|string|true|none|Human-readable name of the extension.|
|» configurable|boolean|true|none|Whether the extension supports runtime configuration.|
|» testable|boolean|true|none|Whether the extension can be tested.|

#### Enumerated Values

|Property|Value|
|---|---|
|» type|AT_LEAST|
|» type|EXACT|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Get extension configuration

<a id="opIdgetExtensionConfig"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/extension-points/string/extensions/string/config \
  -H 'Accept: application/json' \
  -H "X-Api-Key: ${API_KEY}"
```

`GET /extension-points/{extension_point_name}/extensions/{extension_name}/config`

Returns the configuration of an extension.

Requires the `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_READ` permission.

<h3 id="get-extension-configuration-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|extension_point_name|path|string|true|Name of the extension point|
|extension_name|path|string|true|Name of the extension|

> Example responses

> 200 Response

```json
{
  "config": {}
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="get-extension-configuration-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|List of extensions|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="get-extension-configuration-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|config|object|true|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Update extension configuration

<a id="opIdupdateExtensionConfig"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/extension-points/string/extensions/string/config \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/problem+json' \
  -H "X-Api-Key: ${API_KEY}" \
  -d '{
    "config": {}
  }'
```

`PUT /extension-points/{extension_point_name}/extensions/{extension_name}/config`

Updates the configuration of an extension.

**Do not use clear text credentials in the supplied config**.
Fields annotated with `x-secret-ref` in the config schema expect
a name of a managed secret, which is resolved internally by the API.

Requires the `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_UPDATE` permission.

> Body parameter

```json
{
  "config": {}
}
```

<h3 id="update-extension-configuration-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|extension_point_name|path|string|true|Name of the extension point|
|extension_name|path|string|true|Name of the extension|
|body|body|object|true|none|
|» config|body|object|true|none|

> Example responses

> 400 Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string",
  "errors": [
    {
      "instance_location": "/config/port",
      "evaluation_path": "/properties/config/properties/port",
      "schema_location": "https://example.com/schemas/config#/properties/config/properties/port",
      "keyword": "type",
      "message": "Value must be a number"
    }
  ]
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="update-extension-configuration-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|Configuration updated|None|
|304|Not Modified|Not Modified|None|
|400|Bad Request|Bad Request|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="update-extension-configuration-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anyOf*|object|false|none|none|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|
|errors|[object]|true|none|List of JSON Schema validation errors|
|» instance_location|string|true|none|JSON Pointer to the location in the instance that failed validation|
|» evaluation_path|string|false|none|JSON Pointer to the location in the schema during evaluation|
|» schema_location|string|false|none|Schema location that generated the error|
|» keyword|string|false|none|The validation keyword that failed|
|» message|string|true|none|Human-readable error message|
|*anyOf*|object|false|none|An RFC 9457 problem object.|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Get extension configuration schema

<a id="opIdgetExtensionConfigSchema"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/extension-points/string/extensions/string/config-schema \
  -H 'Accept: application/json' \
  -H "X-Api-Key: ${API_KEY}"
```

`GET /extension-points/{extension_point_name}/extensions/{extension_name}/config-schema`

Returns the JSON schema for an extension's configuration.

Requires the `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_READ` permission.

<h3 id="get-extension-configuration-schema-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|extension_point_name|path|string|true|Name of the extension point|
|extension_name|path|string|true|Name of the extension|

> Example responses

> 200 Response

```json
{
  "$schema": "http://example.com"
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="get-extension-configuration-schema-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Extension config schema|Inline|
|204|No Content|Extension has no config schema|None|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="get-extension-configuration-schema-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|$schema|string(uri)|true|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Test extension

<a id="opIdtestExtension"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/extension-points/string/extensions/string/test \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "X-Api-Key: ${API_KEY}" \
  -d '{
    "config": {}
  }'
```

`POST /extension-points/{extension_point_name}/extensions/{extension_name}/test`

Tests an extension.

If the extension is configurable (i.e. `/config-schema` returns status `200`),
a valid configuration **must** be provided in the test request.
The configuration is validated against the applicable JSON schema.

**Do not use clear text credentials in the supplied config**.
Fields annotated with `x-secret-ref` in the config schema expect
a name of a managed secret, which is resolved internally by the API.

Test results contain one or more checks, each of which can have a status of
`PASSED`, `FAILED`, or `SKIPPED`. If *at least one* check is `FAILED`,
the entire test should be considered `FAILED`.

Requires the `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_UPDATE` permission.

> Body parameter

```json
{
  "config": {}
}
```

<h3 id="test-extension-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|extension_point_name|path|string|true|Name of the extension point|
|extension_name|path|string|true|Name of the extension|
|body|body|object|true|none|
|» config|body|object|false|none|

> Example responses

> 200 Response

```json
{
  "checks": [
    {
      "name": "connection",
      "status": "PASSED",
      "message": "Connection failed"
    }
  ]
}
```

> 400 Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string",
  "errors": [
    {
      "instance_location": "/config/port",
      "evaluation_path": "/properties/config/properties/port",
      "schema_location": "https://example.com/schemas/config#/properties/config/properties/port",
      "keyword": "type",
      "message": "Value must be a number"
    }
  ]
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="test-extension-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Test result|Inline|
|400|Bad Request|Bad Request|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="test-extension-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|checks|[object]|true|none|none|
|» name|string|true|none|none|
|» status|string|true|none|none|
|» message|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|» status|PASSED|
|» status|FAILED|
|» status|SKIPPED|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anyOf*|object|false|none|none|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|
|errors|[object]|true|none|List of JSON Schema validation errors|
|» instance_location|string|true|none|JSON Pointer to the location in the instance that failed validation|
|» evaluation_path|string|false|none|JSON Pointer to the location in the schema during evaluation|
|» schema_location|string|false|none|Schema location that generated the error|
|» keyword|string|false|none|The validation keyword that failed|
|» message|string|true|none|Human-readable error message|
|*anyOf*|object|false|none|An RFC 9457 problem object.|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

<h1 id="owasp-dependency-track-kev-data-sources">Kev Data Sources</h1>

Endpoints related to KEV data sources

## Trigger a KEV data source mirror run

<a id="opIdtriggerKevDataSourceMirrorRun"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/kev-data-sources/string/mirror-runs \
  -X POST \
  -H 'Accept: application/problem+json' \
  -H "X-Api-Key: ${API_KEY}"
```

`POST /kev-data-sources/{name}/mirror-runs`

Triggers a mirror run for the given KEV data source.

Requires permission `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_UPDATE`.

<h3 id="trigger-a-kev-data-source-mirror-run-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|Name of the KEV data source (e.g. `cisa`, `enisa`).|

> Example responses

> 400 Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> 409 Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="trigger-a-kev-data-source-mirror-run-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Mirror run triggered|None|
|400|Bad Request|Mirror run cannot be started|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|409|Conflict|A mirror run is already in progress|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="trigger-a-kev-data-source-mirror-run-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **409**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|202|Location|string|uri|URL of the latest mirror run resource.|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Get the latest KEV data source mirror run

<a id="opIdgetLatestKevDataSourceMirrorRun"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/kev-data-sources/string/mirror-runs/latest \
  -H 'Accept: application/json' \
  -H "X-Api-Key: ${API_KEY}"
```

`GET /kev-data-sources/{name}/mirror-runs/latest`

Returns the status of the most recent mirror run for a given
KEV data source.

Returns 404 if no mirror run is available
(e.g. none has been triggered yet, or the most recent run
is no longer retained), or if the data source is unknown.

Requires permission `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_READ`.

<h3 id="get-the-latest-kev-data-source-mirror-run-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|Name of the KEV data source (e.g. `cisa`, `enisa`).|

> Example responses

> 200 Response

```json
{
  "status": "PENDING",
  "started_at": 1752209050377,
  "completed_at": 1752209050377,
  "failure_reason": "string"
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="get-the-latest-kev-data-source-mirror-run-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Mirror run status|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="get-the-latest-kev-data-source-mirror-run-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|status|string|true|none|Status of the mirror run.|
|started_at|integer(int64)|false|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|
|completed_at|integer(int64)|false|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|
|failure_reason|string|false|none|Reason for why the mirror run failed.|

#### Enumerated Values

|Property|Value|
|---|---|
|status|PENDING|
|status|RUNNING|
|status|COMPLETED|
|status|FAILED|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

<h1 id="owasp-dependency-track-oauth">OAuth</h1>

Endpoints related to OAuth 2.0 token issuance

## Create a Dependency-Track access token

<a id="opIdcreateOAuthToken"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/oauth/token \
  -X POST \
  -H 'Content-Type: application/x-www-form-urlencoded' \
  -H 'Accept: application/json' \
  -d 'grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Atoken-exchange&subject_token=string&subject_token_type=urn%3Aietf%3Aparams%3Aoauth%3Atoken-type%3Ajwt&requested_token_type=urn%3Aietf%3Aparams%3Aoauth%3Atoken-type%3Aaccess_token&workload_identity_provider=github-actions&service_account=ci-pipeline'
```

`POST /oauth/token`

Creates an access token for the requested grant.

The access token is an opaque session token. Send it in the `Authorization` header,
as `Bearer <access_token>`. `scope` is not supported.

The only grant supported is RFC 8693 token exchange, which requires `subject_token` and `subject_token_type`.
Exchanges for a session of a service account also require `workload_identity_provider` and `service_account`,
and succeed when a binding of the requested service account matches the subject token.
The resulting session has all permissions of the service account.

> Body parameter

```yaml
grant_type: "urn:ietf:params:oauth:grant-type:token-exchange"
subject_token: string
subject_token_type: "urn:ietf:params:oauth:token-type:jwt"
requested_token_type: "urn:ietf:params:oauth:token-type:access_token"
workload_identity_provider: github-actions
service_account: ci-pipeline
```

<h3 id="create-a-dependency-track-access-token-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|true|none|
|» grant_type|body|string|true|The grant type. Only `urn:ietf:params:oauth:grant-type:token-exchange` is supported.|
|» subject_token|body|string|false|The token to exchange. Required for the token exchange grant. At most 16 KiB.|
|» subject_token_type|body|string|false|The type of the subject token. Required for the token exchange grant. `urn:ietf:params:oauth:token-type:jwt` for all workload identity providers, or `urn:ietf:params:oauth:token-type:id_token` for `OIDC` providers.|
|» requested_token_type|body|string|false|The type of token to issue. Optional. Only `urn:ietf:params:oauth:token-type:access_token` is supported.|
|» workload_identity_provider|body|string|false|The name of the workload identity provider.|
|» service_account|body|string|false|The name of the service account, without the reserved `svc:` prefix.|

> Example responses

> 200 Response

```json
{
  "access_token": "string",
  "issued_token_type": "urn:ietf:params:oauth:token-type:access_token",
  "token_type": "Bearer",
  "expires_in": 3600
}
```

> 400 Response

```json
{
  "error": "invalid_request",
  "error_description": "string"
}
```

> 503 Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="create-a-dependency-track-access-token-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|The access token|Inline|
|400|Bad Request|The request was refused. An unsupported grant yields `unsupported_grant_type`, every other refusal yields `invalid_request`.|Inline|
|503|Service Unavailable|The grant cannot be processed because a dependency is unavailable, such as the keys to verify a subject token. Retrying later may succeed.|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="create-a-dependency-track-access-token-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|access_token|string|true|none|An access token.|
|issued_token_type|string|true|none|Always `urn:ietf:params:oauth:token-type:access_token`.|
|token_type|string|true|none|Always `Bearer`.|
|expires_in|integer(int32)|true|none|How many seconds the access token is valid for. For token exchange, this is the workload identity provider's `session_lifetime_seconds`.|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|error|string|true|none|The RFC 6749 error code, either `invalid_request` or `unsupported_grant_type`.|
|error_description|string|false|none|A short, generic description of the error.|

Status Code **503**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|200|Cache-Control|string||Always `no-store`|
|200|Pragma|string||Always `no-cache`|
|400|Cache-Control|string||Always `no-store`|
|400|Pragma|string||Always `no-cache`|

<aside class="success">
This operation does not require authentication
</aside>

<h1 id="owasp-dependency-track-projects">Projects</h1>

Endpoints related to projects

## List all projects

<a id="opIdlistProjects"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/projects \
  -H 'Accept: application/json' \
  -H "X-Api-Key: ${API_KEY}"
```

`GET /projects`

Retrieves a paginated list of projects matching the provided filter criteria.

Text filters are case-insensitive. When portfolio access control is enabled,
only projects accessible to the caller are returned.

Results are sorted by `name` ascending when `sort_by` is omitted.

Reports `EXACT` total counts for up to 500 items, and `AT_LEAST` past that.

### Sortable fields

Sorting is supported for the following fields:

* `name`
* `group`
* `last_bom_import`
* `last_inherited_risk_score`

### Expandable fields

The following fields can be included via `expand`:

* `metrics`
* `parent`
* `teams`

Requires permission `VIEW_PORTFOLIO`.

<h3 id="list-all-projects-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name_contains|query|string|false|Filter by name (substring match).<br><br>Leading and trailing whitespace is ignored. Values that are empty or<br>whitespace-only are treated as if the parameter was omitted.|
|version_contains|query|string|false|Filter by version (substring match).<br><br>Leading and trailing whitespace is ignored. Values that are empty or<br>whitespace-only are treated as if the parameter was omitted.|
|tags_all|query|[string]|false|Filter by tag names (exact match, case-insensitive).<br>When multiple values are provided, only projects matching **all** tags are returned.|
|teams_any|query|[string]|false|Filter by team names (exact match, case-insensitive).<br>When multiple values are provided, projects matching **any** of the teams are returned.|
|parent_uuid|query|string(uuid)|false|Filter by parent project UUID.<br><br>Returns only direct children of the given parent (one hierarchy level).<br><br>When portfolio access control is enabled and the caller does not have<br>access to the parent project, an empty result set is returned.<br><br>For all descendants at any depth under a root or other ancestor,<br>use `ancestor_uuid` instead.|
|ancestor_uuid|query|string(uuid)|false|Filter by ancestor project UUID.<br><br>Returns all descendants of the given project at any depth<br>(excluding the ancestor itself).<br><br>When portfolio access control is enabled and the caller does not have<br>access to the ancestor project, an empty result set is returned.<br>Individual descendants remain subject to the caller's project ACL.|
|only_root|query|boolean|false|When `true`, return only root projects (those without a parent).|
|state|query|string|false|Filter by project active state.<br><br>Omit to include projects regardless of active state.|
|is_latest|query|boolean|false|When `true`, return only latest-version projects.<br>When `false`, return only non-latest projects.<br>Omit to include projects regardless of the flag.|
|last_bom_import_since|query|integer(int64)|false|Filter by last BOM import time (inclusive lower bound).<br><br>Projects that have never imported a BOM are excluded whenever<br>`last_bom_import_since` or `last_bom_import_before` is set.|
|last_bom_import_before|query|integer(int64)|false|Filter by last BOM import time (exclusive upper bound).|
|classifier|query|[string]|false|Filter by project classifier (exact match).<br>When multiple values are provided, projects matching **any** of the classifiers are returned.<br><br>Values must match the shared classifier schema. Unknown values result in `400 Bad Request`.|
|expand|query|[string]|false|Optional fields to include in each project response item. Unknown values are silently ignored.|
|limit|query|integer(int32)|false|Maximum number of items to retrieve from the collection|
|page_token|query|string|false|Opaque token pointing to a specific position in a collection|
|sort_direction|query|string|false|Direction to sort in.|
|sort_by|query|string|false|Field to sort by. Refer to the operation description for information about which fields are sortable.|

#### Enumerated Values

|Parameter|Value|
|---|---|
|state|ACTIVE|
|state|INACTIVE|
|classifier|APPLICATION|
|classifier|FRAMEWORK|
|classifier|LIBRARY|
|classifier|CONTAINER|
|classifier|OPERATING_SYSTEM|
|classifier|DEVICE|
|classifier|FIRMWARE|
|classifier|FILE|
|classifier|PLATFORM|
|classifier|DEVICE_DRIVER|
|classifier|MACHINE_LEARNING_MODEL|
|classifier|DATA|
|classifier|CRYPTOGRAPHIC_ASSET|
|sort_direction|ASC|
|sort_direction|DESC|

> Example responses

> 200 Response

```json
{
  "next_page_token": "string",
  "total": {
    "count": 0,
    "type": "AT_LEAST"
  },
  "items": [
    {
      "uuid": "497f6eca-6276-4993-bfeb-53cbbbba6f08",
      "name": "string",
      "version": "string",
      "group": "string",
      "classifier": "APPLICATION",
      "is_latest": true,
      "state": "ACTIVE",
      "last_bom_import": 1752209050377,
      "last_bom_import_format": "string",
      "last_inherited_risk_score": 0,
      "tags": [
        "string"
      ],
      "collection_logic": "AGGREGATE_DIRECT_CHILDREN",
      "collection_tag": "string",
      "teams": [
        "string"
      ],
      "parent": {
        "name": "string",
        "version": "string",
        "uuid": "497f6eca-6276-4993-bfeb-53cbbbba6f08"
      },
      "has_children": true,
      "metrics": {
        "components": 0,
        "vulnerable_components": 0,
        "critical": 0,
        "high": 0,
        "medium": 0,
        "low": 0,
        "unassigned": 0,
        "kev": 0,
        "vulnerabilities": 0,
        "suppressed": 0,
        "inherited_risk_score": 0,
        "findings_total": 0,
        "findings_audited": 0,
        "findings_unaudited": 0,
        "policy_violations_fail": 0,
        "policy_violations_warn": 0,
        "policy_violations_info": 0,
        "policy_violations_total": 0,
        "policy_violations_audited": 0,
        "policy_violations_unaudited": 0,
        "policy_violations_security_total": 0,
        "policy_violations_security_audited": 0,
        "policy_violations_security_unaudited": 0,
        "policy_violations_license_total": 0,
        "policy_violations_license_audited": 0,
        "policy_violations_license_unaudited": 0,
        "policy_violations_operational_total": 0,
        "policy_violations_operational_audited": 0,
        "policy_violations_operational_unaudited": 0
      }
    }
  ]
}
```

> 400 Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string",
  "invalid_field": "string",
  "supported_fields": [
    "string"
  ]
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="list-all-projects-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A list of projects matching the provided filters|Inline|
|400|Bad Request|Bad Request|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="list-all-projects-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|next_page_token|string|false|none|Token to retrieve the next page. Absent when no more items exist.|
|total|object|true|none|none|
|» count|integer(int64)|true|none|The total number of records across all pages. Might be an exact count, or a lower bound. Refer to the `type` field for the applicable semantics.|
|» type|string|true|none|none|
|items|[object]|true|none|none|
|» uuid|string(uuid)|true|none|none|
|» name|string|true|none|none|
|» version|string|false|none|none|
|» group|string|false|none|none|
|» classifier|string|false|none|none|
|» is_latest|boolean|true|none|none|
|» state|string|false|none|none|
|» last_bom_import|integer(int64)|false|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|
|» last_bom_import_format|string|false|none|none|
|» last_inherited_risk_score|number(double)|false|none|none|
|» tags|[string]|false|none|Tag names assigned to the project. Empty when no tags are assigned.|
|» collection_logic|string|false|none|none|
|» collection_tag|string|false|none|Tag name used by collection logic, when applicable.|
|» teams|[string]|false|none|Team names with access to the project. Only present when `expand=teams` is requested. Empty array when expanded and no teams are assigned.|
|» parent|object|false|none|none|
|» » name|string|false|none|none|
|» » version|string|false|none|none|
|» » uuid|string(uuid)|false|none|none|
|» has_children|boolean|true|none|Whether the project has at least one direct child. When portfolio access control is disabled, this reflects all direct children in the database.|
|» metrics|object|false|none|none|
|» » components|integer(int32)|false|none|none|
|» » vulnerable_components|integer(int32)|false|none|none|
|» » critical|integer(int32)|false|none|none|
|» » high|integer(int32)|false|none|none|
|» » medium|integer(int32)|false|none|none|
|» » low|integer(int32)|false|none|none|
|» » unassigned|integer(int32)|false|none|none|
|» » kev|integer(int32)|false|none|none|
|» » vulnerabilities|integer(int32)|false|none|none|
|» » suppressed|integer(int32)|false|none|none|
|» » inherited_risk_score|number(double)|false|none|none|
|» » findings_total|integer(int32)|false|none|none|
|» » findings_audited|integer(int32)|false|none|none|
|» » findings_unaudited|integer(int32)|false|none|none|
|» » policy_violations_fail|integer(int32)|false|none|none|
|» » policy_violations_warn|integer(int32)|false|none|none|
|» » policy_violations_info|integer(int32)|false|none|none|
|» » policy_violations_total|integer(int32)|false|none|none|
|» » policy_violations_audited|integer(int32)|false|none|none|
|» » policy_violations_unaudited|integer(int32)|false|none|none|
|» » policy_violations_security_total|integer(int32)|false|none|none|
|» » policy_violations_security_audited|integer(int32)|false|none|none|
|» » policy_violations_security_unaudited|integer(int32)|false|none|none|
|» » policy_violations_license_total|integer(int32)|false|none|none|
|» » policy_violations_license_audited|integer(int32)|false|none|none|
|» » policy_violations_license_unaudited|integer(int32)|false|none|none|
|» » policy_violations_operational_total|integer(int32)|false|none|none|
|» » policy_violations_operational_audited|integer(int32)|false|none|none|
|» » policy_violations_operational_unaudited|integer(int32)|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|» type|AT_LEAST|
|» type|EXACT|
|» classifier|APPLICATION|
|» classifier|FRAMEWORK|
|» classifier|LIBRARY|
|» classifier|CONTAINER|
|» classifier|OPERATING_SYSTEM|
|» classifier|DEVICE|
|» classifier|FIRMWARE|
|» classifier|FILE|
|» classifier|PLATFORM|
|» classifier|DEVICE_DRIVER|
|» classifier|MACHINE_LEARNING_MODEL|
|» classifier|DATA|
|» classifier|CRYPTOGRAPHIC_ASSET|
|» state|ACTIVE|
|» state|INACTIVE|
|» collection_logic|AGGREGATE_DIRECT_CHILDREN|
|» collection_logic|AGGREGATE_DIRECT_CHILDREN_WITH_TAG|
|» collection_logic|AGGREGATE_LATEST_VERSION_CHILDREN|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anyOf*|object|false|none|none|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|
|invalid_field|string|true|none|Name of the field for which sorting is not supported.|
|supported_fields|[string]|false|none|Names of fields for which sorting is supported.<br>When empty, sorting is explicitly *not* supported.<br>When absent, sorting may be supported, but no definitive guarantees exist.<br>Consult the operation's description.|
|*anyOf*|object|false|none|none|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|
|errors|[object]|true|none|none|
|» path|string|false|none|Path to the invalid field in the request|
|» value|string|false|none|The invalid value|
|» message|string|true|none|Message explaining the error|
|*anyOf*|object|false|none|An RFC 9457 problem object.|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Clones a given project.

<a id="opIdcloneProject"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/projects/497f6eca-6276-4993-bfeb-53cbbbba6f08/clone \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "X-Api-Key: ${API_KEY}" \
  -d '{
    "version": "string",
    "version_is_latest": false,
    "includes": []
  }'
```

`POST /projects/{uuid}/clone`

Requires permission `PORTFOLIO_MANAGEMENT` or `PORTFOLIO_MANAGEMENT_CREATE`

> Body parameter

```json
{
  "version": "string",
  "version_is_latest": false,
  "includes": []
}
```

<h3 id="clones-a-given-project-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|uuid|path|string(uuid)|true|The UUID of the project to clone|
|body|body|object|false|none|
|» version|body|string|true|Version of the cloned project.|
|» version_is_latest|body|boolean|false|Whether to mark the cloned project version as latest. If another version is already marked as latest, it will be atomically un-unmarked as part of the cloning operation.|
|» includes|body|[string]|false|List of items to include in the clone:<br><br>  * `ACL`: Include portfolio ACL definitions.<br>  * `COMPONENTS`: Include components.<br>  * `FINDINGS`: Include findings.<br>      * Has no effect unless `COMPONENTS` is also included.<br>  * `FINDINGS_AUDIT_HISTORY`: Include audit history of findings.<br>      * Has no effect unless `FINDINGS` is also included.<br>  * `POLICY_VIOLATIONS`: Include policy violations.<br>      * Has no effect unless `COMPONENTS` is also included.<br>  * `POLICY_VIOLATIONS_AUDIT_HISTORY`: Include audit history of policy violations.<br>      * Has no effect unless `POLICY_VIOLATIONS` is also included.<br>  * `PROPERTIES`: Include project properties.<br>  * `SERVICES`: Include services.<br>  * `TAGS`: Include project tags.|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» includes|ACL|
|» includes|COMPONENTS|
|» includes|FINDINGS|
|» includes|FINDINGS_AUDIT_HISTORY|
|» includes|POLICY_VIOLATIONS|
|» includes|POLICY_VIOLATIONS_AUDIT_HISTORY|
|» includes|PROPERTIES|
|» includes|SERVICES|
|» includes|TAGS|

> Example responses

> 201 Response

```json
{
  "uuid": "497f6eca-6276-4993-bfeb-53cbbbba6f08"
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> 409 Response

```json
{
  "type": "about:blank",
  "status": 409,
  "title": "Conflict",
  "detail": "The resource already exists."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="clones-a-given-project-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Project cloned|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|409|Conflict|Forbidden|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="clones-a-given-project-responseschema">Response Schema</h3>

Status Code **201**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|uuid|string(uuid)|true|none|UUID of the cloned project.|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **409**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|201|Location|string|uri|URL of the cloned project|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Retrieves a list of all components for a given project.

<a id="opIdlistProjectComponents"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/projects/497f6eca-6276-4993-bfeb-53cbbbba6f08/components \
  -H 'Accept: application/json' \
  -H "X-Api-Key: ${API_KEY}"
```

`GET /projects/{uuid}/components`

Requires permission `VIEW_PORTFOLIO`

### Sortable fields

Sorting is supported for the following fields:

* `name`
* `group`
* `last_inherited_risk_score`
* `package_artifact_metadata.published_at`

Components without resolved artifact metadata, or whose upstream registry did not
report a publication date, are placed at the end of the result for both sort
directions when sorting by `package_artifact_metadata.published_at`.

### Expandable fields

The following fields can be included via `expand`:

* `metrics`
* `package_metadata`
* `package_artifact_metadata`
* `occurrence_count`

<h3 id="retrieves-a-list-of-all-components-for-a-given-project-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|uuid|path|string(uuid)|true|The UUID of the project to retrieve components for|
|only_outdated|query|boolean|false|Optionally exclude recent components so only outdated components are returned|
|only_direct|query|boolean|false|Optionally exclude transitive dependencies so only direct dependencies are returned|
|q|query|string|false|Optional free-text search term. Matches components whose `group` or `name` contains the given value (case-insensitive).|
|expand|query|[string]|false|Optional fields to include in each component response item. Unknown values are silently ignored.|
|limit|query|integer(int32)|false|Maximum number of items to retrieve from the collection|
|page_token|query|string|false|Opaque token pointing to a specific position in a collection|
|sort_direction|query|string|false|Direction to sort in.|
|sort_by|query|string|false|Field to sort by. Refer to the operation description for information about which fields are sortable.|

#### Enumerated Values

|Parameter|Value|
|---|---|
|sort_direction|ASC|
|sort_direction|DESC|

> Example responses

> 200 Response

```json
{
  "next_page_token": "string",
  "total": {
    "count": 0,
    "type": "AT_LEAST"
  },
  "items": [
    {
      "name": "string",
      "version": "string",
      "group": "string",
      "classifier": "string",
      "hashes": {
        "sha1": "string",
        "sha256": "string",
        "sha384": "string",
        "sha512": "string",
        "sha3_256": "string",
        "sha3_384": "string",
        "sha3_512": "string",
        "blake2b_256": "string",
        "blake2b_384": "string",
        "blake2b_512": "string",
        "blake3": "string",
        "streebog_256": "string",
        "streebog_512": "string",
        "md5": "string"
      },
      "cpe": "string",
      "purl": "string",
      "swid_tag_id": "string",
      "internal": true,
      "copyright": "string",
      "license": "string",
      "license_expression": "string",
      "license_url": "string",
      "resolved_license": {
        "name": "string",
        "license_id": "string",
        "uuid": "497f6eca-6276-4993-bfeb-53cbbbba6f08",
        "osi_approved": true,
        "fsf_libre": true,
        "custom_license": true
      },
      "occurrence_count": 0,
      "scope": "REQUIRED",
      "last_inherited_risk_score": 0,
      "uuid": "497f6eca-6276-4993-bfeb-53cbbbba6f08",
      "metrics": {
        "critical": 0,
        "high": 0,
        "medium": 0,
        "low": 0,
        "unassigned": 0,
        "kev": 0,
        "vulnerabilities": 0,
        "suppressed": 0,
        "inherited_risk_score": 0,
        "findings_total": 0,
        "findings_audited": 0,
        "findings_unaudited": 0,
        "policy_violations_fail": 0,
        "policy_violations_warn": 0,
        "policy_violations_info": 0,
        "policy_violations_total": 0,
        "policy_violations_audited": 0,
        "policy_violations_unaudited": 0,
        "policy_violations_security_total": 0,
        "policy_violations_security_audited": 0,
        "policy_violations_security_unaudited": 0,
        "policy_violations_license_total": 0,
        "policy_violations_license_audited": 0,
        "policy_violations_license_unaudited": 0,
        "policy_violations_operational_total": 0,
        "policy_violations_operational_audited": 0,
        "policy_violations_operational_unaudited": 0
      },
      "package_metadata": {
        "latest_version": "string",
        "latest_version_published_at": {},
        "resolved_at": {}
      },
      "package_artifact_metadata": {
        "hashes": {
          "sha1": "string",
          "sha256": "string",
          "sha384": "string",
          "sha512": "string",
          "sha3_256": "string",
          "sha3_384": "string",
          "sha3_512": "string",
          "blake2b_256": "string",
          "blake2b_384": "string",
          "blake2b_512": "string",
          "blake3": "string",
          "streebog_256": "string",
          "streebog_512": "string",
          "md5": "string"
        },
        "published_at": {},
        "resolved_from": "string",
        "resolved_at": {}
      }
    }
  ]
}
```

> 400 Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string",
  "invalid_field": "string",
  "supported_fields": [
    "string"
  ]
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="retrieves-a-list-of-all-components-for-a-given-project-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A list of all components for a given project|Inline|
|400|Bad Request|Bad Request|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="retrieves-a-list-of-all-components-for-a-given-project-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|next_page_token|string|false|none|Token to retrieve the next page. Absent when no more items exist.|
|total|object|true|none|none|
|» count|integer(int64)|true|none|The total number of records across all pages. Might be an exact count, or a lower bound. Refer to the `type` field for the applicable semantics.|
|» type|string|true|none|none|
|items|[object]|true|none|none|
|» name|string|true|none|none|
|» version|string|false|none|none|
|» group|string|false|none|none|
|» classifier|string|false|none|none|
|» hashes|object|false|none|none|
|» » sha1|string|false|none|none|
|» » sha256|string|false|none|none|
|» » sha384|string|false|none|none|
|» » sha512|string|false|none|none|
|» » sha3_256|string|false|none|none|
|» » sha3_384|string|false|none|none|
|» » sha3_512|string|false|none|none|
|» » blake2b_256|string|false|none|none|
|» » blake2b_384|string|false|none|none|
|» » blake2b_512|string|false|none|none|
|» » blake3|string|false|none|none|
|» » streebog_256|string|false|none|none|
|» » streebog_512|string|false|none|none|
|» » md5|string|false|none|none|
|» cpe|string|false|none|none|
|» purl|string|false|none|none|
|» swid_tag_id|string|false|none|none|
|» internal|boolean|false|none|none|
|» copyright|string|false|none|none|
|» license|string|false|none|none|
|» license_expression|string|false|none|none|
|» license_url|string|false|none|none|
|» resolved_license|object|false|none|none|
|» » name|string|false|none|none|
|» » license_id|string|false|none|none|
|» » uuid|string(uuid)|false|none|none|
|» » osi_approved|boolean|false|none|none|
|» » fsf_libre|boolean|false|none|none|
|» » custom_license|boolean|false|none|none|
|» occurrence_count|integer(int64)|false|none|none|
|» scope|string|false|none|none|
|» last_inherited_risk_score|number(double)|false|none|none|
|» uuid|string(uuid)|true|none|none|
|» metrics|object|false|none|none|
|» » critical|integer(int32)|false|none|none|
|» » high|integer(int32)|false|none|none|
|» » medium|integer(int32)|false|none|none|
|» » low|integer(int32)|false|none|none|
|» » unassigned|integer(int32)|false|none|none|
|» » kev|integer(int32)|false|none|none|
|» » vulnerabilities|integer(int32)|false|none|none|
|» » suppressed|integer(int32)|false|none|none|
|» » inherited_risk_score|number(double)|false|none|none|
|» » findings_total|integer(int32)|false|none|none|
|» » findings_audited|integer(int32)|false|none|none|
|» » findings_unaudited|integer(int32)|false|none|none|
|» » policy_violations_fail|integer(int32)|false|none|none|
|» » policy_violations_warn|integer(int32)|false|none|none|
|» » policy_violations_info|integer(int32)|false|none|none|
|» » policy_violations_total|integer(int32)|false|none|none|
|» » policy_violations_audited|integer(int32)|false|none|none|
|» » policy_violations_unaudited|integer(int32)|false|none|none|
|» » policy_violations_security_total|integer(int32)|false|none|none|
|» » policy_violations_security_audited|integer(int32)|false|none|none|
|» » policy_violations_security_unaudited|integer(int32)|false|none|none|
|» » policy_violations_license_total|integer(int32)|false|none|none|
|» » policy_violations_license_audited|integer(int32)|false|none|none|
|» » policy_violations_license_unaudited|integer(int32)|false|none|none|
|» » policy_violations_operational_total|integer(int32)|false|none|none|
|» » policy_violations_operational_audited|integer(int32)|false|none|none|
|» » policy_violations_operational_unaudited|integer(int32)|false|none|none|
|» package_metadata|object|false|none|Latest version information from configured package registries. Only present when the component has a PURL with a type supported by at least one configured repository, and metadata has been successfully resolved from an upstream repository. Metadata resolution is asynchronous and runs in the background after a component is created or updated. This field may be absent for recently created components until resolution completes.<br>|
|» » latest_version|string \| null|false|none|Latest known version in the configured registries. Null when the resolver ran but returned no version.<br>|
|» » latest_version_published_at|object \| null|false|none|When the latest version was published. May be null even when latest_version is non-null, as some registries do not report publication dates.<br>|
|» » resolved_at|object|true|none|When package metadata was last resolved from the upstream repository.|
|» package_artifact_metadata|object|false|none|Artifact-level metadata for the component's exact version from configured package repositories. Only present when the component has a PURL with a version, the PURL type is supported by at least one configured repository, and artifact metadata has been successfully resolved from an upstream repository. Metadata resolution is asynchronous and runs in the background after a component is created or updated. This field may be absent for recently created components until resolution completes.<br>|
|» » hashes|object|false|none|none|
|» » » sha1|string|false|none|none|
|» » » sha256|string|false|none|none|
|» » » sha384|string|false|none|none|
|» » » sha512|string|false|none|none|
|» » » sha3_256|string|false|none|none|
|» » » sha3_384|string|false|none|none|
|» » » sha3_512|string|false|none|none|
|» » » blake2b_256|string|false|none|none|
|» » » blake2b_384|string|false|none|none|
|» » » blake2b_512|string|false|none|none|
|» » » blake3|string|false|none|none|
|» » » streebog_256|string|false|none|none|
|» » » streebog_512|string|false|none|none|
|» » » md5|string|false|none|none|
|» » published_at|object \| null|false|none|When this artifact was published to the repository.|
|» » resolved_from|string \| null|false|none|Identifier of the repository from which artifact metadata was fetched.|
|» » resolved_at|object \| null|false|none|When artifact metadata was last resolved from the upstream repository.|

#### Enumerated Values

|Property|Value|
|---|---|
|» type|AT_LEAST|
|» type|EXACT|
|» scope|REQUIRED|
|» scope|OPTIONAL|
|» scope|EXCLUDED|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anyOf*|object|false|none|none|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|
|invalid_field|string|true|none|Name of the field for which sorting is not supported.|
|supported_fields|[string]|false|none|Names of fields for which sorting is supported.<br>When empty, sorting is explicitly *not* supported.<br>When absent, sorting may be supported, but no definitive guarantees exist.<br>Consult the operation's description.|
|*anyOf*|object|false|none|An RFC 9457 problem object.|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Get project dependency graph

<a id="opIdgetProjectDependencyGraph"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/projects/497f6eca-6276-4993-bfeb-53cbbbba6f08/dependency-graph \
  -H 'Accept: application/json' \
  -H "X-Api-Key: ${API_KEY}"
```

`GET /projects/{uuid}/dependency-graph`

Retrieves the entire dependency graph of a given project.

`nodes` contains the project itself, and all of its components and services,
including those that are not reachable from the project.

Exactly one node has the type `PROJECT`. Its UUID is the UUID of the requested project.
Every UUID in a `direct_dependencies` array refers to an item in `nodes`.
Note that the graph may contain cycles.

Requires permission `VIEW_PORTFOLIO`.

<h3 id="get-project-dependency-graph-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|uuid|path|string(uuid)|true|The UUID of the project to retrieve the dependency graph for|

> Example responses

> 200 Response

```json
{
  "nodes": [
    {
      "uuid": "497f6eca-6276-4993-bfeb-53cbbbba6f08",
      "type": "PROJECT",
      "group": "string",
      "name": "string",
      "version": "string",
      "direct_dependencies": [
        "497f6eca-6276-4993-bfeb-53cbbbba6f08"
      ]
    }
  ]
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="get-project-dependency-graph-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|The dependency graph of the project|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="get-project-dependency-graph-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|nodes|[object]|true|none|none|
|» uuid|string(uuid)|true|none|none|
|» type|string|true|none|none|
|» group|string|false|none|none|
|» name|string|true|none|none|
|» version|string|false|none|none|
|» direct_dependencies|[string(uuid)]|true|none|UUIDs of the nodes this node directly depends on. An empty array does not mean the node has no dependencies, only that none are known.|

#### Enumerated Values

|Property|Value|
|---|---|
|» type|PROJECT|
|» type|COMPONENT|
|» type|SERVICE|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

<h1 id="owasp-dependency-track-secrets">Secrets</h1>

Endpoints related to secrets

## List secret metadata

<a id="opIdlistSecretMetadata"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/secrets \
  -H 'Accept: application/json' \
  -H "X-Api-Key: ${API_KEY}"
```

`GET /secrets`

Returns a paginated list of secret metadata.

Requires the `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_READ` permission.

<h3 id="list-secret-metadata-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|q|query|string|false|Optional search text to filter secrets by. Filtering uses case-insensitive "starts with" semantics on the secret name.|
|page_token|query|string|false|Opaque token pointing to a specific position in a collection|
|limit|query|integer(int32)|false|Maximum number of items to retrieve from the collection|

> Example responses

> 200 Response

```json
{
  "next_page_token": "string",
  "total": {
    "count": 0,
    "type": "AT_LEAST"
  },
  "items": [
    {
      "name": "MY_SECRET",
      "description": "string",
      "created_at": 1752209050377,
      "updated_at": 1752209050377
    }
  ]
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="list-secret-metadata-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Paginated list of secret metadata|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="list-secret-metadata-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|next_page_token|string|false|none|Token to retrieve the next page. Absent when no more items exist.|
|total|object|true|none|none|
|» count|integer(int64)|true|none|The total number of records across all pages. Might be an exact count, or a lower bound. Refer to the `type` field for the applicable semantics.|
|» type|string|true|none|none|
|items|[object]|true|none|none|
|» name|string|true|none|none|
|» description|string|false|none|none|
|» created_at|integer(int64)|false|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|
|» updated_at|integer(int64)|false|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|

#### Enumerated Values

|Property|Value|
|---|---|
|» type|AT_LEAST|
|» type|EXACT|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Create a secret

<a id="opIdcreateSecret"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/secrets \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/problem+json' \
  -H "X-Api-Key: ${API_KEY}" \
  -d '{
    "name": "MY_SECRET",
    "description": "string",
    "value": "string"
  }'
```

`POST /secrets`

Creates a new secret.

Requires the `SECRET_MANAGEMENT` or `SECRET_MANAGEMENT_CREATE` permission.

Administrators can configure the secret manager to be read-only.
In that case, create requests will be rejected with status code `400`.

> Body parameter

```json
{
  "name": "MY_SECRET",
  "description": "string",
  "value": "string"
}
```

<h3 id="create-a-secret-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|true|none|
|» name|body|string|true|none|
|» description|body|string|false|none|
|» value|body|string|true|none|

> Example responses

> 400 Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string",
  "errors": [
    {
      "path": "string",
      "value": "string",
      "message": "string"
    }
  ]
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 409 Response

```json
{
  "type": "about:blank",
  "status": 409,
  "title": "Conflict",
  "detail": "The resource already exists."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="create-a-secret-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Secret created|None|
|400|Bad Request|Bad Request|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|409|Conflict|Forbidden|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="create-a-secret-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anyOf*|object|false|none|none|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|
|errors|[object]|true|none|none|
|» path|string|false|none|Path to the invalid field in the request|
|» value|string|false|none|The invalid value|
|» message|string|true|none|Message explaining the error|
|*anyOf*|object|false|none|An RFC 9457 problem object.|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **409**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|201|Location|string|uri|URL of the created secret|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Get secret metadata

<a id="opIdgetSecretMetadata"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/secrets/MY_SECRET \
  -H 'Accept: application/json' \
  -H "X-Api-Key: ${API_KEY}"
```

`GET /secrets/{name}`

Returns metadata about a given secret.

Requires the `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_READ` permission.

<h3 id="get-secret-metadata-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|The name of the secret|

> Example responses

> 200 Response

```json
{
  "name": "MY_SECRET",
  "description": "string",
  "created_at": 1752209050377,
  "updated_at": 1752209050377
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="get-secret-metadata-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Secret metadata|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="get-secret-metadata-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|name|string|true|none|none|
|description|string|false|none|none|
|created_at|integer(int64)|false|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|
|updated_at|integer(int64)|false|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Delete a secret

<a id="opIddeleteSecret"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/secrets/MY_SECRET \
  -X DELETE \
  -H 'Accept: application/problem+json' \
  -H "X-Api-Key: ${API_KEY}"
```

`DELETE /secrets/{name}`

Deletes an existing secret.

Requires the `SECRET_MANAGEMENT` or `SECRET_MANAGEMENT_DELETE` permission.

Administrators can configure the secret manager to be read-only.
In that case, delete requests will be rejected with status code `400`.

<h3 id="delete-a-secret-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|The name of the secret|

> Example responses

> 400 Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string",
  "errors": [
    {
      "path": "string",
      "value": "string",
      "message": "string"
    }
  ]
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="delete-a-secret-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|Secret deleted|None|
|400|Bad Request|Bad Request|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="delete-a-secret-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anyOf*|object|false|none|none|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|
|errors|[object]|true|none|none|
|» path|string|false|none|Path to the invalid field in the request|
|» value|string|false|none|The invalid value|
|» message|string|true|none|Message explaining the error|
|*anyOf*|object|false|none|An RFC 9457 problem object.|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Update a secret

<a id="opIdupdateSecret"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/secrets/MY_SECRET \
  -X PATCH \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/problem+json' \
  -H "X-Api-Key: ${API_KEY}" \
  -d '{
    "description": "string",
    "value": "string"
  }'
```

`PATCH /secrets/{name}`

Updates an existing secret.

Requires the `SECRET_MANAGEMENT` or `SECRET_MANAGEMENT_UPDATE` permission.

Administrators can configure the secret manager to be read-only.
In that case, update requests will be rejected with status code `400`.

> Body parameter

```json
{
  "description": "string",
  "value": "string"
}
```

<h3 id="update-a-secret-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|The name of the secret|
|body|body|object|true|none|
|» description|body|string|false|The new description. Omit this field to retain the current description.|
|» value|body|string|false|The new value. Omit this field to retain the current value.|

> Example responses

> 400 Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string",
  "errors": [
    {
      "path": "string",
      "value": "string",
      "message": "string"
    }
  ]
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="update-a-secret-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|Secret updated|None|
|304|Not Modified|Not modified|None|
|400|Bad Request|Bad Request|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="update-a-secret-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anyOf*|object|false|none|none|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|
|errors|[object]|true|none|none|
|» path|string|false|none|Path to the invalid field in the request|
|» value|string|false|none|The invalid value|
|» message|string|true|none|Message explaining the error|
|*anyOf*|object|false|none|An RFC 9457 problem object.|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

<h1 id="owasp-dependency-track-service-accounts">Service Accounts</h1>

Endpoints related to service accounts

## List service accounts

<a id="opIdlistServiceAccounts"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/service-accounts \
  -H 'Accept: application/json' \
  -H "X-Api-Key: ${API_KEY}"
```

`GET /service-accounts`

Returns a paginated list of service accounts, ordered by name.

Requires the `ACCESS_MANAGEMENT` or `ACCESS_MANAGEMENT_READ` permission.

<h3 id="list-service-accounts-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|q|query|string|false|Optional search text to filter service accounts by. Filtering uses case-insensitive "contains" semantics on the name.|
|page_token|query|string|false|Opaque token pointing to a specific position in a collection|
|limit|query|integer(int32)|false|Maximum number of items to retrieve from the collection|

> Example responses

> 200 Response

```json
{
  "next_page_token": "string",
  "total": {
    "count": 0,
    "type": "AT_LEAST"
  },
  "items": [
    {
      "name": "ci-pipeline",
      "username": "svc:ci-pipeline",
      "email": "string",
      "suspended": true
    }
  ]
}
```

> 400 Response

```json
{
  "type": "about:blank",
  "status": 400,
  "title": "Bad Request",
  "detail": "The request could not be processed because it failed validation.",
  "errors": [
    {
      "path": "foo.bar",
      "value": "baz",
      "message": "Must be a number"
    }
  ]
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="list-service-accounts-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Paginated list of service accounts|Inline|
|400|Bad Request|Bad request|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="list-service-accounts-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|next_page_token|string|false|none|Token to retrieve the next page. Absent when no more items exist.|
|total|object|true|none|none|
|» count|integer(int64)|true|none|The total number of records across all pages. Might be an exact count, or a lower bound. Refer to the `type` field for the applicable semantics.|
|» type|string|true|none|none|
|items|[object]|true|none|none|
|» name|string|true|none|The name of the service account, without the reserved `svc:` prefix.|
|» username|string|true|none|The full username of the service account, i.e. the name with the reserved `svc:` prefix.|
|» email|string|false|none|none|
|» suspended|boolean|true|none|Whether the service account is suspended.|

#### Enumerated Values

|Property|Value|
|---|---|
|» type|AT_LEAST|
|» type|EXACT|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|
|errors|[object]|true|none|none|
|» path|string|false|none|Path to the invalid field in the request|
|» value|string|false|none|The invalid value|
|» message|string|true|none|Message explaining the error|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Create a service account

<a id="opIdcreateServiceAccount"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/service-accounts \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/problem+json' \
  -H "X-Api-Key: ${API_KEY}" \
  -d '{
    "name": "ci-pipeline",
    "email": "string"
  }'
```

`POST /service-accounts`

Creates a new service account.

The account's username is the given name, prefixed with `svc:`.

A new service account has no permissions and no team memberships.
Grant those through the REST API v1 endpoints `POST /api/v1/{permission}/user/{username}`
and `PUT /api/v1/user/membership`.

Requires the `ACCESS_MANAGEMENT` or `ACCESS_MANAGEMENT_CREATE` permission.

> Body parameter

```json
{
  "name": "ci-pipeline",
  "email": "string"
}
```

<h3 id="create-a-service-account-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|true|none|
|» name|body|string|true|The name of the service account, without the reserved `svc:` prefix.|
|» email|body|string|false|none|

> Example responses

> 400 Response

```json
{
  "type": "about:blank",
  "status": 400,
  "title": "Bad Request",
  "detail": "The request could not be processed because it failed validation.",
  "errors": [
    {
      "path": "foo.bar",
      "value": "baz",
      "message": "Must be a number"
    }
  ]
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 409 Response

```json
{
  "type": "about:blank",
  "status": 409,
  "title": "Conflict",
  "detail": "The resource already exists."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="create-a-service-account-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Service account created|None|
|400|Bad Request|Bad request|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|409|Conflict|Forbidden|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="create-a-service-account-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|
|errors|[object]|true|none|none|
|» path|string|false|none|Path to the invalid field in the request|
|» value|string|false|none|The invalid value|
|» message|string|true|none|Message explaining the error|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **409**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|201|Location|string|uri|URL of the created service account|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Get a service account

<a id="opIdgetServiceAccount"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/service-accounts/ci-pipeline \
  -H 'Accept: application/json' \
  -H "X-Api-Key: ${API_KEY}"
```

`GET /service-accounts/{name}`

Returns details about a service account.

Requires the `ACCESS_MANAGEMENT` or `ACCESS_MANAGEMENT_READ` permission.

<h3 id="get-a-service-account-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|The name of the service account, without the `svc:` prefix|

> Example responses

> 200 Response

```json
{
  "name": "ci-pipeline",
  "username": "svc:ci-pipeline",
  "email": "string",
  "suspended": true,
  "teams": [
    {
      "uuid": "497f6eca-6276-4993-bfeb-53cbbbba6f08",
      "name": "string"
    }
  ],
  "permissions": [
    "string"
  ]
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="get-a-service-account-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|The service account|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="get-a-service-account-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|name|string|true|none|The name of the service account, without the reserved `svc:` prefix.|
|username|string|true|none|The full username of the service account, i.e. the name with the reserved `svc:` prefix.|
|email|string|false|none|none|
|suspended|boolean|true|none|Whether the service account is suspended.|
|teams|[object]|true|none|The teams the service account is a member of, ordered by name.|
|» uuid|string(uuid)|true|none|none|
|» name|string|true|none|none|
|permissions|[string]|true|none|The permissions granted to the service account directly, ordered by name. Permissions it inherits from its teams are not included.|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Delete a service account

<a id="opIddeleteServiceAccount"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/service-accounts/ci-pipeline \
  -X DELETE \
  -H 'Accept: application/problem+json' \
  -H "X-Api-Key: ${API_KEY}"
```

`DELETE /service-accounts/{name}`

Deletes a service account.

Requires the `ACCESS_MANAGEMENT` or `ACCESS_MANAGEMENT_DELETE` permission.

<h3 id="delete-a-service-account-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|The name of the service account, without the `svc:` prefix|

> Example responses

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="delete-a-service-account-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|Service account deleted|None|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="delete-a-service-account-responseschema">Response Schema</h3>

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Update a service account

<a id="opIdupdateServiceAccount"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/service-accounts/ci-pipeline \
  -X PATCH \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/problem+json' \
  -H "X-Api-Key: ${API_KEY}" \
  -d '{
    "email": "string",
    "suspended": true
  }'
```

`PATCH /service-accounts/{name}`

Updates a service account.

Suspending an account stops its API keys from authenticating immediately.

Requires the `ACCESS_MANAGEMENT` or `ACCESS_MANAGEMENT_UPDATE` permission.

> Body parameter

```json
{
  "email": "string",
  "suspended": true
}
```

<h3 id="update-a-service-account-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|The name of the service account, without the `svc:` prefix|
|body|body|object|true|none|
|» email|body|string|false|The new email address. Omit this field to retain the current address, or set it to an empty string to remove the current address.|
|» suspended|body|boolean|false|Whether the service account is suspended. Omit this field to retain the current state.|

> Example responses

> 400 Response

```json
{
  "type": "about:blank",
  "status": 400,
  "title": "Bad Request",
  "detail": "The request could not be processed because it failed validation.",
  "errors": [
    {
      "path": "foo.bar",
      "value": "baz",
      "message": "Must be a number"
    }
  ]
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="update-a-service-account-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|Service account updated|None|
|400|Bad Request|Bad request|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="update-a-service-account-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|
|errors|[object]|true|none|none|
|» path|string|false|none|Path to the invalid field in the request|
|» value|string|false|none|The invalid value|
|» message|string|true|none|Message explaining the error|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## List the API keys of a service account

<a id="opIdlistServiceAccountApiKeys"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/service-accounts/ci-pipeline/api-keys \
  -H 'Accept: application/json' \
  -H "X-Api-Key: ${API_KEY}"
```

`GET /service-accounts/{name}/api-keys`

Returns a paginated list of the API keys a service account owns, newest first.

Requires the `ACCESS_MANAGEMENT` or `ACCESS_MANAGEMENT_READ` permission.

<h3 id="list-the-api-keys-of-a-service-account-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|The name of the service account, without the `svc:` prefix|
|page_token|query|string|false|Opaque token pointing to a specific position in a collection|
|limit|query|integer(int32)|false|Maximum number of items to retrieve from the collection|

> Example responses

> 200 Response

```json
{
  "next_page_token": "string",
  "total": {
    "count": 0,
    "type": "AT_LEAST"
  },
  "items": [
    {
      "public_id": "a1b2c3d4",
      "comment": "string",
      "created_at": 1752209050377,
      "last_used_at": 1752209050377,
      "expires_at": {}
    }
  ]
}
```

> 400 Response

```json
{
  "type": "about:blank",
  "status": 400,
  "title": "Bad Request",
  "detail": "The request could not be processed because it failed validation.",
  "errors": [
    {
      "path": "foo.bar",
      "value": "baz",
      "message": "Must be a number"
    }
  ]
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="list-the-api-keys-of-a-service-account-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Paginated list of API keys|Inline|
|400|Bad Request|Bad request|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="list-the-api-keys-of-a-service-account-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|next_page_token|string|false|none|Token to retrieve the next page. Absent when no more items exist.|
|total|object|true|none|none|
|» count|integer(int64)|true|none|The total number of records across all pages. Might be an exact count, or a lower bound. Refer to the `type` field for the applicable semantics.|
|» type|string|true|none|none|
|items|[object]|true|none|none|
|» public_id|string|true|none|The public, non-secret portion of the key.|
|» comment|string|false|none|none|
|» created_at|integer(int64)|false|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|
|» last_used_at|integer(int64)|false|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|
|» expires_at|object|false|none|When the key expires.|

#### Enumerated Values

|Property|Value|
|---|---|
|» type|AT_LEAST|
|» type|EXACT|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|
|errors|[object]|true|none|none|
|» path|string|false|none|Path to the invalid field in the request|
|» value|string|false|none|The invalid value|
|» message|string|true|none|Message explaining the error|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Create an API key for a service account

<a id="opIdcreateServiceAccountApiKey"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/service-accounts/ci-pipeline/api-keys \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "X-Api-Key: ${API_KEY}" \
  -d '{
    "comment": "string",
    "expires_in_days": 1
  }'
```

`POST /service-accounts/{name}/api-keys`

Creates a new API key owned by the given service account.

The plain text key is returned exactly once, in the response body.
It cannot be retrieved afterwards, because only its hash is stored.

No API keys can be created for a suspended service account.

Requires the `ACCESS_MANAGEMENT` or `ACCESS_MANAGEMENT_CREATE` permission.

> Body parameter

```json
{
  "comment": "string",
  "expires_in_days": 1
}
```

<h3 id="create-an-api-key-for-a-service-account-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|The name of the service account, without the `svc:` prefix|
|body|body|object|true|none|
|» comment|body|string|false|none|
|» expires_in_days|body|integer(int32)|false|Number of days from now after which the key expires. Must not exceed the maximum lifetime configured with `dt.api-key.max-lifetime-days` (366 days by default). Defaults to 30 days, or the maximum lifetime if that is shorter.|

> Example responses

> 201 Response

```json
{
  "public_id": "a1b2c3d4",
  "key": "string",
  "expires_at": {}
}
```

> 400 Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string",
  "errors": [
    {
      "path": "string",
      "value": "string",
      "message": "string"
    }
  ]
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> 409 Response

```json
{
  "type": "about:blank",
  "status": 409,
  "title": "Conflict",
  "detail": "The resource already exists."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="create-an-api-key-for-a-service-account-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|API key created|Inline|
|400|Bad Request|Bad Request|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|409|Conflict|Forbidden|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="create-an-api-key-for-a-service-account-responseschema">Response Schema</h3>

Status Code **201**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|public_id|string|true|none|none|
|key|string|true|none|The full, plain text key. It is returned exactly once, at creation time, and cannot be retrieved again.|
|expires_at|object|true|none|When the key expires.|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anyOf*|object|false|none|none|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|
|errors|[object]|true|none|none|
|» path|string|false|none|Path to the invalid field in the request|
|» value|string|false|none|The invalid value|
|» message|string|true|none|Message explaining the error|
|*anyOf*|object|false|none|An RFC 9457 problem object.|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **409**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|201|Location|string|uri|URL of the created API key|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Delete an API key of a service account

<a id="opIddeleteServiceAccountApiKey"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/service-accounts/ci-pipeline/api-keys/string \
  -X DELETE \
  -H 'Accept: application/problem+json' \
  -H "X-Api-Key: ${API_KEY}"
```

`DELETE /service-accounts/{name}/api-keys/{public_id}`

Deletes a single API key owned by the given service account.

Requires the `ACCESS_MANAGEMENT` or `ACCESS_MANAGEMENT_DELETE` permission.

<h3 id="delete-an-api-key-of-a-service-account-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|The name of the service account, without the `svc:` prefix|
|public_id|path|string|true|The public ID of the API key|

> Example responses

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="delete-an-api-key-of-a-service-account-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|API key deleted|None|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="delete-an-api-key-of-a-service-account-responseschema">Response Schema</h3>

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## List the workload identity bindings of a service account

<a id="opIdlistServiceAccountWorkloadIdentityBindings"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/service-accounts/ci-pipeline/workload-identity-bindings \
  -H 'Accept: application/json' \
  -H "X-Api-Key: ${API_KEY}"
```

`GET /service-accounts/{name}/workload-identity-bindings`

Returns a paginated list of the workload identity bindings for a service account,
ordered by provider name and subject.

Requires the `ACCESS_MANAGEMENT` or `ACCESS_MANAGEMENT_READ` permission.

<h3 id="list-the-workload-identity-bindings-of-a-service-account-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|The name of the service account, without the `svc:` prefix|
|page_token|query|string|false|Opaque token pointing to a specific position in a collection|
|limit|query|integer(int32)|false|Maximum number of items to retrieve from the collection|

> Example responses

> 200 Response

```json
{
  "next_page_token": "string",
  "total": {
    "count": 0,
    "type": "AT_LEAST"
  },
  "items": [
    {
      "uuid": "497f6eca-6276-4993-bfeb-53cbbbba6f08",
      "provider_name": "github-actions",
      "subject": "repo:acme/app:*",
      "condition": "claims.ref == \"refs/heads/main\"",
      "created_at": 1752209050377,
      "last_used_at": {}
    }
  ]
}
```

> 400 Response

```json
{
  "type": "about:blank",
  "status": 400,
  "title": "Bad Request",
  "detail": "The request could not be processed because it failed validation.",
  "errors": [
    {
      "path": "foo.bar",
      "value": "baz",
      "message": "Must be a number"
    }
  ]
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="list-the-workload-identity-bindings-of-a-service-account-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Paginated list of workload identity bindings|Inline|
|400|Bad Request|Bad request|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="list-the-workload-identity-bindings-of-a-service-account-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|next_page_token|string|false|none|Token to retrieve the next page. Absent when no more items exist.|
|total|object|true|none|none|
|» count|integer(int64)|true|none|The total number of records across all pages. Might be an exact count, or a lower bound. Refer to the `type` field for the applicable semantics.|
|» type|string|true|none|none|
|items|[object]|true|none|none|
|» uuid|string(uuid)|true|none|The identifier of the binding.|
|» provider_name|string|true|none|The name of the workload identity provider the binding belongs to.|
|» subject|string|true|none|The `sub` claim the binding matches. A trailing `*` makes it a prefix match.|
|» condition|string|false|none|A CEL expression over the token's claims that must evaluate to `true`. Absent when the binding matches on the subject alone.|
|» created_at|integer(int64)|true|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|
|» last_used_at|object|false|none|When a token was last exchanged through the binding. Absent when it was never used.|

#### Enumerated Values

|Property|Value|
|---|---|
|» type|AT_LEAST|
|» type|EXACT|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|
|errors|[object]|true|none|none|
|» path|string|false|none|Path to the invalid field in the request|
|» value|string|false|none|The invalid value|
|» message|string|true|none|Message explaining the error|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Create a workload identity binding for a service account

<a id="opIdcreateServiceAccountWorkloadIdentityBinding"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/service-accounts/ci-pipeline/workload-identity-bindings \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "X-Api-Key: ${API_KEY}" \
  -d '{
    "provider_name": "github-actions",
    "subject": "repo:acme/app:*",
    "condition": "claims.ref == \"refs/heads/main\""
  }'
```

`POST /service-accounts/{name}/workload-identity-bindings`

Creates a workload identity binding for a service account.

A trailing `*` in `subject` makes it a prefix match, for example `repo:acme/app:*`.
For `SPIFFE` providers, the prefix must end with `/`.

For multi-tenant issuers like GitHub and GitLab, ensure that the prefix contains
*at least* your organization to prevent cross-tenant abuse. For example:

```json
{
  "provider_name": "github-actions",
  "subject": "repo:acme-inc/*"
}
```

To match a prefix within a name, add a `condition` such as `claims.sub.startsWith("repo:acme/app-")`.

Requires the `ACCESS_MANAGEMENT` or `ACCESS_MANAGEMENT_CREATE` permission.

> Body parameter

```json
{
  "provider_name": "github-actions",
  "subject": "repo:acme/app:*",
  "condition": "claims.ref == \"refs/heads/main\""
}
```

<h3 id="create-a-workload-identity-binding-for-a-service-account-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|The name of the service account, without the `svc:` prefix|
|body|body|object|true|none|
|» provider_name|body|string|true|The name of the workload identity provider to trust the subject of. The provider must exist.|
|» subject|body|string|true|The `sub` claim to match. A trailing `*` makes it a prefix match, whose prefix must not be empty and must end with `:` or `/`.|
|» condition|body|string|false|An optional CEL expression over the token's claims that must evaluate to `true`. The claims are available as the `claims` map, for example `claims.ref == "refs/heads/main"`. Use it when the subject alone cannot express the rule.|

> Example responses

> 201 Response

```json
{
  "uuid": "497f6eca-6276-4993-bfeb-53cbbbba6f08"
}
```

> 400 Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string",
  "errors": [
    {
      "line": 0,
      "column": 0,
      "message": "string"
    }
  ]
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="create-a-workload-identity-binding-for-a-service-account-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Workload identity binding created|Inline|
|400|Bad Request|Bad Request|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="create-a-workload-identity-binding-for-a-service-account-responseschema">Response Schema</h3>

Status Code **201**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|uuid|string(uuid)|true|none|The identifier of the created binding.|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anyOf*|object|false|none|none|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|
|errors|[object]|true|none|none|
|» line|integer(int32)|true|none|Line number where the error occurred|
|» column|integer(int32)|true|none|Column number where the error occurred|
|» message|string|true|none|Description of the error|
|*anyOf*|object|false|none|none|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|
|errors|[object]|true|none|none|
|» path|string|false|none|Path to the invalid field in the request|
|» value|string|false|none|The invalid value|
|» message|string|true|none|Message explaining the error|
|*anyOf*|object|false|none|An RFC 9457 problem object.|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|201|Location|string|uri|URL of the created workload identity binding|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Delete a workload identity binding of a service account

<a id="opIddeleteServiceAccountWorkloadIdentityBinding"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/service-accounts/ci-pipeline/workload-identity-bindings/497f6eca-6276-4993-bfeb-53cbbbba6f08 \
  -X DELETE \
  -H 'Accept: application/problem+json' \
  -H "X-Api-Key: ${API_KEY}"
```

`DELETE /service-accounts/{name}/workload-identity-bindings/{binding_id}`

Deletes a service account's workload identity binding.

Sessions already created stay valid until they expire.

Requires the `ACCESS_MANAGEMENT` or `ACCESS_MANAGEMENT_DELETE` permission.

<h3 id="delete-a-workload-identity-binding-of-a-service-account-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|The name of the service account, without the `svc:` prefix|
|binding_id|path|string(uuid)|true|The identifier of the workload identity binding|

> Example responses

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="delete-a-workload-identity-binding-of-a-service-account-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|Workload identity binding deleted|None|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="delete-a-workload-identity-binding-of-a-service-account-responseschema">Response Schema</h3>

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

<h1 id="owasp-dependency-track-system-capabilities">System Capabilities</h1>

Endpoints exposing the capabilities of the running server

## Get system capabilities

<a id="opIdgetSystemCapabilities"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/internal/system-capabilities \
  -H 'Accept: application/json' \
  -H "X-Api-Key: ${API_KEY}"
```

`GET /internal/system-capabilities`

Returns the capabilities of the system.

> Example responses

> 200 Response

```json
{
  "capabilities": {
    "secret_management": {
      "read_only": false
    }
  }
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="get-system-capabilities-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|System capabilities|Inline|
|401|Unauthorized|Unauthorized|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="get-system-capabilities-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|capabilities|object|true|none|Map of namespaces to capability flags.|
|» **additionalProperties**|object|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Get public system capabilities

<a id="opIdgetPublicSystemCapabilities"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/internal/system-capabilities/public \
  -H 'Accept: application/json'
```

`GET /internal/system-capabilities/public`

Returns the capabilities of the system that clients need before they authenticate,
for example to decide which login methods to offer.

The response has the same shape as `GET /internal/system-capabilities`, but only contains
namespaces that are public. Authenticated clients receive these namespaces from
`GET /internal/system-capabilities` as well.

> Example responses

> 200 Response

```json
{
  "capabilities": {
    "oidc": {
      "disabled": false
    }
  }
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="get-public-system-capabilities-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Public system capabilities|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="get-public-system-capabilities-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|capabilities|object|true|none|Map of namespaces to capability flags.|
|» **additionalProperties**|object|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="success">
This operation does not require authentication
</aside>

<h1 id="owasp-dependency-track-task-queues">Task Queues</h1>

Endpoints related to task queue management

## List task queues

<a id="opIdlistTaskQueues"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/internal/task-queues/ACTIVITY \
  -H 'Accept: application/json' \
  -H "X-Api-Key: ${API_KEY}"
```

`GET /internal/task-queues/{type}`

Returns a paginated list of task queues of the given type.

Requires the `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_READ` permission.

<h3 id="list-task-queues-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|type|path|string|true|Type of task queues to list|
|limit|query|integer(int32)|false|Maximum number of items to retrieve from the collection|
|page_token|query|string|false|Opaque token pointing to a specific position in a collection|

#### Enumerated Values

|Parameter|Value|
|---|---|
|type|ACTIVITY|
|type|WORKFLOW|

> Example responses

> 200 Response

```json
{
  "next_page_token": "string",
  "total": {
    "count": 0,
    "type": "AT_LEAST"
  },
  "items": [
    {
      "name": "string",
      "status": "ACTIVE",
      "capacity": 1,
      "depth": 0,
      "created_at": 1752209050377,
      "updated_at": 1752209050377
    }
  ]
}
```

> 400 Response

```json
{
  "type": "about:blank",
  "status": 400,
  "title": "Bad Request",
  "detail": "The request could not be processed because it failed validation.",
  "errors": [
    {
      "path": "foo.bar",
      "value": "baz",
      "message": "Must be a number"
    }
  ]
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="list-task-queues-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Paginated list of task queues|Inline|
|400|Bad Request|Bad request|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="list-task-queues-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|next_page_token|string|false|none|Token to retrieve the next page. Absent when no more items exist.|
|total|object|true|none|none|
|» count|integer(int64)|true|none|The total number of records across all pages. Might be an exact count, or a lower bound. Refer to the `type` field for the applicable semantics.|
|» type|string|true|none|none|
|items|[object]|true|none|none|
|» name|string|true|none|none|
|» status|string|true|none|none|
|» capacity|integer(int32)|true|none|none|
|» depth|integer(int32)|true|none|none|
|» created_at|integer(int64)|true|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|
|» updated_at|integer(int64)|false|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|

#### Enumerated Values

|Property|Value|
|---|---|
|» type|AT_LEAST|
|» type|EXACT|
|» status|ACTIVE|
|» status|PAUSED|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|
|errors|[object]|true|none|none|
|» path|string|false|none|Path to the invalid field in the request|
|» value|string|false|none|The invalid value|
|» message|string|true|none|Message explaining the error|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Update a task queue

<a id="opIdupdateTaskQueue"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/internal/task-queues/ACTIVITY/string \
  -X PATCH \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/problem+json' \
  -H "X-Api-Key: ${API_KEY}" \
  -d '{
    "status": "ACTIVE",
    "capacity": 1
  }'
```

`PATCH /internal/task-queues/{type}/{name}`

Updates the status and/or capacity of a task queue.

Requires the `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_UPDATE` permission.

> Body parameter

```json
{
  "status": "ACTIVE",
  "capacity": 1
}
```

<h3 id="update-a-task-queue-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|type|path|string|true|Type of the task queue|
|name|path|string|true|Name of the task queue|
|body|body|object|true|none|
|» status|body|string|false|none|
|» capacity|body|integer(int32)|false|none|

#### Enumerated Values

|Parameter|Value|
|---|---|
|type|ACTIVITY|
|type|WORKFLOW|
|» status|ACTIVE|
|» status|PAUSED|

> Example responses

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="update-a-task-queue-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|Task queue updated|None|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="update-a-task-queue-responseschema">Response Schema</h3>

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

<h1 id="owasp-dependency-track-vuln-data-sources">Vuln Data Sources</h1>

Endpoints related to vulnerability data sources

## Trigger a vulnerability data source mirror run

<a id="opIdtriggerVulnDataSourceMirrorRun"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/vuln-data-sources/string/mirror-runs \
  -X POST \
  -H 'Accept: application/problem+json' \
  -H "X-Api-Key: ${API_KEY}"
```

`POST /vuln-data-sources/{name}/mirror-runs`

Triggers a mirror run for the given vulnerability data source.

Requires permission `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_UPDATE`.

<h3 id="trigger-a-vulnerability-data-source-mirror-run-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|Name of the vulnerability data source (e.g. `nvd`, `osv`, `github`).|

> Example responses

> 400 Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> 409 Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="trigger-a-vulnerability-data-source-mirror-run-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Mirror run triggered|None|
|400|Bad Request|Mirror run cannot be started|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|409|Conflict|A mirror run is already in progress|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="trigger-a-vulnerability-data-source-mirror-run-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **409**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|202|Location|string|uri|URL of the latest mirror run resource.|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Get the latest vulnerability data source mirror run

<a id="opIdgetLatestVulnDataSourceMirrorRun"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/vuln-data-sources/string/mirror-runs/latest \
  -H 'Accept: application/json' \
  -H "X-Api-Key: ${API_KEY}"
```

`GET /vuln-data-sources/{name}/mirror-runs/latest`

Returns the status of the most recent mirror run for a given
vulnerability data source.

Returns 404 if no mirror run is available
(e.g. none has been triggered yet, or the most recent run
is no longer retained), or if the data source is unknown.

Requires permission `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_READ`.

<h3 id="get-the-latest-vulnerability-data-source-mirror-run-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|Name of the vulnerability data source (e.g. `nvd`, `osv`, `github`).|

> Example responses

> 200 Response

```json
{
  "status": "PENDING",
  "started_at": 1752209050377,
  "completed_at": 1752209050377,
  "failure_reason": "string"
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="get-the-latest-vulnerability-data-source-mirror-run-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Mirror run status|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="get-the-latest-vulnerability-data-source-mirror-run-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|status|string|true|none|Status of the mirror run.|
|started_at|integer(int64)|false|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|
|completed_at|integer(int64)|false|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|
|failure_reason|string|false|none|Reason for why the mirror run failed.|

#### Enumerated Values

|Property|Value|
|---|---|
|status|PENDING|
|status|RUNNING|
|status|COMPLETED|
|status|FAILED|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

<h1 id="owasp-dependency-track-vuln-policies">Vuln Policies</h1>

Endpoints related to vulnerability policies

## List vulnerability policies

<a id="opIdlistVulnPolicies"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/vuln-policies \
  -H 'Accept: application/json' \
  -H "X-Api-Key: ${API_KEY}"
```

`GET /vuln-policies`

Returns a paginated list of vulnerability policies, sorted by priority
(ascending) and name (ascending).

Reports `EXACT` total counts for up to 500 items, and `AT_LEAST` past that.

Requires permission `POLICY_MANAGEMENT` or `POLICY_MANAGEMENT_READ`.

<h3 id="list-vulnerability-policies-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|limit|query|integer(int32)|false|Maximum number of items to retrieve from the collection|
|page_token|query|string|false|Opaque token pointing to a specific position in a collection|
|name|query|string|false|Filter by name (partial match, case-insensitive)|

> Example responses

> 200 Response

```json
{
  "next_page_token": "string",
  "total": {
    "count": 0,
    "type": "AT_LEAST"
  },
  "items": [
    {
      "uuid": "497f6eca-6276-4993-bfeb-53cbbbba6f08",
      "name": "string",
      "description": "string",
      "author": "string",
      "priority": 0,
      "operation_mode": "DISABLED",
      "source": "USER"
    }
  ]
}
```

> 400 Response

```json
{
  "type": "about:blank",
  "status": 400,
  "title": "Bad Request",
  "detail": "The request could not be processed because it failed validation.",
  "errors": [
    {
      "path": "foo.bar",
      "value": "baz",
      "message": "Must be a number"
    }
  ]
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="list-vulnerability-policies-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Paginated list of vulnerability policies|Inline|
|400|Bad Request|Bad request|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="list-vulnerability-policies-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|next_page_token|string|false|none|Token to retrieve the next page. Absent when no more items exist.|
|total|object|true|none|none|
|» count|integer(int64)|true|none|The total number of records across all pages. Might be an exact count, or a lower bound. Refer to the `type` field for the applicable semantics.|
|» type|string|true|none|none|
|items|[object]|true|none|none|
|» uuid|string(uuid)|true|none|none|
|» name|string|true|none|none|
|» description|string|false|none|none|
|» author|string|false|none|none|
|» priority|integer(int32)|true|none|none|
|» operation_mode|string|true|none|none|
|» source|string|true|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|» type|AT_LEAST|
|» type|EXACT|
|» operation_mode|DISABLED|
|» operation_mode|APPLY|
|» operation_mode|LOG|
|» source|USER|
|» source|BUNDLE|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|
|errors|[object]|true|none|none|
|» path|string|false|none|Path to the invalid field in the request|
|» value|string|false|none|The invalid value|
|» message|string|true|none|Message explaining the error|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Create a vulnerability policy

<a id="opIdcreateVulnPolicy"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/vuln-policies \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "X-Api-Key: ${API_KEY}" \
  -d '{
    "name": "string",
    "description": "string",
    "author": "string",
    "condition": "string",
    "analysis": {
      "state": "EXPLOITABLE",
      "justification": "CODE_NOT_PRESENT",
      "vendor_response": "CAN_NOT_FIX",
      "details": "string",
      "suppress": false
    },
    "ratings": [
      {
        "method": "CVSSV2",
        "severity": "CRITICAL",
        "vector": "string",
        "score": 0
      }
    ],
    "operation_mode": "DISABLED",
    "priority": 0,
    "valid_from": 1752209050377,
    "valid_until": 1752209050377
  }'
```

`POST /vuln-policies`

Creates a user-managed vulnerability policy.

CEL conditions are compiled server-side. On compilation failure,
a 400 response with structured error details is returned.

Requires permission `POLICY_MANAGEMENT` or `POLICY_MANAGEMENT_CREATE`.

> Body parameter

```json
{
  "name": "string",
  "description": "string",
  "author": "string",
  "condition": "string",
  "analysis": {
    "state": "EXPLOITABLE",
    "justification": "CODE_NOT_PRESENT",
    "vendor_response": "CAN_NOT_FIX",
    "details": "string",
    "suppress": false
  },
  "ratings": [
    {
      "method": "CVSSV2",
      "severity": "CRITICAL",
      "vector": "string",
      "score": 0
    }
  ],
  "operation_mode": "DISABLED",
  "priority": 0,
  "valid_from": 1752209050377,
  "valid_until": 1752209050377
}
```

<h3 id="create-a-vulnerability-policy-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|true|none|
|» name|body|string|true|none|
|» description|body|string|false|none|
|» author|body|string|false|none|
|» condition|body|string|true|none|
|» analysis|body|object|true|none|
|» » state|body|string|true|none|
|» » justification|body|string|false|none|
|» » vendor_response|body|string|false|none|
|» » details|body|string|false|none|
|» » suppress|body|boolean|false|none|
|» ratings|body|[object]|false|none|
|» » method|body|string|true|none|
|» » severity|body|string|true|none|
|» » vector|body|string|false|none|
|» » score|body|number(double)|false|none|
|» operation_mode|body|string|false|none|
|» priority|body|integer(int32)|false|none|
|» valid_from|body|integer(int64)|false|Epoch timestamp in milliseconds since January 1, 1970 UTC.|
|» valid_until|body|integer(int64)|false|Epoch timestamp in milliseconds since January 1, 1970 UTC.|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» » state|EXPLOITABLE|
|» » state|IN_TRIAGE|
|» » state|FALSE_POSITIVE|
|» » state|NOT_AFFECTED|
|» » state|RESOLVED|
|» » justification|CODE_NOT_PRESENT|
|» » justification|CODE_NOT_REACHABLE|
|» » justification|REQUIRES_CONFIGURATION|
|» » justification|REQUIRES_DEPENDENCY|
|» » justification|REQUIRES_ENVIRONMENT|
|» » justification|PROTECTED_BY_COMPILER|
|» » justification|PROTECTED_AT_RUNTIME|
|» » justification|PROTECTED_AT_PERIMETER|
|» » justification|PROTECTED_BY_MITIGATING_CONTROL|
|» » vendor_response|CAN_NOT_FIX|
|» » vendor_response|WILL_NOT_FIX|
|» » vendor_response|UPDATE|
|» » vendor_response|ROLLBACK|
|» » vendor_response|WORKAROUND_AVAILABLE|
|» » method|CVSSV2|
|» » method|CVSSV3|
|» » method|CVSSV4|
|» » method|OWASP|
|» » severity|CRITICAL|
|» » severity|HIGH|
|» » severity|MEDIUM|
|» » severity|LOW|
|» » severity|INFO|
|» operation_mode|DISABLED|
|» operation_mode|APPLY|
|» operation_mode|LOG|

> Example responses

> 201 Response

```json
{
  "uuid": "497f6eca-6276-4993-bfeb-53cbbbba6f08"
}
```

> 400 Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string",
  "errors": [
    {
      "line": 0,
      "column": 0,
      "message": "string"
    }
  ]
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 409 Response

```json
{
  "type": "about:blank",
  "status": 409,
  "title": "Conflict",
  "detail": "The resource already exists."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="create-a-vulnerability-policy-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Policy created|Inline|
|400|Bad Request|Bad Request|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|409|Conflict|Forbidden|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="create-a-vulnerability-policy-responseschema">Response Schema</h3>

Status Code **201**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|uuid|string(uuid)|true|none|none|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anyOf*|object|false|none|none|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|
|errors|[object]|true|none|none|
|» line|integer(int32)|true|none|Line number where the error occurred|
|» column|integer(int32)|true|none|Column number where the error occurred|
|» message|string|true|none|Description of the error|
|*anyOf*|object|false|none|none|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|
|errors|[object]|true|none|none|
|» path|string|false|none|Path to the invalid field in the request|
|» value|string|false|none|The invalid value|
|» message|string|true|none|Message explaining the error|
|*anyOf*|object|false|none|An RFC 9457 problem object.|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **409**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|201|Location|string|uri|URL of the created policy|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Get a vulnerability policy

<a id="opIdgetVulnPolicy"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/vuln-policies/497f6eca-6276-4993-bfeb-53cbbbba6f08 \
  -H 'Accept: application/json' \
  -H "X-Api-Key: ${API_KEY}"
```

`GET /vuln-policies/{uuid}`

Returns a vulnerability policy.

Requires permission `POLICY_MANAGEMENT` or `POLICY_MANAGEMENT_READ`.

<h3 id="get-a-vulnerability-policy-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|uuid|path|string(uuid)|true|UUID of the vulnerability policy|

> Example responses

> 200 Response

```json
{
  "uuid": "497f6eca-6276-4993-bfeb-53cbbbba6f08",
  "name": "string",
  "description": "string",
  "author": "string",
  "condition": "string",
  "analysis": {
    "state": "EXPLOITABLE",
    "justification": "CODE_NOT_PRESENT",
    "vendor_response": "CAN_NOT_FIX",
    "details": "string",
    "suppress": false
  },
  "ratings": [
    {
      "method": "CVSSV2",
      "severity": "CRITICAL",
      "vector": "string",
      "score": 0
    }
  ],
  "operation_mode": "DISABLED",
  "priority": 0,
  "source": "USER",
  "valid_from": 1752209050377,
  "valid_until": 1752209050377,
  "created": 1752209050377,
  "updated": 1752209050377
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="get-a-vulnerability-policy-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|The vulnerability policy|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="get-a-vulnerability-policy-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|uuid|string(uuid)|true|none|none|
|name|string|true|none|none|
|description|string|false|none|none|
|author|string|false|none|none|
|condition|string|true|none|none|
|analysis|object|true|none|none|
|» state|string|true|none|none|
|» justification|string|false|none|none|
|» vendor_response|string|false|none|none|
|» details|string|false|none|none|
|» suppress|boolean|false|none|none|
|ratings|[object]|false|none|none|
|» method|string|true|none|none|
|» severity|string|true|none|none|
|» vector|string|false|none|none|
|» score|number(double)|false|none|none|
|operation_mode|string|true|none|none|
|priority|integer(int32)|true|none|none|
|source|string|true|none|none|
|valid_from|integer(int64)|false|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|
|valid_until|integer(int64)|false|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|
|created|integer(int64)|false|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|
|updated|integer(int64)|false|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|

#### Enumerated Values

|Property|Value|
|---|---|
|» state|EXPLOITABLE|
|» state|IN_TRIAGE|
|» state|FALSE_POSITIVE|
|» state|NOT_AFFECTED|
|» state|RESOLVED|
|» justification|CODE_NOT_PRESENT|
|» justification|CODE_NOT_REACHABLE|
|» justification|REQUIRES_CONFIGURATION|
|» justification|REQUIRES_DEPENDENCY|
|» justification|REQUIRES_ENVIRONMENT|
|» justification|PROTECTED_BY_COMPILER|
|» justification|PROTECTED_AT_RUNTIME|
|» justification|PROTECTED_AT_PERIMETER|
|» justification|PROTECTED_BY_MITIGATING_CONTROL|
|» vendor_response|CAN_NOT_FIX|
|» vendor_response|WILL_NOT_FIX|
|» vendor_response|UPDATE|
|» vendor_response|ROLLBACK|
|» vendor_response|WORKAROUND_AVAILABLE|
|» method|CVSSV2|
|» method|CVSSV3|
|» method|CVSSV4|
|» method|OWASP|
|» severity|CRITICAL|
|» severity|HIGH|
|» severity|MEDIUM|
|» severity|LOW|
|» severity|INFO|
|operation_mode|DISABLED|
|operation_mode|APPLY|
|operation_mode|LOG|
|source|USER|
|source|BUNDLE|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Replace a vulnerability policy

<a id="opIdupdateVulnPolicy"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/vuln-policies/497f6eca-6276-4993-bfeb-53cbbbba6f08 \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/problem+json' \
  -H "X-Api-Key: ${API_KEY}" \
  -d '{
    "name": "string",
    "description": "string",
    "author": "string",
    "condition": "string",
    "analysis": {
      "state": "EXPLOITABLE",
      "justification": "CODE_NOT_PRESENT",
      "vendor_response": "CAN_NOT_FIX",
      "details": "string",
      "suppress": false
    },
    "ratings": [
      {
        "method": "CVSSV2",
        "severity": "CRITICAL",
        "vector": "string",
        "score": 0
      }
    ],
    "operation_mode": "DISABLED",
    "priority": 0,
    "valid_from": 1752209050377,
    "valid_until": 1752209050377
  }'
```

`PUT /vuln-policies/{uuid}`

Replaces a user-managed vulnerability policy with the provided data.

Policies managed by a bundle can not be modified.

Requires permission `POLICY_MANAGEMENT` or `POLICY_MANAGEMENT_UPDATE`.

> Body parameter

```json
{
  "name": "string",
  "description": "string",
  "author": "string",
  "condition": "string",
  "analysis": {
    "state": "EXPLOITABLE",
    "justification": "CODE_NOT_PRESENT",
    "vendor_response": "CAN_NOT_FIX",
    "details": "string",
    "suppress": false
  },
  "ratings": [
    {
      "method": "CVSSV2",
      "severity": "CRITICAL",
      "vector": "string",
      "score": 0
    }
  ],
  "operation_mode": "DISABLED",
  "priority": 0,
  "valid_from": 1752209050377,
  "valid_until": 1752209050377
}
```

<h3 id="replace-a-vulnerability-policy-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|uuid|path|string(uuid)|true|UUID of the vulnerability policy|
|body|body|object|true|none|
|» name|body|string|true|none|
|» description|body|string|false|none|
|» author|body|string|false|none|
|» condition|body|string|true|none|
|» analysis|body|object|true|none|
|» » state|body|string|true|none|
|» » justification|body|string|false|none|
|» » vendor_response|body|string|false|none|
|» » details|body|string|false|none|
|» » suppress|body|boolean|false|none|
|» ratings|body|[object]|false|none|
|» » method|body|string|true|none|
|» » severity|body|string|true|none|
|» » vector|body|string|false|none|
|» » score|body|number(double)|false|none|
|» operation_mode|body|string|false|none|
|» priority|body|integer(int32)|false|none|
|» valid_from|body|integer(int64)|false|Epoch timestamp in milliseconds since January 1, 1970 UTC.|
|» valid_until|body|integer(int64)|false|Epoch timestamp in milliseconds since January 1, 1970 UTC.|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» » state|EXPLOITABLE|
|» » state|IN_TRIAGE|
|» » state|FALSE_POSITIVE|
|» » state|NOT_AFFECTED|
|» » state|RESOLVED|
|» » justification|CODE_NOT_PRESENT|
|» » justification|CODE_NOT_REACHABLE|
|» » justification|REQUIRES_CONFIGURATION|
|» » justification|REQUIRES_DEPENDENCY|
|» » justification|REQUIRES_ENVIRONMENT|
|» » justification|PROTECTED_BY_COMPILER|
|» » justification|PROTECTED_AT_RUNTIME|
|» » justification|PROTECTED_AT_PERIMETER|
|» » justification|PROTECTED_BY_MITIGATING_CONTROL|
|» » vendor_response|CAN_NOT_FIX|
|» » vendor_response|WILL_NOT_FIX|
|» » vendor_response|UPDATE|
|» » vendor_response|ROLLBACK|
|» » vendor_response|WORKAROUND_AVAILABLE|
|» » method|CVSSV2|
|» » method|CVSSV3|
|» » method|CVSSV4|
|» » method|OWASP|
|» » severity|CRITICAL|
|» » severity|HIGH|
|» » severity|MEDIUM|
|» » severity|LOW|
|» » severity|INFO|
|» operation_mode|DISABLED|
|» operation_mode|APPLY|
|» operation_mode|LOG|

> Example responses

> 400 Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string",
  "errors": [
    {
      "line": 0,
      "column": 0,
      "message": "string"
    }
  ]
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> 409 Response

```json
{
  "type": "about:blank",
  "status": 409,
  "title": "Conflict",
  "detail": "The resource already exists."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="replace-a-vulnerability-policy-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|Policy updated|None|
|400|Bad Request|Bad Request|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|409|Conflict|Forbidden|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="replace-a-vulnerability-policy-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anyOf*|object|false|none|none|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|
|errors|[object]|true|none|none|
|» line|integer(int32)|true|none|Line number where the error occurred|
|» column|integer(int32)|true|none|Column number where the error occurred|
|» message|string|true|none|Description of the error|
|*anyOf*|object|false|none|none|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|
|errors|[object]|true|none|none|
|» path|string|false|none|Path to the invalid field in the request|
|» value|string|false|none|The invalid value|
|» message|string|true|none|Message explaining the error|
|*anyOf*|object|false|none|An RFC 9457 problem object.|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **409**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Delete a vulnerability policy

<a id="opIddeleteVulnPolicy"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/vuln-policies/497f6eca-6276-4993-bfeb-53cbbbba6f08 \
  -X DELETE \
  -H 'Accept: application/problem+json' \
  -H "X-Api-Key: ${API_KEY}"
```

`DELETE /vuln-policies/{uuid}`

Deletes a user-managed vulnerability policy.

Policies managed by a bundle can not be deleted.

Analysis records matched by this policy are reset upon deletion.

Requires permission `POLICY_MANAGEMENT` or `POLICY_MANAGEMENT_DELETE`.

<h3 id="delete-a-vulnerability-policy-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|uuid|path|string(uuid)|true|UUID of the vulnerability policy|

> Example responses

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="delete-a-vulnerability-policy-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|Policy deleted|None|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="delete-a-vulnerability-policy-responseschema">Response Schema</h3>

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## List vulnerability policy bundles

<a id="opIdlistVulnPolicyBundles"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/vuln-policy-bundles \
  -H 'Accept: application/json' \
  -H "X-Api-Key: ${API_KEY}"
```

`GET /vuln-policy-bundles`

Returns a list of vulnerability policy bundles.

Requires permission `POLICY_MANAGEMENT` or `POLICY_MANAGEMENT_READ`.

> Example responses

> 200 Response

```json
{
  "next_page_token": "string",
  "total": {
    "count": 0,
    "type": "AT_LEAST"
  },
  "items": [
    {
      "uuid": "497f6eca-6276-4993-bfeb-53cbbbba6f08",
      "url": "string",
      "hash": "string",
      "last_successful_sync": 1752209050377,
      "created": 1752209050377,
      "updated": 1752209050377
    }
  ]
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="list-vulnerability-policy-bundles-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|List of vulnerability policy bundles|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="list-vulnerability-policy-bundles-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|next_page_token|string|false|none|Token to retrieve the next page. Absent when no more items exist.|
|total|object|true|none|none|
|» count|integer(int64)|true|none|The total number of records across all pages. Might be an exact count, or a lower bound. Refer to the `type` field for the applicable semantics.|
|» type|string|true|none|none|
|items|[object]|true|none|none|
|» uuid|string(uuid)|true|none|none|
|» url|string|true|none|none|
|» hash|string|false|none|none|
|» last_successful_sync|integer(int64)|false|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|
|» created|integer(int64)|false|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|
|» updated|integer(int64)|false|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|

#### Enumerated Values

|Property|Value|
|---|---|
|» type|AT_LEAST|
|» type|EXACT|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Delete a vulnerability policy bundle

<a id="opIddeleteVulnPolicyBundle"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/vuln-policy-bundles/497f6eca-6276-4993-bfeb-53cbbbba6f08 \
  -X DELETE \
  -H 'Accept: application/problem+json' \
  -H "X-Api-Key: ${API_KEY}"
```

`DELETE /vuln-policy-bundles/{uuid}`

Deletes a vulnerability policy bundle and cascade-deletes all associated policies.

Analysis records matched by deleted policies are reset.

Requires permission `POLICY_MANAGEMENT` or `POLICY_MANAGEMENT_DELETE`.

<h3 id="delete-a-vulnerability-policy-bundle-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|uuid|path|string(uuid)|true|UUID of the vulnerability policy bundle|

> Example responses

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="delete-a-vulnerability-policy-bundle-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|Bundle deleted|None|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="delete-a-vulnerability-policy-bundle-responseschema">Response Schema</h3>

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Trigger a vulnerability policy bundle sync run

<a id="opIdtriggerVulnPolicyBundleSyncRun"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/vuln-policy-bundles/497f6eca-6276-4993-bfeb-53cbbbba6f08/sync-runs \
  -X POST \
  -H 'Accept: application/problem+json' \
  -H "X-Api-Key: ${API_KEY}"
```

`POST /vuln-policy-bundles/{uuid}/sync-runs`

Triggers a synchronization run for the given vulnerability policy bundle.

Requires permission `POLICY_MANAGEMENT` or `POLICY_MANAGEMENT_UPDATE`.

<h3 id="trigger-a-vulnerability-policy-bundle-sync-run-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|uuid|path|string(uuid)|true|UUID of the vulnerability policy bundle|

> Example responses

> 400 Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> 409 Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="trigger-a-vulnerability-policy-bundle-sync-run-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Sync run triggered|None|
|400|Bad Request|Sync run cannot be started|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|409|Conflict|A sync run is already in progress|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="trigger-a-vulnerability-policy-bundle-sync-run-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **409**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|202|Location|string|uri|URL of the latest sync run resource.|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Get the latest vulnerability policy bundle sync run

<a id="opIdgetLatestVulnPolicyBundleSyncRun"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/vuln-policy-bundles/497f6eca-6276-4993-bfeb-53cbbbba6f08/sync-runs/latest \
  -H 'Accept: application/json' \
  -H "X-Api-Key: ${API_KEY}"
```

`GET /vuln-policy-bundles/{uuid}/sync-runs/latest`

Returns the status of the most recent synchronization run for a given
vulnerability policy bundle.

Returns 404 if no sync run is available
(e.g. none has been triggered yet, or the most recent run
is no longer retained), or if the bundle is unknown.

Requires permission `POLICY_MANAGEMENT` or `POLICY_MANAGEMENT_READ`.

<h3 id="get-the-latest-vulnerability-policy-bundle-sync-run-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|uuid|path|string(uuid)|true|UUID of the vulnerability policy bundle|

> Example responses

> 200 Response

```json
{
  "status": "PENDING",
  "started_at": 1752209050377,
  "completed_at": 1752209050377,
  "failure_reason": "string"
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="get-the-latest-vulnerability-policy-bundle-sync-run-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Sync run status|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="get-the-latest-vulnerability-policy-bundle-sync-run-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|status|string|true|none|Status of the synchronization.|
|started_at|integer(int64)|false|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|
|completed_at|integer(int64)|false|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|
|failure_reason|string|false|none|Reason for why the synchronization failed.|

#### Enumerated Values

|Property|Value|
|---|---|
|status|PENDING|
|status|RUNNING|
|status|COMPLETED|
|status|FAILED|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

<h1 id="owasp-dependency-track-vulns">Vulns</h1>

Endpoints related to vulnerabilities

## Lists KEV assertions for a vulnerability

<a id="opIdlistVulnKevAssertions"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/vulns/string/string/kev-assertions \
  -H 'Accept: application/json' \
  -H "X-Api-Key: ${API_KEY}"
```

`GET /vulns/{source}/{vuln_id}/kev-assertions`

Returns all Known Exploited Vulnerability (KEV) assertions for the given
vulnerability, including those asserted for any of its aliases.

Requires permission `VIEW_VULNERABILITY`.

<h3 id="lists-kev-assertions-for-a-vulnerability-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|source|path|string|true|Source of the vulnerability (e.g. `NVD`, `GITHUB`, `OSV`).|
|vuln_id|path|string|true|Identifier of the vulnerability (e.g. `CVE-2021-44228`).|

> Example responses

> 200 Response

```json
{
  "next_page_token": "string",
  "total": {
    "count": 0,
    "type": "AT_LEAST"
  },
  "items": [
    {
      "asserter": "string",
      "asserter_display_name": "string",
      "vuln_source": "string",
      "vuln_id": "string",
      "published_at": 1752209050377,
      "required_action": "string",
      "known_ransomware": true,
      "description": "string",
      "created_at": 1752209050377,
      "updated_at": 1752209050377
    }
  ]
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="lists-kev-assertions-for-a-vulnerability-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A list of KEV assertions for the vulnerability|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="lists-kev-assertions-for-a-vulnerability-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|next_page_token|string|false|none|Token to retrieve the next page. Absent when no more items exist.|
|total|object|true|none|none|
|» count|integer(int64)|true|none|The total number of records across all pages. Might be an exact count, or a lower bound. Refer to the `type` field for the applicable semantics.|
|» type|string|true|none|none|
|items|[object]|true|none|none|
|» asserter|string|true|none|The entity that asserted the vulnerability is known to be exploited (e.g. `cisa`, `enisa`).|
|» asserter_display_name|string|true|none|Human-readable name of the asserting entity (e.g. `CISA KEV`).|
|» vuln_source|string|true|none|Source of the asserted vulnerability identifier (e.g. `NVD`).|
|» vuln_id|string|true|none|The asserted vulnerability identifier (e.g. `CVE-2021-44228`).|
|» published_at|integer(int64)|false|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|
|» required_action|string|false|none|Free-form remediation guidance provided by the source, if any.|
|» known_ransomware|boolean|false|none|Whether the vulnerability is known to be used in ransomware campaigns. Absent when the source does not report this signal, which is distinct from an explicit `false`.|
|» description|string|false|none|Short description provided by the source, if any.|
|» created_at|integer(int64)|true|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|
|» updated_at|integer(int64)|true|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|

#### Enumerated Values

|Property|Value|
|---|---|
|» type|AT_LEAST|
|» type|EXACT|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

<h1 id="owasp-dependency-track-workflows">Workflows</h1>

Endpoints related to workflows

## Get a workflow instance

<a id="opIdgetWorkflowInstance"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/internal/workflow-instances/string \
  -H 'Accept: application/json' \
  -H "X-Api-Key: ${API_KEY}"
```

`GET /internal/workflow-instances/{id}`

Returns run metadata of a given workflow instance.

Multiple runs can share an instance ID, but only a single run can exist
in non-terminal state at any given time. Thus, this operation only
returns metadata if a run in non-terminal state exists.

To list all runs for an instance ID, including terminated ones,
use the `/internal/workflow-runs` endpoint and filter by `workflow_instance_id`.

Requires the `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_READ` permission.

<h3 id="get-a-workflow-instance-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|string|true|ID of the workflow instance|

> Example responses

> 200 Response

```json
{
  "id": "497f6eca-6276-4993-bfeb-53cbbbba6f08",
  "parent_id": "497f6eca-6276-4993-bfeb-53cbbbba6f08",
  "workflow_name": "string",
  "workflow_version": 1,
  "workflow_instance_id": "string",
  "task_queue_name": "string",
  "status": "CREATED",
  "priority": 0,
  "concurrency_key": "string",
  "labels": {
    "property1": "string",
    "property2": "string"
  },
  "created_at": 1752209050377,
  "updated_at": 1752209050377,
  "started_at": 1752209050377,
  "completed_at": 1752209050377
}
```

> 400 Response

```json
{
  "type": "about:blank",
  "status": 400,
  "title": "Bad Request",
  "detail": "The request could not be processed because it failed validation.",
  "errors": [
    {
      "path": "foo.bar",
      "value": "baz",
      "message": "Must be a number"
    }
  ]
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="get-a-workflow-instance-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Workflow run metadata|Inline|
|400|Bad Request|Bad request|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="get-a-workflow-instance-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string(uuid)|true|none|none|
|parent_id|string(uuid)|false|none|none|
|workflow_name|string|true|none|none|
|workflow_version|integer(int32)|true|none|none|
|workflow_instance_id|string|false|none|none|
|task_queue_name|string|true|none|none|
|status|string|true|none|none|
|priority|integer(int32)|true|none|none|
|concurrency_key|string|false|none|none|
|labels|object|false|none|none|
|» **additionalProperties**|string|false|none|none|
|created_at|integer(int64)|true|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|
|updated_at|integer(int64)|false|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|
|started_at|integer(int64)|false|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|
|completed_at|integer(int64)|false|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|

#### Enumerated Values

|Property|Value|
|---|---|
|status|CREATED|
|status|RUNNING|
|status|SUSPENDED|
|status|FAILED|
|status|COMPLETED|
|status|CANCELLED|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|
|errors|[object]|true|none|none|
|» path|string|false|none|Path to the invalid field in the request|
|» value|string|false|none|The invalid value|
|» message|string|true|none|Message explaining the error|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## List all workflow runs

<a id="opIdlistWorkflowRuns"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/internal/workflow-runs \
  -H 'Accept: application/json' \
  -H "X-Api-Key: ${API_KEY}"
```

`GET /internal/workflow-runs`

Returns a paginated list of workflow runs.

### Sortable fields

Sorting is supported for the for the following fields:

* `id`
* `created_at`
* `completed_at`

Requires the `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_READ` permission.

<h3 id="list-all-workflow-runs-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|workflow_name|query|string|false|Name of the workflow to filter by. Must be an exact match.|
|workflow_version|query|integer(int32)|false|Version of the workflow to filter by. Must be an exact match.|
|workflow_instance_id|query|string|false|Workflow instance ID to filter by. Must be an exact match.|
|status|query|string|false|Status to filter by|
|label|query|[string]|false|Filter by label in `key=value` form. Repeat to require multiple labels.<br>A run matches only if it carries every supplied label.<br>On duplicate keys the last occurrence wins.|
|created_since|query|integer(int64)|false|Filter runs created on or after this timestamp.|
|created_before|query|integer(int64)|false|Filter runs created before this timestamp.|
|completed_since|query|integer(int64)|false|Filter runs completed on or after this timestamp.|
|completed_before|query|integer(int64)|false|Filter runs completed before this timestamp.|
|limit|query|integer(int32)|false|Maximum number of items to retrieve from the collection|
|page_token|query|string|false|Opaque token pointing to a specific position in a collection|
|sort_direction|query|string|false|Direction to sort in.|
|sort_by|query|string|false|Field to sort by. Refer to the operation description for information about which fields are sortable.|

#### Enumerated Values

|Parameter|Value|
|---|---|
|status|CREATED|
|status|RUNNING|
|status|SUSPENDED|
|status|FAILED|
|status|COMPLETED|
|status|CANCELLED|
|sort_direction|ASC|
|sort_direction|DESC|

> Example responses

> 200 Response

```json
{
  "next_page_token": "string",
  "total": {
    "count": 0,
    "type": "AT_LEAST"
  },
  "items": [
    {
      "id": "497f6eca-6276-4993-bfeb-53cbbbba6f08",
      "parent_id": "497f6eca-6276-4993-bfeb-53cbbbba6f08",
      "workflow_name": "string",
      "workflow_version": 1,
      "workflow_instance_id": "string",
      "task_queue_name": "string",
      "status": "CREATED",
      "priority": 0,
      "concurrency_key": "string",
      "labels": {
        "property1": "string",
        "property2": "string"
      },
      "created_at": 1752209050377,
      "updated_at": 1752209050377,
      "started_at": 1752209050377,
      "completed_at": 1752209050377
    }
  ]
}
```

> 400 Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string",
  "errors": [
    {
      "path": "string",
      "value": "string",
      "message": "string"
    }
  ]
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="list-all-workflow-runs-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Paginated list of workflow runs|Inline|
|400|Bad Request|Bad Request|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="list-all-workflow-runs-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|next_page_token|string|false|none|Token to retrieve the next page. Absent when no more items exist.|
|total|object|true|none|none|
|» count|integer(int64)|true|none|The total number of records across all pages. Might be an exact count, or a lower bound. Refer to the `type` field for the applicable semantics.|
|» type|string|true|none|none|
|items|[object]|true|none|none|
|» id|string(uuid)|true|none|none|
|» parent_id|string(uuid)|false|none|none|
|» workflow_name|string|true|none|none|
|» workflow_version|integer(int32)|true|none|none|
|» workflow_instance_id|string|false|none|none|
|» task_queue_name|string|true|none|none|
|» status|string|true|none|none|
|» priority|integer(int32)|true|none|none|
|» concurrency_key|string|false|none|none|
|» labels|object|false|none|none|
|» » **additionalProperties**|string|false|none|none|
|» created_at|integer(int64)|true|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|
|» updated_at|integer(int64)|false|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|
|» started_at|integer(int64)|false|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|
|» completed_at|integer(int64)|false|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|

#### Enumerated Values

|Property|Value|
|---|---|
|» type|AT_LEAST|
|» type|EXACT|
|» status|CREATED|
|» status|RUNNING|
|» status|SUSPENDED|
|» status|FAILED|
|» status|COMPLETED|
|» status|CANCELLED|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anyOf*|object|false|none|none|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|
|errors|[object]|true|none|none|
|» path|string|false|none|Path to the invalid field in the request|
|» value|string|false|none|The invalid value|
|» message|string|true|none|Message explaining the error|
|*anyOf*|object|false|none|none|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|
|invalid_field|string|true|none|Name of the field for which sorting is not supported.|
|supported_fields|[string]|false|none|Names of fields for which sorting is supported.<br>When empty, sorting is explicitly *not* supported.<br>When absent, sorting may be supported, but no definitive guarantees exist.<br>Consult the operation's description.|
|*anyOf*|object|false|none|An RFC 9457 problem object.|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Get a workflow run

<a id="opIdgetWorkflowRun"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/internal/workflow-runs/497f6eca-6276-4993-bfeb-53cbbbba6f08 \
  -H 'Accept: application/json' \
  -H "X-Api-Key: ${API_KEY}"
```

`GET /internal/workflow-runs/{id}`

Returns metadata of a given workflow run.

Requires the `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_READ` permission.

<h3 id="get-a-workflow-run-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|string(uuid)|true|ID of the workflow run|

> Example responses

> 200 Response

```json
{
  "id": "497f6eca-6276-4993-bfeb-53cbbbba6f08",
  "parent_id": "497f6eca-6276-4993-bfeb-53cbbbba6f08",
  "workflow_name": "string",
  "workflow_version": 1,
  "workflow_instance_id": "string",
  "task_queue_name": "string",
  "status": "CREATED",
  "priority": 0,
  "concurrency_key": "string",
  "labels": {
    "property1": "string",
    "property2": "string"
  },
  "created_at": 1752209050377,
  "updated_at": 1752209050377,
  "started_at": 1752209050377,
  "completed_at": 1752209050377
}
```

> 400 Response

```json
{
  "type": "about:blank",
  "status": 400,
  "title": "Bad Request",
  "detail": "The request could not be processed because it failed validation.",
  "errors": [
    {
      "path": "foo.bar",
      "value": "baz",
      "message": "Must be a number"
    }
  ]
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="get-a-workflow-run-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Workflow run metadata|Inline|
|400|Bad Request|Bad request|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="get-a-workflow-run-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string(uuid)|true|none|none|
|parent_id|string(uuid)|false|none|none|
|workflow_name|string|true|none|none|
|workflow_version|integer(int32)|true|none|none|
|workflow_instance_id|string|false|none|none|
|task_queue_name|string|true|none|none|
|status|string|true|none|none|
|priority|integer(int32)|true|none|none|
|concurrency_key|string|false|none|none|
|labels|object|false|none|none|
|» **additionalProperties**|string|false|none|none|
|created_at|integer(int64)|true|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|
|updated_at|integer(int64)|false|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|
|started_at|integer(int64)|false|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|
|completed_at|integer(int64)|false|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|

#### Enumerated Values

|Property|Value|
|---|---|
|status|CREATED|
|status|RUNNING|
|status|SUSPENDED|
|status|FAILED|
|status|COMPLETED|
|status|CANCELLED|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|
|errors|[object]|true|none|none|
|» path|string|false|none|Path to the invalid field in the request|
|» value|string|false|none|The invalid value|
|» message|string|true|none|Message explaining the error|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## List all events of a workflow run

<a id="opIdlistWorkflowRunEvents"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/internal/workflow-runs/497f6eca-6276-4993-bfeb-53cbbbba6f08/events \
  -H 'Accept: application/json' \
  -H "X-Api-Key: ${API_KEY}"
```

`GET /internal/workflow-runs/{id}/events`

Returns a paginated list of workflow run events, sorted by sequence number.

Requires the `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_READ` permission.

<h3 id="list-all-events-of-a-workflow-run-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|string(uuid)|true|ID of the workflow run|
|from_sequence_number|query|integer(int32)|false|Sequence number of the last seen event.<br>May be used to continuously poll for new events.<br>Can not be used together with `page_token`.|
|limit|query|integer(int32)|false|Maximum number of items to retrieve from the collection|
|page_token|query|string|false|Opaque token pointing to a specific position in a collection|
|sort_direction|query|string|false|Direction to sort in.|

#### Enumerated Values

|Parameter|Value|
|---|---|
|sort_direction|ASC|
|sort_direction|DESC|

> Example responses

> 200 Response

```json
{
  "next_page_token": "string",
  "total": {
    "count": 0,
    "type": "AT_LEAST"
  },
  "items": [
    {
      "sequence_number": 0,
      "event": {}
    }
  ]
}
```

> 400 Response

```json
{
  "type": "about:blank",
  "status": 400,
  "title": "Bad Request",
  "detail": "The request could not be processed because it failed validation.",
  "errors": [
    {
      "path": "foo.bar",
      "value": "baz",
      "message": "Must be a number"
    }
  ]
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="list-all-events-of-a-workflow-run-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Paginated list of workflow run events|Inline|
|400|Bad Request|Bad request|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="list-all-events-of-a-workflow-run-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|next_page_token|string|false|none|Token to retrieve the next page. Absent when no more items exist.|
|total|object|true|none|none|
|» count|integer(int64)|true|none|The total number of records across all pages. Might be an exact count, or a lower bound. Refer to the `type` field for the applicable semantics.|
|» type|string|true|none|none|
|items|[object]|true|none|none|
|» sequence_number|integer(int32)|true|none|none|
|» event|object|true|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|» type|AT_LEAST|
|» type|EXACT|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|
|errors|[object]|true|none|none|
|» path|string|false|none|Path to the invalid field in the request|
|» value|string|false|none|The invalid value|
|» message|string|true|none|Message explaining the error|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

<h1 id="owasp-dependency-track-workload-identity-providers">Workload Identity Providers</h1>

Endpoints related to workload identity providers

## List workload identity providers

<a id="opIdlistWorkloadIdentityProviders"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/workload-identity-providers \
  -H 'Accept: application/json' \
  -H "X-Api-Key: ${API_KEY}"
```

`GET /workload-identity-providers`

Returns a paginated list of workload identity providers, ordered by name.

Requires the `ACCESS_MANAGEMENT` or `ACCESS_MANAGEMENT_READ` permission.

<h3 id="list-workload-identity-providers-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|q|query|string|false|Optional search text to filter providers by. Filtering uses case-insensitive "contains" semantics on the name.|
|page_token|query|string|false|Opaque token pointing to a specific position in a collection|
|limit|query|integer(int32)|false|Maximum number of items to retrieve from the collection|

> Example responses

> 200 Response

```json
{
  "next_page_token": "string",
  "total": {
    "count": 0,
    "type": "AT_LEAST"
  },
  "items": [
    {
      "name": "github-actions",
      "type": "OIDC",
      "issuer": "https://token.actions.githubusercontent.com",
      "audience": "https://dependency-track.example.com",
      "jwks_url": "string",
      "jwks_key_ids": [
        "string"
      ],
      "session_lifetime_seconds": 3600,
      "created_at": 1752209050377
    }
  ]
}
```

> 400 Response

```json
{
  "type": "about:blank",
  "status": 400,
  "title": "Bad Request",
  "detail": "The request could not be processed because it failed validation.",
  "errors": [
    {
      "path": "foo.bar",
      "value": "baz",
      "message": "Must be a number"
    }
  ]
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="list-workload-identity-providers-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Paginated list of workload identity providers|Inline|
|400|Bad Request|Bad request|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="list-workload-identity-providers-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|next_page_token|string|false|none|Token to retrieve the next page. Absent when no more items exist.|
|total|object|true|none|none|
|» count|integer(int64)|true|none|The total number of records across all pages. Might be an exact count, or a lower bound. Refer to the `type` field for the applicable semantics.|
|» type|string|true|none|none|
|items|[object]|true|none|none|
|» name|string|true|none|The name of the workload identity provider.|
|» type|string|true|none|The type of issuer the provider trusts.<br><br>* `OIDC`: an OpenID Connect issuer. Tokens must carry an `iss` claim equal to the provider's issuer.<br>* `SPIFFE`: a SPIFFE trust domain. The `iss` claim is ignored, and `sub` must be a SPIFFE ID of that trust domain.|
|» issuer|string|true|none|The expected `iss` claim for `OIDC` providers, or the SPIFFE trust domain for `SPIFFE` providers.|
|» audience|string|true|none|The value that the token's `aud` claim must contain.|
|» jwks_url|string|false|none|The URL the signing keys are fetched from. For `OIDC` providers, this is the `jwks_uri` resolved from the issuer's discovery document. Absent when the keys were provided inline.|
|» jwks_key_ids|[string]|false|none|The key IDs of the inline key set. Absent when the keys are fetched from a URL.|
|» session_lifetime_seconds|integer(int32)|true|none|The lifetime of sessions created through this provider, unless a binding sets its own.|
|» created_at|integer(int64)|true|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|

#### Enumerated Values

|Property|Value|
|---|---|
|» type|AT_LEAST|
|» type|EXACT|
|» type|OIDC|
|» type|SPIFFE|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|
|errors|[object]|true|none|none|
|» path|string|false|none|Path to the invalid field in the request|
|» value|string|false|none|The invalid value|
|» message|string|true|none|Message explaining the error|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Create a workload identity provider

<a id="opIdcreateWorkloadIdentityProvider"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/workload-identity-providers \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/problem+json' \
  -H "X-Api-Key: ${API_KEY}" \
  -d '{
    "name": "github-actions",
    "type": "OIDC",
    "issuer": "https://token.actions.githubusercontent.com",
    "audience": "https://dependency-track.example.com",
    "jwks_url": "https://example.org/keys",
    "jwks": {},
    "session_lifetime_seconds": 3600
  }'
```

`POST /workload-identity-providers`

Creates a new workload identity provider.

Use an `audience` unique to this Dependency-Track instance, such as its URL.

The signing keys come either from a URL, or inline.

For `OIDC` providers, omit both `jwks_url` and `jwks` to have the server read the issuer's
discovery document and store the `jwks_uri` it names. For `SPIFFE` providers, `jwks_url` is
the trust domain's bundle endpoint.

Provide `jwks` for issuers the server cannot reach, such as a self-managed Kubernetes cluster.
Inline keys are never refreshed. When the issuer rotates its keys, update the provider.

Unless keys are provided inline, the server fetches them and rejects the request if that fails,
or if the URL resolves to a loopback or link-local address.

Requires the `ACCESS_MANAGEMENT` or `ACCESS_MANAGEMENT_CREATE` permission.

> Body parameter

```json
{
  "name": "github-actions",
  "type": "OIDC",
  "issuer": "https://token.actions.githubusercontent.com",
  "audience": "https://dependency-track.example.com",
  "jwks_url": "https://example.org/keys",
  "jwks": {},
  "session_lifetime_seconds": 3600
}
```

<h3 id="create-a-workload-identity-provider-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|true|none|
|» name|body|string|true|The name of the workload identity provider.|
|» type|body|string|true|The type of issuer the provider trusts.<br><br>* `OIDC`: an OpenID Connect issuer. Tokens must carry an `iss` claim equal to the provider's issuer.<br>* `SPIFFE`: a SPIFFE trust domain. The `iss` claim is ignored, and `sub` must be a SPIFFE ID of that trust domain.|
|» issuer|body|string|true|The expected `iss` claim for `OIDC` providers, or the SPIFFE trust domain for `SPIFFE` providers, such as `example.org`.|
|» audience|body|string|true|The value that the token's `aud` claim must contain.|
|» jwks_url|body|string|false|The URL to fetch the signing keys from. Must be `https`.|
|» jwks|body|object|false|An RFC 7517 JSON Web Key Set holding the issuer's public signing keys.|
|» session_lifetime_seconds|body|integer(int32)|false|The lifetime of sessions created through this provider, unless a binding sets its own.|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» type|OIDC|
|» type|SPIFFE|

> Example responses

> 400 Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string",
  "errors": [
    {
      "path": "string",
      "value": "string",
      "message": "string"
    }
  ]
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 409 Response

```json
{
  "type": "about:blank",
  "status": 409,
  "title": "Conflict",
  "detail": "The resource already exists."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="create-a-workload-identity-provider-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Workload identity provider created|None|
|400|Bad Request|Bad Request|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|409|Conflict|Forbidden|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="create-a-workload-identity-provider-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anyOf*|object|false|none|none|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|
|errors|[object]|true|none|none|
|» path|string|false|none|Path to the invalid field in the request|
|» value|string|false|none|The invalid value|
|» message|string|true|none|Message explaining the error|
|*anyOf*|object|false|none|An RFC 9457 problem object.|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **409**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|201|Location|string|uri|URL of the created workload identity provider|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Get a workload identity provider

<a id="opIdgetWorkloadIdentityProvider"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/workload-identity-providers/github-actions \
  -H 'Accept: application/json' \
  -H "X-Api-Key: ${API_KEY}"
```

`GET /workload-identity-providers/{name}`

Returns details about a workload identity provider.

Requires the `ACCESS_MANAGEMENT` or `ACCESS_MANAGEMENT_READ` permission.

<h3 id="get-a-workload-identity-provider-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|The name of the workload identity provider|

> Example responses

> 200 Response

```json
{
  "name": "github-actions",
  "type": "OIDC",
  "issuer": "https://token.actions.githubusercontent.com",
  "audience": "https://dependency-track.example.com",
  "jwks_url": "string",
  "jwks_key_ids": [
    "string"
  ],
  "session_lifetime_seconds": 3600,
  "created_at": 1752209050377
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="get-a-workload-identity-provider-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|The workload identity provider|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="get-a-workload-identity-provider-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|name|string|true|none|The name of the workload identity provider.|
|type|string|true|none|The type of issuer the provider trusts.<br><br>* `OIDC`: an OpenID Connect issuer. Tokens must carry an `iss` claim equal to the provider's issuer.<br>* `SPIFFE`: a SPIFFE trust domain. The `iss` claim is ignored, and `sub` must be a SPIFFE ID of that trust domain.|
|issuer|string|true|none|The expected `iss` claim for `OIDC` providers, or the SPIFFE trust domain for `SPIFFE` providers.|
|audience|string|true|none|The value that the token's `aud` claim must contain.|
|jwks_url|string|false|none|The URL the signing keys are fetched from. For `OIDC` providers, this is the `jwks_uri` resolved from the issuer's discovery document. Absent when the keys were provided inline.|
|jwks_key_ids|[string]|false|none|The key IDs of the inline key set. Absent when the keys are fetched from a URL.|
|session_lifetime_seconds|integer(int32)|true|none|The lifetime of sessions created through this provider, unless a binding sets its own.|
|created_at|integer(int64)|true|none|Epoch timestamp in milliseconds since January 1, 1970 UTC.|

#### Enumerated Values

|Property|Value|
|---|---|
|type|OIDC|
|type|SPIFFE|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Delete a workload identity provider

<a id="opIddeleteWorkloadIdentityProvider"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/workload-identity-providers/github-actions \
  -X DELETE \
  -H 'Accept: application/problem+json' \
  -H "X-Api-Key: ${API_KEY}"
```

`DELETE /workload-identity-providers/{name}`

Deletes a workload identity provider and cascade-deletes its bindings. Sessions already created stay valid until they expire.

Requires the `ACCESS_MANAGEMENT` or `ACCESS_MANAGEMENT_DELETE` permission.

<h3 id="delete-a-workload-identity-provider-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|The name of the workload identity provider|

> Example responses

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="delete-a-workload-identity-provider-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|Workload identity provider deleted|None|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="delete-a-workload-identity-provider-responseschema">Response Schema</h3>

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>

## Update a workload identity provider

<a id="opIdupdateWorkloadIdentityProvider"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/workload-identity-providers/github-actions \
  -X PATCH \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/problem+json' \
  -H "X-Api-Key: ${API_KEY}" \
  -d '{
    "issuer": "https://token.actions.githubusercontent.com",
    "audience": "https://dependency-track.example.com",
    "jwks_url": "https://example.org/keys",
    "jwks": {},
    "session_lifetime_seconds": 3600
  }'
```

`PATCH /workload-identity-providers/{name}`

Updates a workload identity provider.

Only the given fields are changed. The name and type of a provider cannot change.

Providing `jwks_url` switches the provider to that URL. Providing `jwks` switches it to inline keys.
Changing the `issuer` of an `OIDC` provider that fetches its keys from a URL re-reads the new issuer's
discovery document and replaces the stored `jwks_url`, unless `jwks_url` or `jwks` is given as well.
Bindings of a `SPIFFE` provider stop matching when its trust domain changes.
When the key source changes, the server fetches the new keys and rejects the request if that fails.

Requires the `ACCESS_MANAGEMENT` or `ACCESS_MANAGEMENT_UPDATE` permission.

> Body parameter

```json
{
  "issuer": "https://token.actions.githubusercontent.com",
  "audience": "https://dependency-track.example.com",
  "jwks_url": "https://example.org/keys",
  "jwks": {},
  "session_lifetime_seconds": 3600
}
```

<h3 id="update-a-workload-identity-provider-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|The name of the workload identity provider|
|body|body|object|true|none|
|» issuer|body|string|false|The expected `iss` claim for `OIDC` providers, or the SPIFFE trust domain for `SPIFFE` providers, such as `example.org`.|
|» audience|body|string|false|The value that the token's `aud` claim must contain.|
|» jwks_url|body|string|false|The URL to fetch the signing keys from. Must be `https`.|
|» jwks|body|object|false|An RFC 7517 JSON Web Key Set holding the issuer's public signing keys.|
|» session_lifetime_seconds|body|integer(int32)|false|The lifetime of sessions created through this provider, unless a binding sets its own.|

> Example responses

> 400 Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string",
  "errors": [
    {
      "path": "string",
      "value": "string",
      "message": "string"
    }
  ]
}
```

> 401 Response

```json
{
  "type": "about:blank",
  "status": 401,
  "title": "Unauthorized",
  "detail": "Not authorized to access the requested resource."
}
```

> 403 Response

```json
{
  "type": "about:blank",
  "status": 403,
  "title": "Forbidden",
  "detail": "Not permitted to access the requested resource."
}
```

> 404 Response

```json
{
  "type": "about:blank",
  "status": 404,
  "title": "Not Found",
  "detail": "The requested resource could not be found."
}
```

> default Response

```json
{
  "type": "about:blank",
  "status": 500,
  "title": "string",
  "detail": "string",
  "instance": "string"
}
```

<h3 id="update-a-workload-identity-provider-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|Workload identity provider updated|None|
|400|Bad Request|Bad Request|Inline|
|401|Unauthorized|Unauthorized|Inline|
|403|Forbidden|Forbidden|Inline|
|404|Not Found|Not found|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="update-a-workload-identity-provider-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anyOf*|object|false|none|none|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|
|errors|[object]|true|none|none|
|» path|string|false|none|Path to the invalid field in the request|
|» value|string|false|none|The invalid value|
|» message|string|true|none|Message explaining the error|
|*anyOf*|object|false|none|An RFC 9457 problem object.|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string(uri-reference)|true|none|A URI reference that identifies the problem type|
|status|integer(int32)|false|none|HTTP status code generated by the origin server for this occurrence of the problem|
|title|string|true|none|Short, human-readable summary of the problem type|
|detail|string|true|none|Human-readable explanation specific to this occurrence of the problem|
|instance|string(uri-reference)|false|none|Reference URI that identifies the specific occurrence of the problem|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
apiKeyAuth, bearerAuth
</aside>
