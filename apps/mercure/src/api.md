<h1 id="the-mercure-protocol">The Mercure protocol v1.0.0</h1>

> Scroll down for code samples, example requests and responses. Select a language for code samples from the tabs above or the mobile navigation menu.

[Mercure](https://mercure.rocks) is a protocol allowing to push data updates to web browsers and other HTTP clients in a convenient, fast, reliable and battery-efficient way.

Email: <a href="mailto:contact@mercure.rocks">Kévin Dunglas</a> 
Web: <a href="https://mercure.rocks">Kévin Dunglas</a> 
License: <a href="https://github.com/dunglas/mercure/blob/master/LICENSE">GNU Affero General Public License v3.0 or later</a>

<a href="https://mercure.rocks/spec">The Mercure protocol specification</a>

# Authentication

- HTTP Authentication, scheme: bearer RFC 9068 JWT access token (`typ: at+jwt`) carrying an `authorization_details` claim (RFC 9396) of `type: mercure`, whose entries grant the `publish` and/or `subscribe` actions on topic matchers. Preferred for server to server.

* API Key (Cookie)
    - Parameter Name: **mercure_access_token**, in: cookie. Same access token carried in a cookie (a Mercure extension to RFC 6750). Preferred for web browsers; the cookie name may change depending on the configuration.

<h1 id="the-mercure-protocol-default">Default</h1>

## Subscribe to updates

> Code samples

```bash
curl http://localhost:80/.well-known/mercure \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /.well-known/mercure`

<a href="https://mercure.rocks/spec#subscription">Subscription specification</a>

<h3 id="subscribe-to-updates-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|match|query|[string]|false|Exact topic matcher (the default matcher type). Repeatable. Case-sensitive. At least one matcher parameter is required.|
|match_urlpattern|query|[string]|false|URL Pattern topic matcher (WHATWG URL Pattern). Repeatable.|
|last_event_id|query|string|false|The last received event id, to retrieve missed events.|
|Last-Event-ID|header|string|false|The last received event id, to retrieve missed events, takes precedence over the query parameter.|

<h3 id="subscribe-to-updates-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Event stream opened.|None|
|400|Bad Request|Missing or invalid topic matcher parameter.|None|
|401|Unauthorized|Missing or invalid access token. Carries a `WWW-Authenticate: Bearer` challenge (with `error="invalid_token"` when a token was presented but failed validation) and, per RFC 9728, a `resource_metadata` parameter pointing to the protected resource metadata document.|None|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|200|Mercure-Last-Event-ID|string||The id of the event preceding the first one sent, or the reserved value earliest when there is none. Set whenever the request carried a resumption cursor; compare it with the requested id to detect data loss.|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
Bearer, Cookie
</aside>

## Publish an update

> Code samples

```bash
curl http://localhost:80/.well-known/mercure \
  -X POST \
  -H 'Content-Type: application/x-www-form-urlencoded' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d 'topic=string&data=string&private=true&id=string&type=string&retry=0'
```

`POST /.well-known/mercure`

<a href="https://mercure.rocks/spec#publication">Publishing specification</a>

> Body parameter

```yaml
topic: string
data: string
private: true
id: string
type: string
retry: 0
```

<h3 id="publish-an-update-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» topic|body|string|true|The IRI of the updated topic. Exactly one topic field is allowed.|
|» data|body|string|true|The content of the new version of this topic.|
|» private|body|boolean|false|To mark an update as private. If not provided, this update will be public.|
|» id|body|string|false|The topic's revision identifier: it will be used as the SSE's `id` property.|
|» type|body|string|false|The SSE's `event` property (a specific event type).|
|» retry|body|integer|false|The SSE's `retry` property (the reconnection time).|

<h3 id="publish-an-update-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|The id of this update|None|
|400|Bad Request|Invalid request|None|
|401|Unauthorized|Missing or invalid access token. Carries a `WWW-Authenticate: Bearer` challenge (with `error="invalid_token"` when a token was presented but failed validation) and, per RFC 9728, a `resource_metadata` parameter pointing to the protected resource metadata document.|None|
|403|Forbidden|The access token is valid but does not grant the requested action on the topic. Carries a `WWW-Authenticate: Bearer` challenge with `error="insufficient_scope"` (RFC 6750).|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
Bearer, Cookie
</aside>

## OAuth 2.0 protected resource metadata

> Code samples

```bash
curl http://localhost:80/.well-known/oauth-protected-resource/.well-known/mercure \
  -H 'Accept: application/json'
```

`GET /.well-known/oauth-protected-resource/.well-known/mercure`

RFC 9728 protected resource metadata for the hub, advertising its resource identifier, accepted bearer methods, and (when configured) authorization servers.

<a href="https://mercure.rocks/spec#protected-resource-metadata">Protected resource metadata</a>

> Example responses

> 200 Response

```json
{
  "resource": "https://example.com/.well-known/mercure",
  "bearer_methods_supported": [
    "header"
  ],
  "authorization_servers": [
    "string"
  ],
  "authorization_details_types_supported": [
    "https://mercure.rocks/authorization-detail"
  ],
  "mercure_cookie": "__Secure-mercure_access_token",
  "mercure_subscriptions": true
}
```

<h3 id="oauth-20-protected-resource-metadata-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|The protected resource metadata document|[ProtectedResourceMetadata](#schemaprotectedresourcemetadata)|

<aside class="success">
This operation does not require authentication
</aside>

## Active subscriptions

> Code samples

```bash
curl http://localhost:80/.well-known/mercure/subscriptions \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /.well-known/mercure/subscriptions`

<a href="https://mercure.rocks/spec#subscription-api">Subscription API</a>

> Example responses

> 200 Response

```json
{
  "id": "/.well-known/mercure/subscriptions",
  "type": "subscriptions",
  "last_event_id": "urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb",
  "subscriptions": [
    {
      "id": "/.well-known/mercure/subscriptions",
      "type": "subscription",
      "match": "https://example.com/:selector",
      "match_type": "urlpattern",
      "subscriber": "urn:uuid:bb3de268-05b0-4c65-b44e-8f9acefc29d6",
      "active": true,
      "payload": {},
      "last_event_id": "urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb"
    }
  ]
}
```

<h3 id="active-subscriptions-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|The list of active subscriptions|[Subscriptions](#schemasubscriptions)|
|401|Unauthorized|Missing or invalid access token. Carries a `WWW-Authenticate: Bearer` challenge (with `error="invalid_token"` when a token was presented but failed validation) and, per RFC 9728, a `resource_metadata` parameter pointing to the protected resource metadata document.|None|
|403|Forbidden|The access token is valid but does not grant the requested action on the topic. Carries a `WWW-Authenticate: Bearer` challenge with `error="insufficient_scope"` (RFC 6750).|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
Bearer, Cookie
</aside>

## Active subscriptions for the given topic matcher

> Code samples

```bash
curl http://localhost:80/.well-known/mercure/subscriptions/string/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /.well-known/mercure/subscriptions/{match_type}/{match}`

<a href="https://mercure.rocks/spec#subscription-api">Subscription API</a>

<h3 id="active-subscriptions-for-the-given-topic-matcher-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|match_type|path|string|true|The matcher type (e.g. exact, urlpattern).|
|match|path|string|true|The percent-encoded topic matcher.|

> Example responses

> 200 Response

```json
{
  "id": "/.well-known/mercure/subscriptions",
  "type": "subscriptions",
  "last_event_id": "urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb",
  "subscriptions": [
    {
      "id": "/.well-known/mercure/subscriptions",
      "type": "subscription",
      "match": "https://example.com/:selector",
      "match_type": "urlpattern",
      "subscriber": "urn:uuid:bb3de268-05b0-4c65-b44e-8f9acefc29d6",
      "active": true,
      "payload": {},
      "last_event_id": "urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb"
    }
  ]
}
```

<h3 id="active-subscriptions-for-the-given-topic-matcher-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|The list of active subscriptions|[Subscriptions](#schemasubscriptions)|
|401|Unauthorized|Missing or invalid access token. Carries a `WWW-Authenticate: Bearer` challenge (with `error="invalid_token"` when a token was presented but failed validation) and, per RFC 9728, a `resource_metadata` parameter pointing to the protected resource metadata document.|None|
|403|Forbidden|The access token is valid but does not grant the requested action on the topic. Carries a `WWW-Authenticate: Bearer` challenge with `error="insufficient_scope"` (RFC 6750).|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
Bearer, Cookie
</aside>

## Active subscription for the given matcher and subscriber

> Code samples

```bash
curl http://localhost:80/.well-known/mercure/subscriptions/string/string/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /.well-known/mercure/subscriptions/{match_type}/{match}/{subscriber}`

<a href="https://mercure.rocks/spec#active-subscriptions">Subscription API</a>

<h3 id="active-subscription-for-the-given-matcher-and-subscriber-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|match_type|path|string|true|The matcher type (e.g. exact, urlpattern).|
|match|path|string|true|The percent-encoded topic matcher.|
|subscriber|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "id": "/.well-known/mercure/subscriptions",
  "type": "subscriptions",
  "last_event_id": "urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb",
  "subscriptions": [
    {
      "id": "/.well-known/mercure/subscriptions",
      "type": "subscription",
      "match": "https://example.com/:selector",
      "match_type": "urlpattern",
      "subscriber": "urn:uuid:bb3de268-05b0-4c65-b44e-8f9acefc29d6",
      "active": true,
      "payload": {},
      "last_event_id": "urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb"
    }
  ]
}
```

<h3 id="active-subscription-for-the-given-matcher-and-subscriber-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|The list of active subscriptions|[Subscriptions](#schemasubscriptions)|
|401|Unauthorized|Missing or invalid access token. Carries a `WWW-Authenticate: Bearer` challenge (with `error="invalid_token"` when a token was presented but failed validation) and, per RFC 9728, a `resource_metadata` parameter pointing to the protected resource metadata document.|None|
|403|Forbidden|The access token is valid but does not grant the requested action on the topic. Carries a `WWW-Authenticate: Bearer` challenge with `error="insufficient_scope"` (RFC 6750).|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
Bearer, Cookie
</aside>

# Schemas

<h2 id="tocS_Subscriptions">Subscriptions</h2>
<!-- backwards compatibility -->
<a id="schemasubscriptions"></a>
<a id="schema_Subscriptions"></a>
<a id="tocSsubscriptions"></a>
<a id="tocssubscriptions"></a>

```json
{
  "id": "/.well-known/mercure/subscriptions",
  "type": "subscriptions",
  "last_event_id": "urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb",
  "subscriptions": [
    {
      "id": "/.well-known/mercure/subscriptions",
      "type": "subscription",
      "match": "https://example.com/:selector",
      "match_type": "urlpattern",
      "subscriber": "urn:uuid:bb3de268-05b0-4c65-b44e-8f9acefc29d6",
      "active": true,
      "payload": {},
      "last_event_id": "urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb"
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string(iri-reference)|true|none|none|
|type|string|true|none|none|
|last_event_id|string|true|none|none|
|subscriptions|[[Subscription](#schemasubscription)]|true|none|none|

<h2 id="tocS_Subscription">Subscription</h2>
<!-- backwards compatibility -->
<a id="schemasubscription"></a>
<a id="schema_Subscription"></a>
<a id="tocSsubscription"></a>
<a id="tocssubscription"></a>

```json
{
  "id": "/.well-known/mercure/subscriptions",
  "type": "subscription",
  "match": "https://example.com/:selector",
  "match_type": "urlpattern",
  "subscriber": "urn:uuid:bb3de268-05b0-4c65-b44e-8f9acefc29d6",
  "active": true,
  "payload": {},
  "last_event_id": "urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string(iri-reference)|true|none|none|
|type|string|true|none|none|
|match|string|true|none|none|
|match_type|string|true|none|none|
|subscriber|string|true|none|none|
|active|boolean|true|none|none|
|payload|object|false|none|none|
|last_event_id|string|false|none|none|

<h2 id="tocS_ProtectedResourceMetadata">ProtectedResourceMetadata</h2>
<!-- backwards compatibility -->
<a id="schemaprotectedresourcemetadata"></a>
<a id="schema_ProtectedResourceMetadata"></a>
<a id="tocSprotectedresourcemetadata"></a>
<a id="tocsprotectedresourcemetadata"></a>

```json
{
  "resource": "https://example.com/.well-known/mercure",
  "bearer_methods_supported": [
    "header"
  ],
  "authorization_servers": [
    "string"
  ],
  "authorization_details_types_supported": [
    "https://mercure.rocks/authorization-detail"
  ],
  "mercure_cookie": "__Secure-mercure_access_token",
  "mercure_subscriptions": true
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|resource|string(uri)|true|none|none|
|bearer_methods_supported|[string]|false|none|none|
|authorization_servers|[string]|false|none|none|
|authorization_details_types_supported|[string]|false|none|none|
|mercure_cookie|string|false|none|none|
|mercure_subscriptions|boolean|false|none|none|
