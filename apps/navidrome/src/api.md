<h1 id="navidrome-api">Navidrome API v1.0.0</h1>

> Scroll down for code samples, example requests and responses. Select a language for code samples from the tabs above or the mobile navigation menu.

Navidrome API v1. Spec-first, additive within v1. Clients discover implemented
capability modules through `GET /capabilities` and never sniff versions.

Enums are open: new values may be added to any enum within v1. Clients must
accept values they do not recognise instead of failing.

Every operation declares `x-stability-level`: `alpha` operations may change or
disappear without notice, `beta` and `stable` operations only change additively.
A level is only ever raised, never lowered.

`HEAD` is accepted wherever `GET` is. A `405` response lists the allowed methods
in its `Allow` header.

Operations that need a grant declare `security: [{bearerAuth: []}]` and the scope they need in
`x-scope` (OpenAPI 3.0 does not allow scopes on bearer schemes). Clients send the grant secret as
`Authorization: Bearer <secret>`. A revoked grant stops working within one minute at most.

Base URLs:

* <a href="https://raw.githubusercontent.com/api/v1">https://raw.githubusercontent.com/api/v1</a>

License: <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>

# Authentication

- HTTP Authentication, scheme: bearer Grant secret from a login method (`POST /auth/login`, `POST /auth/setup`). Opaque. The required scope is in each operation's `x-scope`.

<h1 id="navidrome-api-server">server</h1>

Server discovery and the published OpenAPI document.

## Describe the server

<a id="opIdgetServerInfo"></a>

> Code samples

```bash
curl http://localhost:4533/api/v1/server \
  -H 'Accept: application/json'
```

`GET /server`

Returns the public server description. No authentication required.
Capability modules are listed by `GET /capabilities`.


> Example responses

> 200 Response

```json
{
  "name": "string",
  "serverVersion": "string",
  "specVersion": "string",
  "setupRequired": true,
  "loginMethods": {
    "password": {}
  }
}
```

> 500 Response

```json
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "code": "validation",
  "referenceId": "string",
  "errors": [
    {
      "field": "string",
      "message": "string"
    }
  ]
}
```

