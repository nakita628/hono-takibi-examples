<h1 id="eth2-key-manager-api">Eth2 key manager API vDev</h1>

> Scroll down for code samples, example requests and responses. Select a language for code samples from the tabs above or the mobile navigation menu.

API specification for a key manager client, which enables users to manage keystores.

The key manager API is served by the binary holding the validator keys. This binary may be a remote signer or a validator client.

All routes SHOULD be exposed through a secure channel, such as with HTTPs, an SSH tunnel, a VPN, etc.

All requests by default send and receive JSON, and as such should have either or both of the "Content-Type: application/json"
and "Accept: application/json" headers.

All sensitive routes MUST be authenticated with a token.

The key manager binary SHOULD accept a configuration parameter: `token-file`, which designates a file containing the hex-encoded token
of at least 256 bits. If such a parameter is not given, the client SHOULD generate such a token and write it to a file, to be reused
across multiple restarts of the binary. If such a parameter is given, but the file or token cannot be read, the client SHOULD treat this
as an error: either abort the startup, or show the error and continue without exposing the key manager routes.

Base URLs:

* <a href="http://localhost/">http://localhost/</a>

Web: <a href="https://github.com/ethereum/keymanager-APIs/issues">Ethereum Github</a> 
License: <a href="https://creativecommons.org/publicdomain/zero/1.0/">Creative Commons Zero v1.0 Universal</a>

# Authentication

- HTTP Authentication, scheme: bearer

<h1 id="eth2-key-manager-api-builder-config">Builder Config</h1>

Set of endpoints for management of builder configuration.

## Get Builder Configuration

<a id="opIdgetBuilderConfig"></a>

> Code samples

```bash
curl http://localhost/eth/v1/validator/0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a/builder_config \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /eth/v1/validator/{pubkey}/builder_config`

Get the builder configuration in effect for an individual validator public key, with omitted
values resolved: an entry that omits a field is returned with the value that will be used for
it, and a key with no configuration of its own is returned with the validator client's own
configuration. An omitted `builders` list is returned resolved the same way, to the validator
client's globally configured builders, or `[]` if there are none. A returned configuration is
therefore fully resolved, so re-submitting it with `POST` fixes those values rather than
leaving them to follow the defaults.


<h3 id="get-builder-configuration-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pubkey|path|[Pubkey](#schemapubkey)|true|none|

> Example responses

> 200 Response

```json
{
  "data": {
    "min_bid": "10000000",
    "builder_boost_factor": "100",
    "builders": [
      {
        "url": "https://builder-a.example.com",
        "auth_data": "0x6275696c6465722d612e6578616d706c652e636f6d",
        "builder_pubkeys": [],
        "max_execution_payment": "0",
        "min_bid": "20000000",
        "builder_boost_factor": "100"
      },
      {
        "url": "https://builder-b.example.com",
        "auth_data": "0x1234567890abcdef",
        "builder_pubkeys": [
          "0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a"
        ],
        "max_execution_payment": "250000000",
        "min_bid": "10000000",
        "builder_boost_factor": "100"
      }
    ]
  }
}
```

> 400 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 401 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 403 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 404 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 500 Response

```json
{
  "message": "description of the error that occurred"
}
```

