<h1 id="ory-oathkeeper-api">Ory Oathkeeper API</h1>

> Scroll down for code samples, example requests and responses. Select a language for code samples from the tabs above or the mobile navigation menu.

Documentation for all of Ory Oathkeeper's APIs.

Email: <a href="mailto:hi@ory.sh">hi@ory.sh</a> 
License: Apache 2.0

<h1 id="ory-oathkeeper-api-api">api</h1>

## Lists Cryptographic Keys

<a id="opIdgetWellKnownJSONWebKeys"></a>

> Code samples

```bash
curl http://localhost:4456/.well-known/jwks.json \
  -H 'Accept: application/json'
```

`GET /.well-known/jwks.json`

This endpoint returns cryptographic keys that are required to, for example, verify signatures of ID Tokens.

> Example responses

> 200 Response

```json
{
  "keys": [
    {
      "alg": "string",
      "crv": "string",
      "d": "string",
      "dp": "string",
      "dq": "string",
      "e": "string",
      "k": "string",
      "kid": "string",
      "kty": "string",
      "n": "string",
      "p": "string",
      "q": "string",
      "qi": "string",
      "use": "string",
      "x": "string",
      "x5c": [
        "string"
      ],
      "y": "string"
    }
  ]
}
```

> 500 Response

```json
{
  "code": 0,
  "details": [
    {
      "property1": null,
      "property2": null
    }
  ],
  "message": "string",
  "reason": "string",
  "request": "string",
  "status": "string"
}
```