<h3 id="describe-the-server-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Server description.|[ServerInfo](#schemaserverinfo)|
|500|Internal Server Error|Unexpected server failure. Details are in the server log.|[Problem](#schemaproblem)|

<aside class="success">
This operation does not require authentication
</aside>

## List implemented capability modules

<a id="opIdgetCapabilities"></a>

> Code samples

```bash
curl http://localhost:4533/api/v1/capabilities \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /capabilities`

The capability modules this server implements. Any valid grant may read it, whatever its scopes.

> Example responses

> 200 Response

```json
{
  "core": {
    "version": 0
  },
  "password": {
    "version": 0
  },
  "grants": {
    "version": 0
  }
}
```

> 401 Response

```json
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "code": "validation",
  "referenceId": "string",
  "errors": [
    {
      "field": "string",
      "message": "string"
    }
  ]
}
```

> 500 Response

```json
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "code": "validation",
  "referenceId": "string",
  "errors": [
    {
      "field": "string",
      "message": "string"
    }
  ]
}
```

<h3 id="list-implemented-capability-modules-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Implemented modules.|[Capabilities](#schemacapabilities)|
|401|Unauthorized|Missing, invalid, or expired credentials.|[Problem](#schemaproblem)|
|500|Internal Server Error|Unexpected server failure. Details are in the server log.|[Problem](#schemaproblem)|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|401|WWW-Authenticate|string||RFC 6750 Bearer challenge, for example `Bearer error="insufficient_scope", scope="read"`.|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Get the OpenAPI document (JSON)

<a id="opIdgetOpenAPISpecJSON"></a>

> Code samples

```bash
curl http://localhost:4533/api/v1/openapi.json \
  -H 'Accept: application/json'
```

`GET /openapi.json`

The bundled OpenAPI document of the running server version. Supports ETag revalidation.

> Example responses

> 200 Response

```json
{}
```

<h3 id="get-the-openapi-document-json-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|The OpenAPI document.|Inline|
|304|Not Modified|Not modified.|None|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|200|ETag|string||Entity tag for `If-None-Match` revalidation.|
|304|ETag|string||Entity tag for `If-None-Match` revalidation.|

<aside class="success">
This operation does not require authentication
</aside>

## Get the OpenAPI document (YAML)

<a id="opIdgetOpenAPISpecYAML"></a>

> Code samples

```bash
curl http://localhost:4533/api/v1/openapi.yaml
```

`GET /openapi.yaml`

The bundled OpenAPI document of the running server version. Supports ETag revalidation.

<h3 id="get-the-openapi-document-yaml-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|The OpenAPI document.|Inline|
|304|Not Modified|Not modified.|None|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|200|ETag|string||Entity tag for `If-None-Match` revalidation.|
|304|ETag|string||Entity tag for `If-None-Match` revalidation.|

<aside class="success">
This operation does not require authentication
</aside>

<h1 id="navidrome-api-auth">auth</h1>

Grants and login methods.

## List my grants

<a id="opIdlistGrants"></a>

> Code samples

```bash
curl http://localhost:4533/api/v1/auth/grants \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /auth/grants`

The caller's grants, most recently used first. Grants idle long enough to have expired are not listed.

<h3 id="list-my-grants-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|offset|query|integer|false|Zero-based index of the first item to return.|
|limit|query|integer|false|Maximum number of items to return.|

> Example responses

> 200 Response

```json
{
  "items": [
    {
      "id": "string",
      "name": "string",
      "client": "string",
      "clientVersion": "string",
      "scopes": [
        "all"
      ],
      "provider": "string",
      "createdAt": "1970-01-01T00:00:00Z",
      "lastUsedAt": "1970-01-01T00:00:00Z",
      "lastUsedIp": "string",
      "current": true
    }
  ],
  "total": 0,
  "offset": 0,
  "limit": 0
}
```

> 400 Response

```json
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "code": "validation",
  "referenceId": "string",
  "errors": [
    {
      "field": "string",
      "message": "string"
    }
  ]
}
```

> 401 Response

```json
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "code": "validation",
  "referenceId": "string",
  "errors": [
    {
      "field": "string",
      "message": "string"
    }
  ]
}
```

> 403 Response

```json
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "code": "validation",
  "referenceId": "string",
  "errors": [
    {
      "field": "string",
      "message": "string"
    }
  ]
}
```

> 500 Response

```json
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "code": "validation",
  "referenceId": "string",
  "errors": [
    {
      "field": "string",
      "message": "string"
    }
  ]
}
```

<h3 id="list-my-grants-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A page of grants.|[GrantList](#schemagrantlist)|
|400|Bad Request|The request is malformed or fails validation.|[Problem](#schemaproblem)|
|401|Unauthorized|Missing, invalid, or expired credentials.|[Problem](#schemaproblem)|
|403|Forbidden|The caller is authenticated but not allowed to do this.|[Problem](#schemaproblem)|
|500|Internal Server Error|Unexpected server failure. Details are in the server log.|[Problem](#schemaproblem)|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|401|WWW-Authenticate|string||RFC 6750 Bearer challenge, for example `Bearer error="insufficient_scope", scope="read"`.|
|403|WWW-Authenticate|string||RFC 6750 Bearer challenge, for example `Bearer error="insufficient_scope", scope="read"`.|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Revoke one of my grants

<a id="opIdrevokeGrant"></a>

> Code samples

```bash
curl http://localhost:4533/api/v1/auth/grants/string \
  -X DELETE \
  -H 'Accept: application/problem+json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /auth/grants/{id}`

Revokes the grant; requests with its secret fail from then on. Another user's grant id answers 404.

<h3 id="revoke-one-of-my-grants-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|string|true|Grant id.|

> Example responses

> 400 Response

```json
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "code": "validation",
  "referenceId": "string",
  "errors": [
    {
      "field": "string",
      "message": "string"
    }
  ]
}
```

> 401 Response

```json
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "code": "validation",
  "referenceId": "string",
  "errors": [
    {
      "field": "string",
      "message": "string"
    }
  ]
}
```

> 403 Response

```json
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "code": "validation",
  "referenceId": "string",
  "errors": [
    {
      "field": "string",
      "message": "string"
    }
  ]
}
```

> 404 Response

```json
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "code": "validation",
  "referenceId": "string",
  "errors": [
    {
      "field": "string",
      "message": "string"
    }
  ]
}
```

> 500 Response

```json
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "code": "validation",
  "referenceId": "string",
  "errors": [
    {
      "field": "string",
      "message": "string"
    }
  ]
}
```

<h3 id="revoke-one-of-my-grants-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|Revoked.|None|
|400|Bad Request|The request is malformed or fails validation.|[Problem](#schemaproblem)|
|401|Unauthorized|Missing, invalid, or expired credentials.|[Problem](#schemaproblem)|
|403|Forbidden|The caller is authenticated but not allowed to do this.|[Problem](#schemaproblem)|
|404|Not Found|No such resource or endpoint.|[Problem](#schemaproblem)|
|500|Internal Server Error|Unexpected server failure. Details are in the server log.|[Problem](#schemaproblem)|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|401|WWW-Authenticate|string||RFC 6750 Bearer challenge, for example `Bearer error="insufficient_scope", scope="read"`.|
|403|WWW-Authenticate|string||RFC 6750 Bearer challenge, for example `Bearer error="insufficient_scope", scope="read"`.|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Log out

<a id="opIdlogout"></a>

> Code samples

```bash
curl http://localhost:4533/api/v1/auth/logout \
  -X POST \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`POST /auth/logout`

Revokes the grant that made this request. Needs no scope, so any grant can end itself.

> Example responses

> 200 Response

```json
{
  "logoutUrl": "string"
}
```

> 401 Response

```json
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "code": "validation",
  "referenceId": "string",
  "errors": [
    {
      "field": "string",
      "message": "string"
    }
  ]
}
```

> 403 Response

```json
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "code": "validation",
  "referenceId": "string",
  "errors": [
    {
      "field": "string",
      "message": "string"
    }
  ]
}
```

> 500 Response

```json
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "code": "validation",
  "referenceId": "string",
  "errors": [
    {
      "field": "string",
      "message": "string"
    }
  ]
}
```

<h3 id="log-out-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Logged out.|[LogoutResponse](#schemalogoutresponse)|
|401|Unauthorized|Missing, invalid, or expired credentials.|[Problem](#schemaproblem)|
|403|Forbidden|The caller is authenticated but not allowed to do this.|[Problem](#schemaproblem)|
|500|Internal Server Error|Unexpected server failure. Details are in the server log.|[Problem](#schemaproblem)|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|401|WWW-Authenticate|string||RFC 6750 Bearer challenge, for example `Bearer error="insufficient_scope", scope="read"`.|
|403|WWW-Authenticate|string||RFC 6750 Bearer challenge, for example `Bearer error="insufficient_scope", scope="read"`.|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Log in with a password

<a id="opIdlogin"></a>

> Code samples

```bash
curl http://localhost:4533/api/v1/auth/login \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -d '{
    "username": "string",
    "password": "string",
    "client": "string",
    "clientVersion": "string",
    "name": "string",
    "scopes": [
      "string"
    ]
  }'
```

`POST /auth/login`

Checks the username and password and returns a new grant. Unknown user and wrong password fail the same way.

> Body parameter

```json
{
  "username": "string",
  "password": "string",
  "client": "string",
  "clientVersion": "string",
  "name": "string",
  "scopes": [
    "string"
  ]
}
```

<h3 id="log-in-with-a-password-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[CredentialsRequest](#schemacredentialsrequest)|true|The credentials and a description of the client.|
|» username|body|string|true|Login name.|
|» password|body|string|true|Password.|
|» client|body|string|true|Name of the client app.|
|» clientVersion|body|string|false|Version of the client app.|
|» name|body|string|false|Label for this grant. Defaults to `client`.|
|» scopes|body|[[ScopeRequest](#schemascoperequest)]|false|Scopes the grant may hold. Omit for `all`.|

> Example responses

> 200 Response

```json
{
  "secret": "string",
  "grant": {
    "id": "string",
    "name": "string",
    "client": "string",
    "clientVersion": "string",
    "scopes": [
      "all"
    ],
    "provider": "string",
    "createdAt": "1970-01-01T00:00:00Z",
    "lastUsedAt": "1970-01-01T00:00:00Z",
    "lastUsedIp": "string",
    "current": true
  },
  "user": {
    "id": "string",
    "userName": "string",
    "name": "string",
    "isAdmin": true,
    "passwordChangeable": true
  }
}
```

> 400 Response

```json
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "code": "validation",
  "referenceId": "string",
  "errors": [
    {
      "field": "string",
      "message": "string"
    }
  ]
}
```

> 401 Response

```json
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "code": "validation",
  "referenceId": "string",
  "errors": [
    {
      "field": "string",
      "message": "string"
    }
  ]
}
```

> 413 Response

```json
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "code": "validation",
  "referenceId": "string",
  "errors": [
    {
      "field": "string",
      "message": "string"
    }
  ]
}
```

> 429 Response

```json
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "code": "validation",
  "referenceId": "string",
  "errors": [
    {
      "field": "string",
      "message": "string"
    }
  ]
}
```

> 500 Response

```json
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "code": "validation",
  "referenceId": "string",
  "errors": [
    {
      "field": "string",
      "message": "string"
    }
  ]
}
```

<h3 id="log-in-with-a-password-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|The new grant.|[GrantCreated](#schemagrantcreated)|
|400|Bad Request|The request is malformed or fails validation.|[Problem](#schemaproblem)|
|401|Unauthorized|Missing, invalid, or expired credentials.|[Problem](#schemaproblem)|
|413|Payload Too Large|The request body is too large (`payload_too_large`).|[Problem](#schemaproblem)|
|429|Too Many Requests|Rate limited (`rate_limited`). Retry after the `Retry-After` seconds.|[Problem](#schemaproblem)|
|500|Internal Server Error|Unexpected server failure. Details are in the server log.|[Problem](#schemaproblem)|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|200|Cache-Control|string||Always `no-store`, because the response carries a secret.|
|401|WWW-Authenticate|string||RFC 6750 Bearer challenge, for example `Bearer error="insufficient_scope", scope="read"`.|
|429|Retry-After|integer||Seconds to wait before retrying.|

<aside class="success">
This operation does not require authentication
</aside>

## Create the first admin

<a id="opIdsetupFirstAdmin"></a>

> Code samples

```bash
curl http://localhost:4533/api/v1/auth/setup \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -d '{
    "username": "string",
    "password": "string",
    "client": "string",
    "clientVersion": "string",
    "name": "string",
    "scopes": [
      "string"
    ]
  }'
```

`POST /auth/setup`

Creates the first administrator while `setupRequired` is true and returns a grant for it. Answers 409 `setup_complete` once any user exists. A server with no setup step always answers 409.

> Body parameter

```json
{
  "username": "string",
  "password": "string",
  "client": "string",
  "clientVersion": "string",
  "name": "string",
  "scopes": [
    "string"
  ]
}
```

<h3 id="create-the-first-admin-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[CredentialsRequest](#schemacredentialsrequest)|true|The credentials and a description of the client.|
|» username|body|string|true|Login name.|
|» password|body|string|true|Password.|
|» client|body|string|true|Name of the client app.|
|» clientVersion|body|string|false|Version of the client app.|
|» name|body|string|false|Label for this grant. Defaults to `client`.|
|» scopes|body|[[ScopeRequest](#schemascoperequest)]|false|Scopes the grant may hold. Omit for `all`.|

> Example responses

> 201 Response

```json
{
  "secret": "string",
  "grant": {
    "id": "string",
    "name": "string",
    "client": "string",
    "clientVersion": "string",
    "scopes": [
      "all"
    ],
    "provider": "string",
    "createdAt": "1970-01-01T00:00:00Z",
    "lastUsedAt": "1970-01-01T00:00:00Z",
    "lastUsedIp": "string",
    "current": true
  },
  "user": {
    "id": "string",
    "userName": "string",
    "name": "string",
    "isAdmin": true,
    "passwordChangeable": true
  }
}
```

> 400 Response

```json
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "code": "validation",
  "referenceId": "string",
  "errors": [
    {
      "field": "string",
      "message": "string"
    }
  ]
}
```

> 409 Response

```json
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "code": "validation",
  "referenceId": "string",
  "errors": [
    {
      "field": "string",
      "message": "string"
    }
  ]
}
```

> 413 Response

```json
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "code": "validation",
  "referenceId": "string",
  "errors": [
    {
      "field": "string",
      "message": "string"
    }
  ]
}
```

> 429 Response

```json
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "code": "validation",
  "referenceId": "string",
  "errors": [
    {
      "field": "string",
      "message": "string"
    }
  ]
}
```

> 500 Response

```json
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "code": "validation",
  "referenceId": "string",
  "errors": [
    {
      "field": "string",
      "message": "string"
    }
  ]
}
```

<h3 id="create-the-first-admin-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|The admin was created.|[GrantCreated](#schemagrantcreated)|
|400|Bad Request|The request is malformed or fails validation.|[Problem](#schemaproblem)|
|409|Conflict|The request conflicts with the server's state, for example `setup_complete` or `password_managed_externally`.|[Problem](#schemaproblem)|
|413|Payload Too Large|The request body is too large (`payload_too_large`).|[Problem](#schemaproblem)|
|429|Too Many Requests|Rate limited (`rate_limited`). Retry after the `Retry-After` seconds.|[Problem](#schemaproblem)|
|500|Internal Server Error|Unexpected server failure. Details are in the server log.|[Problem](#schemaproblem)|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|201|Cache-Control|string||Always `no-store`, because the response carries a secret.|
|429|Retry-After|integer||Seconds to wait before retrying.|

<aside class="success">
This operation does not require authentication
</aside>

## Change my password

<a id="opIdchangePassword"></a>

> Code samples

```bash
curl http://localhost:4533/api/v1/auth/password \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/problem+json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "currentPassword": "string",
    "newPassword": "string",
    "revokeOtherGrants": true
  }'