<h3 id="get-builder-configuration-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|success response|Inline|
|400|Bad Request|Bad request. Request was malformed and could not be processed|[ErrorResponse](#schemaerrorresponse)|
|401|Unauthorized|Unauthorized, no token is found|[ErrorResponse](#schemaerrorresponse)|
|403|Forbidden|Forbidden, a token is found but is invalid|[ErrorResponse](#schemaerrorresponse)|
|404|Not Found|The key was not found on the server|[ErrorResponse](#schemaerrorresponse)|
|500|Internal Server Error|Internal server error. The server encountered an unexpected error indicative of<br>a serious fault in the system, or a bug.<br>|[ErrorResponse](#schemaerrorresponse)|

<h3 id="get-builder-configuration-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|data|[BuilderConfig](#schemabuilderconfig)|true|none|How a validator public key sources blocks from builders.<br><br>An empty `builders` list requests bids from no builder, overriding any builders the validator<br>client is configured with globally; with a `builder_boost_factor` of `0` the key also prefers<br>its local build. This differs from having no configuration, which follows the validator client<br>in full.<br><br>`BuilderConfig` carries a `min_bid` and a `builder_boost_factor` that are this key's defaults.<br>An entry that omits its own takes the default, so one value covers every builder without being<br>repeated on each entry, and the defaults also apply to p2p bids.<br><br>The validator client resolves the configuration before it reaches the beacon node. An omitted<br>`builders` list resolves to the builders the validator client is configured with globally, or<br>to an empty list if there are none, and this key's defaults apply to those entries all the<br>same. Within an entry, an omitted `min_bid` or `builder_boost_factor` takes this key's<br>default, and then the validator client's own configuration; an omitted<br>`max_execution_payment` takes the validator client's configuration; an omitted `auth_data` is<br>derived from the entry's `url` as described in `BuilderEntry`; an omitted `builder_pubkeys`<br>resolves to the empty list.<br>|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Set Builder Configuration

<a id="opIdsetBuilderConfig"></a>

> Code samples

```bash
curl http://localhost/eth/v1/validator/0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a/builder_config \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "min_bid": "10000000",
    "builder_boost_factor": "100",
    "builders": [
      {
        "url": "https://builder-a.example.com",
        "max_execution_payment": "0"
      },
      {
        "url": "https://builder-b.example.com",
        "builder_pubkeys": [
          "0xa057816155ad77931185101128655c0191bd0214c201ca48ed887f6c4c6adf334070efcd75140eada5ac83a92506dd7a"
        ],
        "max_execution_payment": "0",
        "builder_boost_factor": "120"
      }
    ]
  }'
```

`POST /eth/v1/validator/{pubkey}/builder_config`

Set the builder configuration for an individual validator public key. The submission replaces
the key's stored configuration in full; the server MUST NOT merge it with what was stored
before.

Each entry in the `builders` array MUST contain a `url`, and no two entries may share both
their `url` and their `auth_data`. The server MUST reject a submission that violates either
rule with a 400 rather than storing a partial list or silently dropping an entry.

A `POST` body of `{}` stores a configuration with no overrides, which resolves identically to
having none, so it is behaviorally equivalent to `DELETE`. An empty `builders` array is a
configuration that names no builders, not a removal.


> Body parameter

```json
{
  "min_bid": "10000000",
  "builder_boost_factor": "100",
  "builders": [
    {
      "url": "https://builder-a.example.com",
      "max_execution_payment": "0"
    },
    {
      "url": "https://builder-b.example.com",
      "builder_pubkeys": [
        "0xa057816155ad77931185101128655c0191bd0214c201ca48ed887f6c4c6adf334070efcd75140eada5ac83a92506dd7a"
      ],
      "max_execution_payment": "0",
      "builder_boost_factor": "120"
    }
  ]
}
```

<h3 id="set-builder-configuration-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pubkey|path|[Pubkey](#schemapubkey)|true|none|
|body|body|[BuilderConfig](#schemabuilderconfig)|true|none|
|» min_bid|body|object|false|none|
|» builder_boost_factor|body|object|false|none|
|» builders|body|[[BuilderEntry](#schemabuilderentry)]|false|The builders this key sources bids from, replacing any the validator client is configured<br>with. Omit this field to use the validator client's builders instead. Send an empty array to<br>use none, so no bid is requested from any builder and p2p bids remain this key's only<br>source.<br>|

> Example responses

> 400 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 401 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 403 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 404 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 500 Response

```json
{
  "message": "description of the error that occurred"
}
```

<h3 id="set-builder-configuration-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|successfully updated|None|
|400|Bad Request|Bad request. Request was malformed and could not be processed|[ErrorResponse](#schemaerrorresponse)|
|401|Unauthorized|Unauthorized, no token is found|[ErrorResponse](#schemaerrorresponse)|
|403|Forbidden|Forbidden, a token is found but is invalid|[ErrorResponse](#schemaerrorresponse)|
|404|Not Found|The key was not found on the server|[ErrorResponse](#schemaerrorresponse)|
|500|Internal Server Error|Internal server error. The server encountered an unexpected error indicative of<br>a serious fault in the system, or a bug.<br>|[ErrorResponse](#schemaerrorresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Delete Builder Configuration

<a id="opIddeleteBuilderConfig"></a>

> Code samples

```bash
curl http://localhost/eth/v1/validator/0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a/builder_config \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /eth/v1/validator/{pubkey}/builder_config`

Remove this public key's builder configuration entirely. The key then follows the validator
client's own configuration, in accordance with the startup of the validator client, exactly as
a key that was never configured does.

This is not the same as an empty `builders` list, which is a stored configuration saying this
key sources no builder-API bids. To stop using one builder while keeping the others, `POST` the
remaining entries of the `builders` array instead.


<h3 id="delete-builder-configuration-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pubkey|path|[Pubkey](#schemapubkey)|true|none|

> Example responses

> 400 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 401 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 403 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 404 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 500 Response

```json
{
  "message": "description of the error that occurred"
}
```

<h3 id="delete-builder-configuration-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|Successfully removed the builder configuration, or there was none set for the requested public key.|None|
|400|Bad Request|Bad request. Request was malformed and could not be processed|[ErrorResponse](#schemaerrorresponse)|
|401|Unauthorized|Unauthorized, no token is found|[ErrorResponse](#schemaerrorresponse)|
|403|Forbidden|A builder configuration was found, but cannot be removed. This may be because it was in configuration files that cannot be updated.|[ErrorResponse](#schemaerrorresponse)|
|404|Not Found|The key was not found on the server|[ErrorResponse](#schemaerrorresponse)|
|500|Internal Server Error|Internal server error. The server encountered an unexpected error indicative of<br>a serious fault in the system, or a bug.<br>|[ErrorResponse](#schemaerrorresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

<h1 id="eth2-key-manager-api-fee-recipient">Fee Recipient</h1>

Set of endpoints for management of fee recipient.

## List Fee Recipient.

<a id="opIdlistFeeRecipient"></a>

> Code samples

```bash
curl http://localhost/eth/v1/validator/0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a/feerecipient \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /eth/v1/validator/{pubkey}/feerecipient`

List the validator public key to eth address mapping for fee recipient feature on a specific public key.
The validator public key will return with the default fee recipient address if a specific one was not found.

WARNING: The fee_recipient is not used on Phase0 or Altair networks.


<h3 id="list-fee-recipient-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pubkey|path|[Pubkey](#schemapubkey)|true|none|

> Example responses

> 200 Response

```json
{
  "data": {
    "pubkey": "0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a",
    "ethaddress": "0xAbcF8e0d4e9587369b2301D0790347320302cc09"
  }
}
```

> 400 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 401 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 403 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 404 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 500 Response

```json
{
  "message": "description of the error that occurred"
}
```

<h3 id="list-fee-recipient-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|success response|Inline|
|400|Bad Request|Bad request. Request was malformed and could not be processed|[ErrorResponse](#schemaerrorresponse)|
|401|Unauthorized|Unauthorized, no token is found|[ErrorResponse](#schemaerrorresponse)|
|403|Forbidden|Forbidden, a token is found but is invalid|[ErrorResponse](#schemaerrorresponse)|
|404|Not Found|The key was not found on the server|[ErrorResponse](#schemaerrorresponse)|
|500|Internal Server Error|Internal server error. The server encountered an unexpected error indicative of<br>a serious fault in the system, or a bug.<br>|[ErrorResponse](#schemaerrorresponse)|

<h3 id="list-fee-recipient-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|data|[FeeRecipient](#schemafeerecipient)|true|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Set Fee Recipient.

<a id="opIdsetFeeRecipient"></a>

> Code samples

```bash
curl http://localhost/eth/v1/validator/0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a/feerecipient \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "ethaddress": "0xAbcF8e0d4e9587369b2301D0790347320302cc09"
  }'
```

`POST /eth/v1/validator/{pubkey}/feerecipient`

Sets the validator client fee recipient mapping which will then update the beacon node.
Existing mappings for the same validator public key will be overwritten.
Specific Public keys not mapped will continue to use the default address for fee recipient in accordance to the startup of the validator client and beacon node.
Cannot specify the 0x00 fee recipient address through the API.

WARNING: The fee_recipient is not used on Phase0 or Altair networks.


> Body parameter

```json
{
  "ethaddress": "0xAbcF8e0d4e9587369b2301D0790347320302cc09"
}
```

<h3 id="set-fee-recipient-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pubkey|path|[Pubkey](#schemapubkey)|true|none|
|body|body|object|true|none|
|» ethaddress|body|[EthAddress](#schemaethaddress)|true|An address on the execution (Ethereum 1) network.|

> Example responses

> 400 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 401 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 403 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 404 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 500 Response

```json
{
  "message": "description of the error that occurred"
}
```

<h3 id="set-fee-recipient-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|successfully updated|None|
|400|Bad Request|Bad request. Request was malformed and could not be processed|[ErrorResponse](#schemaerrorresponse)|
|401|Unauthorized|Unauthorized, no token is found|[ErrorResponse](#schemaerrorresponse)|
|403|Forbidden|Forbidden, a token is found but is invalid|[ErrorResponse](#schemaerrorresponse)|
|404|Not Found|The key was not found on the server|[ErrorResponse](#schemaerrorresponse)|
|500|Internal Server Error|Internal server error. The server encountered an unexpected error indicative of<br>a serious fault in the system, or a bug.<br>|[ErrorResponse](#schemaerrorresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Delete Configured Fee Recipient

<a id="opIddeleteFeeRecipient"></a>

> Code samples

```bash
curl http://localhost/eth/v1/validator/0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a/feerecipient \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /eth/v1/validator/{pubkey}/feerecipient`

Delete a configured fee recipient mapping for the specified public key.

<h3 id="delete-configured-fee-recipient-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pubkey|path|[Pubkey](#schemapubkey)|true|none|

> Example responses

> 400 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 401 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 403 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 404 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 500 Response

```json
{
  "message": "description of the error that occurred"
}
```

<h3 id="delete-configured-fee-recipient-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|Successfully removed the mapping, or there was no mapping to remove for a key that the server is managing.|None|
|400|Bad Request|Bad request. Request was malformed and could not be processed|[ErrorResponse](#schemaerrorresponse)|
|401|Unauthorized|Unauthorized, no token is found|[ErrorResponse](#schemaerrorresponse)|
|403|Forbidden|A mapping was found, but cannot be removed. This may be because the mapping was in configuration files that cannot be updated.|[ErrorResponse](#schemaerrorresponse)|
|404|Not Found|The key was not found on the server|[ErrorResponse](#schemaerrorresponse)|
|500|Internal Server Error|Internal server error. The server encountered an unexpected error indicative of<br>a serious fault in the system, or a bug.<br>|[ErrorResponse](#schemaerrorresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

<h1 id="eth2-key-manager-api-gas-limit">Gas Limit</h1>

Set of endpoints for management of gas limits.

## Get Gas Limit.

<a id="opIdgetGasLimit"></a>

> Code samples

```bash
curl http://localhost/eth/v1/validator/0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a/gas_limit \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /eth/v1/validator/{pubkey}/gas_limit`

Get the execution gas limit for an individual validator. This gas limit is the one used by the
validator when proposing blocks via an external builder. If no limit has been set explicitly for
a key then the process-wide default will be returned.

The server may return a 400 status code if no external builder is configured.

WARNING: The gas_limit is not used on Phase0 or Altair networks.


<h3 id="get-gas-limit-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pubkey|path|[Pubkey](#schemapubkey)|true|none|

> Example responses

> 200 Response

```json
{
  "data": {
    "pubkey": "0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a",
    "gas_limit": "30000000"
  }
}
```

> 400 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 401 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 403 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 404 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 500 Response

```json
{
  "message": "description of the error that occurred"
}
```

<h3 id="get-gas-limit-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|success response|Inline|
|400|Bad Request|Bad request. Request was malformed and could not be processed|[ErrorResponse](#schemaerrorresponse)|
|401|Unauthorized|Unauthorized, no token is found|[ErrorResponse](#schemaerrorresponse)|
|403|Forbidden|Forbidden, a token is found but is invalid|[ErrorResponse](#schemaerrorresponse)|
|404|Not Found|The key was not found on the server|[ErrorResponse](#schemaerrorresponse)|
|500|Internal Server Error|Internal server error. The server encountered an unexpected error indicative of<br>a serious fault in the system, or a bug.<br>|[ErrorResponse](#schemaerrorresponse)|

<h3 id="get-gas-limit-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|data|[GasLimit](#schemagaslimit)|true|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Set Gas Limit.

<a id="opIdsetGasLimit"></a>

> Code samples

```bash
curl http://localhost/eth/v1/validator/0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a/gas_limit \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "gas_limit": "30000000"
  }'
```

`POST /eth/v1/validator/{pubkey}/gas_limit`

Set the gas limit for an individual validator. This limit will be propagated to the beacon
node for use on future block proposals. The beacon node is responsible for informing external
block builders of the change.

The server may return a 400 status code if no external builder is configured.

WARNING: The gas_limit is not used on Phase0 or Altair networks.


> Body parameter

```json
{
  "gas_limit": "30000000"
}
```

<h3 id="set-gas-limit-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pubkey|path|[Pubkey](#schemapubkey)|true|none|
|body|body|object|true|none|
|» gas_limit|body|[Uint64](#schemauint64)|true|none|

> Example responses

> 400 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 401 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 403 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 404 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 500 Response

```json
{
  "message": "description of the error that occurred"
}
```

<h3 id="set-gas-limit-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|successfully updated|None|
|400|Bad Request|Bad request. Request was malformed and could not be processed|[ErrorResponse](#schemaerrorresponse)|
|401|Unauthorized|Unauthorized, no token is found|[ErrorResponse](#schemaerrorresponse)|
|403|Forbidden|Forbidden, a token is found but is invalid|[ErrorResponse](#schemaerrorresponse)|
|404|Not Found|The key was not found on the server|[ErrorResponse](#schemaerrorresponse)|
|500|Internal Server Error|Internal server error. The server encountered an unexpected error indicative of<br>a serious fault in the system, or a bug.<br>|[ErrorResponse](#schemaerrorresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Delete Configured Gas Limit

<a id="opIddeleteGasLimit"></a>

> Code samples

```bash
curl http://localhost/eth/v1/validator/0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a/gas_limit \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /eth/v1/validator/{pubkey}/gas_limit`

Delete a configured gas limit for the specified public key.

The server may return a 400 status code if no external builder is configured.


<h3 id="delete-configured-gas-limit-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pubkey|path|[Pubkey](#schemapubkey)|true|none|

> Example responses

> 400 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 401 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 403 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 404 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 500 Response

```json
{
  "message": "description of the error that occurred"
}
```

<h3 id="delete-configured-gas-limit-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|Successfully removed the gas limit, or there was no gas limit set for the requested public key.|None|
|400|Bad Request|Bad request. Request was malformed and could not be processed|[ErrorResponse](#schemaerrorresponse)|
|401|Unauthorized|Unauthorized, no token is found|[ErrorResponse](#schemaerrorresponse)|
|403|Forbidden|A gas limit was found, but cannot be removed. This may be because the gas limit was in configuration files that cannot be updated.|[ErrorResponse](#schemaerrorresponse)|
|404|Not Found|The key was not found on the server|[ErrorResponse](#schemaerrorresponse)|
|500|Internal Server Error|Internal server error. The server encountered an unexpected error indicative of<br>a serious fault in the system, or a bug.<br>|[ErrorResponse](#schemaerrorresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

<h1 id="eth2-key-manager-api-graffiti">Graffiti</h1>

Set of endpoints for management of graffiti.

## Get Graffiti

<a id="opIdgetGraffiti"></a>

> Code samples

```bash
curl http://localhost/eth/v1/validator/0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a/graffiti \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /eth/v1/validator/{pubkey}/graffiti`

Get the graffiti for an individual validator. If no graffiti is set
explicitly, returns the process-wide default.


<h3 id="get-graffiti-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pubkey|path|[Pubkey](#schemapubkey)|true|none|

> Example responses

> 200 Response

```json
{
  "data": {
    "pubkey": "0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a",
    "graffiti": "plain text value"
  }
}
```

> 400 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 401 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 403 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 404 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 500 Response

```json
{
  "message": "description of the error that occurred"
}
```

<h3 id="get-graffiti-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|success response|Inline|
|400|Bad Request|Bad request. Request was malformed and could not be processed|[ErrorResponse](#schemaerrorresponse)|
|401|Unauthorized|Unauthorized, no token is found|[ErrorResponse](#schemaerrorresponse)|
|403|Forbidden|Forbidden, a token is found but is invalid|[ErrorResponse](#schemaerrorresponse)|
|404|Not Found|The key was not found on the server|[ErrorResponse](#schemaerrorresponse)|
|500|Internal Server Error|Internal server error. The server encountered an unexpected error indicative of<br>a serious fault in the system, or a bug.<br>|[ErrorResponse](#schemaerrorresponse)|

<h3 id="get-graffiti-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|data|object|true|none|none|
|» pubkey|[Pubkey](#schemapubkey)|false|none|The validator's BLS public key, uniquely identifying them. _48-bytes, hex encoded with 0x prefix, case insensitive._<br>|
|» graffiti|[Graffiti](#schemagraffiti)|true|none|Arbitrary data to set in the graffiti field of BeaconBlockBody|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Set Graffiti

<a id="opIdsetGraffiti"></a>

> Code samples

```bash
curl http://localhost/eth/v1/validator/0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a/graffiti \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "graffiti": "plain text value"
  }'
```

`POST /eth/v1/validator/{pubkey}/graffiti`

Set the graffiti for an individual validator.


> Body parameter

```json
{
  "graffiti": "plain text value"
}
```

<h3 id="set-graffiti-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pubkey|path|[Pubkey](#schemapubkey)|true|none|
|body|body|object|true|none|
|» graffiti|body|[Graffiti](#schemagraffiti)|true|Arbitrary data to set in the graffiti field of BeaconBlockBody|

> Example responses

> 400 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 401 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 403 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 404 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 500 Response

```json
{
  "message": "description of the error that occurred"
}
```

<h3 id="set-graffiti-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|successfully updated|None|
|400|Bad Request|Bad request. Request was malformed and could not be processed|[ErrorResponse](#schemaerrorresponse)|
|401|Unauthorized|Unauthorized, no token is found|[ErrorResponse](#schemaerrorresponse)|
|403|Forbidden|Forbidden, a token is found but is invalid|[ErrorResponse](#schemaerrorresponse)|
|404|Not Found|The key was not found on the server|[ErrorResponse](#schemaerrorresponse)|
|500|Internal Server Error|Internal server error. The server encountered an unexpected error indicative of<br>a serious fault in the system, or a bug.<br>|[ErrorResponse](#schemaerrorresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Delete Configured Graffiti

<a id="opIddeleteGraffiti"></a>

> Code samples

```bash
curl http://localhost/eth/v1/validator/0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a/graffiti \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /eth/v1/validator/{pubkey}/graffiti`

Delete the configured graffiti for the specified public key.


<h3 id="delete-configured-graffiti-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pubkey|path|[Pubkey](#schemapubkey)|true|none|

> Example responses

> 400 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 401 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 403 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 404 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 500 Response

```json
{
  "message": "description of the error that occurred"
}
```

<h3 id="delete-configured-graffiti-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|Successfully removed the graffiti, or there was no graffiti set for the requested public key.|None|
|400|Bad Request|Bad request. Request was malformed and could not be processed|[ErrorResponse](#schemaerrorresponse)|
|401|Unauthorized|Unauthorized, no token is found|[ErrorResponse](#schemaerrorresponse)|
|403|Forbidden|A graffiti was found, but cannot be removed. This may be because the graffiti was in configuration files that cannot be updated.|[ErrorResponse](#schemaerrorresponse)|
|404|Not Found|The key was not found on the server|[ErrorResponse](#schemaerrorresponse)|
|500|Internal Server Error|Internal server error. The server encountered an unexpected error indicative of<br>a serious fault in the system, or a bug.<br>|[ErrorResponse](#schemaerrorresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

<h1 id="eth2-key-manager-api-local-key-manager">Local Key Manager</h1>

Set of endpoints for key management of local keys.

## List Keys.

<a id="opIdlistKeys"></a>

> Code samples

```bash
curl http://localhost/eth/v1/keystores \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /eth/v1/keystores`

List all validating pubkeys known to and decrypted by this keymanager binary


> Example responses

> 200 Response

```json
{
  "data": [
    {
      "validating_pubkey": "0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a",
      "derivation_path": "m/12381/3600/0/0/0",
      "readonly": true
    }
  ]
}
```

> 401 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 403 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 500 Response

```json
{
  "message": "description of the error that occurred"
}
```

<h3 id="list-keys-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Success response|Inline|
|401|Unauthorized|Unauthorized, no token is found|[ErrorResponse](#schemaerrorresponse)|
|403|Forbidden|Forbidden, a token is found but is invalid|[ErrorResponse](#schemaerrorresponse)|
|500|Internal Server Error|Internal server error. The server encountered an unexpected error indicative of<br>a serious fault in the system, or a bug.<br>|[ErrorResponse](#schemaerrorresponse)|

<h3 id="list-keys-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|data|[object]|true|none|none|
|» validating_pubkey|[Pubkey](#schemapubkey)|true|none|The validator's BLS public key, uniquely identifying them. _48-bytes, hex encoded with 0x prefix, case insensitive._<br>|
|» derivation_path|string|false|none|The derivation path (if present in the imported keystore).|
|» readonly|boolean|false|none|The key associated with this pubkey cannot be deleted from the API|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Import Keystores.

<a id="opIdimportKeystores"></a>

> Code samples

```bash
curl http://localhost/eth/v1/keystores \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "keystores": [
      "{\"version\":4,\"uuid\":\"9f75a3fa-1e5a-49f9-be3d-f5a19779c6fa\",\"path\":\"m/12381/3600/0/0/0\",\"pubkey\":\"93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a\",\"crypto\":{\"kdf\":{\"function\":\"pbkdf2\",\"params\":{\"dklen\":32,\"c\":262144,\"prf\":\"hmac-sha256\",\"salt\":\"8ff8f22ef522a40f99c6ce07fdcfc1db489d54dfbc6ec35613edf5d836fa1407\"},\"message\":\"\"},\"checksum\":{\"function\":\"sha256\",\"params\":{},\"message\":\"9678a69833d2576e3461dd5fa80f6ac73935ae30d69d07659a709b3cd3eddbe3\"},\"cipher\":{\"function\":\"aes-128-ctr\",\"params\":{\"iv\":\"31b69f0ac97261e44141b26aa0da693f\"},\"message\":\"e8228bafec4fcbaca3b827e586daad381d53339155b034e5eaae676b715ab05e\"}}}"
    ],
    "passwords": [
      "ABCDEFGH01234567ABCDEFGH01234567"
    ],
    "slashing_protection": "{\"metadata\":{\"interchange_format_version\":\"5\",\"genesis_validators_root\":\"0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2\"},\"data\":[{\"pubkey\":\"0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a\",\"signed_blocks\":[],\"signed_attestations\":[]}]}"
  }'
```

`POST /eth/v1/keystores`

Import keystores generated by the Eth2.0 deposit CLI tooling. `passwords[i]` must unlock `keystores[i]`.

Users SHOULD send slashing_protection data associated with the imported pubkeys. MUST follow the format defined in
EIP-3076: Slashing Protection Interchange Format.


> Body parameter

```json
{
  "keystores": [
    "{\"version\":4,\"uuid\":\"9f75a3fa-1e5a-49f9-be3d-f5a19779c6fa\",\"path\":\"m/12381/3600/0/0/0\",\"pubkey\":\"93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a\",\"crypto\":{\"kdf\":{\"function\":\"pbkdf2\",\"params\":{\"dklen\":32,\"c\":262144,\"prf\":\"hmac-sha256\",\"salt\":\"8ff8f22ef522a40f99c6ce07fdcfc1db489d54dfbc6ec35613edf5d836fa1407\"},\"message\":\"\"},\"checksum\":{\"function\":\"sha256\",\"params\":{},\"message\":\"9678a69833d2576e3461dd5fa80f6ac73935ae30d69d07659a709b3cd3eddbe3\"},\"cipher\":{\"function\":\"aes-128-ctr\",\"params\":{\"iv\":\"31b69f0ac97261e44141b26aa0da693f\"},\"message\":\"e8228bafec4fcbaca3b827e586daad381d53339155b034e5eaae676b715ab05e\"}}}"
  ],
  "passwords": [
    "ABCDEFGH01234567ABCDEFGH01234567"
  ],
  "slashing_protection": "{\"metadata\":{\"interchange_format_version\":\"5\",\"genesis_validators_root\":\"0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2\"},\"data\":[{\"pubkey\":\"0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a\",\"signed_blocks\":[],\"signed_attestations\":[]}]}"
}
```

<h3 id="import-keystores-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|true|none|
|» keystores|body|[[Keystore](#schemakeystore)]|true|JSON-encoded keystore files generated with the Launchpad.|
|» passwords|body|[string]|true|Passwords to unlock imported keystore files. `passwords[i]` must unlock `keystores[i]`.|
|» slashing_protection|body|[SlashingProtectionData](#schemaslashingprotectiondata)|false|JSON serialized representation of the slash protection data in format defined in EIP-3076: Slashing Protection Interchange Format.<br>|

> Example responses

> 200 Response

```json
{
  "data": [
    {
      "status": "imported",
      "message": "string"
    }
  ]
}
```

> 400 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 401 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 403 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 500 Response

```json
{
  "message": "description of the error that occurred"
}
```

<h3 id="import-keystores-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Success response|Inline|
|400|Bad Request|Bad request. Request was malformed and could not be processed|[ErrorResponse](#schemaerrorresponse)|
|401|Unauthorized|Unauthorized, no token is found|[ErrorResponse](#schemaerrorresponse)|
|403|Forbidden|Forbidden, a token is found but is invalid|[ErrorResponse](#schemaerrorresponse)|
|500|Internal Server Error|Internal server error. The server encountered an unexpected error indicative of<br>a serious fault in the system, or a bug.<br>|[ErrorResponse](#schemaerrorresponse)|

<h3 id="import-keystores-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|data|[object]|true|none|Status result of each `request.keystores` with same length and order of `request.keystores`|
|» status|string|true|none|- imported: Keystore successfully decrypted and imported to keymanager permanent storage<br>- duplicate: Keystore's pubkey is already known to the keymanager<br>- error: Any other status different to the above: decrypting error, I/O errors, etc.<br>|
|» message|string|false|none|error message if status == error|

#### Enumerated Values

|Property|Value|
|---|---|
|» status|imported|
|» status|duplicate|
|» status|error|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Delete Keys.

<a id="opIddeleteKeys"></a>

> Code samples

```bash
curl http://localhost/eth/v1/keystores \
  -X DELETE \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "pubkeys": [
      "0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a"
    ]
  }'
```

`DELETE /eth/v1/keystores`

DELETE must delete all keys from `request.pubkeys` that are known to the keymanager and exist in its
persistent storage. Additionally, DELETE must fetch the slashing protection data for the requested keys from
persistent storage, which must be retained (and not deleted) after the response has been sent. Therefore in the
case of two identical delete requests being made, both will have access to slashing protection data.

In a single atomic sequential operation the keymanager must:
1. Guarantee that key(s) can not produce any more signature; only then
2. Delete key(s) and serialize its associated slashing protection data

DELETE should never return a 404 response, even if all pubkeys from request.pubkeys have no extant keystores
nor slashing protection data.

Slashing protection data must only be returned for keys from `request.pubkeys` for which a
`deleted` or `not_active` status is returned.


> Body parameter

```json
{
  "pubkeys": [
    "0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a"
  ]
}
```

<h3 id="delete-keys-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|true|none|
|» pubkeys|body|[[Pubkey](#schemapubkey)]|true|List of public keys to delete.|

> Example responses

> 200 Response

```json
{
  "data": [
    {
      "status": "deleted",
      "message": "string"
    }
  ],
  "slashing_protection": "{\"metadata\":{\"interchange_format_version\":\"5\",\"genesis_validators_root\":\"0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2\"},\"data\":[{\"pubkey\":\"0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a\",\"signed_blocks\":[],\"signed_attestations\":[]}]}"
}
```

> 400 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 401 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 403 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 500 Response

```json
{
  "message": "description of the error that occurred"
}
```

<h3 id="delete-keys-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Success response|Inline|
|400|Bad Request|Bad request. Request was malformed and could not be processed|[ErrorResponse](#schemaerrorresponse)|
|401|Unauthorized|Unauthorized, no token is found|[ErrorResponse](#schemaerrorresponse)|
|403|Forbidden|Forbidden, a token is found but is invalid|[ErrorResponse](#schemaerrorresponse)|
|500|Internal Server Error|Internal server error. The server encountered an unexpected error indicative of<br>a serious fault in the system, or a bug.<br>|[ErrorResponse](#schemaerrorresponse)|

<h3 id="delete-keys-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|data|[object]|true|none|Deletion status of all keys in `request.pubkeys` in the same order.|
|» status|string|true|none|- deleted: key was active and removed<br>- not_active: slashing protection data returned but key was not active<br>- not_found: key was not found to be removed, and no slashing data can be returned<br>- error: unexpected condition meant the key could not be removed (the key was actually found, but we couldn't stop using it) - this would be a sign that making it active elsewhere would almost certainly cause you headaches / slashing conditions etc.<br>|
|» message|string|false|none|error message if status == error|
|slashing_protection|[SlashingProtectionData](#schemaslashingprotectiondata)|true|none|JSON serialized representation of the slash protection data in format defined in EIP-3076: Slashing Protection Interchange Format.<br>|

#### Enumerated Values

|Property|Value|
|---|---|
|» status|deleted|
|» status|not_active|
|» status|not_found|
|» status|error|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

<h1 id="eth2-key-manager-api-remote-key-manager">Remote Key Manager</h1>

Set of endpoints for key management of external keys.

## List Remote Keys.

<a id="opIdlistRemoteKeys"></a>

> Code samples

```bash
curl http://localhost/eth/v1/remotekeys \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /eth/v1/remotekeys`

List all remote validating pubkeys known to this validator client binary


> Example responses

> 200 Response

```json
{
  "data": [
    {
      "pubkey": "0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a",
      "url": "https://remote.signer",
      "readonly": true
    }
  ]
}
```

> 401 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 403 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 500 Response

```json
{
  "message": "description of the error that occurred"
}
```

<h3 id="list-remote-keys-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Success response|Inline|
|401|Unauthorized|Unauthorized, no token is found|[ErrorResponse](#schemaerrorresponse)|
|403|Forbidden|Forbidden, a token is found but is invalid|[ErrorResponse](#schemaerrorresponse)|
|500|Internal Server Error|Internal server error. The server encountered an unexpected error indicative of<br>a serious fault in the system, or a bug.<br>|[ErrorResponse](#schemaerrorresponse)|

<h3 id="list-remote-keys-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|data|[[SignerDefinition](#schemasignerdefinition)]|true|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Import Remote Keys.

<a id="opIdimportRemoteKeys"></a>

> Code samples

```bash
curl http://localhost/eth/v1/remotekeys \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "remote_keys": [
      {
        "pubkey": "0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a",
        "url": "https://remote.signer"
      }
    ]
  }'
```

`POST /eth/v1/remotekeys`

Import remote keys for the validator client to request duties for.


> Body parameter

```json
{
  "remote_keys": [
    {
      "pubkey": "0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a",
      "url": "https://remote.signer"
    }
  ]
}
```

<h3 id="import-remote-keys-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|true|none|
|» remote_keys|body|[[ImportRemoteSignerDefinition](#schemaimportremotesignerdefinition)]|true|none|

> Example responses

> 200 Response

```json
{
  "data": [
    {
      "status": "imported",
      "message": "string"
    }
  ]
}
```

> 401 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 403 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 500 Response

```json
{
  "message": "description of the error that occurred"
}
```

<h3 id="import-remote-keys-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Success response|Inline|
|401|Unauthorized|Unauthorized, no token is found|[ErrorResponse](#schemaerrorresponse)|
|403|Forbidden|Forbidden, a token is found but is invalid|[ErrorResponse](#schemaerrorresponse)|
|500|Internal Server Error|Internal server error. The server encountered an unexpected error indicative of<br>a serious fault in the system, or a bug.<br>|[ErrorResponse](#schemaerrorresponse)|

<h3 id="import-remote-keys-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|data|[object]|true|none|Status result of each `request.remote_keys` with same length and order of `request.remote_keys`|
|» status|string|true|none|- imported: Remote key successfully imported to validator client permanent storage<br>- duplicate: Remote key's pubkey is already known to the validator client<br>- error: Any other status different to the above: I/O errors, etc.<br>|
|» message|string|false|none|error message if status == error|

#### Enumerated Values

|Property|Value|
|---|---|
|» status|imported|
|» status|duplicate|
|» status|error|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Delete Remote Keys.

<a id="opIddeleteRemoteKeys"></a>

> Code samples

```bash
curl http://localhost/eth/v1/remotekeys \
  -X DELETE \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "pubkeys": [
      "0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a"
    ]
  }'
```

`DELETE /eth/v1/remotekeys`

DELETE must delete all keys from `request.pubkeys` that are known to the validator client and exist in its
persistent storage.

DELETE should never return a 404 response, even if all pubkeys from request.pubkeys have no existing keystores.


> Body parameter

```json
{
  "pubkeys": [
    "0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a"
  ]
}
```

<h3 id="delete-remote-keys-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|true|none|
|» pubkeys|body|[[Pubkey](#schemapubkey)]|true|List of public keys to delete.|

> Example responses

> 200 Response

```json
{
  "data": [
    {
      "status": "deleted",
      "message": "string"
    }
  ]
}
```

> 401 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 403 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 500 Response

```json
{
  "message": "description of the error that occurred"
}
```

<h3 id="delete-remote-keys-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Success response|Inline|
|401|Unauthorized|Unauthorized, no token is found|[ErrorResponse](#schemaerrorresponse)|
|403|Forbidden|Forbidden, a token is found but is invalid|[ErrorResponse](#schemaerrorresponse)|
|500|Internal Server Error|Internal server error. The server encountered an unexpected error indicative of<br>a serious fault in the system, or a bug.<br>|[ErrorResponse](#schemaerrorresponse)|

<h3 id="delete-remote-keys-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|data|[object]|true|none|Deletion status of all keys in `request.pubkeys` in the same order.|
|» status|string|true|none|- deleted: key was active and removed<br>- not_found: key was not found to be removed<br>- error: unexpected condition meant the key could not be removed (the key was actually found,<br>  but we couldn't stop using it) - this would be a sign that making it active elsewhere would<br>  almost certainly cause you headaches / slashing conditions etc.<br>|
|» message|string|false|none|error message if status == error|

#### Enumerated Values

|Property|Value|
|---|---|
|» status|deleted|
|» status|not_found|
|» status|error|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

<h1 id="eth2-key-manager-api-voluntary-exit">Voluntary Exit</h1>

Set of endpoints for voluntary exits.

## Create and sign a voluntary exit message for an active validator

<a id="opIdsignVoluntaryExit"></a>

> Code samples

```bash
curl http://localhost/eth/v1/validator/0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a/voluntary_exit \
  -X POST \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`POST /eth/v1/validator/{pubkey}/voluntary_exit`

Create a signed voluntary exit message for an active validator, identified by a public key known to the validator 
client. This endpoint returns a `SignedVoluntaryExit` object, which can be used to initiate voluntary exit via the 
beacon node's [submitPoolVoluntaryExit](https://ethereum.github.io/beacon-APIs/#/Beacon/submitPoolVoluntaryExit) endpoint.


<h3 id="create-and-sign-a-voluntary-exit-message-for-an-active-validator-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pubkey|path|[Pubkey](#schemapubkey)|true|Public key of an active validator known to the validator client.|
|epoch|query|[Uint64](#schemauint64)|false|Minimum epoch for processing exit. Defaults to the current epoch if not set.|

> Example responses

> 200 Response

```json
{
  "data": {
    "message": {
      "epoch": {},
      "validator_index": {}
    },
    "signature": "0x1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505cc411d61252fb6cb3fa0017b679f8bb2305b26a285fa2737f175668d0dff91cc1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505"
  }
}
```

> 400 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 401 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 403 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 404 Response

```json
{
  "message": "description of the error that occurred"
}
```

> 500 Response

```json
{
  "message": "description of the error that occurred"
}
```

<h3 id="create-and-sign-a-voluntary-exit-message-for-an-active-validator-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Success response|Inline|
|400|Bad Request|Bad request. Request was malformed and could not be processed|[ErrorResponse](#schemaerrorresponse)|
|401|Unauthorized|Unauthorized, no token is found|[ErrorResponse](#schemaerrorresponse)|
|403|Forbidden|Forbidden, a token is found but is invalid|[ErrorResponse](#schemaerrorresponse)|
|404|Not Found|The key was not found on the server|[ErrorResponse](#schemaerrorresponse)|
|500|Internal Server Error|Internal server error. The server encountered an unexpected error indicative of<br>a serious fault in the system, or a bug.<br>|[ErrorResponse](#schemaerrorresponse)|

<h3 id="create-and-sign-a-voluntary-exit-message-for-an-active-validator-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|data|[SignedVoluntaryExit](#schemasignedvoluntaryexit)|true|none|The [`SignedVoluntaryExit`](https://github.com/ethereum/consensus-specs/blob/v1.0.1/specs/phase0/beacon-chain.md#signedvoluntaryexit) object from the CL spec.|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

# Schemas

<h2 id="tocS_Pubkey">Pubkey</h2>
<!-- backwards compatibility -->
<a id="schemapubkey"></a>
<a id="schema_Pubkey"></a>
<a id="tocSpubkey"></a>
<a id="tocspubkey"></a>

```json
"0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a"
```

The validator's BLS public key, uniquely identifying them. _48-bytes, hex encoded with 0x prefix, case insensitive._

<h2 id="tocS_EthAddress">EthAddress</h2>
<!-- backwards compatibility -->
<a id="schemaethaddress"></a>
<a id="schema_EthAddress"></a>
<a id="tocSethaddress"></a>
<a id="tocsethaddress"></a>

```json
"0xAbcF8e0d4e9587369b2301D0790347320302cc09"
```

An address on the execution (Ethereum 1) network.

<h2 id="tocS_Keystore">Keystore</h2>
<!-- backwards compatibility -->
<a id="schemakeystore"></a>
<a id="schema_Keystore"></a>
<a id="tocSkeystore"></a>
<a id="tocskeystore"></a>

```json
"{\"version\":4,\"uuid\":\"9f75a3fa-1e5a-49f9-be3d-f5a19779c6fa\",\"path\":\"m/12381/3600/0/0/0\",\"pubkey\":\"93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a\",\"crypto\":{\"kdf\":{\"function\":\"pbkdf2\",\"params\":{\"dklen\":32,\"c\":262144,\"prf\":\"hmac-sha256\",\"salt\":\"8ff8f22ef522a40f99c6ce07fdcfc1db489d54dfbc6ec35613edf5d836fa1407\"},\"message\":\"\"},\"checksum\":{\"function\":\"sha256\",\"params\":{},\"message\":\"9678a69833d2576e3461dd5fa80f6ac73935ae30d69d07659a709b3cd3eddbe3\"},\"cipher\":{\"function\":\"aes-128-ctr\",\"params\":{\"iv\":\"31b69f0ac97261e44141b26aa0da693f\"},\"message\":\"e8228bafec4fcbaca3b827e586daad381d53339155b034e5eaae676b715ab05e\"}}}"
```

JSON serialized representation of a single keystore in EIP-2335: BLS12-381 Keystore format.

<h2 id="tocS_BuilderConfig">BuilderConfig</h2>
<!-- backwards compatibility -->
<a id="schemabuilderconfig"></a>
<a id="schema_BuilderConfig"></a>
<a id="tocSbuilderconfig"></a>
<a id="tocsbuilderconfig"></a>

```json
{
  "min_bid": {},
  "builder_boost_factor": {},
  "builders": [
    {
      "url": "https://builder.example.com",
      "auth_data": "0x6275696c6465722e6578616d706c652e636f6d",
      "builder_pubkeys": [
        {}
      ],
      "max_execution_payment": {},
      "min_bid": {},
      "builder_boost_factor": {}
    }
  ]
}
```

How a validator public key sources blocks from builders.

An empty `builders` list requests bids from no builder, overriding any builders the validator
client is configured with globally; with a `builder_boost_factor` of `0` the key also prefers
its local build. This differs from having no configuration, which follows the validator client
in full.

`BuilderConfig` carries a `min_bid` and a `builder_boost_factor` that are this key's defaults.
An entry that omits its own takes the default, so one value covers every builder without being
repeated on each entry, and the defaults also apply to p2p bids.

The validator client resolves the configuration before it reaches the beacon node. An omitted
`builders` list resolves to the builders the validator client is configured with globally, or
to an empty list if there are none, and this key's defaults apply to those entries all the
same. Within an entry, an omitted `min_bid` or `builder_boost_factor` takes this key's
default, and then the validator client's own configuration; an omitted
`max_execution_payment` takes the validator client's configuration; an omitted `auth_data` is
derived from the entry's `url` as described in `BuilderEntry`; an omitted `builder_pubkeys`
resolves to the empty list.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|min_bid|object|false|none|none|
|builder_boost_factor|object|false|none|none|
|builders|[[BuilderEntry](#schemabuilderentry)]|false|none|The builders this key sources bids from, replacing any the validator client is configured<br>with. Omit this field to use the validator client's builders instead. Send an empty array to<br>use none, so no bid is requested from any builder and p2p bids remain this key's only<br>source.<br>|

<h2 id="tocS_BuilderEntry">BuilderEntry</h2>
<!-- backwards compatibility -->
<a id="schemabuilderentry"></a>
<a id="schema_BuilderEntry"></a>
<a id="tocSbuilderentry"></a>
<a id="tocsbuilderentry"></a>

```json
{
  "url": "https://builder.example.com",
  "auth_data": "0x6275696c6465722e6578616d706c652e636f6d",
  "builder_pubkeys": [
    {}
  ],
  "max_execution_payment": {},
  "min_bid": {},
  "builder_boost_factor": {}
}
```

One builder a validator public key may source blocks from.

No two entries may share both their `url` and their `auth_data`. `url` is compared as the
exact string and `auth_data` as the decoded bytes, so hex case does not distinguish entries,
and an omitted `auth_data` is compared as the value the validator client would derive for it.
One request is made per entry, so several entries MAY share a `url` with different `auth_data`,
since several builders may be reachable at one `url`.

See [produceBlockV4](https://ethereum.github.io/beacon-APIs/#/Validator/produceBlockV4) for the
selection rule.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|url|string(uri)|true|none|The URL this entry's requests are sent to.<br>|
|auth_data|string|false|none|Opaque data used to authenticate this validator's requests to the builder. Agreed with the<br>builder out of band and placed verbatim in the `BuilderRequestAuth.data` the validator<br>signs. The builder checks the signature and the exact bytes. Its meaning is left to the two<br>parties (for example, a shared secret). At most `MAX_BUILDER_AUTH_DATA_SIZE` (4096) bytes.<br><br>The keymanager treats this value as opaque bytes: it only ever compares `auth_data` values<br>for equality, and never parses or inspects them. When no value has been agreed with the<br>builder out of band, the caller SHOULD set `auth_data` to the hex encoded<br>[default auth data](https://github.com/ethereum/builder-specs/blob/main/specs/gloas/validator.md#default-auth-data)<br>derived from the builder URL, its hostname: it is deterministic, distinct per builder, and<br>requires no coordination between the signers of a distributed validator. That is purely a<br>convention about what tooling writes into the field.<br><br>Omitting it leaves the validator client to derive it from the entry's `url` the same way,<br>since the builder requires authentication on every bid request. A zero-length `auth_data`<br>is invalid.<br>|
|builder_pubkeys|[object]|false|none|The builder BLS public keys this entry accepts bids from. Empty or omitted accepts any<br>builder; otherwise a bid not signed by one of them MUST NOT be accepted.<br>|
|max_execution_payment|object|false|none|none|
|min_bid|object|false|none|none|
|builder_boost_factor|object|false|none|none|

<h2 id="tocS_FeeRecipient">FeeRecipient</h2>
<!-- backwards compatibility -->
<a id="schemafeerecipient"></a>
<a id="schema_FeeRecipient"></a>
<a id="tocSfeerecipient"></a>
<a id="tocsfeerecipient"></a>

```json
{
  "pubkey": "0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a",
  "ethaddress": "0xAbcF8e0d4e9587369b2301D0790347320302cc09"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|pubkey|[Pubkey](#schemapubkey)|false|none|The validator's BLS public key, uniquely identifying them. _48-bytes, hex encoded with 0x prefix, case insensitive._<br>|
|ethaddress|[EthAddress](#schemaethaddress)|true|none|An address on the execution (Ethereum 1) network.|

<h2 id="tocS_GasLimit">GasLimit</h2>
<!-- backwards compatibility -->
<a id="schemagaslimit"></a>
<a id="schema_GasLimit"></a>
<a id="tocSgaslimit"></a>
<a id="tocsgaslimit"></a>

```json
{
  "pubkey": "0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a",
  "gas_limit": "30000000"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|pubkey|[Pubkey](#schemapubkey)|false|none|The validator's BLS public key, uniquely identifying them. _48-bytes, hex encoded with 0x prefix, case insensitive._<br>|
|gas_limit|[Uint64](#schemauint64)|true|none|none|

<h2 id="tocS_Graffiti">Graffiti</h2>
<!-- backwards compatibility -->
<a id="schemagraffiti"></a>
<a id="schema_Graffiti"></a>
<a id="tocSgraffiti"></a>
<a id="tocsgraffiti"></a>

```json
"plain text value"
```

Arbitrary data to set in the graffiti field of BeaconBlockBody

<h2 id="tocS_Uint64">Uint64</h2>
<!-- backwards compatibility -->
<a id="schemauint64"></a>
<a id="schema_Uint64"></a>
<a id="tocSuint64"></a>
<a id="tocsuint64"></a>

```json
"30000000"
```

<h2 id="tocS_SignerDefinition">SignerDefinition</h2>
<!-- backwards compatibility -->
<a id="schemasignerdefinition"></a>
<a id="schema_SignerDefinition"></a>
<a id="tocSsignerdefinition"></a>
<a id="tocssignerdefinition"></a>

```json
{
  "pubkey": "0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a",
  "url": "https://remote.signer",
  "readonly": true
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|pubkey|[Pubkey](#schemapubkey)|true|none|The validator's BLS public key, uniquely identifying them. _48-bytes, hex encoded with 0x prefix, case insensitive._<br>|
|url|string|false|none|URL to API implementing EIP-3030: BLS Remote Signer HTTP API|
|readonly|boolean|false|none|The signer associated with this pubkey cannot be deleted from the API|

<h2 id="tocS_ImportRemoteSignerDefinition">ImportRemoteSignerDefinition</h2>
<!-- backwards compatibility -->
<a id="schemaimportremotesignerdefinition"></a>
<a id="schema_ImportRemoteSignerDefinition"></a>
<a id="tocSimportremotesignerdefinition"></a>
<a id="tocsimportremotesignerdefinition"></a>

```json
{
  "pubkey": "0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a",
  "url": "https://remote.signer"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|pubkey|[Pubkey](#schemapubkey)|true|none|The validator's BLS public key, uniquely identifying them. _48-bytes, hex encoded with 0x prefix, case insensitive._<br>|
|url|string|false|none|URL to API implementing EIP-3030: BLS Remote Signer HTTP API|

<h2 id="tocS_SlashingProtectionData">SlashingProtectionData</h2>
<!-- backwards compatibility -->
<a id="schemaslashingprotectiondata"></a>
<a id="schema_SlashingProtectionData"></a>
<a id="tocSslashingprotectiondata"></a>
<a id="tocsslashingprotectiondata"></a>

```json
"{\"metadata\":{\"interchange_format_version\":\"5\",\"genesis_validators_root\":\"0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2\"},\"data\":[{\"pubkey\":\"0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a\",\"signed_blocks\":[],\"signed_attestations\":[]}]}"
```

JSON serialized representation of the slash protection data in format defined in EIP-3076: Slashing Protection Interchange Format.

<h2 id="tocS_ErrorResponse">ErrorResponse</h2>
<!-- backwards compatibility -->
<a id="schemaerrorresponse"></a>
<a id="schema_ErrorResponse"></a>
<a id="tocSerrorresponse"></a>
<a id="tocserrorresponse"></a>

```json
{
  "message": "description of the error that occurred"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|message|string|true|none|Detailed error message|

<h2 id="tocS_SignedVoluntaryExit">SignedVoluntaryExit</h2>
<!-- backwards compatibility -->
<a id="schemasignedvoluntaryexit"></a>
<a id="schema_SignedVoluntaryExit"></a>
<a id="tocSsignedvoluntaryexit"></a>
<a id="tocssignedvoluntaryexit"></a>

```json
{
  "message": {
    "epoch": {},
    "validator_index": {}
  },
  "signature": "0x1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505cc411d61252fb6cb3fa0017b679f8bb2305b26a285fa2737f175668d0dff91cc1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505"
}
```

The [`SignedVoluntaryExit`](https://github.com/ethereum/consensus-specs/blob/v1.0.1/specs/phase0/beacon-chain.md#signedvoluntaryexit) object from the CL spec.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|message|object|false|none|The [`VoluntaryExit`](https://github.com/ethereum/consensus-specs/blob/v1.0.1/specs/phase0/beacon-chain.md#voluntaryexit) object from the CL spec.|
|signature|string(hex)|false|none|none|