<h3 id="lists-cryptographic-keys-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|jsonWebKeySet|[jsonWebKeySet](#schemajsonwebkeyset)|
|500|Internal Server Error|genericError|[genericError](#schemagenericerror)|

<aside class="success">
This operation does not require authentication
</aside>

## Access Control Decision API

<a id="opIddecisions"></a>

> Code samples

```bash
curl http://localhost:4456/decisions \
  -H 'Accept: application/json'
```

`GET /decisions`

> This endpoint works with all HTTP Methods (GET, POST, PUT, ...) and matches every path prefixed with /decisions.

This endpoint mirrors the proxy capability of ORY Oathkeeper's proxy functionality but instead of forwarding the
request to the upstream server, returns 200 (request should be allowed), 401 (unauthorized), or 403 (forbidden)
status codes. This endpoint can be used to integrate with other API Proxies like Ambassador, Kong, Envoy, and many more.

> Example responses

> 401 Response

```json
{
  "code": 0,
  "details": [
    {
      "property1": null,
      "property2": null
    }
  ],
  "message": "string",
  "reason": "string",
  "request": "string",
  "status": "string"
}
```

> 403 Response

```json
{
  "code": 0,
  "details": [
    {
      "property1": null,
      "property2": null
    }
  ],
  "message": "string",
  "reason": "string",
  "request": "string",
  "status": "string"
}
```

> 404 Response

```json
{
  "code": 0,
  "details": [
    {
      "property1": null,
      "property2": null
    }
  ],
  "message": "string",
  "reason": "string",
  "request": "string",
  "status": "string"
}
```

> 500 Response

```json
{
  "code": 0,
  "details": [
    {
      "property1": null,
      "property2": null
    }
  ],
  "message": "string",
  "reason": "string",
  "request": "string",
  "status": "string"
}
```

<h3 id="access-control-decision-api-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|An empty response|None|
|401|Unauthorized|genericError|[genericError](#schemagenericerror)|
|403|Forbidden|genericError|[genericError](#schemagenericerror)|
|404|Not Found|genericError|[genericError](#schemagenericerror)|
|500|Internal Server Error|genericError|[genericError](#schemagenericerror)|

<aside class="success">
This operation does not require authentication
</aside>

## List All Rules

<a id="opIdlistRules"></a>

> Code samples

```bash
curl http://localhost:4456/rules \
  -H 'Accept: application/json'
```

`GET /rules`

This method returns an array of all rules that are stored in the backend. This is useful if you want to get a full
view of what rules you have currently in place.

<h3 id="list-all-rules-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|limit|query|integer(int64)|false|The maximum amount of rules returned.|
|offset|query|integer(int64)|false|The offset from where to start looking.|

> Example responses

> 200 Response

```json
[
  {
    "authenticators": [
      {
        "config": null,
        "handler": "string"
      }
    ],
    "authorizer": {
      "config": null,
      "handler": "string"
    },
    "description": "string",
    "id": "string",
    "match": {
      "methods": [
        "string"
      ],
      "url": "string"
    },
    "mutators": [
      {
        "config": null,
        "handler": "string"
      }
    ],
    "upstream": {
      "preserve_host": true,
      "strip_path": "string",
      "url": "string"
    }
  }
]
```

> 500 Response

```json
{
  "code": 0,
  "details": [
    {
      "property1": null,
      "property2": null
    }
  ],
  "message": "string",
  "reason": "string",
  "request": "string",
  "status": "string"
}
```

<h3 id="list-all-rules-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A list of rules|Inline|
|500|Internal Server Error|genericError|[genericError](#schemagenericerror)|

<h3 id="list-all-rules-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[rule](#schemarule)]|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Retrieve a Rule

<a id="opIdgetRule"></a>

> Code samples

```bash
curl http://localhost:4456/rules/string \
  -H 'Accept: application/json'
```

`GET /rules/{id}`

Use this method to retrieve a rule from the storage. If it does not exist you will receive a 404 error.

<h3 id="retrieve-a-rule-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "authenticators": [
    {
      "config": null,
      "handler": "string"
    }
  ],
  "authorizer": {
    "config": null,
    "handler": "string"
  },
  "description": "string",
  "id": "string",
  "match": {
    "methods": [
      "string"
    ],
    "url": "string"
  },
  "mutators": [
    {
      "config": null,
      "handler": "string"
    }
  ],
  "upstream": {
    "preserve_host": true,
    "strip_path": "string",
    "url": "string"
  }
}
```

> 404 Response

```json
{
  "code": 0,
  "details": [
    {
      "property1": null,
      "property2": null
    }
  ],
  "message": "string",
  "reason": "string",
  "request": "string",
  "status": "string"
}
```

> 500 Response

```json
{
  "code": 0,
  "details": [
    {
      "property1": null,
      "property2": null
    }
  ],
  "message": "string",
  "reason": "string",
  "request": "string",
  "status": "string"
}
```

<h3 id="retrieve-a-rule-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A rule|[rule](#schemarule)|
|404|Not Found|genericError|[genericError](#schemagenericerror)|
|500|Internal Server Error|genericError|[genericError](#schemagenericerror)|

<aside class="success">
This operation does not require authentication
</aside>

<h1 id="ory-oathkeeper-api-metadata">metadata</h1>

## Check HTTP Server Status

<a id="opIdisAlive"></a>

> Code samples

```bash
curl http://localhost:4456/health/alive \
  -H 'Accept: application/json'
```

`GET /health/alive`

This endpoint returns a HTTP 200 status code when Ory Oathkeeper is accepting incoming
HTTP requests. This status does currently not include checks whether the database connection is working.

If the service supports TLS Edge Termination, this endpoint does not require the
`X-Forwarded-Proto` header to be set.

Be aware that if you are running multiple nodes of this service, the health status will never
refer to the cluster state, only to a single instance.

> Example responses

> 200 Response

```json
{
  "status": "string"
}
```

<h3 id="check-http-server-status-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Ory Oathkeeper is ready to accept connections.|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="check-http-server-status-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|status|string|true|none|Always "ok".|

<aside class="success">
This operation does not require authentication
</aside>

## Check HTTP Server and Database Status

<a id="opIdisReady"></a>

> Code samples

```bash
curl http://localhost:4456/health/ready \
  -H 'Accept: application/json'
```

`GET /health/ready`

This endpoint returns a HTTP 200 status code when Ory Oathkeeper is up running and the environment dependencies (e.g.
the database) are responsive as well.

If the service supports TLS Edge Termination, this endpoint does not require the
`X-Forwarded-Proto` header to be set.

Be aware that if you are running multiple nodes of Ory Oathkeeper, the health status will never
refer to the cluster state, only to a single instance.

> Example responses

> 200 Response

```json
{
  "status": "string"
}
```

> 503 Response

```json
{
  "errors": {
    "property1": "string",
    "property2": "string"
  }
}
```

<h3 id="check-http-server-and-database-status-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Ory Oathkeeper is ready to accept requests.|Inline|
|503|Service Unavailable|Ory Kratos is not yet ready to accept requests.|Inline|
|default|Default|Unexpected error|Inline|

<h3 id="check-http-server-and-database-status-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|status|string|true|none|Always "ok".|

Status Code **503**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|object|true|none|Errors contains a list of errors that caused the not ready status.|
|» **additionalProperties**|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Return Running Software Version.

<a id="opIdgetVersion"></a>

> Code samples

```bash
curl http://localhost:4456/version \
  -H 'Accept: application/json'
```

`GET /version`

This endpoint returns the version of Ory Oathkeeper.

If the service supports TLS Edge Termination, this endpoint does not require the
`X-Forwarded-Proto` header to be set.

Be aware that if you are running multiple nodes of this service, the version will never
refer to the cluster state, only to a single instance.

> Example responses

> 200 Response

```json
{
  "version": "string"
}
```

<h3 id="return-running-software-version-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Returns the Ory Oathkeeper version.|Inline|

<h3 id="return-running-software-version-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|version|string|true|none|The version of Ory Oathkeeper.|

<aside class="success">
This operation does not require authentication
</aside>

# Schemas

<h2 id="tocS_UUID">UUID</h2>
<!-- backwards compatibility -->
<a id="schemauuid"></a>
<a id="schema_UUID"></a>
<a id="tocSuuid"></a>
<a id="tocsuuid"></a>

```json
"string"
```

<h2 id="tocS_Upstream">Upstream</h2>
<!-- backwards compatibility -->
<a id="schemaupstream"></a>
<a id="schema_Upstream"></a>
<a id="tocSupstream"></a>
<a id="tocsupstream"></a>

```json
{
  "preserve_host": true,
  "strip_path": "string",
  "url": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|preserve_host|boolean|false|none|PreserveHost, if false (the default), tells ORY Oathkeeper to set the upstream request's Host header to the<br>hostname of the API's upstream's URL. Setting this flag to true instructs ORY Oathkeeper not to do so.|
|strip_path|string|false|none|StripPath if set, replaces the provided path prefix when forwarding the requested URL to the upstream URL.|
|url|string|false|none|URL is the URL the request will be proxied to.|

<h2 id="tocS_genericError">genericError</h2>
<!-- backwards compatibility -->
<a id="schemagenericerror"></a>
<a id="schema_genericError"></a>
<a id="tocSgenericerror"></a>
<a id="tocsgenericerror"></a>

```json
{
  "code": 0,
  "details": [
    {
      "property1": null,
      "property2": null
    }
  ],
  "message": "string",
  "reason": "string",
  "request": "string",
  "status": "string"
}
```

The standard error format

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|integer(int64)|false|none|none|
|details|[object]|false|none|none|
|message|string|false|none|none|
|reason|string|false|none|none|
|request|string|false|none|none|
|status|string|false|none|none|

<h2 id="tocS_healthNotReadyStatus">healthNotReadyStatus</h2>
<!-- backwards compatibility -->
<a id="schemahealthnotreadystatus"></a>
<a id="schema_healthNotReadyStatus"></a>
<a id="tocShealthnotreadystatus"></a>
<a id="tocshealthnotreadystatus"></a>

```json
{
  "errors": {
    "property1": "string",
    "property2": "string"
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|object|false|none|Errors contains a list of errors that caused the not ready status.|

<h2 id="tocS_healthStatus">healthStatus</h2>
<!-- backwards compatibility -->
<a id="schemahealthstatus"></a>
<a id="schema_healthStatus"></a>
<a id="tocShealthstatus"></a>
<a id="tocshealthstatus"></a>

```json
{
  "status": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|status|string|false|none|Status always contains "ok".|

<h2 id="tocS_jsonWebKey">jsonWebKey</h2>
<!-- backwards compatibility -->
<a id="schemajsonwebkey"></a>
<a id="schema_jsonWebKey"></a>
<a id="tocSjsonwebkey"></a>
<a id="tocsjsonwebkey"></a>

```json
{
  "alg": "string",
  "crv": "string",
  "d": "string",
  "dp": "string",
  "dq": "string",
  "e": "string",
  "k": "string",
  "kid": "string",
  "kty": "string",
  "n": "string",
  "p": "string",
  "q": "string",
  "qi": "string",
  "use": "string",
  "x": "string",
  "x5c": [
    "string"
  ],
  "y": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|alg|string|false|none|The "alg" (algorithm) parameter identifies the algorithm intended for<br>use with the key.  The values used should either be registered in the<br>IANA "JSON Web Signature and Encryption Algorithms" registry<br>established by [JWA] or be a value that contains a Collision-<br>Resistant Name.|
|crv|string|false|none|none|
|d|string|false|none|none|
|dp|string|false|none|none|
|dq|string|false|none|none|
|e|string|false|none|none|
|k|string|false|none|none|
|kid|string|false|none|The "kid" (key ID) parameter is used to match a specific key.  This<br>is used, for instance, to choose among a set of keys within a JWK Set<br>during key rollover.  The structure of the "kid" value is<br>unspecified.  When "kid" values are used within a JWK Set, different<br>keys within the JWK Set SHOULD use distinct "kid" values.  (One<br>example in which different keys might use the same "kid" value is if<br>they have different "kty" (key type) values but are considered to be<br>equivalent alternatives by the application using them.)  The "kid"<br>value is a case-sensitive string.|
|kty|string|false|none|The "kty" (key type) parameter identifies the cryptographic algorithm<br>family used with the key, such as "RSA" or "EC". "kty" values should<br>either be registered in the IANA "JSON Web Key Types" registry<br>established by [JWA] or be a value that contains a Collision-<br>Resistant Name.  The "kty" value is a case-sensitive string.|
|n|string|false|none|none|
|p|string|false|none|none|
|q|string|false|none|none|
|qi|string|false|none|none|
|use|string|false|none|The "use" (public key use) parameter identifies the intended use of<br>the public key. The "use" parameter is employed to indicate whether<br>a public key is used for encrypting data or verifying the signature<br>on data. Values are commonly "sig" (signature) or "enc" (encryption).|
|x|string|false|none|none|
|x5c|[string]|false|none|The "x5c" (X.509 certificate chain) parameter contains a chain of one<br>or more PKIX certificates [RFC5280].  The certificate chain is<br>represented as a JSON array of certificate value strings.  Each<br>string in the array is a base64-encoded (Section 4 of [RFC4648] --<br>not base64url-encoded) DER [ITU.X690.1994] PKIX certificate value.<br>The PKIX certificate containing the key value MUST be the first<br>certificate.|
|y|string|false|none|none|

<h2 id="tocS_jsonWebKeySet">jsonWebKeySet</h2>
<!-- backwards compatibility -->
<a id="schemajsonwebkeyset"></a>
<a id="schema_jsonWebKeySet"></a>
<a id="tocSjsonwebkeyset"></a>
<a id="tocsjsonwebkeyset"></a>

```json
{
  "keys": [
    {
      "alg": "string",
      "crv": "string",
      "d": "string",
      "dp": "string",
      "dq": "string",
      "e": "string",
      "k": "string",
      "kid": "string",
      "kty": "string",
      "n": "string",
      "p": "string",
      "q": "string",
      "qi": "string",
      "use": "string",
      "x": "string",
      "x5c": [
        "string"
      ],
      "y": "string"
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|keys|[[jsonWebKey](#schemajsonwebkey)]|false|none|The value of the "keys" parameter is an array of JWK values.  By<br>default, the order of the JWK values within the array does not imply<br>an order of preference among them, although applications of JWK Sets<br>can choose to assign a meaning to the order for their purposes, if<br>desired.|

<h2 id="tocS_rule">rule</h2>
<!-- backwards compatibility -->
<a id="schemarule"></a>
<a id="schema_rule"></a>
<a id="tocSrule"></a>
<a id="tocsrule"></a>

```json
{
  "authenticators": [
    {
      "config": null,
      "handler": "string"
    }
  ],
  "authorizer": {
    "config": null,
    "handler": "string"
  },
  "description": "string",
  "id": "string",
  "match": {
    "methods": [
      "string"
    ],
    "url": "string"
  },
  "mutators": [
    {
      "config": null,
      "handler": "string"
    }
  ],
  "upstream": {
    "preserve_host": true,
    "strip_path": "string",
    "url": "string"
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|authenticators|[[ruleHandler](#schemarulehandler)]|false|none|Authenticators is a list of authentication handlers that will try and authenticate the provided credentials.<br>Authenticators are checked iteratively from index 0 to n and if the first authenticator to return a positive<br>result will be the one used.<br><br>If you want the rule to first check a specific authenticator  before "falling back" to others, have that authenticator<br>as the first item in the array.|
|authorizer|[ruleHandler](#schemarulehandler)|false|none|none|
|description|string|false|none|Description is a human readable description of this rule.|
|id|string|false|none|ID is the unique id of the rule. It can be at most 190 characters long, but the layout of the ID is up to you.<br>You will need this ID later on to update or delete the rule.|
|match|[ruleMatch](#schemarulematch)|false|none|none|
|mutators|[[ruleHandler](#schemarulehandler)]|false|none|Mutators is a list of mutation handlers that transform the HTTP request. A common use case is generating a new set<br>of credentials (e.g. JWT) which then will be forwarded to the upstream server.<br><br>Mutations are performed iteratively from index 0 to n and should all succeed in order for the HTTP request to be forwarded.|
|upstream|[Upstream](#schemaupstream)|false|none|none|

<h2 id="tocS_ruleHandler">ruleHandler</h2>
<!-- backwards compatibility -->
<a id="schemarulehandler"></a>
<a id="schema_ruleHandler"></a>
<a id="tocSrulehandler"></a>
<a id="tocsrulehandler"></a>

```json
{
  "config": null,
  "handler": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|config|object|false|none|Config contains the configuration for the handler. Please read the user<br>guide for a complete list of each handler's available settings.|
|handler|string|false|none|Handler identifies the implementation which will be used to handle this specific request. Please read the user<br>guide for a complete list of available handlers.|

<h2 id="tocS_ruleMatch">ruleMatch</h2>
<!-- backwards compatibility -->
<a id="schemarulematch"></a>
<a id="schema_ruleMatch"></a>
<a id="tocSrulematch"></a>
<a id="tocsrulematch"></a>

```json
{
  "methods": [
    "string"
  ],
  "url": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|methods|[string]|false|none|An array of HTTP methods (e.g. GET, POST, PUT, DELETE, ...). When ORY Oathkeeper searches for rules<br>to decide what to do with an incoming request to the proxy server, it compares the HTTP method of the incoming<br>request with the HTTP methods of each rules. If a match is found, the rule is considered a partial match.<br>If the matchesUrl field is satisfied as well, the rule is considered a full match.|
|url|string|false|none|This field represents the URL pattern this rule matches. When ORY Oathkeeper searches for rules<br>to decide what to do with an incoming request to the proxy server, it compares the full request URL<br>(e.g. https://mydomain.com/api/resource) without query parameters of the incoming<br>request with this field. If a match is found, the rule is considered a partial match.<br>If the matchesMethods field is satisfied as well, the rule is considered a full match.<br><br>You can use regular expressions in this field to match more than one url. Regular expressions are encapsulated in<br>brackets < and >. The following example matches all paths of the domain `mydomain.com`: `https://mydomain.com/<.*>`.|

<h2 id="tocS_unexpectedError">unexpectedError</h2>
<!-- backwards compatibility -->
<a id="schemaunexpectederror"></a>
<a id="schema_unexpectedError"></a>
<a id="tocSunexpectederror"></a>
<a id="tocsunexpectederror"></a>

```json
"string"
```

<h2 id="tocS_version">version</h2>
<!-- backwards compatibility -->
<a id="schemaversion"></a>
<a id="schema_version"></a>
<a id="tocSversion"></a>
<a id="tocsversion"></a>

```json
{
  "version": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|version|string|false|none|Version is the service's version.|