```

`POST /auth/password`

Changes the caller's password. By default every other grant of the user is revoked; the calling grant survives. On Navidrome the change also ends the user's sessions on its other APIs, regardless of `revokeOtherGrants`, which only covers API v1 grants. Answers 409 `password_managed_externally` when the password is not stored by this server.

> Body parameter

```json
{
  "currentPassword": "string",
  "newPassword": "string",
  "revokeOtherGrants": true
}
```

<h3 id="change-my-password-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[PasswordChangeRequest](#schemapasswordchangerequest)|true|The current and the new password.|
|» currentPassword|body|string|true|The current password.|
|» newPassword|body|string|true|The new password.|
|» revokeOtherGrants|body|boolean|false|Revoke every other grant of the user. The calling grant always survives. Default true.|

> Example responses

> 400 Response

```json
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "code": "validation",
  "referenceId": "string",
  "errors": [
    {
      "field": "string",
      "message": "string"
    }
  ]
}
```

> 401 Response

```json
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "code": "validation",
  "referenceId": "string",
  "errors": [
    {
      "field": "string",
      "message": "string"
    }
  ]
}
```

> 403 Response

```json
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "code": "validation",
  "referenceId": "string",
  "errors": [
    {
      "field": "string",
      "message": "string"
    }
  ]
}
```

> 409 Response

```json
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "code": "validation",
  "referenceId": "string",
  "errors": [
    {
      "field": "string",
      "message": "string"
    }
  ]
}
```

> 413 Response

```json
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "code": "validation",
  "referenceId": "string",
  "errors": [
    {
      "field": "string",
      "message": "string"
    }
  ]
}
```

> 429 Response

```json
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "code": "validation",
  "referenceId": "string",
  "errors": [
    {
      "field": "string",
      "message": "string"
    }
  ]
}
```

> 500 Response

```json
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "code": "validation",
  "referenceId": "string",
  "errors": [
    {
      "field": "string",
      "message": "string"
    }
  ]
}
```

<h3 id="change-my-password-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|Password changed.|None|
|400|Bad Request|The request is malformed or fails validation.|[Problem](#schemaproblem)|
|401|Unauthorized|Missing, invalid, or expired credentials.|[Problem](#schemaproblem)|
|403|Forbidden|The caller is authenticated but not allowed to do this.|[Problem](#schemaproblem)|
|409|Conflict|The request conflicts with the server's state, for example `setup_complete` or `password_managed_externally`.|[Problem](#schemaproblem)|
|413|Payload Too Large|The request body is too large (`payload_too_large`).|[Problem](#schemaproblem)|
|429|Too Many Requests|Rate limited (`rate_limited`). Retry after the `Retry-After` seconds.|[Problem](#schemaproblem)|
|500|Internal Server Error|Unexpected server failure. Details are in the server log.|[Problem](#schemaproblem)|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|401|WWW-Authenticate|string||RFC 6750 Bearer challenge, for example `Bearer error="insufficient_scope", scope="read"`.|
|403|WWW-Authenticate|string||RFC 6750 Bearer challenge, for example `Bearer error="insufficient_scope", scope="read"`.|
|429|Retry-After|integer||Seconds to wait before retrying.|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

# Schemas

<h2 id="tocS_ServerInfo">ServerInfo</h2>
<!-- backwards compatibility -->
<a id="schemaserverinfo"></a>
<a id="schema_ServerInfo"></a>
<a id="tocSserverinfo"></a>
<a id="tocsserverinfo"></a>

```json
{
  "name": "string",
  "serverVersion": "string",
  "specVersion": "string",
  "setupRequired": true,
  "loginMethods": {
    "password": {}
  }
}
```

Public server description. Everything an add-server screen needs before login.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|name|string|true|none|Human-readable server product name.|
|serverVersion|string|true|none|Version of the running server build.|
|specVersion|string|true|none|Version of the OpenAPI document this server implements.|
|setupRequired|boolean|true|none|True until the first admin user has been created.|
|loginMethods|[LoginMethods](#schemaloginmethods)|true|none|Login methods this server accepts, keyed by method. A missing key means the method is not offered.<br>Keys are optional on purpose: discovery is read by clients of any version against servers of any<br>version, so new methods are added as new optional keys. Clients ignore keys they do not know.<br>|

<h2 id="tocS_LoginMethods">LoginMethods</h2>
<!-- backwards compatibility -->
<a id="schemaloginmethods"></a>
<a id="schema_LoginMethods"></a>
<a id="tocSloginmethods"></a>
<a id="tocsloginmethods"></a>

```json
{
  "password": {}
}
```

Login methods this server accepts, keyed by method. A missing key means the method is not offered.
Keys are optional on purpose: discovery is read by clients of any version against servers of any
version, so new methods are added as new optional keys. Clients ignore keys they do not know.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|password|[PasswordLoginMethod](#schemapasswordloginmethod)|false|none|Username and password login (`POST /auth/login`). No settings yet.|

<h2 id="tocS_PasswordLoginMethod">PasswordLoginMethod</h2>
<!-- backwards compatibility -->
<a id="schemapasswordloginmethod"></a>
<a id="schema_PasswordLoginMethod"></a>
<a id="tocSpasswordloginmethod"></a>
<a id="tocspasswordloginmethod"></a>

```json
{}
```

Username and password login (`POST /auth/login`). No settings yet.

<h2 id="tocS_Problem">Problem</h2>
<!-- backwards compatibility -->
<a id="schemaproblem"></a>
<a id="schema_Problem"></a>
<a id="tocSproblem"></a>
<a id="tocsproblem"></a>

```json
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "code": "validation",
  "referenceId": "string",
  "errors": [
    {
      "field": "string",
      "message": "string"
    }
  ]
}
```

RFC 9457 problem details, returned for every 4xx and 5xx response.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|false|none|URI reference identifying the problem type. Omitted while the problem carries no semantics<br>beyond its HTTP status code, which RFC 9457 defines as `about:blank`. Problems with their<br>own semantics get their own URI; switch on `code` instead.<br>|
|title|string|true|none|Short human-readable summary, the same for all occurrences of this problem type.|
|status|integer|true|none|HTTP status code of this response.|
|detail|string|false|none|Human-readable explanation specific to this occurrence. Omitted unless the server marked the text as safe to show clients.|
|code|string|true|none|Machine-readable error code, and the value clients switch on. New codes may be added.|
|referenceId|string|false|none|Present on internal errors. Quote it when reporting a problem; it tags the server's log lines for this request.|
|errors|[[ValidationError](#schemavalidationerror)]|false|none|Per-field failures. Present only when `code` is `validation`.|

#### Enumerated Values

|Property|Value|
|---|---|
|code|validation|
|code|unauthorized|
|code|forbidden|
|code|insufficient_scope|
|code|not_found|
|code|method_not_allowed|
|code|setup_complete|
|code|password_managed_externally|
|code|payload_too_large|
|code|rate_limited|
|code|unavailable|
|code|internal|

<h2 id="tocS_ValidationError">ValidationError</h2>
<!-- backwards compatibility -->
<a id="schemavalidationerror"></a>
<a id="schema_ValidationError"></a>
<a id="tocSvalidationerror"></a>
<a id="tocsvalidationerror"></a>

```json
{
  "field": "string",
  "message": "string"
}
```

One field-level validation failure.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|field|string|true|none|Name of the offending query parameter, path parameter, or body field (dotted for nested).|
|message|string|true|none|Why the value was rejected.|

<h2 id="tocS_Capabilities">Capabilities</h2>
<!-- backwards compatibility -->
<a id="schemacapabilities"></a>
<a id="schema_Capabilities"></a>
<a id="tocScapabilities"></a>
<a id="tocscapabilities"></a>

```json
{
  "core": {
    "version": 0
  },
  "password": {
    "version": 0
  },
  "grants": {
    "version": 0
  }
}
```

Capability modules this server implements, keyed by module. Keys are optional; a missing key means the
module is not implemented. New modules are added as new optional keys. These are server facts, not what
the calling grant may use.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|core|[CoreCapability](#schemacorecapability)|false|none|The mandatory core module.|
|password|[PasswordCapability](#schemapasswordcapability)|false|none|The password login module (login, first-admin setup, password change).|
|grants|[GrantsCapability](#schemagrantscapability)|false|none|The grants module (listing and revoking the user's own grants). Logout stays in core and needs no scope.|

<h2 id="tocS_CoreCapability">CoreCapability</h2>
<!-- backwards compatibility -->
<a id="schemacorecapability"></a>
<a id="schema_CoreCapability"></a>
<a id="tocScorecapability"></a>
<a id="tocscorecapability"></a>

```json
{
  "version": 0
}
```

The mandatory core module.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|version|integer|true|none|Module version. Bumped only on semantic change.|

<h2 id="tocS_PasswordCapability">PasswordCapability</h2>
<!-- backwards compatibility -->
<a id="schemapasswordcapability"></a>
<a id="schema_PasswordCapability"></a>
<a id="tocSpasswordcapability"></a>
<a id="tocspasswordcapability"></a>

```json
{
  "version": 0
}
```

The password login module (login, first-admin setup, password change).

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|version|integer|true|none|Module version. Bumped only on semantic change.|

<h2 id="tocS_GrantsCapability">GrantsCapability</h2>
<!-- backwards compatibility -->
<a id="schemagrantscapability"></a>
<a id="schema_GrantsCapability"></a>
<a id="tocSgrantscapability"></a>
<a id="tocsgrantscapability"></a>

```json
{
  "version": 0
}
```

The grants module (listing and revoking the user's own grants). Logout stays in core and needs no scope.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|version|integer|true|none|Module version. Bumped only on semantic change.|

<h2 id="tocS_GrantList">GrantList</h2>
<!-- backwards compatibility -->
<a id="schemagrantlist"></a>
<a id="schema_GrantList"></a>
<a id="tocSgrantlist"></a>
<a id="tocsgrantlist"></a>

```json
{
  "items": [
    {
      "id": "string",
      "name": "string",
      "client": "string",
      "clientVersion": "string",
      "scopes": [
        "all"
      ],
      "provider": "string",
      "createdAt": "1970-01-01T00:00:00Z",
      "lastUsedAt": "1970-01-01T00:00:00Z",
      "lastUsedIp": "string",
      "current": true
    }
  ],
  "total": 0,
  "offset": 0,
  "limit": 0
}
```

A page of the caller's grants.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|items|[[Grant](#schemagrant)]|true|none|Grants on this page, by last use, most recent first; never-used grants last.|
|total|integer|true|none|Total number of grants.|
|offset|integer|true|none|Zero-based index of the first returned item.|
|limit|integer|true|none|Maximum number of items in this page.|

<h2 id="tocS_LogoutResponse">LogoutResponse</h2>
<!-- backwards compatibility -->
<a id="schemalogoutresponse"></a>
<a id="schema_LogoutResponse"></a>
<a id="tocSlogoutresponse"></a>
<a id="tocslogoutresponse"></a>

```json
{
  "logoutUrl": "string"
}
```

Result of a logout.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|logoutUrl|string \| null|true|none|Where to send the browser to finish logging out of an external provider. Null when there is nothing more to do.|

<h2 id="tocS_CredentialsRequest">CredentialsRequest</h2>
<!-- backwards compatibility -->
<a id="schemacredentialsrequest"></a>
<a id="schema_CredentialsRequest"></a>
<a id="tocScredentialsrequest"></a>
<a id="tocscredentialsrequest"></a>

```json
{
  "username": "string",
  "password": "string",
  "client": "string",
  "clientVersion": "string",
  "name": "string",
  "scopes": [
    "string"
  ]
}
```

Username, password and client description for a login or first-admin setup.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|username|string|true|none|Login name.|
|password|string|true|none|Password.|
|client|string|true|none|Name of the client app.|
|clientVersion|string|false|none|Version of the client app.|
|name|string|false|none|Label for this grant. Defaults to `client`.|
|scopes|[[ScopeRequest](#schemascoperequest)]|false|none|Scopes the grant may hold. Omit for `all`.|

<h2 id="tocS_GrantCreated">GrantCreated</h2>
<!-- backwards compatibility -->
<a id="schemagrantcreated"></a>
<a id="schema_GrantCreated"></a>
<a id="tocSgrantcreated"></a>
<a id="tocsgrantcreated"></a>

```json
{
  "secret": "string",
  "grant": {
    "id": "string",
    "name": "string",
    "client": "string",
    "clientVersion": "string",
    "scopes": [
      "all"
    ],
    "provider": "string",
    "createdAt": "1970-01-01T00:00:00Z",
    "lastUsedAt": "1970-01-01T00:00:00Z",
    "lastUsedIp": "string",
    "current": true
  },
  "user": {
    "id": "string",
    "userName": "string",
    "name": "string",
    "isAdmin": true,
    "passwordChangeable": true
  }
}
```

Returned by every login method. The secret is shown only here; store it and never parse it.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|secret|string|true|none|Opaque grant secret. Send it as `Authorization: Bearer <secret>`.|
|grant|object|true|none|The new grant.|
|user|object|true|none|The user the grant belongs to.|

<h2 id="tocS_PasswordChangeRequest">PasswordChangeRequest</h2>
<!-- backwards compatibility -->
<a id="schemapasswordchangerequest"></a>
<a id="schema_PasswordChangeRequest"></a>
<a id="tocSpasswordchangerequest"></a>
<a id="tocspasswordchangerequest"></a>

```json
{
  "currentPassword": "string",
  "newPassword": "string",
  "revokeOtherGrants": true
}
```

Change the caller's own password.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|currentPassword|string|true|none|The current password.|
|newPassword|string|true|none|The new password.|
|revokeOtherGrants|boolean|false|none|Revoke every other grant of the user. The calling grant always survives. Default true.|

<h2 id="tocS_Grant">Grant</h2>
<!-- backwards compatibility -->
<a id="schemagrant"></a>
<a id="schema_Grant"></a>
<a id="tocSgrant"></a>
<a id="tocsgrant"></a>

```json
{
  "id": "string",
  "name": "string",
  "client": "string",
  "clientVersion": "string",
  "scopes": [
    "all"
  ],
  "provider": "string",
  "createdAt": "1970-01-01T00:00:00Z",
  "lastUsedAt": "1970-01-01T00:00:00Z",
  "lastUsedIp": "string",
  "current": true
}
```

A long-lived grant held by one client of one user.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string|true|none|Grant id.|
|name|string|true|none|Label shown to the user.|
|client|string|true|none|Name of the client app that holds the grant.|
|clientVersion|string \| null|true|none|Version of the client app, when it sent one.|
|scopes|[[Scope](#schemascope)]|true|none|Scopes this grant carries.|
|provider|string|true|none|How the grant was created, for example `password` or `setup`. Free-form; new values may appear.|
|createdAt|string(date-time)|true|none|When the grant was created.|
|lastUsedAt|string(date-time) \| null|true|none|When the grant was last used, at a coarse granularity. Null until first use.|
|lastUsedIp|string \| null|true|none|Client IP of the last use. Null until first use.|
|current|boolean|true|none|True for the grant that made this request.|

#### Enumerated Values

|Property|Value|
|---|---|
|scopes|all|
|scopes|read|
|scopes|password|
|scopes|grants|

<h2 id="tocS_Scope">Scope</h2>
<!-- backwards compatibility -->
<a id="schemascope"></a>
<a id="schema_Scope"></a>
<a id="tocSscope"></a>
<a id="tocsscope"></a>

```json
"all"
```

A permission scope. Scopes mirror capability modules; `x:write` includes `x`. `all` appears only on
grants and means every scope the user is entitled to, now and in future releases. New scopes may be added.

<h2 id="tocS_ScopeRequest">ScopeRequest</h2>
<!-- backwards compatibility -->
<a id="schemascoperequest"></a>
<a id="schema_ScopeRequest"></a>
<a id="tocSscoperequest"></a>
<a id="tocsscoperequest"></a>

```json
"string"
```

A requested scope. Scopes the server does not know are dropped, not rejected, so newer clients keep working.

<h2 id="tocS_AuthUser">AuthUser</h2>
<!-- backwards compatibility -->
<a id="schemaauthuser"></a>
<a id="schema_AuthUser"></a>
<a id="tocSauthuser"></a>
<a id="tocsauthuser"></a>

```json
{
  "id": "string",
  "userName": "string",
  "name": "string",
  "isAdmin": true,
  "passwordChangeable": true
}
```

The user a grant belongs to.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string|true|none|User id.|
|userName|string|true|none|Login name.|
|name|string|true|none|Display name.|
|isAdmin|boolean|true|none|Whether the user is an administrator.|
|passwordChangeable|boolean|true|none|Whether `POST /auth/password` can change this user's password. Clients hide "change password" when false.|
