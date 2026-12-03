<h1 id="sftpgo">SFTPGo v2.7.0</h1>

> Scroll down for code samples, example requests and responses. Select a language for code samples from the tabs above or the mobile navigation menu.

SFTPGo allows you to securely share your files over SFTP and optionally over HTTP/S, FTP/S and WebDAV as well.
Several storage backends are supported and they are configurable per-user, so you can serve a local directory for a user and an S3 bucket (or part of it) for another one.
SFTPGo also supports virtual folders, a virtual folder can use any of the supported storage backends. So you can have, for example, a user with the S3 backend mapping a Google Cloud Storage bucket (or part of it) on a specified path and an encrypted local filesystem on another one.
Virtual folders can be private or shared among multiple users, for shared virtual folders you can define different quota limits for each user.
SFTPGo supports groups to simplify the administration of multiple accounts by letting you assign settings once to a group, instead of multiple times to each individual user.
The SFTPGo WebClient allows end users to change their credentials, browse and manage their files in the browser and setup two-factor authentication which works with Authy, Google Authenticator and other compatible apps.
From the WebClient each authorized user can also create HTTP/S links to externally share files and folders securely, by setting limits to the number of downloads/uploads, protecting the share with a password, limiting access by source IP address, setting an automatic expiration date.

Base URLs:

* <a href="https://raw.githubusercontent.com/api/v2">https://raw.githubusercontent.com/api/v2</a>

Web: <a href="https://github.com/drakkan/sftpgo">API support</a> 
License: <a href="https://www.gnu.org/licenses/agpl-3.0.en.html">AGPL-3.0-only</a>

# Authentication

- HTTP Authentication, scheme: basic

- HTTP Authentication, scheme: bearer

* API Key (APIKeyAuth)
    - Parameter Name: **X-SFTPGO-API-KEY**, in: header. API key to use for authentication. API key authentication is intrinsically less secure than using a short lived JWT token. You should prefer API key authentication only for machine-to-machine communications in trusted environments. If no admin/user is associated to the provided key you need to add ".username" at the end of the key. For example if your API key is "6ajKLwswLccVBGpZGv596G.ySAXc8vtp9hMiwAuaLtzof" and you want to impersonate the admin with username "myadmin" you have to use "6ajKLwswLccVBGpZGv596G.ySAXc8vtp9hMiwAuaLtzof.myadmin" as API key. When using API key authentication you cannot manage API keys, update the impersonated admin, change password or public keys for the impersonated user.

<h1 id="sftpgo-healthcheck">healthcheck</h1>

## health check

<a id="opIdhealthz"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/healthz
```

`GET /healthz`

This endpoint can be used to check if the application is running and responding to requests

<h3 id="health-check-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|Inline|

<aside class="success">
This operation does not require authentication
</aside>

<h1 id="sftpgo-token">token</h1>

## Get a new admin access token

<a id="opIdget_token"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/token \
  -H 'Accept: application/json' \
  -H "Authorization: Basic ${CREDENTIALS}"
```

`GET /token`

Returns an access token and its expiration

<h3 id="get-a-new-admin-access-token-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|X-SFTPGO-OTP|header|string|false|If you have 2FA configured for the admin attempting to log in you need to set the authentication code using this header parameter|

> Example responses

> 200 Response

```json
{
  "access_token": "string",
  "expires_at": "1970-01-01T00:00:00Z"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="get-a-new-admin-access-token-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[Token](#schematoken)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BasicAuth
</aside>

## Invalidate an admin access token

<a id="opIdlogout"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/logout \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /logout`

Allows to invalidate an admin token before its expiration

> Example responses

> 200 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="invalidate-an-admin-access-token-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth
</aside>

## Get a new user access token

<a id="opIdget_user_token"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/user/token \
  -H 'Accept: application/json' \
  -H "Authorization: Basic ${CREDENTIALS}"
```

`GET /user/token`

Returns an access token and its expiration

<h3 id="get-a-new-user-access-token-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|X-SFTPGO-OTP|header|string|false|If you have 2FA configured, for the HTTP protocol, for the user attempting to log in you need to set the authentication code using this header parameter|

> Example responses

> 200 Response

```json
{
  "access_token": "string",
  "expires_at": "1970-01-01T00:00:00Z"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="get-a-new-user-access-token-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[Token](#schematoken)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BasicAuth
</aside>

## Invalidate a user access token

<a id="opIdclient_logout"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/user/logout \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /user/logout`

Allows to invalidate a client token before its expiration

> Example responses

> 200 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="invalidate-a-user-access-token-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth
</aside>

<h1 id="sftpgo-maintenance">maintenance</h1>

## Get version details

<a id="opIdget_version"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/version \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /version`

Returns version details such as the version number, build date, commit hash and enabled features

> Example responses

> 200 Response

```json
{
  "version": "string",
  "build_date": "string",
  "commit_hash": "string",
  "features": [
    "string"
  ]
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="get-version-details-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[VersionInfo](#schemaversioninfo)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Get status

<a id="opIdget_status"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/status \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /status`

Retrieves the status of the active services

> Example responses

> 200 Response

```json
{
  "ssh": {
    "is_active": true,
    "bindings": [
      {
        "address": "string",
        "port": 0,
        "apply_proxy_config": true
      }
    ],
    "host_keys": [
      {
        "path": "string",
        "fingerprint": "string",
        "algorithms": [
          "string"
        ]
      }
    ],
    "ssh_commands": [
      "string"
    ],
    "authentications": [
      "publickey"
    ],
    "public_key_algorithms": [
      "string"
    ],
    "macs": [
      "string"
    ],
    "kex_algorithms": [
      "string"
    ],
    "ciphers": [
      "string"
    ]
  },
  "ftp": {
    "is_active": true,
    "bindings": [
      {
        "address": "string",
        "port": 0,
        "apply_proxy_config": true,
        "tls_mode": 0,
        "min_tls_version": 12,
        "force_passive_ip": "string",
        "passive_ip_overrides": [
          {
            "networks": [
              "string"
            ],
            "ip": "string"
          }
        ],
        "client_auth_type": 0,
        "tls_cipher_suites": [
          "string"
        ],
        "passive_connections_security": 0,
        "active_connections_security": 0,
        "ignore_ascii_transfer_type": 0,
        "debug": true
      }
    ],
    "passive_port_range": {
      "start": 0,
      "end": 0
    }
  },
  "webdav": {
    "is_active": true,
    "bindings": [
      {
        "address": "string",
        "port": 0,
        "enable_https": true,
        "min_tls_version": 12,
        "client_auth_type": 0,
        "tls_cipher_suites": [
          "string"
        ],
        "prefix": "string",
        "proxy_allowed": [
          "string"
        ]
      }
    ]
  },
  "data_provider": {
    "is_active": true,
    "driver": "string",
    "error": "string"
  },
  "defender": {
    "is_active": true
  },
  "mfa": {
    "is_active": true,
    "totp_configs": [
      {
        "name": "string",
        "issuer": "string",
        "algo": "sha1"
      }
    ]
  },
  "allow_list": {
    "is_active": true
  },
  "rate_limiters": {
    "is_active": true,
    "protocols": [
      "SSH"
    ]
  }
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="get-status-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ServicesStatus](#schemaservicesstatus)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Dump data

<a id="opIddumpdata"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/dumpdata \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /dumpdata`

Backups data as data provider independent JSON. The backup can be saved in a local file on the server, to avoid exposing sensitive data over the network, or returned as response body. The output of dumpdata can be used as input for loaddata

<h3 id="dump-data-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|output-file|query|string|false|Path for the file to write the JSON serialized data to. This path is relative to the configured "backups_path". If this file already exists it will be overwritten. To return the backup as response body set `output_data` to true instead.|
|output-data|query|integer|false|output data:<br>  * `0` or any other value != 1, the backup will be saved to a file on the server, `output_file` is required<br>  * `1` the backup will be returned as response body<br>|
|indent|query|integer|false|indent:<br>  * `0` no indentation. This is the default<br>  * `1` format the output JSON<br>|
|scopes|query|[[DumpDataScopes](#schemadumpdatascopes)]|false|You can limit the dump contents to the specified scopes. Empty or missing means any supported scope. Scopes must be specified comma separated|

#### Enumerated Values

|Parameter|Value|
|---|---|
|output-data|0|
|output-data|1|
|indent|0|
|indent|1|
|scopes|users|
|scopes|folders|
|scopes|groups|
|scopes|admins|
|scopes|api_keys|
|scopes|shares|
|scopes|actions|
|scopes|rules|
|scopes|roles|
|scopes|ip_lists|
|scopes|configs|

> Example responses

> 200 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="dump-data-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|Inline|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<h3 id="dump-data-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*oneOf*|[ApiResponse](#schemaapiresponse)|false|none|none|
|*oneOf*|[BackupData](#schemabackupdata)|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Load data from path

<a id="opIdloaddata_from_file"></a>

> Code samples

```bash
curl 'http://localhost:8080/api/v2/loaddata?input-file=string' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /loaddata`

Restores SFTPGo data from a JSON backup file on the server. Objects will be restored one by one and the restore is stopped if a object cannot be added or updated, so it could happen a partial restore

<h3 id="load-data-from-path-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|input-file|query|string|true|Path for the file to read the JSON serialized data from. This can be an absolute path or a path relative to the configured "backups_path". The max allowed file size is 10MB|
|scan-quota|query|integer|false|Quota scan:<br>  * `0` no quota scan is done, the imported users/folders will have used_quota_size and used_quota_files = 0 or the existing values if they already exists. This is the default<br>  * `1` scan quota<br>  * `2` scan quota if the user has quota restrictions<br>required: false<br>|
|mode|query|integer|false|Mode:<br>  * `0` New objects are added, existing ones are updated. This is the default<br>  * `1` New objects are added, existing ones are not modified<br>  * `2` New objects are added, existing ones are updated and connected users are disconnected and so forced to use the new configuration<br>|

#### Enumerated Values

|Parameter|Value|
|---|---|
|scan-quota|0|
|scan-quota|1|
|scan-quota|2|
|mode|0|
|mode|1|
|mode|2|

> Example responses

> 200 Response

```json
{
  "message": "Data restored"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="load-data-from-path-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Load data

<a id="opIdloaddata_from_request_body"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/loaddata \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "users": [
      {
        "id": 1,
        "status": 0,
        "username": "string",
        "email": "user@example.com",
        "description": "string",
        "expiration_date": 0,
        "password": "password",
        "public_keys": [
          "ecdsa-sha2-nistp256 AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABBBEUWwDwEWhTbF0MqAsp/oXK1HR2cElhM8oo1uVmL3ZeDKDiTm4ljMr92wfTgIGDqIoxmVqgYIkAOAhuykAVWBzc= user@host"
        ],
        "has_password": true,
        "home_dir": "string",
        "virtual_folders": [
          {
            "id": 1,
            "name": "string",
            "mapped_path": "string",
            "description": "string",
            "used_quota_size": 0,
            "used_quota_files": 0,
            "last_quota_update": 0,
            "users": [
              "string"
            ],
            "filesystem": {
              "provider": 0,
              "osconfig": {
                "read_buffer_size": 0,
                "write_buffer_size": 0
              },
              "s3config": {
                "bucket": "string",
                "region": "string",
                "access_key": "string",
                "access_secret": {
                  "status": "Plain",
                  "payload": "string",
                  "key": "string",
                  "additional_data": "string",
                  "mode": 0
                },
                "sse_customer_key": {
                  "status": "Plain",
                  "payload": "string",
                  "key": "string",
                  "additional_data": "string",
                  "mode": 0
                },
                "role_arn": "string",
                "session_token": "string",
                "endpoint": "string",
                "storage_class": "string",
                "acl": "string",
                "upload_part_size": 0,
                "upload_concurrency": 0,
                "upload_part_max_time": 0,
                "download_part_size": 0,
                "download_concurrency": 0,
                "download_part_max_time": 0,
                "force_path_style": true,
                "key_prefix": "folder/subfolder/"
              },
              "gcsconfig": {
                "bucket": "string",
                "credentials": {
                  "status": "Plain",
                  "payload": "string",
                  "key": "string",
                  "additional_data": "string",
                  "mode": 0
                },
                "automatic_credentials": 0,
                "storage_class": "string",
                "acl": "string",
                "key_prefix": "folder/subfolder/",
                "upload_part_size": 0,
                "upload_part_max_time": 0
              },
              "azblobconfig": {
                "container": "string",
                "account_name": "string",
                "account_key": {
                  "status": "Plain",
                  "payload": "string",
                  "key": "string",
                  "additional_data": "string",
                  "mode": 0
                },
                "sas_url": {
                  "status": "Plain",
                  "payload": "string",
                  "key": "string",
                  "additional_data": "string",
                  "mode": 0
                },
                "endpoint": "string",
                "upload_part_size": 0,
                "upload_concurrency": 0,
                "download_part_size": 0,
                "download_concurrency": 0,
                "access_tier": "",
                "key_prefix": "folder/subfolder/",
                "use_emulator": true
              },
              "cryptconfig": {
                "passphrase": {
                  "status": "Plain",
                  "payload": "string",
                  "key": "string",
                  "additional_data": "string",
                  "mode": 0
                },
                "read_buffer_size": 0,
                "write_buffer_size": 0
              },
              "sftpconfig": {
                "endpoint": "string",
                "username": "string",
                "password": {
                  "status": "Plain",
                  "payload": "string",
                  "key": "string",
                  "additional_data": "string",
                  "mode": 0
                },
                "private_key": {
                  "status": "Plain",
                  "payload": "string",
                  "key": "string",
                  "additional_data": "string",
                  "mode": 0
                },
                "key_passphrase": {
                  "status": "Plain",
                  "payload": "string",
                  "key": "string",
                  "additional_data": "string",
                  "mode": 0
                },
                "fingerprints": [
                  "string"
                ],
                "prefix": "string",
                "disable_concurrent_reads": true,
                "buffer_size": 2,
                "equality_check_mode": 0
              },
              "httpconfig": {
                "endpoint": "string",
                "username": "string",
                "password": {
                  "status": "Plain",
                  "payload": "string",
                  "key": "string",
                  "additional_data": "string",
                  "mode": 0
                },
                "api_key": {
                  "status": "Plain",
                  "payload": "string",
                  "key": "string",
                  "additional_data": "string",
                  "mode": 0
                },
                "skip_tls_verify": true,
                "equality_check_mode": 0
              }
            },
            "virtual_path": "string",
            "quota_size": 0,
            "quota_files": 0,
            "subpath": "string"
          }
        ],
        "uid": 0,
        "gid": 0,
        "max_sessions": 0,
        "quota_size": 0,
        "quota_files": 0,
        "permissions": {
          "/": [
            "*"
          ],
          "/somedir": [
            "list",
            "download"
          ]
        },
        "used_quota_size": 0,
        "used_quota_files": 0,
        "last_quota_update": 0,
        "upload_bandwidth": 0,
        "download_bandwidth": 0,
        "upload_data_transfer": 0,
        "download_data_transfer": 0,
        "total_data_transfer": 0,
        "used_upload_data_transfer": 0,
        "used_download_data_transfer": 0,
        "created_at": 0,
        "updated_at": 0,
        "last_login": 0,
        "first_download": 0,
        "first_upload": 0,
        "last_password_change": 0,
        "filters": {
          "allowed_ip": [
            "192.0.2.0/24",
            "2001:db8::/32"
          ],
          "denied_ip": [
            "172.16.0.0/16"
          ],
          "denied_login_methods": [
            "publickey"
          ],
          "denied_protocols": [
            "SSH"
          ],
          "file_patterns": [
            {
              "path": "string",
              "allowed_patterns": [
                "*.jpg",
                "a*b?.png"
              ],
              "denied_patterns": [
                "*.zip"
              ],
              "deny_policy": 0
            }
          ],
          "max_upload_file_size": 0,
          "tls_username": "string",
          "hooks": {
            "external_auth_disabled": false,
            "pre_login_disabled": false,
            "check_password_disabled": false
          },
          "disable_fs_checks": false,
          "web_client": [
            "publickey-change-disabled"
          ],
          "allow_api_key_auth": true,
          "user_type": "",
          "bandwidth_limits": [
            {
              "sources": [
                "string"
              ],
              "upload_bandwidth": 0,
              "download_bandwidth": 0
            }
          ],
          "external_auth_cache_time": 0,
          "start_directory": "string",
          "two_factor_protocols": [
            "SSH"
          ],
          "ftp_security": 0,
          "is_anonymous": true,
          "default_shares_expiration": 0,
          "max_shares_expiration": 0,
          "password_expiration": 0,
          "password_strength": 0,
          "access_time": [
            {
              "day_of_week": 0,
              "from": "string",
              "to": "string"
            }
          ],
          "require_password_change": true,
          "totp_config": {
            "enabled": true,
            "config_name": "string",
            "secret": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "protocols": [
              "SSH"
            ]
          },
          "recovery_codes": [
            {
              "secret": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "used": true
            }
          ],
          "tls_certs": [
            "string"
          ],
          "additional_emails": [
            "user@example.com"
          ]
        },
        "filesystem": {
          "provider": 0,
          "osconfig": {
            "read_buffer_size": 0,
            "write_buffer_size": 0
          },
          "s3config": {
            "bucket": "string",
            "region": "string",
            "access_key": "string",
            "access_secret": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "sse_customer_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "role_arn": "string",
            "session_token": "string",
            "endpoint": "string",
            "storage_class": "string",
            "acl": "string",
            "upload_part_size": 0,
            "upload_concurrency": 0,
            "upload_part_max_time": 0,
            "download_part_size": 0,
            "download_concurrency": 0,
            "download_part_max_time": 0,
            "force_path_style": true,
            "key_prefix": "folder/subfolder/"
          },
          "gcsconfig": {
            "bucket": "string",
            "credentials": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "automatic_credentials": 0,
            "storage_class": "string",
            "acl": "string",
            "key_prefix": "folder/subfolder/",
            "upload_part_size": 0,
            "upload_part_max_time": 0
          },
          "azblobconfig": {
            "container": "string",
            "account_name": "string",
            "account_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "sas_url": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "endpoint": "string",
            "upload_part_size": 0,
            "upload_concurrency": 0,
            "download_part_size": 0,
            "download_concurrency": 0,
            "access_tier": "",
            "key_prefix": "folder/subfolder/",
            "use_emulator": true
          },
          "cryptconfig": {
            "passphrase": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "read_buffer_size": 0,
            "write_buffer_size": 0
          },
          "sftpconfig": {
            "endpoint": "string",
            "username": "string",
            "password": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "private_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "key_passphrase": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "fingerprints": [
              "string"
            ],
            "prefix": "string",
            "disable_concurrent_reads": true,
            "buffer_size": 2,
            "equality_check_mode": 0
          },
          "httpconfig": {
            "endpoint": "string",
            "username": "string",
            "password": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "api_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "skip_tls_verify": true,
            "equality_check_mode": 0
          }
        },
        "additional_info": "string",
        "groups": [
          {
            "name": "string",
            "type": 1
          }
        ],
        "oidc_custom_fields": {},
        "role": "string"
      }
    ],
    "folders": [
      {
        "id": 1,
        "name": "string",
        "mapped_path": "string",
        "description": "string",
        "used_quota_size": 0,
        "used_quota_files": 0,
        "last_quota_update": 0,
        "users": [
          "string"
        ],
        "filesystem": {
          "provider": 0,
          "osconfig": {
            "read_buffer_size": 0,
            "write_buffer_size": 0
          },
          "s3config": {
            "bucket": "string",
            "region": "string",
            "access_key": "string",
            "access_secret": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "sse_customer_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "role_arn": "string",
            "session_token": "string",
            "endpoint": "string",
            "storage_class": "string",
            "acl": "string",
            "upload_part_size": 0,
            "upload_concurrency": 0,
            "upload_part_max_time": 0,
            "download_part_size": 0,
            "download_concurrency": 0,
            "download_part_max_time": 0,
            "force_path_style": true,
            "key_prefix": "folder/subfolder/"
          },
          "gcsconfig": {
            "bucket": "string",
            "credentials": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "automatic_credentials": 0,
            "storage_class": "string",
            "acl": "string",
            "key_prefix": "folder/subfolder/",
            "upload_part_size": 0,
            "upload_part_max_time": 0
          },
          "azblobconfig": {
            "container": "string",
            "account_name": "string",
            "account_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "sas_url": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "endpoint": "string",
            "upload_part_size": 0,
            "upload_concurrency": 0,
            "download_part_size": 0,
            "download_concurrency": 0,
            "access_tier": "",
            "key_prefix": "folder/subfolder/",
            "use_emulator": true
          },
          "cryptconfig": {
            "passphrase": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "read_buffer_size": 0,
            "write_buffer_size": 0
          },
          "sftpconfig": {
            "endpoint": "string",
            "username": "string",
            "password": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "private_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "key_passphrase": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "fingerprints": [
              "string"
            ],
            "prefix": "string",
            "disable_concurrent_reads": true,
            "buffer_size": 2,
            "equality_check_mode": 0
          },
          "httpconfig": {
            "endpoint": "string",
            "username": "string",
            "password": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "api_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "skip_tls_verify": true,
            "equality_check_mode": 0
          }
        }
      }
    ],
    "groups": [
      {
        "id": 1,
        "name": "string",
        "description": "string",
        "created_at": 0,
        "updated_at": 0,
        "user_settings": {
          "home_dir": "string",
          "max_sessions": 0,
          "quota_size": 0,
          "quota_files": 0,
          "permissions": {
            "/": [
              "*"
            ],
            "/somedir": [
              "list",
              "download"
            ]
          },
          "upload_bandwidth": 0,
          "download_bandwidth": 0,
          "upload_data_transfer": 0,
          "download_data_transfer": 0,
          "total_data_transfer": 0,
          "expires_in": 0,
          "filters": {
            "allowed_ip": [
              "192.0.2.0/24",
              "2001:db8::/32"
            ],
            "denied_ip": [
              "172.16.0.0/16"
            ],
            "denied_login_methods": [
              "publickey"
            ],
            "denied_protocols": [
              "SSH"
            ],
            "file_patterns": [
              {
                "path": "string",
                "allowed_patterns": [
                  "*.jpg",
                  "a*b?.png"
                ],
                "denied_patterns": [
                  "*.zip"
                ],
                "deny_policy": 0
              }
            ],
            "max_upload_file_size": 0,
            "tls_username": "string",
            "hooks": {
              "external_auth_disabled": false,
              "pre_login_disabled": false,
              "check_password_disabled": false
            },
            "disable_fs_checks": false,
            "web_client": [
              "publickey-change-disabled"
            ],
            "allow_api_key_auth": true,
            "user_type": "",
            "bandwidth_limits": [
              {
                "sources": [
                  "string"
                ],
                "upload_bandwidth": 0,
                "download_bandwidth": 0
              }
            ],
            "external_auth_cache_time": 0,
            "start_directory": "string",
            "two_factor_protocols": [
              "SSH"
            ],
            "ftp_security": 0,
            "is_anonymous": true,
            "default_shares_expiration": 0,
            "max_shares_expiration": 0,
            "password_expiration": 0,
            "password_strength": 0,
            "access_time": [
              {
                "day_of_week": 0,
                "from": "string",
                "to": "string"
              }
            ]
          },
          "filesystem": {
            "provider": 0,
            "osconfig": {
              "read_buffer_size": 0,
              "write_buffer_size": 0
            },
            "s3config": {
              "bucket": "string",
              "region": "string",
              "access_key": "string",
              "access_secret": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "sse_customer_key": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "role_arn": "string",
              "session_token": "string",
              "endpoint": "string",
              "storage_class": "string",
              "acl": "string",
              "upload_part_size": 0,
              "upload_concurrency": 0,
              "upload_part_max_time": 0,
              "download_part_size": 0,
              "download_concurrency": 0,
              "download_part_max_time": 0,
              "force_path_style": true,
              "key_prefix": "folder/subfolder/"
            },
            "gcsconfig": {
              "bucket": "string",
              "credentials": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "automatic_credentials": 0,
              "storage_class": "string",
              "acl": "string",
              "key_prefix": "folder/subfolder/",
              "upload_part_size": 0,
              "upload_part_max_time": 0
            },
            "azblobconfig": {
              "container": "string",
              "account_name": "string",
              "account_key": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "sas_url": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "endpoint": "string",
              "upload_part_size": 0,
              "upload_concurrency": 0,
              "download_part_size": 0,
              "download_concurrency": 0,
              "access_tier": "",
              "key_prefix": "folder/subfolder/",
              "use_emulator": true
            },
            "cryptconfig": {
              "passphrase": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "read_buffer_size": 0,
              "write_buffer_size": 0
            },
            "sftpconfig": {
              "endpoint": "string",
              "username": "string",
              "password": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "private_key": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "key_passphrase": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "fingerprints": [
                "string"
              ],
              "prefix": "string",
              "disable_concurrent_reads": true,
              "buffer_size": 2,
              "equality_check_mode": 0
            },
            "httpconfig": {
              "endpoint": "string",
              "username": "string",
              "password": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "api_key": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "skip_tls_verify": true,
              "equality_check_mode": 0
            }
          }
        },
        "virtual_folders": [
          {
            "id": 1,
            "name": "string",
            "mapped_path": "string",
            "description": "string",
            "used_quota_size": 0,
            "used_quota_files": 0,
            "last_quota_update": 0,
            "users": [
              "string"
            ],
            "filesystem": {
              "provider": 0,
              "osconfig": {
                "read_buffer_size": 0,
                "write_buffer_size": 0
              },
              "s3config": {
                "bucket": "string",
                "region": "string",
                "access_key": "string",
                "access_secret": {
                  "status": "Plain",
                  "payload": "string",
                  "key": "string",
                  "additional_data": "string",
                  "mode": 0
                },
                "sse_customer_key": {
                  "status": "Plain",
                  "payload": "string",
                  "key": "string",
                  "additional_data": "string",
                  "mode": 0
                },
                "role_arn": "string",
                "session_token": "string",
                "endpoint": "string",
                "storage_class": "string",
                "acl": "string",
                "upload_part_size": 0,
                "upload_concurrency": 0,
                "upload_part_max_time": 0,
                "download_part_size": 0,
                "download_concurrency": 0,
                "download_part_max_time": 0,
                "force_path_style": true,
                "key_prefix": "folder/subfolder/"
              },
              "gcsconfig": {
                "bucket": "string",
                "credentials": {
                  "status": "Plain",
                  "payload": "string",
                  "key": "string",
                  "additional_data": "string",
                  "mode": 0
                },
                "automatic_credentials": 0,
                "storage_class": "string",
                "acl": "string",
                "key_prefix": "folder/subfolder/",
                "upload_part_size": 0,
                "upload_part_max_time": 0
              },
              "azblobconfig": {
                "container": "string",
                "account_name": "string",
                "account_key": {
                  "status": "Plain",
                  "payload": "string",
                  "key": "string",
                  "additional_data": "string",
                  "mode": 0
                },
                "sas_url": {
                  "status": "Plain",
                  "payload": "string",
                  "key": "string",
                  "additional_data": "string",
                  "mode": 0
                },
                "endpoint": "string",
                "upload_part_size": 0,
                "upload_concurrency": 0,
                "download_part_size": 0,
                "download_concurrency": 0,
                "access_tier": "",
                "key_prefix": "folder/subfolder/",
                "use_emulator": true
              },
              "cryptconfig": {
                "passphrase": {
                  "status": "Plain",
                  "payload": "string",
                  "key": "string",
                  "additional_data": "string",
                  "mode": 0
                },
                "read_buffer_size": 0,
                "write_buffer_size": 0
              },
              "sftpconfig": {
                "endpoint": "string",
                "username": "string",
                "password": {
                  "status": "Plain",
                  "payload": "string",
                  "key": "string",
                  "additional_data": "string",
                  "mode": 0
                },
                "private_key": {
                  "status": "Plain",
                  "payload": "string",
                  "key": "string",
                  "additional_data": "string",
                  "mode": 0
                },
                "key_passphrase": {
                  "status": "Plain",
                  "payload": "string",
                  "key": "string",
                  "additional_data": "string",
                  "mode": 0
                },
                "fingerprints": [
                  "string"
                ],
                "prefix": "string",
                "disable_concurrent_reads": true,
                "buffer_size": 2,
                "equality_check_mode": 0
              },
              "httpconfig": {
                "endpoint": "string",
                "username": "string",
                "password": {
                  "status": "Plain",
                  "payload": "string",
                  "key": "string",
                  "additional_data": "string",
                  "mode": 0
                },
                "api_key": {
                  "status": "Plain",
                  "payload": "string",
                  "key": "string",
                  "additional_data": "string",
                  "mode": 0
                },
                "skip_tls_verify": true,
                "equality_check_mode": 0
              }
            },
            "virtual_path": "string",
            "quota_size": 0,
            "quota_files": 0,
            "subpath": "string"
          }
        ],
        "users": [
          "string"
        ],
        "admins": [
          "string"
        ]
      }
    ],
    "admins": [
      {
        "id": 1,
        "status": 0,
        "username": "string",
        "description": "string",
        "password": "password",
        "email": "user@example.com",
        "permissions": [
          "*"
        ],
        "filters": {
          "allow_list": [
            "192.0.2.0/24",
            "2001:db8::/32"
          ],
          "allow_api_key_auth": true,
          "require_two_factor": true,
          "require_password_change": true,
          "totp_config": {
            "enabled": true,
            "config_name": "string",
            "secret": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            }
          },
          "recovery_codes": [
            {
              "secret": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "used": true
            }
          ],
          "preferences": {
            "hide_user_page_sections": 0,
            "default_users_expiration": 0
          }
        },
        "additional_info": "string",
        "groups": [
          {
            "name": "string",
            "options": {
              "add_to_users_as": 0
            }
          }
        ],
        "created_at": 0,
        "updated_at": 0,
        "last_login": 0,
        "role": "string"
      }
    ],
    "api_keys": [
      {
        "id": "string",
        "name": "string",
        "key": "password",
        "scope": 1,
        "created_at": 0,
        "updated_at": 0,
        "last_use_at": 0,
        "expires_at": 0,
        "description": "string",
        "user": "string",
        "admin": "string"
      }
    ],
    "shares": [
      {
        "id": "string",
        "name": "string",
        "description": "string",
        "scope": 1,
        "paths": [
          "/dir1",
          "/dir2/file.txt",
          "/dir3/subdir"
        ],
        "username": "string",
        "created_at": 0,
        "updated_at": 0,
        "last_use_at": 0,
        "expires_at": 0,
        "password": "string",
        "max_tokens": 0,
        "used_tokens": 0,
        "allow_from": [
          "192.0.2.0/24",
          "2001:db8::/32"
        ]
      }
    ],
    "event_actions": [
      {
        "id": 1,
        "name": "string",
        "description": "string",
        "type": 1,
        "options": {
          "http_config": {
            "endpoint": "https://example.com",
            "username": "string",
            "password": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "headers": [
              {
                "key": "string",
                "value": "string"
              }
            ],
            "timeout": 1,
            "skip_tls_verify": true,
            "method": "GET",
            "query_parameters": [
              {
                "key": "string",
                "value": "string"
              }
            ],
            "body": "string",
            "parts": [
              {
                "name": "string",
                "headers": [
                  {
                    "key": "string",
                    "value": "string"
                  }
                ],
                "filepath": "string",
                "body": "string"
              }
            ]
          },
          "cmd_config": {
            "cmd": "string",
            "args": [
              "string"
            ],
            "timeout": 1,
            "env_vars": [
              {
                "key": "string",
                "value": "string"
              }
            ]
          },
          "email_config": {
            "recipients": [
              "string"
            ],
            "bcc": [
              "string"
            ],
            "subject": "string",
            "body": "string",
            "content_type": 0,
            "attachments": [
              "string"
            ]
          },
          "retention_config": {
            "folders": [
              {
                "path": "/",
                "retention": 24,
                "delete_empty_dirs": true
              }
            ]
          },
          "fs_config": {
            "type": 1,
            "renames": [
              {
                "key": "string",
                "value": "string",
                "update_modtime": true
              }
            ],
            "mkdirs": [
              "string"
            ],
            "deletes": [
              "string"
            ],
            "exist": [
              "string"
            ],
            "copy": [
              {
                "key": "string",
                "value": "string"
              }
            ],
            "compress": {
              "name": "string",
              "paths": [
                "string"
              ]
            }
          },
          "pwd_expiration_config": {
            "threshold": 0
          },
          "user_inactivity_config": {
            "disable_threshold": 0,
            "delete_threshold": 0
          },
          "idp_config": {
            "mode": 0,
            "template_user": "string",
            "template_admin": "string"
          }
        },
        "rules": [
          "string"
        ],
        "order": 0,
        "relation_options": {
          "is_failure_action": true,
          "stop_on_failure": true,
          "execute_sync": true
        }
      }
    ],
    "event_rules": [
      {
        "id": 1,
        "name": "string",
        "status": 0,
        "description": "string",
        "created_at": 0,
        "updated_at": 0,
        "trigger": 1,
        "conditions": {
          "fs_events": [
            "upload"
          ],
          "provider_events": [
            "add"
          ],
          "schedules": [
            {
              "hour": "string",
              "day_of_week": "string",
              "day_of_month": "string",
              "month": "string"
            }
          ],
          "idp_login_event": 0,
          "options": {
            "names": [
              {
                "pattern": "string",
                "inverse_match": true
              }
            ],
            "group_names": [
              {
                "pattern": "string",
                "inverse_match": true
              }
            ],
            "role_names": [
              {
                "pattern": "string",
                "inverse_match": true
              }
            ],
            "fs_paths": [
              {
                "pattern": "string",
                "inverse_match": true
              }
            ],
            "protocols": [
              "SFTP"
            ],
            "provider_objects": [
              "user"
            ],
            "min_size": 0,
            "max_size": 0,
            "event_statuses": [
              1
            ],
            "concurrent_execution": true
          }
        },
        "actions": [
          {
            "id": 1,
            "name": "string",
            "description": "string",
            "type": 1,
            "options": {
              "http_config": {
                "endpoint": "https://example.com",
                "username": "string",
                "password": {
                  "status": "Plain",
                  "payload": "string",
                  "key": "string",
                  "additional_data": "string",
                  "mode": 0
                },
                "headers": [
                  {
                    "key": "string",
                    "value": "string"
                  }
                ],
                "timeout": 1,
                "skip_tls_verify": true,
                "method": "GET",
                "query_parameters": [
                  {
                    "key": "string",
                    "value": "string"
                  }
                ],
                "body": "string",
                "parts": [
                  {
                    "name": "string",
                    "headers": [
                      {
                        "key": "string",
                        "value": "string"
                      }
                    ],
                    "filepath": "string",
                    "body": "string"
                  }
                ]
              },
              "cmd_config": {
                "cmd": "string",
                "args": [
                  "string"
                ],
                "timeout": 1,
                "env_vars": [
                  {
                    "key": "string",
                    "value": "string"
                  }
                ]
              },
              "email_config": {
                "recipients": [
                  "string"
                ],
                "bcc": [
                  "string"
                ],
                "subject": "string",
                "body": "string",
                "content_type": 0,
                "attachments": [
                  "string"
                ]
              },
              "retention_config": {
                "folders": [
                  {
                    "path": "/",
                    "retention": 24,
                    "delete_empty_dirs": true
                  }
                ]
              },
              "fs_config": {
                "type": 1,
                "renames": [
                  {
                    "key": "string",
                    "value": "string",
                    "update_modtime": true
                  }
                ],
                "mkdirs": [
                  "string"
                ],
                "deletes": [
                  "string"
                ],
                "exist": [
                  "string"
                ],
                "copy": [
                  {
                    "key": "string",
                    "value": "string"
                  }
                ],
                "compress": {
                  "name": "string",
                  "paths": [
                    "string"
                  ]
                }
              },
              "pwd_expiration_config": {
                "threshold": 0
              },
              "user_inactivity_config": {
                "disable_threshold": 0,
                "delete_threshold": 0
              },
              "idp_config": {
                "mode": 0,
                "template_user": "string",
                "template_admin": "string"
              }
            },
            "rules": [
              "string"
            ],
            "order": 0,
            "relation_options": {
              "is_failure_action": true,
              "stop_on_failure": true,
              "execute_sync": true
            }
          }
        ]
      }
    ],
    "roles": [
      {
        "id": 1,
        "name": "string",
        "description": "string",
        "created_at": 0,
        "updated_at": 0,
        "users": [
          "string"
        ],
        "admins": [
          "string"
        ]
      }
    ],
    "version": 0
  }'
```

`POST /loaddata`

Restores SFTPGo data from a JSON backup. Objects will be restored one by one and the restore is stopped if a object cannot be added or updated, so it could happen a partial restore

> Body parameter

```json
{
  "users": [
    {
      "id": 1,
      "status": 0,
      "username": "string",
      "email": "user@example.com",
      "description": "string",
      "expiration_date": 0,
      "password": "password",
      "public_keys": [
        "ecdsa-sha2-nistp256 AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABBBEUWwDwEWhTbF0MqAsp/oXK1HR2cElhM8oo1uVmL3ZeDKDiTm4ljMr92wfTgIGDqIoxmVqgYIkAOAhuykAVWBzc= user@host"
      ],
      "has_password": true,
      "home_dir": "string",
      "virtual_folders": [
        {
          "id": 1,
          "name": "string",
          "mapped_path": "string",
          "description": "string",
          "used_quota_size": 0,
          "used_quota_files": 0,
          "last_quota_update": 0,
          "users": [
            "string"
          ],
          "filesystem": {
            "provider": 0,
            "osconfig": {
              "read_buffer_size": 0,
              "write_buffer_size": 0
            },
            "s3config": {
              "bucket": "string",
              "region": "string",
              "access_key": "string",
              "access_secret": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "sse_customer_key": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "role_arn": "string",
              "session_token": "string",
              "endpoint": "string",
              "storage_class": "string",
              "acl": "string",
              "upload_part_size": 0,
              "upload_concurrency": 0,
              "upload_part_max_time": 0,
              "download_part_size": 0,
              "download_concurrency": 0,
              "download_part_max_time": 0,
              "force_path_style": true,
              "key_prefix": "folder/subfolder/"
            },
            "gcsconfig": {
              "bucket": "string",
              "credentials": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "automatic_credentials": 0,
              "storage_class": "string",
              "acl": "string",
              "key_prefix": "folder/subfolder/",
              "upload_part_size": 0,
              "upload_part_max_time": 0
            },
            "azblobconfig": {
              "container": "string",
              "account_name": "string",
              "account_key": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "sas_url": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "endpoint": "string",
              "upload_part_size": 0,
              "upload_concurrency": 0,
              "download_part_size": 0,
              "download_concurrency": 0,
              "access_tier": "",
              "key_prefix": "folder/subfolder/",
              "use_emulator": true
            },
            "cryptconfig": {
              "passphrase": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "read_buffer_size": 0,
              "write_buffer_size": 0
            },
            "sftpconfig": {
              "endpoint": "string",
              "username": "string",
              "password": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "private_key": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "key_passphrase": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "fingerprints": [
                "string"
              ],
              "prefix": "string",
              "disable_concurrent_reads": true,
              "buffer_size": 2,
              "equality_check_mode": 0
            },
            "httpconfig": {
              "endpoint": "string",
              "username": "string",
              "password": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "api_key": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "skip_tls_verify": true,
              "equality_check_mode": 0
            }
          },
          "virtual_path": "string",
          "quota_size": 0,
          "quota_files": 0,
          "subpath": "string"
        }
      ],
      "uid": 0,
      "gid": 0,
      "max_sessions": 0,
      "quota_size": 0,
      "quota_files": 0,
      "permissions": {
        "/": [
          "*"
        ],
        "/somedir": [
          "list",
          "download"
        ]
      },
      "used_quota_size": 0,
      "used_quota_files": 0,
      "last_quota_update": 0,
      "upload_bandwidth": 0,
      "download_bandwidth": 0,
      "upload_data_transfer": 0,
      "download_data_transfer": 0,
      "total_data_transfer": 0,
      "used_upload_data_transfer": 0,
      "used_download_data_transfer": 0,
      "created_at": 0,
      "updated_at": 0,
      "last_login": 0,
      "first_download": 0,
      "first_upload": 0,
      "last_password_change": 0,
      "filters": {
        "allowed_ip": [
          "192.0.2.0/24",
          "2001:db8::/32"
        ],
        "denied_ip": [
          "172.16.0.0/16"
        ],
        "denied_login_methods": [
          "publickey"
        ],
        "denied_protocols": [
          "SSH"
        ],
        "file_patterns": [
          {
            "path": "string",
            "allowed_patterns": [
              "*.jpg",
              "a*b?.png"
            ],
            "denied_patterns": [
              "*.zip"
            ],
            "deny_policy": 0
          }
        ],
        "max_upload_file_size": 0,
        "tls_username": "string",
        "hooks": {
          "external_auth_disabled": false,
          "pre_login_disabled": false,
          "check_password_disabled": false
        },
        "disable_fs_checks": false,
        "web_client": [
          "publickey-change-disabled"
        ],
        "allow_api_key_auth": true,
        "user_type": "",
        "bandwidth_limits": [
          {
            "sources": [
              "string"
            ],
            "upload_bandwidth": 0,
            "download_bandwidth": 0
          }
        ],
        "external_auth_cache_time": 0,
        "start_directory": "string",
        "two_factor_protocols": [
          "SSH"
        ],
        "ftp_security": 0,
        "is_anonymous": true,
        "default_shares_expiration": 0,
        "max_shares_expiration": 0,
        "password_expiration": 0,
        "password_strength": 0,
        "access_time": [
          {
            "day_of_week": 0,
            "from": "string",
            "to": "string"
          }
        ],
        "require_password_change": true,
        "totp_config": {
          "enabled": true,
          "config_name": "string",
          "secret": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "protocols": [
            "SSH"
          ]
        },
        "recovery_codes": [
          {
            "secret": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "used": true
          }
        ],
        "tls_certs": [
          "string"
        ],
        "additional_emails": [
          "user@example.com"
        ]
      },
      "filesystem": {
        "provider": 0,
        "osconfig": {
          "read_buffer_size": 0,
          "write_buffer_size": 0
        },
        "s3config": {
          "bucket": "string",
          "region": "string",
          "access_key": "string",
          "access_secret": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "sse_customer_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "role_arn": "string",
          "session_token": "string",
          "endpoint": "string",
          "storage_class": "string",
          "acl": "string",
          "upload_part_size": 0,
          "upload_concurrency": 0,
          "upload_part_max_time": 0,
          "download_part_size": 0,
          "download_concurrency": 0,
          "download_part_max_time": 0,
          "force_path_style": true,
          "key_prefix": "folder/subfolder/"
        },
        "gcsconfig": {
          "bucket": "string",
          "credentials": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "automatic_credentials": 0,
          "storage_class": "string",
          "acl": "string",
          "key_prefix": "folder/subfolder/",
          "upload_part_size": 0,
          "upload_part_max_time": 0
        },
        "azblobconfig": {
          "container": "string",
          "account_name": "string",
          "account_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "sas_url": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "endpoint": "string",
          "upload_part_size": 0,
          "upload_concurrency": 0,
          "download_part_size": 0,
          "download_concurrency": 0,
          "access_tier": "",
          "key_prefix": "folder/subfolder/",
          "use_emulator": true
        },
        "cryptconfig": {
          "passphrase": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "read_buffer_size": 0,
          "write_buffer_size": 0
        },
        "sftpconfig": {
          "endpoint": "string",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "private_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "key_passphrase": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "fingerprints": [
            "string"
          ],
          "prefix": "string",
          "disable_concurrent_reads": true,
          "buffer_size": 2,
          "equality_check_mode": 0
        },
        "httpconfig": {
          "endpoint": "string",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "api_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "skip_tls_verify": true,
          "equality_check_mode": 0
        }
      },
      "additional_info": "string",
      "groups": [
        {
          "name": "string",
          "type": 1
        }
      ],
      "oidc_custom_fields": {},
      "role": "string"
    }
  ],
  "folders": [
    {
      "id": 1,
      "name": "string",
      "mapped_path": "string",
      "description": "string",
      "used_quota_size": 0,
      "used_quota_files": 0,
      "last_quota_update": 0,
      "users": [
        "string"
      ],
      "filesystem": {
        "provider": 0,
        "osconfig": {
          "read_buffer_size": 0,
          "write_buffer_size": 0
        },
        "s3config": {
          "bucket": "string",
          "region": "string",
          "access_key": "string",
          "access_secret": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "sse_customer_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "role_arn": "string",
          "session_token": "string",
          "endpoint": "string",
          "storage_class": "string",
          "acl": "string",
          "upload_part_size": 0,
          "upload_concurrency": 0,
          "upload_part_max_time": 0,
          "download_part_size": 0,
          "download_concurrency": 0,
          "download_part_max_time": 0,
          "force_path_style": true,
          "key_prefix": "folder/subfolder/"
        },
        "gcsconfig": {
          "bucket": "string",
          "credentials": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "automatic_credentials": 0,
          "storage_class": "string",
          "acl": "string",
          "key_prefix": "folder/subfolder/",
          "upload_part_size": 0,
          "upload_part_max_time": 0
        },
        "azblobconfig": {
          "container": "string",
          "account_name": "string",
          "account_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "sas_url": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "endpoint": "string",
          "upload_part_size": 0,
          "upload_concurrency": 0,
          "download_part_size": 0,
          "download_concurrency": 0,
          "access_tier": "",
          "key_prefix": "folder/subfolder/",
          "use_emulator": true
        },
        "cryptconfig": {
          "passphrase": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "read_buffer_size": 0,
          "write_buffer_size": 0
        },
        "sftpconfig": {
          "endpoint": "string",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "private_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "key_passphrase": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "fingerprints": [
            "string"
          ],
          "prefix": "string",
          "disable_concurrent_reads": true,
          "buffer_size": 2,
          "equality_check_mode": 0
        },
        "httpconfig": {
          "endpoint": "string",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "api_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "skip_tls_verify": true,
          "equality_check_mode": 0
        }
      }
    }
  ],
  "groups": [
    {
      "id": 1,
      "name": "string",
      "description": "string",
      "created_at": 0,
      "updated_at": 0,
      "user_settings": {
        "home_dir": "string",
        "max_sessions": 0,
        "quota_size": 0,
        "quota_files": 0,
        "permissions": {
          "/": [
            "*"
          ],
          "/somedir": [
            "list",
            "download"
          ]
        },
        "upload_bandwidth": 0,
        "download_bandwidth": 0,
        "upload_data_transfer": 0,
        "download_data_transfer": 0,
        "total_data_transfer": 0,
        "expires_in": 0,
        "filters": {
          "allowed_ip": [
            "192.0.2.0/24",
            "2001:db8::/32"
          ],
          "denied_ip": [
            "172.16.0.0/16"
          ],
          "denied_login_methods": [
            "publickey"
          ],
          "denied_protocols": [
            "SSH"
          ],
          "file_patterns": [
            {
              "path": "string",
              "allowed_patterns": [
                "*.jpg",
                "a*b?.png"
              ],
              "denied_patterns": [
                "*.zip"
              ],
              "deny_policy": 0
            }
          ],
          "max_upload_file_size": 0,
          "tls_username": "string",
          "hooks": {
            "external_auth_disabled": false,
            "pre_login_disabled": false,
            "check_password_disabled": false
          },
          "disable_fs_checks": false,
          "web_client": [
            "publickey-change-disabled"
          ],
          "allow_api_key_auth": true,
          "user_type": "",
          "bandwidth_limits": [
            {
              "sources": [
                "string"
              ],
              "upload_bandwidth": 0,
              "download_bandwidth": 0
            }
          ],
          "external_auth_cache_time": 0,
          "start_directory": "string",
          "two_factor_protocols": [
            "SSH"
          ],
          "ftp_security": 0,
          "is_anonymous": true,
          "default_shares_expiration": 0,
          "max_shares_expiration": 0,
          "password_expiration": 0,
          "password_strength": 0,
          "access_time": [
            {
              "day_of_week": 0,
              "from": "string",
              "to": "string"
            }
          ]
        },
        "filesystem": {
          "provider": 0,
          "osconfig": {
            "read_buffer_size": 0,
            "write_buffer_size": 0
          },
          "s3config": {
            "bucket": "string",
            "region": "string",
            "access_key": "string",
            "access_secret": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "sse_customer_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "role_arn": "string",
            "session_token": "string",
            "endpoint": "string",
            "storage_class": "string",
            "acl": "string",
            "upload_part_size": 0,
            "upload_concurrency": 0,
            "upload_part_max_time": 0,
            "download_part_size": 0,
            "download_concurrency": 0,
            "download_part_max_time": 0,
            "force_path_style": true,
            "key_prefix": "folder/subfolder/"
          },
          "gcsconfig": {
            "bucket": "string",
            "credentials": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "automatic_credentials": 0,
            "storage_class": "string",
            "acl": "string",
            "key_prefix": "folder/subfolder/",
            "upload_part_size": 0,
            "upload_part_max_time": 0
          },
          "azblobconfig": {
            "container": "string",
            "account_name": "string",
            "account_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "sas_url": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "endpoint": "string",
            "upload_part_size": 0,
            "upload_concurrency": 0,
            "download_part_size": 0,
            "download_concurrency": 0,
            "access_tier": "",
            "key_prefix": "folder/subfolder/",
            "use_emulator": true
          },
          "cryptconfig": {
            "passphrase": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "read_buffer_size": 0,
            "write_buffer_size": 0
          },
          "sftpconfig": {
            "endpoint": "string",
            "username": "string",
            "password": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "private_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "key_passphrase": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "fingerprints": [
              "string"
            ],
            "prefix": "string",
            "disable_concurrent_reads": true,
            "buffer_size": 2,
            "equality_check_mode": 0
          },
          "httpconfig": {
            "endpoint": "string",
            "username": "string",
            "password": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "api_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "skip_tls_verify": true,
            "equality_check_mode": 0
          }
        }
      },
      "virtual_folders": [
        {
          "id": 1,
          "name": "string",
          "mapped_path": "string",
          "description": "string",
          "used_quota_size": 0,
          "used_quota_files": 0,
          "last_quota_update": 0,
          "users": [
            "string"
          ],
          "filesystem": {
            "provider": 0,
            "osconfig": {
              "read_buffer_size": 0,
              "write_buffer_size": 0
            },
            "s3config": {
              "bucket": "string",
              "region": "string",
              "access_key": "string",
              "access_secret": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "sse_customer_key": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "role_arn": "string",
              "session_token": "string",
              "endpoint": "string",
              "storage_class": "string",
              "acl": "string",
              "upload_part_size": 0,
              "upload_concurrency": 0,
              "upload_part_max_time": 0,
              "download_part_size": 0,
              "download_concurrency": 0,
              "download_part_max_time": 0,
              "force_path_style": true,
              "key_prefix": "folder/subfolder/"
            },
            "gcsconfig": {
              "bucket": "string",
              "credentials": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "automatic_credentials": 0,
              "storage_class": "string",
              "acl": "string",
              "key_prefix": "folder/subfolder/",
              "upload_part_size": 0,
              "upload_part_max_time": 0
            },
            "azblobconfig": {
              "container": "string",
              "account_name": "string",
              "account_key": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "sas_url": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "endpoint": "string",
              "upload_part_size": 0,
              "upload_concurrency": 0,
              "download_part_size": 0,
              "download_concurrency": 0,
              "access_tier": "",
              "key_prefix": "folder/subfolder/",
              "use_emulator": true
            },
            "cryptconfig": {
              "passphrase": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "read_buffer_size": 0,
              "write_buffer_size": 0
            },
            "sftpconfig": {
              "endpoint": "string",
              "username": "string",
              "password": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "private_key": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "key_passphrase": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "fingerprints": [
                "string"
              ],
              "prefix": "string",
              "disable_concurrent_reads": true,
              "buffer_size": 2,
              "equality_check_mode": 0
            },
            "httpconfig": {
              "endpoint": "string",
              "username": "string",
              "password": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "api_key": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "skip_tls_verify": true,
              "equality_check_mode": 0
            }
          },
          "virtual_path": "string",
          "quota_size": 0,
          "quota_files": 0,
          "subpath": "string"
        }
      ],
      "users": [
        "string"
      ],
      "admins": [
        "string"
      ]
    }
  ],
  "admins": [
    {
      "id": 1,
      "status": 0,
      "username": "string",
      "description": "string",
      "password": "password",
      "email": "user@example.com",
      "permissions": [
        "*"
      ],
      "filters": {
        "allow_list": [
          "192.0.2.0/24",
          "2001:db8::/32"
        ],
        "allow_api_key_auth": true,
        "require_two_factor": true,
        "require_password_change": true,
        "totp_config": {
          "enabled": true,
          "config_name": "string",
          "secret": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          }
        },
        "recovery_codes": [
          {
            "secret": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "used": true
          }
        ],
        "preferences": {
          "hide_user_page_sections": 0,
          "default_users_expiration": 0
        }
      },
      "additional_info": "string",
      "groups": [
        {
          "name": "string",
          "options": {
            "add_to_users_as": 0
          }
        }
      ],
      "created_at": 0,
      "updated_at": 0,
      "last_login": 0,
      "role": "string"
    }
  ],
  "api_keys": [
    {
      "id": "string",
      "name": "string",
      "key": "password",
      "scope": 1,
      "created_at": 0,
      "updated_at": 0,
      "last_use_at": 0,
      "expires_at": 0,
      "description": "string",
      "user": "string",
      "admin": "string"
    }
  ],
  "shares": [
    {
      "id": "string",
      "name": "string",
      "description": "string",
      "scope": 1,
      "paths": [
        "/dir1",
        "/dir2/file.txt",
        "/dir3/subdir"
      ],
      "username": "string",
      "created_at": 0,
      "updated_at": 0,
      "last_use_at": 0,
      "expires_at": 0,
      "password": "string",
      "max_tokens": 0,
      "used_tokens": 0,
      "allow_from": [
        "192.0.2.0/24",
        "2001:db8::/32"
      ]
    }
  ],
  "event_actions": [
    {
      "id": 1,
      "name": "string",
      "description": "string",
      "type": 1,
      "options": {
        "http_config": {
          "endpoint": "https://example.com",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "headers": [
            {
              "key": "string",
              "value": "string"
            }
          ],
          "timeout": 1,
          "skip_tls_verify": true,
          "method": "GET",
          "query_parameters": [
            {
              "key": "string",
              "value": "string"
            }
          ],
          "body": "string",
          "parts": [
            {
              "name": "string",
              "headers": [
                {
                  "key": "string",
                  "value": "string"
                }
              ],
              "filepath": "string",
              "body": "string"
            }
          ]
        },
        "cmd_config": {
          "cmd": "string",
          "args": [
            "string"
          ],
          "timeout": 1,
          "env_vars": [
            {
              "key": "string",
              "value": "string"
            }
          ]
        },
        "email_config": {
          "recipients": [
            "string"
          ],
          "bcc": [
            "string"
          ],
          "subject": "string",
          "body": "string",
          "content_type": 0,
          "attachments": [
            "string"
          ]
        },
        "retention_config": {
          "folders": [
            {
              "path": "/",
              "retention": 24,
              "delete_empty_dirs": true
            }
          ]
        },
        "fs_config": {
          "type": 1,
          "renames": [
            {
              "key": "string",
              "value": "string",
              "update_modtime": true
            }
          ],
          "mkdirs": [
            "string"
          ],
          "deletes": [
            "string"
          ],
          "exist": [
            "string"
          ],
          "copy": [
            {
              "key": "string",
              "value": "string"
            }
          ],
          "compress": {
            "name": "string",
            "paths": [
              "string"
            ]
          }
        },
        "pwd_expiration_config": {
          "threshold": 0
        },
        "user_inactivity_config": {
          "disable_threshold": 0,
          "delete_threshold": 0
        },
        "idp_config": {
          "mode": 0,
          "template_user": "string",
          "template_admin": "string"
        }
      },
      "rules": [
        "string"
      ],
      "order": 0,
      "relation_options": {
        "is_failure_action": true,
        "stop_on_failure": true,
        "execute_sync": true
      }
    }
  ],
  "event_rules": [
    {
      "id": 1,
      "name": "string",
      "status": 0,
      "description": "string",
      "created_at": 0,
      "updated_at": 0,
      "trigger": 1,
      "conditions": {
        "fs_events": [
          "upload"
        ],
        "provider_events": [
          "add"
        ],
        "schedules": [
          {
            "hour": "string",
            "day_of_week": "string",
            "day_of_month": "string",
            "month": "string"
          }
        ],
        "idp_login_event": 0,
        "options": {
          "names": [
            {
              "pattern": "string",
              "inverse_match": true
            }
          ],
          "group_names": [
            {
              "pattern": "string",
              "inverse_match": true
            }
          ],
          "role_names": [
            {
              "pattern": "string",
              "inverse_match": true
            }
          ],
          "fs_paths": [
            {
              "pattern": "string",
              "inverse_match": true
            }
          ],
          "protocols": [
            "SFTP"
          ],
          "provider_objects": [
            "user"
          ],
          "min_size": 0,
          "max_size": 0,
          "event_statuses": [
            1
          ],
          "concurrent_execution": true
        }
      },
      "actions": [
        {
          "id": 1,
          "name": "string",
          "description": "string",
          "type": 1,
          "options": {
            "http_config": {
              "endpoint": "https://example.com",
              "username": "string",
              "password": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "headers": [
                {
                  "key": "string",
                  "value": "string"
                }
              ],
              "timeout": 1,
              "skip_tls_verify": true,
              "method": "GET",
              "query_parameters": [
                {
                  "key": "string",
                  "value": "string"
                }
              ],
              "body": "string",
              "parts": [
                {
                  "name": "string",
                  "headers": [
                    {
                      "key": "string",
                      "value": "string"
                    }
                  ],
                  "filepath": "string",
                  "body": "string"
                }
              ]
            },
            "cmd_config": {
              "cmd": "string",
              "args": [
                "string"
              ],
              "timeout": 1,
              "env_vars": [
                {
                  "key": "string",
                  "value": "string"
                }
              ]
            },
            "email_config": {
              "recipients": [
                "string"
              ],
              "bcc": [
                "string"
              ],
              "subject": "string",
              "body": "string",
              "content_type": 0,
              "attachments": [
                "string"
              ]
            },
            "retention_config": {
              "folders": [
                {
                  "path": "/",
                  "retention": 24,
                  "delete_empty_dirs": true
                }
              ]
            },
            "fs_config": {
              "type": 1,
              "renames": [
                {
                  "key": "string",
                  "value": "string",
                  "update_modtime": true
                }
              ],
              "mkdirs": [
                "string"
              ],
              "deletes": [
                "string"
              ],
              "exist": [
                "string"
              ],
              "copy": [
                {
                  "key": "string",
                  "value": "string"
                }
              ],
              "compress": {
                "name": "string",
                "paths": [
                  "string"
                ]
              }
            },
            "pwd_expiration_config": {
              "threshold": 0
            },
            "user_inactivity_config": {
              "disable_threshold": 0,
              "delete_threshold": 0
            },
            "idp_config": {
              "mode": 0,
              "template_user": "string",
              "template_admin": "string"
            }
          },
          "rules": [
            "string"
          ],
          "order": 0,
          "relation_options": {
            "is_failure_action": true,
            "stop_on_failure": true,
            "execute_sync": true
          }
        }
      ]
    }
  ],
  "roles": [
    {
      "id": 1,
      "name": "string",
      "description": "string",
      "created_at": 0,
      "updated_at": 0,
      "users": [
        "string"
      ],
      "admins": [
        "string"
      ]
    }
  ],
  "version": 0
}
```

<h3 id="load-data-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|scan-quota|query|integer|false|Quota scan:<br>  * `0` no quota scan is done, the imported users/folders will have used_quota_size and used_quota_files = 0 or the existing values if they already exists. This is the default<br>  * `1` scan quota<br>  * `2` scan quota if the user has quota restrictions<br>required: false<br>|
|mode|query|integer|false|Mode:<br>  * `0` New objects are added, existing ones are updated. This is the default<br>  * `1` New objects are added, existing ones are not modified<br>  * `2` New objects are added, existing ones are updated and connected users are disconnected and so forced to use the new configuration<br>|
|body|body|[BackupData](#schemabackupdata)|true|none|
|» users|body|[[User](#schemauser)]|false|none|
|» folders|body|[[BaseVirtualFolder](#schemabasevirtualfolder)]|false|none|
|» groups|body|[[Group](#schemagroup)]|false|none|
|» admins|body|[[Admin](#schemaadmin)]|false|none|
|» api_keys|body|[[APIKey](#schemaapikey)]|false|none|
|» shares|body|[[Share](#schemashare)]|false|none|
|» event_actions|body|[[EventAction](#schemaeventaction)]|false|none|
|» event_rules|body|[[EventRule](#schemaeventrule)]|false|none|
|» roles|body|[[Role](#schemarole)]|false|none|
|» version|body|integer|false|none|

#### Enumerated Values

|Parameter|Value|
|---|---|
|scan-quota|0|
|scan-quota|1|
|scan-quota|2|
|mode|0|
|mode|1|
|mode|2|

> Example responses

> 200 Response

```json
{
  "message": "Data restored"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="load-data-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

<h1 id="sftpgo-admins">admins</h1>

## Change admin password

<a id="opIdchange_admin_password"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/admin/changepwd \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "current_password": "string",
    "new_password": "string"
  }'
```

`PUT /admin/changepwd`

Changes the password for the logged in admin

> Body parameter

```json
{
  "current_password": "string",
  "new_password": "string"
}
```

<h3 id="change-admin-password-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[PwdChange](#schemapwdchange)|true|none|
|» current_password|body|string|false|none|
|» new_password|body|string|false|none|

> Example responses

> 200 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 409 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="change-admin-password-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|409|Conflict|Conflict|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth
</aside>

## Get admin profile

<a id="opIdget_admin_profile"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/admin/profile \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /admin/profile`

Returns the profile for the logged in admin

> Example responses

> 200 Response

```json
{
  "email": "user@example.com",
  "description": "string",
  "allow_api_key_auth": true
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="get-admin-profile-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[AdminProfile](#schemaadminprofile)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth
</aside>

## Update admin profile

<a id="opIdupdate_admin_profile"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/admin/profile \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "email": "user@example.com",
    "description": "string",
    "allow_api_key_auth": true
  }'
```

`PUT /admin/profile`

Allows to update the profile for the logged in admin

> Body parameter

```json
{
  "email": "user@example.com",
  "description": "string",
  "allow_api_key_auth": true
}
```

<h3 id="update-admin-profile-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[AdminProfile](#schemaadminprofile)|true|none|
|» email|body|string(email)|false|none|
|» description|body|string|false|none|
|» allow_api_key_auth|body|boolean|false|If enabled, you can impersonate this admin, in REST API, using an API key. If disabled admin credentials are required for impersonation|

> Example responses

> 200 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 409 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="update-admin-profile-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|409|Conflict|Conflict|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth
</aside>

## Get recovery codes

<a id="opIdget_admin_recovery_codes"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/admin/2fa/recoverycodes \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /admin/2fa/recoverycodes`

Returns the recovery codes for the logged in admin. Recovery codes can be used if the admin loses access to their second factor auth device. Recovery codes are returned unencrypted

> Example responses

> 200 Response

```json
[
  {
    "secret": {
      "status": "Plain",
      "payload": "string",
      "key": "string",
      "additional_data": "string",
      "mode": 0
    },
    "used": true
  }
]
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="get-recovery-codes-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|Inline|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<h3 id="get-recovery-codes-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[RecoveryCode](#schemarecoverycode)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth
</aside>

## Generate recovery codes

<a id="opIdgenerate_admin_recovery_codes"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/admin/2fa/recoverycodes \
  -X POST \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`POST /admin/2fa/recoverycodes`

Generates new recovery codes for the logged in admin. Generating new recovery codes you automatically invalidate old ones

> Example responses

> 200 Response

```json
[
  "string"
]
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 409 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="generate-recovery-codes-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|Inline|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|409|Conflict|Conflict|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<h3 id="generate-recovery-codes-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[string]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth
</aside>

## Get available TOTP configuration

<a id="opIdget_admin_totp_configs"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/admin/totp/configs \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /admin/totp/configs`

Returns the available TOTP configurations for the logged in admin

> Example responses

> 200 Response

```json
[
  {
    "name": "string",
    "issuer": "string",
    "algo": "sha1"
  }
]
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="get-available-totp-configuration-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|Inline|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<h3 id="get-available-totp-configuration-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[TOTPConfig](#schematotpconfig)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth
</aside>

## Generate a new TOTP secret

<a id="opIdgenerate_admin_totp_secret"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/admin/totp/generate \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "config_name": "string"
  }'
```

`POST /admin/totp/generate`

Generates a new TOTP secret, including the QR code as png, using the specified configuration for the logged in admin

> Body parameter

```json
{
  "config_name": "string"
}
```

<h3 id="generate-a-new-totp-secret-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|true|none|
|» config_name|body|string|false|name of the configuration to use to generate the secret|

> Example responses

> 200 Response

```json
{
  "config_name": "string",
  "issuer": "string",
  "secret": "string",
  "url": "string",
  "qr_code": "string"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="generate-a-new-totp-secret-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|Inline|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<h3 id="generate-a-new-totp-secret-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|config_name|string|false|none|none|
|issuer|string|false|none|none|
|secret|string|false|none|none|
|url|string|false|none|none|
|qr_code|string(byte)|false|none|QR code png encoded as BASE64|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth
</aside>

## Validate a one time authentication code

<a id="opIdvalidate_admin_totp_secret"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/admin/totp/validate \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "config_name": "string",
    "passcode": "string",
    "secret": "string"
  }'
```

`POST /admin/totp/validate`

Checks if the given authentication code can be validated using the specified secret and config name

> Body parameter

```json
{
  "config_name": "string",
  "passcode": "string",
  "secret": "string"
}
```

<h3 id="validate-a-one-time-authentication-code-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|true|none|
|» config_name|body|string|false|name of the configuration to use to validate the passcode|
|» passcode|body|string|false|passcode to validate|
|» secret|body|string|false|secret to use to validate the passcode|

> Example responses

> 200 Response

```json
{
  "message": "Passcode successfully validated"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="validate-a-one-time-authentication-code-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth
</aside>

## Save a TOTP config

<a id="opIdsave_admin_totp_config"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/admin/totp/save \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "enabled": true,
    "config_name": "string",
    "secret": {
      "status": "Plain",
      "payload": "string",
      "key": "string",
      "additional_data": "string",
      "mode": 0
    }
  }'
```

`POST /admin/totp/save`

Saves the specified TOTP config for the logged in admin

> Body parameter

```json
{
  "enabled": true,
  "config_name": "string",
  "secret": {
    "status": "Plain",
    "payload": "string",
    "key": "string",
    "additional_data": "string",
    "mode": 0
  }
}
```

<h3 id="save-a-totp-config-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[AdminTOTPConfig](#schemaadmintotpconfig)|true|none|
|» enabled|body|boolean|false|none|
|» config_name|body|string|false|This name must be defined within the "totp" section of the SFTPGo configuration file. You will be unable to save a user/admin referencing a missing config_name|
|» secret|body|[Secret](#schemasecret)|false|The secret is encrypted before saving, so to set a new secret you must provide a payload and set the status to "Plain". The encryption key and additional data will be generated automatically. If you set the status to "Redacted" the existing secret will be preserved|

> Example responses

> 200 Response

```json
{
  "message": "TOTP configuration saved"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 409 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="save-a-totp-config-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|409|Conflict|Conflict|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth
</aside>

## Get admins

<a id="opIdget_admins"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/admins \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /admins`

Returns an array with one or more admins. For security reasons hashed passwords are omitted in the response

<h3 id="get-admins-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|offset|query|integer|false|none|
|limit|query|integer|false|The maximum number of items to return. Max value is 500, default is 100|
|order|query|string|false|Ordering admins by username. Default ASC|

#### Enumerated Values

|Parameter|Value|
|---|---|
|order|ASC|
|order|DESC|

> Example responses

> 200 Response

```json
[
  {
    "id": 1,
    "status": 0,
    "username": "string",
    "description": "string",
    "password": "password",
    "email": "user@example.com",
    "permissions": [
      "*"
    ],
    "filters": {
      "allow_list": [
        "192.0.2.0/24",
        "2001:db8::/32"
      ],
      "allow_api_key_auth": true,
      "require_two_factor": true,
      "require_password_change": true,
      "totp_config": {
        "enabled": true,
        "config_name": "string",
        "secret": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        }
      },
      "recovery_codes": [
        {
          "secret": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "used": true
        }
      ],
      "preferences": {
        "hide_user_page_sections": 0,
        "default_users_expiration": 0
      }
    },
    "additional_info": "string",
    "groups": [
      {
        "name": "string",
        "options": {
          "add_to_users_as": 0
        }
      }
    ],
    "created_at": 0,
    "updated_at": 0,
    "last_login": 0,
    "role": "string"
  }
]
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="get-admins-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|Inline|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<h3 id="get-admins-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[Admin](#schemaadmin)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Add admin

<a id="opIdadd_admin"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/admins \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "id": 1,
    "status": 0,
    "username": "string",
    "description": "string",
    "password": "password",
    "email": "user@example.com",
    "permissions": [
      "*"
    ],
    "filters": {
      "allow_list": [
        "192.0.2.0/24",
        "2001:db8::/32"
      ],
      "allow_api_key_auth": true,
      "require_two_factor": true,
      "require_password_change": true,
      "totp_config": {
        "enabled": true,
        "config_name": "string",
        "secret": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        }
      },
      "recovery_codes": [
        {
          "secret": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "used": true
        }
      ],
      "preferences": {
        "hide_user_page_sections": 0,
        "default_users_expiration": 0
      }
    },
    "additional_info": "string",
    "groups": [
      {
        "name": "string",
        "options": {
          "add_to_users_as": 0
        }
      }
    ],
    "created_at": 0,
    "updated_at": 0,
    "last_login": 0,
    "role": "string"
  }'
```

`POST /admins`

Adds a new admin. Recovery codes and TOTP configuration cannot be set using this API: each admin must use the specific APIs

> Body parameter

```json
{
  "id": 1,
  "status": 0,
  "username": "string",
  "description": "string",
  "password": "password",
  "email": "user@example.com",
  "permissions": [
    "*"
  ],
  "filters": {
    "allow_list": [
      "192.0.2.0/24",
      "2001:db8::/32"
    ],
    "allow_api_key_auth": true,
    "require_two_factor": true,
    "require_password_change": true,
    "totp_config": {
      "enabled": true,
      "config_name": "string",
      "secret": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      }
    },
    "recovery_codes": [
      {
        "secret": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "used": true
      }
    ],
    "preferences": {
      "hide_user_page_sections": 0,
      "default_users_expiration": 0
    }
  },
  "additional_info": "string",
  "groups": [
    {
      "name": "string",
      "options": {
        "add_to_users_as": 0
      }
    }
  ],
  "created_at": 0,
  "updated_at": 0,
  "last_login": 0,
  "role": "string"
}
```

<h3 id="add-admin-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[Admin](#schemaadmin)|true|none|
|» id|body|integer(int32)|false|none|
|» status|body|integer|false|status:<br>  * `0` user is disabled, login is not allowed<br>  * `1` user is enabled<br>|
|» username|body|string|false|username is unique|
|» description|body|string|false|optional description, for example the admin full name|
|» password|body|string(password)|false|Admin password. For security reasons this field is omitted when you search/get admins|
|» email|body|string(email)|false|none|
|» permissions|body|[[AdminPermissions](#schemaadminpermissions)]|false|none|
|» filters|body|[AdminFilters](#schemaadminfilters)|false|none|
|» additional_info|body|string|false|Free form text field|
|» groups|body|[[AdminGroupMapping](#schemaadmingroupmapping)]|false|Groups automatically selected for new users created by this admin. The admin will still be able to choose different groups. These settings are only used for this admin UI and they will be ignored in REST API/hooks.|
|» created_at|body|integer(int64)|false|creation time as unix timestamp in milliseconds. It will be 0 for admins created before v2.2.0|
|» updated_at|body|integer(int64)|false|last update time as unix timestamp in milliseconds|
|» last_login|body|integer(int64)|false|Last user login as unix timestamp in milliseconds. It is saved at most once every 10 minutes|
|» role|body|string|false|If set the admin can only administer users with the same role. Role admins cannot have the "*" permission|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» status|0|
|» status|1|
|» permissions|*|
|» permissions|add_users|
|» permissions|edit_users|
|» permissions|del_users|
|» permissions|view_users|
|» permissions|view_conns|
|» permissions|close_conns|
|» permissions|view_status|
|» permissions|manage_folders|
|» permissions|manage_groups|
|» permissions|quota_scans|
|» permissions|manage_defender|
|» permissions|view_defender|
|» permissions|view_events|
|» permissions|disable_mfa|

> Example responses

> 201 Response

```json
{
  "id": 1,
  "status": 0,
  "username": "string",
  "description": "string",
  "password": "password",
  "email": "user@example.com",
  "permissions": [
    "*"
  ],
  "filters": {
    "allow_list": [
      "192.0.2.0/24",
      "2001:db8::/32"
    ],
    "allow_api_key_auth": true,
    "require_two_factor": true,
    "require_password_change": true,
    "totp_config": {
      "enabled": true,
      "config_name": "string",
      "secret": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      }
    },
    "recovery_codes": [
      {
        "secret": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "used": true
      }
    ],
    "preferences": {
      "hide_user_page_sections": 0,
      "default_users_expiration": 0
    }
  },
  "additional_info": "string",
  "groups": [
    {
      "name": "string",
      "options": {
        "add_to_users_as": 0
      }
    }
  ],
  "created_at": 0,
  "updated_at": 0,
  "last_login": 0,
  "role": "string"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="add-admin-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|successful operation|[Admin](#schemaadmin)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|201|Location|string||URI of the newly created object|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Find admins by username

<a id="opIdget_admin_by_username"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/admins/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /admins/{username}`

Returns the admin with the given username, if it exists. For security reasons the hashed password is omitted in the response

<h3 id="find-admins-by-username-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|username|path|string|true|the admin username|

> Example responses

> 200 Response

```json
{
  "id": 1,
  "status": 0,
  "username": "string",
  "description": "string",
  "password": "password",
  "email": "user@example.com",
  "permissions": [
    "*"
  ],
  "filters": {
    "allow_list": [
      "192.0.2.0/24",
      "2001:db8::/32"
    ],
    "allow_api_key_auth": true,
    "require_two_factor": true,
    "require_password_change": true,
    "totp_config": {
      "enabled": true,
      "config_name": "string",
      "secret": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      }
    },
    "recovery_codes": [
      {
        "secret": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "used": true
      }
    ],
    "preferences": {
      "hide_user_page_sections": 0,
      "default_users_expiration": 0
    }
  },
  "additional_info": "string",
  "groups": [
    {
      "name": "string",
      "options": {
        "add_to_users_as": 0
      }
    }
  ],
  "created_at": 0,
  "updated_at": 0,
  "last_login": 0,
  "role": "string"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="find-admins-by-username-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[Admin](#schemaadmin)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Update admin

<a id="opIdupdate_admin"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/admins/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "id": 1,
    "status": 0,
    "username": "string",
    "description": "string",
    "password": "password",
    "email": "user@example.com",
    "permissions": [
      "*"
    ],
    "filters": {
      "allow_list": [
        "192.0.2.0/24",
        "2001:db8::/32"
      ],
      "allow_api_key_auth": true,
      "require_two_factor": true,
      "require_password_change": true,
      "totp_config": {
        "enabled": true,
        "config_name": "string",
        "secret": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        }
      },
      "recovery_codes": [
        {
          "secret": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "used": true
        }
      ],
      "preferences": {
        "hide_user_page_sections": 0,
        "default_users_expiration": 0
      }
    },
    "additional_info": "string",
    "groups": [
      {
        "name": "string",
        "options": {
          "add_to_users_as": 0
        }
      }
    ],
    "created_at": 0,
    "updated_at": 0,
    "last_login": 0,
    "role": "string"
  }'
```

`PUT /admins/{username}`

Updates an existing admin. Recovery codes and TOTP configuration cannot be set/updated using this API: each admin must use the specific APIs. You are not allowed to update the admin impersonated using an API key

> Body parameter

```json
{
  "id": 1,
  "status": 0,
  "username": "string",
  "description": "string",
  "password": "password",
  "email": "user@example.com",
  "permissions": [
    "*"
  ],
  "filters": {
    "allow_list": [
      "192.0.2.0/24",
      "2001:db8::/32"
    ],
    "allow_api_key_auth": true,
    "require_two_factor": true,
    "require_password_change": true,
    "totp_config": {
      "enabled": true,
      "config_name": "string",
      "secret": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      }
    },
    "recovery_codes": [
      {
        "secret": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "used": true
      }
    ],
    "preferences": {
      "hide_user_page_sections": 0,
      "default_users_expiration": 0
    }
  },
  "additional_info": "string",
  "groups": [
    {
      "name": "string",
      "options": {
        "add_to_users_as": 0
      }
    }
  ],
  "created_at": 0,
  "updated_at": 0,
  "last_login": 0,
  "role": "string"
}
```

<h3 id="update-admin-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|username|path|string|true|the admin username|
|body|body|[Admin](#schemaadmin)|true|none|
|» id|body|integer(int32)|false|none|
|» status|body|integer|false|status:<br>  * `0` user is disabled, login is not allowed<br>  * `1` user is enabled<br>|
|» username|body|string|false|username is unique|
|» description|body|string|false|optional description, for example the admin full name|
|» password|body|string(password)|false|Admin password. For security reasons this field is omitted when you search/get admins|
|» email|body|string(email)|false|none|
|» permissions|body|[[AdminPermissions](#schemaadminpermissions)]|false|none|
|» filters|body|[AdminFilters](#schemaadminfilters)|false|none|
|» additional_info|body|string|false|Free form text field|
|» groups|body|[[AdminGroupMapping](#schemaadmingroupmapping)]|false|Groups automatically selected for new users created by this admin. The admin will still be able to choose different groups. These settings are only used for this admin UI and they will be ignored in REST API/hooks.|
|» created_at|body|integer(int64)|false|creation time as unix timestamp in milliseconds. It will be 0 for admins created before v2.2.0|
|» updated_at|body|integer(int64)|false|last update time as unix timestamp in milliseconds|
|» last_login|body|integer(int64)|false|Last user login as unix timestamp in milliseconds. It is saved at most once every 10 minutes|
|» role|body|string|false|If set the admin can only administer users with the same role. Role admins cannot have the "*" permission|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» status|0|
|» status|1|
|» permissions|*|
|» permissions|add_users|
|» permissions|edit_users|
|» permissions|del_users|
|» permissions|view_users|
|» permissions|view_conns|
|» permissions|close_conns|
|» permissions|view_status|
|» permissions|manage_folders|
|» permissions|manage_groups|
|» permissions|quota_scans|
|» permissions|manage_defender|
|» permissions|view_defender|
|» permissions|view_events|
|» permissions|disable_mfa|

> Example responses

> 200 Response

```json
{
  "message": "Admin updated"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="update-admin-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Delete admin

<a id="opIddelete_admin"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/admins/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /admins/{username}`

Deletes an existing admin

<h3 id="delete-admin-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|username|path|string|true|the admin username|

> Example responses

> 200 Response

```json
{
  "message": "Admin deleted"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="delete-admin-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Disable second factor authentication

<a id="opIddisable_admin_2fa"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/admins/string/2fa/disable \
  -X PUT \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`PUT /admins/{username}/2fa/disable`

Disables second factor authentication for the given admin. This API must be used if the admin loses access to their second factor auth device and has no recovery codes

<h3 id="disable-second-factor-authentication-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|username|path|string|true|the admin username|

> Example responses

> 200 Response

```json
{
  "message": "2FA disabled"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="disable-second-factor-authentication-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Send a password reset code by email

<a id="opIdadmin_forgot_password"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/admins/string/forgot-password \
  -X POST \
  -H 'Accept: application/json'
```

`POST /admins/{username}/forgot-password`

You must set up an SMTP server. SFTPGo will send a code via email to reset the password if the specified admin exists and has a valid email address. Requests that do not meet these conditions are silently ignored (a success response will be returned) to avoid disclosing existing admins

<h3 id="send-a-password-reset-code-by-email-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|username|path|string|true|the admin username|

> Example responses

> 200 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="send-a-password-reset-code-by-email-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="success">
This operation does not require authentication
</aside>

## Reset the password

<a id="opIdadmin_reset_password"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/admins/string/reset-password \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -d '{
    "code": "string",
    "password": "string"
  }'
```

`POST /admins/{username}/reset-password`

Set a new password using the code received via email

> Body parameter

```json
{
  "code": "string",
  "password": "string"
}
```

<h3 id="reset-the-password-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|username|path|string|true|the admin username|
|body|body|object|true|none|
|» code|body|string|false|none|
|» password|body|string|false|none|

> Example responses

> 200 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="reset-the-password-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="success">
This operation does not require authentication
</aside>

<h1 id="sftpgo-api-keys">API keys</h1>

## Get API keys

<a id="opIdget_api_keys"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/apikeys \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /apikeys`

Returns an array with one or more API keys. For security reasons hashed keys are omitted in the response

<h3 id="get-api-keys-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|offset|query|integer|false|none|
|limit|query|integer|false|The maximum number of items to return. Max value is 500, default is 100|
|order|query|string|false|Ordering API keys by id. Default ASC|

#### Enumerated Values

|Parameter|Value|
|---|---|
|order|ASC|
|order|DESC|

> Example responses

> 200 Response

```json
[
  {
    "id": "string",
    "name": "string",
    "key": "password",
    "scope": 1,
    "created_at": 0,
    "updated_at": 0,
    "last_use_at": 0,
    "expires_at": 0,
    "description": "string",
    "user": "string",
    "admin": "string"
  }
]
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="get-api-keys-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|Inline|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<h3 id="get-api-keys-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[APIKey](#schemaapikey)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth
</aside>

## Add API key

<a id="opIdadd_api_key"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/apikeys \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "id": "string",
    "name": "string",
    "key": "password",
    "scope": 1,
    "created_at": 0,
    "updated_at": 0,
    "last_use_at": 0,
    "expires_at": 0,
    "description": "string",
    "user": "string",
    "admin": "string"
  }'
```

`POST /apikeys`

Adds a new API key

> Body parameter

```json
{
  "id": "string",
  "name": "string",
  "key": "password",
  "scope": 1,
  "created_at": 0,
  "updated_at": 0,
  "last_use_at": 0,
  "expires_at": 0,
  "description": "string",
  "user": "string",
  "admin": "string"
}
```

<h3 id="add-api-key-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[APIKey](#schemaapikey)|true|none|
|» id|body|string|false|unique key identifier|
|» name|body|string|false|User friendly key name|
|» key|body|string(password)|false|We store the hash of the key. This is just like a password. For security reasons this field is omitted when you search/get API keys|
|» scope|body|[APIKeyScope](#schemaapikeyscope)|false|Options:<br>  * `1` - admin scope. The API key will be used to impersonate an SFTPGo admin<br>  * `2` - user scope. The API key will be used to impersonate an SFTPGo user<br>|
|» created_at|body|integer(int64)|false|creation time as unix timestamp in milliseconds|
|» updated_at|body|integer(int64)|false|last update time as unix timestamp in milliseconds|
|» last_use_at|body|integer(int64)|false|last use time as unix timestamp in milliseconds. It is saved at most once every 10 minutes|
|» expires_at|body|integer(int64)|false|expiration time as unix timestamp in milliseconds|
|» description|body|string|false|optional description|
|» user|body|string|false|username associated with this API key. If empty and the scope is "user scope" the key can impersonate any user|
|» admin|body|string|false|admin associated with this API key. If empty and the scope is "admin scope" the key can impersonate any admin|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» scope|1|
|» scope|2|

> Example responses

> 201 Response

```json
{
  "mesage": "API key created. This is the only time the API key is visible, please save it.",
  "key": "string"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="add-api-key-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|successful operation|Inline|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<h3 id="add-api-key-responseschema">Response Schema</h3>

Status Code **201**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|mesage|string|false|none|none|
|key|string|false|none|generated API key|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|201|X-Object-ID|string||ID for the new created API key|
|201|Location|string||URI to retrieve the details for the new created API key|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth
</aside>

## Find API key by id

<a id="opIdget_api_key_by_id"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/apikeys/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /apikeys/{id}`

Returns the API key with the given id, if it exists. For security reasons the hashed key is omitted in the response

<h3 id="find-api-key-by-id-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|string|true|the key id|

> Example responses

> 200 Response

```json
{
  "id": "string",
  "name": "string",
  "key": "password",
  "scope": 1,
  "created_at": 0,
  "updated_at": 0,
  "last_use_at": 0,
  "expires_at": 0,
  "description": "string",
  "user": "string",
  "admin": "string"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="find-api-key-by-id-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[APIKey](#schemaapikey)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth
</aside>

## Update API key

<a id="opIdupdate_api_key"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/apikeys/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "id": "string",
    "name": "string",
    "key": "password",
    "scope": 1,
    "created_at": 0,
    "updated_at": 0,
    "last_use_at": 0,
    "expires_at": 0,
    "description": "string",
    "user": "string",
    "admin": "string"
  }'
```

`PUT /apikeys/{id}`

Updates an existing API key. You cannot update the key itself, the creation date and the last use

> Body parameter

```json
{
  "id": "string",
  "name": "string",
  "key": "password",
  "scope": 1,
  "created_at": 0,
  "updated_at": 0,
  "last_use_at": 0,
  "expires_at": 0,
  "description": "string",
  "user": "string",
  "admin": "string"
}
```

<h3 id="update-api-key-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|string|true|the key id|
|body|body|[APIKey](#schemaapikey)|true|none|
|» id|body|string|false|unique key identifier|
|» name|body|string|false|User friendly key name|
|» key|body|string(password)|false|We store the hash of the key. This is just like a password. For security reasons this field is omitted when you search/get API keys|
|» scope|body|[APIKeyScope](#schemaapikeyscope)|false|Options:<br>  * `1` - admin scope. The API key will be used to impersonate an SFTPGo admin<br>  * `2` - user scope. The API key will be used to impersonate an SFTPGo user<br>|
|» created_at|body|integer(int64)|false|creation time as unix timestamp in milliseconds|
|» updated_at|body|integer(int64)|false|last update time as unix timestamp in milliseconds|
|» last_use_at|body|integer(int64)|false|last use time as unix timestamp in milliseconds. It is saved at most once every 10 minutes|
|» expires_at|body|integer(int64)|false|expiration time as unix timestamp in milliseconds|
|» description|body|string|false|optional description|
|» user|body|string|false|username associated with this API key. If empty and the scope is "user scope" the key can impersonate any user|
|» admin|body|string|false|admin associated with this API key. If empty and the scope is "admin scope" the key can impersonate any admin|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» scope|1|
|» scope|2|

> Example responses

> 200 Response

```json
{
  "message": "API key updated"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="update-api-key-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth
</aside>

## Delete API key

<a id="opIddelete_api_key"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/apikeys/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /apikeys/{id}`

Deletes an existing API key

<h3 id="delete-api-key-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|string|true|the key id|

> Example responses

> 200 Response

```json
{
  "message": "Admin deleted"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="delete-api-key-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth
</aside>

<h1 id="sftpgo-connections">connections</h1>

## Get connections details

<a id="opIdget_connections"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/connections \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /connections`

Returns the active users and info about their current uploads/downloads. An authenticated SSH connection with no open SFTP, SCP or SSH command session is listed with protocol `SSH` and no command

> Example responses

> 200 Response

```json
[
  {
    "username": "string",
    "connection_id": "string",
    "client_version": "string",
    "remote_address": "string",
    "connection_time": 0,
    "command": "string",
    "last_activity": 0,
    "protocol": "SFTP",
    "active_transfers": [
      {
        "operation_type": "upload",
        "path": "string",
        "start_time": 0,
        "size": 0
      }
    ],
    "node": "string"
  }
]
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="get-connections-details-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|Inline|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<h3 id="get-connections-details-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[ConnectionStatus](#schemaconnectionstatus)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Close connection

<a id="opIdclose_connection"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/connections/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /connections/{connectionID}`

Terminates an active connection

<h3 id="close-connection-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|connectionID|path|string|true|ID of the connection to close|

> Example responses

> 200 Response

```json
{
  "message": "Connection closed"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="close-connection-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

<h1 id="sftpgo-ip-lists">IP Lists</h1>

## Get IP list entries

<a id="opIdget_ip_list_entries"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/iplists/1 \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /iplists/{type}`

Returns an array with one or more IP list entry

<h3 id="get-ip-list-entries-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|filter|query|string|false|restrict results to ipornet matching or starting with this filter|
|from|query|string|false|ipornet to start from|
|limit|query|integer|false|The maximum number of items to return. Max value is 500, default is 100|
|order|query|string|false|Ordering entries by ipornet field. Default ASC|
|type|path|[IPListType](#schemaiplisttype)|true|IP list type|

#### Enumerated Values

|Parameter|Value|
|---|---|
|order|ASC|
|order|DESC|
|type|1|
|type|2|
|type|3|

> Example responses

> 200 Response

```json
[
  {
    "ipornet": "string",
    "description": "string",
    "type": 1,
    "mode": 1,
    "protocols": 0,
    "created_at": 0,
    "updated_at": 0
  }
]
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="get-ip-list-entries-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|Inline|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<h3 id="get-ip-list-entries-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[IPListEntry](#schemaiplistentry)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Add a new IP list entry

<a id="opIdadd_ip_list_entry"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/iplists/1 \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "ipornet": "string",
    "description": "string",
    "type": 1,
    "mode": 1,
    "protocols": 0,
    "created_at": 0,
    "updated_at": 0
  }'
```

`POST /iplists/{type}`

Add an IP address or a CIDR network to a supported list

> Body parameter

```json
{
  "ipornet": "string",
  "description": "string",
  "type": 1,
  "mode": 1,
  "protocols": 0,
  "created_at": 0,
  "updated_at": 0
}
```

<h3 id="add-a-new-ip-list-entry-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|type|path|[IPListType](#schemaiplisttype)|true|IP list type|
|body|body|[IPListEntry](#schemaiplistentry)|true|none|
|» ipornet|body|string|false|IP address or network in CIDR format, for example `192.168.1.2/32`, `192.168.0.0/24`, `2001:db8::/32`|
|» description|body|string|false|optional description|
|» type|body|[IPListType](#schemaiplisttype)|false|IP List types:<br>  * `1` - allow list<br>  * `2` - defender<br>  * `3` - rate limiter safe list<br>|
|» mode|body|[IPListMode](#schemaiplistmode)|false|IP list modes<br>  * `1` - allow<br>  * `2` - deny, supported for defender list type only<br>|
|» protocols|body|integer|false|Defines the protocol the entry applies to. `0` means all the supported protocols, 1 SSH, 2 FTP, 4 WebDAV, 8 HTTP. Protocols can be combined, for example 3 means SSH and FTP|
|» created_at|body|integer(int64)|false|creation time as unix timestamp in milliseconds|
|» updated_at|body|integer(int64)|false|last update time as unix timestamp in millisecond|

#### Enumerated Values

|Parameter|Value|
|---|---|
|type|1|
|type|2|
|type|3|
|» type|1|
|» type|2|
|» type|3|
|» mode|1|
|» mode|2|

> Example responses

> 201 Response

```json
{
  "message": "Entry added"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="add-a-new-ip-list-entry-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|201|Location|string||URI of the newly created object|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Find entry by ipornet

<a id="opIdget_ip_list_by_ipornet"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/iplists/1/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /iplists/{type}/{ipornet}`

Returns the entry with the given ipornet if it exists.

<h3 id="find-entry-by-ipornet-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|type|path|[IPListType](#schemaiplisttype)|true|IP list type|
|ipornet|path|string|true|none|

#### Enumerated Values

|Parameter|Value|
|---|---|
|type|1|
|type|2|
|type|3|

> Example responses

> 200 Response

```json
{
  "ipornet": "string",
  "description": "string",
  "type": 1,
  "mode": 1,
  "protocols": 0,
  "created_at": 0,
  "updated_at": 0
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="find-entry-by-ipornet-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[IPListEntry](#schemaiplistentry)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Update IP list entry

<a id="opIdupdate_ip_list_entry"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/iplists/1/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "ipornet": "string",
    "description": "string",
    "type": 1,
    "mode": 1,
    "protocols": 0,
    "created_at": 0,
    "updated_at": 0
  }'
```

`PUT /iplists/{type}/{ipornet}`

Updates an existing IP list entry

> Body parameter

```json
{
  "ipornet": "string",
  "description": "string",
  "type": 1,
  "mode": 1,
  "protocols": 0,
  "created_at": 0,
  "updated_at": 0
}
```

<h3 id="update-ip-list-entry-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|type|path|[IPListType](#schemaiplisttype)|true|IP list type|
|ipornet|path|string|true|none|
|body|body|[IPListEntry](#schemaiplistentry)|true|none|
|» ipornet|body|string|false|IP address or network in CIDR format, for example `192.168.1.2/32`, `192.168.0.0/24`, `2001:db8::/32`|
|» description|body|string|false|optional description|
|» type|body|[IPListType](#schemaiplisttype)|false|IP List types:<br>  * `1` - allow list<br>  * `2` - defender<br>  * `3` - rate limiter safe list<br>|
|» mode|body|[IPListMode](#schemaiplistmode)|false|IP list modes<br>  * `1` - allow<br>  * `2` - deny, supported for defender list type only<br>|
|» protocols|body|integer|false|Defines the protocol the entry applies to. `0` means all the supported protocols, 1 SSH, 2 FTP, 4 WebDAV, 8 HTTP. Protocols can be combined, for example 3 means SSH and FTP|
|» created_at|body|integer(int64)|false|creation time as unix timestamp in milliseconds|
|» updated_at|body|integer(int64)|false|last update time as unix timestamp in millisecond|

#### Enumerated Values

|Parameter|Value|
|---|---|
|type|1|
|type|2|
|type|3|
|» type|1|
|» type|2|
|» type|3|
|» mode|1|
|» mode|2|

> Example responses

> 200 Response

```json
{
  "message": "Entry updated"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="update-ip-list-entry-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Delete IP list entry

<a id="opIddelete_ip_list_entry"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/iplists/1/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /iplists/{type}/{ipornet}`

Deletes an existing IP list entry

<h3 id="delete-ip-list-entry-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|type|path|[IPListType](#schemaiplisttype)|true|IP list type|
|ipornet|path|string|true|none|

#### Enumerated Values

|Parameter|Value|
|---|---|
|type|1|
|type|2|
|type|3|

> Example responses

> 200 Response

```json
{
  "message": "Entry deleted"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="delete-ip-list-entry-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

<h1 id="sftpgo-defender">defender</h1>

## Get hosts

<a id="opIdget_defender_hosts"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/defender/hosts \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /defender/hosts`

Returns hosts that are banned or for which some violations have been detected

> Example responses

> 200 Response

```json
[
  {
    "id": "string",
    "ip": "string",
    "score": 0,
    "ban_time": "1970-01-01T00:00:00Z"
  }
]
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="get-hosts-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|Inline|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<h3 id="get-hosts-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[DefenderEntry](#schemadefenderentry)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Get host by id

<a id="opIdget_defender_host_by_id"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/defender/hosts/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /defender/hosts/{id}`

Returns the host with the given id, if it exists

<h3 id="get-host-by-id-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|string|true|host id|

> Example responses

> 200 Response

```json
{
  "id": "string",
  "ip": "string",
  "score": 0,
  "ban_time": "1970-01-01T00:00:00Z"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="get-host-by-id-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[DefenderEntry](#schemadefenderentry)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Removes a host from the defender lists

<a id="opIddelete_defender_host_by_id"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/defender/hosts/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /defender/hosts/{id}`

Unbans the specified host or clears its violations

<h3 id="removes-a-host-from-the-defender-lists-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|string|true|host id|

> Example responses

> 200 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="removes-a-host-from-the-defender-lists-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

<h1 id="sftpgo-quota">quota</h1>

## Get active user quota scans

<a id="opIdget_users_quota_scans"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/quotas/users/scans \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /quotas/users/scans`

Returns the active user quota scans

> Example responses

> 200 Response

```json
[
  {
    "username": "string",
    "start_time": 0
  }
]
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="get-active-user-quota-scans-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|Inline|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<h3 id="get-active-user-quota-scans-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[QuotaScan](#schemaquotascan)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Start a user quota scan

<a id="opIdstart_user_quota_scan"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/quotas/users/string/scan \
  -X POST \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`POST /quotas/users/{username}/scan`

Starts a new quota scan for the given user. A quota scan updates the number of files and their total size for the specified user and the virtual folders, if any, included in his quota

<h3 id="start-a-user-quota-scan-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|username|path|string|true|the username|

> Example responses

> 202 Response

```json
{
  "message": "Scan started"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 409 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="start-a-user-quota-scan-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|409|Conflict|Conflict|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Update disk quota usage limits

<a id="opIduser_quota_update_usage"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/quotas/users/string/usage \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "used_quota_size": 0,
    "used_quota_files": 0
  }'
```

`PUT /quotas/users/{username}/usage`

Sets the current used quota limits for the given user

> Body parameter

```json
{
  "used_quota_size": 0,
  "used_quota_files": 0
}
```

<h3 id="update-disk-quota-usage-limits-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|username|path|string|true|the username|
|mode|query|string|false|the update mode specifies if the given quota usage values should be added or replace the current ones|
|body|body|[QuotaUsage](#schemaquotausage)|true|If used_quota_size and used_quota_files are missing they will default to 0, this means that if mode is "add" the current value, for the missing field, will remain unchanged, if mode is "reset" the missing field is set to 0|
|» used_quota_size|body|integer(int64)|false|none|
|» used_quota_files|body|integer(int32)|false|none|

#### Enumerated Values

|Parameter|Value|
|---|---|
|mode|add|
|mode|reset|

> Example responses

> 200 Response

```json
{
  "message": "Quota updated"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 409 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="update-disk-quota-usage-limits-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|409|Conflict|Conflict|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Update transfer quota usage limits

<a id="opIduser_transfer_quota_update_usage"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/quotas/users/string/transfer-usage \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "used_upload_data_transfer": 0,
    "used_download_data_transfer": 0
  }'
```

`PUT /quotas/users/{username}/transfer-usage`

Sets the current used transfer quota limits for the given user

> Body parameter

```json
{
  "used_upload_data_transfer": 0,
  "used_download_data_transfer": 0
}
```

<h3 id="update-transfer-quota-usage-limits-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|username|path|string|true|the username|
|mode|query|string|false|the update mode specifies if the given quota usage values should be added or replace the current ones|
|body|body|[TransferQuotaUsage](#schematransferquotausage)|true|If used_upload_data_transfer and used_download_data_transfer are missing they will default to 0, this means that if mode is "add" the current value, for the missing field, will remain unchanged, if mode is "reset" the missing field is set to 0|
|» used_upload_data_transfer|body|integer(int64)|false|The value must be specified as bytes|
|» used_download_data_transfer|body|integer(int64)|false|The value must be specified as bytes|

#### Enumerated Values

|Parameter|Value|
|---|---|
|mode|add|
|mode|reset|

> Example responses

> 200 Response

```json
{
  "message": "Quota updated"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 409 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="update-transfer-quota-usage-limits-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|409|Conflict|Conflict|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Get active folder quota scans

<a id="opIdget_folders_quota_scans"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/quotas/folders/scans \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /quotas/folders/scans`

Returns the active folder quota scans

> Example responses

> 200 Response

```json
[
  {
    "name": "string",
    "start_time": 0
  }
]
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="get-active-folder-quota-scans-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|Inline|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<h3 id="get-active-folder-quota-scans-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[FolderQuotaScan](#schemafolderquotascan)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Start a folder quota scan

<a id="opIdstart_folder_quota_scan"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/quotas/folders/string/scan \
  -X POST \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`POST /quotas/folders/{name}/scan`

Starts a new quota scan for the given folder. A quota scan update the number of files and their total size for the specified folder

<h3 id="start-a-folder-quota-scan-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|folder name|

> Example responses

> 202 Response

```json
{
  "message": "Scan started"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 409 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="start-a-folder-quota-scan-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|409|Conflict|Conflict|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Update folder quota usage limits

<a id="opIdfolder_quota_update_usage"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/quotas/folders/string/usage \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "used_quota_size": 0,
    "used_quota_files": 0
  }'
```

`PUT /quotas/folders/{name}/usage`

Sets the current used quota limits for the given folder

> Body parameter

```json
{
  "used_quota_size": 0,
  "used_quota_files": 0
}
```

<h3 id="update-folder-quota-usage-limits-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|mode|query|string|false|the update mode specifies if the given quota usage values should be added or replace the current ones|
|name|path|string|true|folder name|
|body|body|[QuotaUsage](#schemaquotausage)|true|If used_quota_size and used_quota_files are missing they will default to 0, this means that if mode is "add" the current value, for the missing field, will remain unchanged, if mode is "reset" the missing field is set to 0|
|» used_quota_size|body|integer(int64)|false|none|
|» used_quota_files|body|integer(int32)|false|none|

#### Enumerated Values

|Parameter|Value|
|---|---|
|mode|add|
|mode|reset|

> Example responses

> 200 Response

```json
{
  "message": "Quota updated"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 409 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="update-folder-quota-usage-limits-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|409|Conflict|Conflict|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

<h1 id="sftpgo-folders">folders</h1>

## Get folders

<a id="opIdget_folders"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/folders \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /folders`

Returns an array with one or more folders

<h3 id="get-folders-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|offset|query|integer|false|none|
|limit|query|integer|false|The maximum number of items to return. Max value is 500, default is 100|
|order|query|string|false|Ordering folders by name. Default ASC|

#### Enumerated Values

|Parameter|Value|
|---|---|
|order|ASC|
|order|DESC|

> Example responses

> 200 Response

```json
[
  {
    "id": 1,
    "name": "string",
    "mapped_path": "string",
    "description": "string",
    "used_quota_size": 0,
    "used_quota_files": 0,
    "last_quota_update": 0,
    "users": [
      "string"
    ],
    "filesystem": {
      "provider": 0,
      "osconfig": {
        "read_buffer_size": 0,
        "write_buffer_size": 0
      },
      "s3config": {
        "bucket": "string",
        "region": "string",
        "access_key": "string",
        "access_secret": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "sse_customer_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "role_arn": "string",
        "session_token": "string",
        "endpoint": "string",
        "storage_class": "string",
        "acl": "string",
        "upload_part_size": 0,
        "upload_concurrency": 0,
        "upload_part_max_time": 0,
        "download_part_size": 0,
        "download_concurrency": 0,
        "download_part_max_time": 0,
        "force_path_style": true,
        "key_prefix": "folder/subfolder/"
      },
      "gcsconfig": {
        "bucket": "string",
        "credentials": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "automatic_credentials": 0,
        "storage_class": "string",
        "acl": "string",
        "key_prefix": "folder/subfolder/",
        "upload_part_size": 0,
        "upload_part_max_time": 0
      },
      "azblobconfig": {
        "container": "string",
        "account_name": "string",
        "account_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "sas_url": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "endpoint": "string",
        "upload_part_size": 0,
        "upload_concurrency": 0,
        "download_part_size": 0,
        "download_concurrency": 0,
        "access_tier": "",
        "key_prefix": "folder/subfolder/",
        "use_emulator": true
      },
      "cryptconfig": {
        "passphrase": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "read_buffer_size": 0,
        "write_buffer_size": 0
      },
      "sftpconfig": {
        "endpoint": "string",
        "username": "string",
        "password": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "private_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "key_passphrase": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "fingerprints": [
          "string"
        ],
        "prefix": "string",
        "disable_concurrent_reads": true,
        "buffer_size": 2,
        "equality_check_mode": 0
      },
      "httpconfig": {
        "endpoint": "string",
        "username": "string",
        "password": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "api_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "skip_tls_verify": true,
        "equality_check_mode": 0
      }
    }
  }
]
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="get-folders-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|Inline|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<h3 id="get-folders-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[BaseVirtualFolder](#schemabasevirtualfolder)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Add folder

<a id="opIdadd_folder"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/folders \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "id": 1,
    "name": "string",
    "mapped_path": "string",
    "description": "string",
    "used_quota_size": 0,
    "used_quota_files": 0,
    "last_quota_update": 0,
    "users": [
      "string"
    ],
    "filesystem": {
      "provider": 0,
      "osconfig": {
        "read_buffer_size": 0,
        "write_buffer_size": 0
      },
      "s3config": {
        "bucket": "string",
        "region": "string",
        "access_key": "string",
        "access_secret": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "sse_customer_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "role_arn": "string",
        "session_token": "string",
        "endpoint": "string",
        "storage_class": "string",
        "acl": "string",
        "upload_part_size": 0,
        "upload_concurrency": 0,
        "upload_part_max_time": 0,
        "download_part_size": 0,
        "download_concurrency": 0,
        "download_part_max_time": 0,
        "force_path_style": true,
        "key_prefix": "folder/subfolder/"
      },
      "gcsconfig": {
        "bucket": "string",
        "credentials": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "automatic_credentials": 0,
        "storage_class": "string",
        "acl": "string",
        "key_prefix": "folder/subfolder/",
        "upload_part_size": 0,
        "upload_part_max_time": 0
      },
      "azblobconfig": {
        "container": "string",
        "account_name": "string",
        "account_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "sas_url": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "endpoint": "string",
        "upload_part_size": 0,
        "upload_concurrency": 0,
        "download_part_size": 0,
        "download_concurrency": 0,
        "access_tier": "",
        "key_prefix": "folder/subfolder/",
        "use_emulator": true
      },
      "cryptconfig": {
        "passphrase": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "read_buffer_size": 0,
        "write_buffer_size": 0
      },
      "sftpconfig": {
        "endpoint": "string",
        "username": "string",
        "password": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "private_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "key_passphrase": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "fingerprints": [
          "string"
        ],
        "prefix": "string",
        "disable_concurrent_reads": true,
        "buffer_size": 2,
        "equality_check_mode": 0
      },
      "httpconfig": {
        "endpoint": "string",
        "username": "string",
        "password": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "api_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "skip_tls_verify": true,
        "equality_check_mode": 0
      }
    }
  }'
```

`POST /folders`

Adds a new folder. A quota scan is required to update the used files/size

> Body parameter

```json
{
  "id": 1,
  "name": "string",
  "mapped_path": "string",
  "description": "string",
  "used_quota_size": 0,
  "used_quota_files": 0,
  "last_quota_update": 0,
  "users": [
    "string"
  ],
  "filesystem": {
    "provider": 0,
    "osconfig": {
      "read_buffer_size": 0,
      "write_buffer_size": 0
    },
    "s3config": {
      "bucket": "string",
      "region": "string",
      "access_key": "string",
      "access_secret": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "sse_customer_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "role_arn": "string",
      "session_token": "string",
      "endpoint": "string",
      "storage_class": "string",
      "acl": "string",
      "upload_part_size": 0,
      "upload_concurrency": 0,
      "upload_part_max_time": 0,
      "download_part_size": 0,
      "download_concurrency": 0,
      "download_part_max_time": 0,
      "force_path_style": true,
      "key_prefix": "folder/subfolder/"
    },
    "gcsconfig": {
      "bucket": "string",
      "credentials": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "automatic_credentials": 0,
      "storage_class": "string",
      "acl": "string",
      "key_prefix": "folder/subfolder/",
      "upload_part_size": 0,
      "upload_part_max_time": 0
    },
    "azblobconfig": {
      "container": "string",
      "account_name": "string",
      "account_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "sas_url": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "endpoint": "string",
      "upload_part_size": 0,
      "upload_concurrency": 0,
      "download_part_size": 0,
      "download_concurrency": 0,
      "access_tier": "",
      "key_prefix": "folder/subfolder/",
      "use_emulator": true
    },
    "cryptconfig": {
      "passphrase": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "read_buffer_size": 0,
      "write_buffer_size": 0
    },
    "sftpconfig": {
      "endpoint": "string",
      "username": "string",
      "password": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "private_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "key_passphrase": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "fingerprints": [
        "string"
      ],
      "prefix": "string",
      "disable_concurrent_reads": true,
      "buffer_size": 2,
      "equality_check_mode": 0
    },
    "httpconfig": {
      "endpoint": "string",
      "username": "string",
      "password": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "api_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "skip_tls_verify": true,
      "equality_check_mode": 0
    }
  }
}
```

<h3 id="add-folder-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|confidential_data|query|integer|false|If set to 1 confidential data will not be hidden. This means that the response will contain the key and additional data for secrets. If a master key is not set or an external KMS is used, the data returned are enough to get the secrets in cleartext. Ignored if the * permission is not granted.|
|body|body|[BaseVirtualFolder](#schemabasevirtualfolder)|true|none|
|» id|body|integer(int32)|false|none|
|» name|body|string|false|unique name for this virtual folder|
|» mapped_path|body|string|false|absolute filesystem path to use as virtual folder|
|» description|body|string|false|optional description|
|» used_quota_size|body|integer(int64)|false|none|
|» used_quota_files|body|integer(int32)|false|none|
|» last_quota_update|body|integer(int64)|false|Last quota update as unix timestamp in milliseconds|
|» users|body|[string]|false|list of usernames associated with this virtual folder|
|» filesystem|body|[FilesystemConfig](#schemafilesystemconfig)|false|Storage filesystem details|

> Example responses

> 201 Response

```json
{
  "id": 1,
  "name": "string",
  "mapped_path": "string",
  "description": "string",
  "used_quota_size": 0,
  "used_quota_files": 0,
  "last_quota_update": 0,
  "users": [
    "string"
  ],
  "filesystem": {
    "provider": 0,
    "osconfig": {
      "read_buffer_size": 0,
      "write_buffer_size": 0
    },
    "s3config": {
      "bucket": "string",
      "region": "string",
      "access_key": "string",
      "access_secret": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "sse_customer_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "role_arn": "string",
      "session_token": "string",
      "endpoint": "string",
      "storage_class": "string",
      "acl": "string",
      "upload_part_size": 0,
      "upload_concurrency": 0,
      "upload_part_max_time": 0,
      "download_part_size": 0,
      "download_concurrency": 0,
      "download_part_max_time": 0,
      "force_path_style": true,
      "key_prefix": "folder/subfolder/"
    },
    "gcsconfig": {
      "bucket": "string",
      "credentials": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "automatic_credentials": 0,
      "storage_class": "string",
      "acl": "string",
      "key_prefix": "folder/subfolder/",
      "upload_part_size": 0,
      "upload_part_max_time": 0
    },
    "azblobconfig": {
      "container": "string",
      "account_name": "string",
      "account_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "sas_url": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "endpoint": "string",
      "upload_part_size": 0,
      "upload_concurrency": 0,
      "download_part_size": 0,
      "download_concurrency": 0,
      "access_tier": "",
      "key_prefix": "folder/subfolder/",
      "use_emulator": true
    },
    "cryptconfig": {
      "passphrase": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "read_buffer_size": 0,
      "write_buffer_size": 0
    },
    "sftpconfig": {
      "endpoint": "string",
      "username": "string",
      "password": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "private_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "key_passphrase": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "fingerprints": [
        "string"
      ],
      "prefix": "string",
      "disable_concurrent_reads": true,
      "buffer_size": 2,
      "equality_check_mode": 0
    },
    "httpconfig": {
      "endpoint": "string",
      "username": "string",
      "password": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "api_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "skip_tls_verify": true,
      "equality_check_mode": 0
    }
  }
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="add-folder-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|successful operation|[BaseVirtualFolder](#schemabasevirtualfolder)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|201|Location|string||URI of the newly created object|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Find folders by name

<a id="opIdget_folder_by_name"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/folders/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /folders/{name}`

Returns the folder with the given name if it exists.

<h3 id="find-folders-by-name-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|confidential_data|query|integer|false|If set to 1 confidential data will not be hidden. This means that the response will contain the key and additional data for secrets. If a master key is not set or an external KMS is used, the data returned are enough to get the secrets in cleartext. Ignored if the * permission is not granted.|
|name|path|string|true|folder name|

> Example responses

> 200 Response

```json
{
  "id": 1,
  "name": "string",
  "mapped_path": "string",
  "description": "string",
  "used_quota_size": 0,
  "used_quota_files": 0,
  "last_quota_update": 0,
  "users": [
    "string"
  ],
  "filesystem": {
    "provider": 0,
    "osconfig": {
      "read_buffer_size": 0,
      "write_buffer_size": 0
    },
    "s3config": {
      "bucket": "string",
      "region": "string",
      "access_key": "string",
      "access_secret": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "sse_customer_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "role_arn": "string",
      "session_token": "string",
      "endpoint": "string",
      "storage_class": "string",
      "acl": "string",
      "upload_part_size": 0,
      "upload_concurrency": 0,
      "upload_part_max_time": 0,
      "download_part_size": 0,
      "download_concurrency": 0,
      "download_part_max_time": 0,
      "force_path_style": true,
      "key_prefix": "folder/subfolder/"
    },
    "gcsconfig": {
      "bucket": "string",
      "credentials": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "automatic_credentials": 0,
      "storage_class": "string",
      "acl": "string",
      "key_prefix": "folder/subfolder/",
      "upload_part_size": 0,
      "upload_part_max_time": 0
    },
    "azblobconfig": {
      "container": "string",
      "account_name": "string",
      "account_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "sas_url": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "endpoint": "string",
      "upload_part_size": 0,
      "upload_concurrency": 0,
      "download_part_size": 0,
      "download_concurrency": 0,
      "access_tier": "",
      "key_prefix": "folder/subfolder/",
      "use_emulator": true
    },
    "cryptconfig": {
      "passphrase": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "read_buffer_size": 0,
      "write_buffer_size": 0
    },
    "sftpconfig": {
      "endpoint": "string",
      "username": "string",
      "password": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "private_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "key_passphrase": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "fingerprints": [
        "string"
      ],
      "prefix": "string",
      "disable_concurrent_reads": true,
      "buffer_size": 2,
      "equality_check_mode": 0
    },
    "httpconfig": {
      "endpoint": "string",
      "username": "string",
      "password": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "api_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "skip_tls_verify": true,
      "equality_check_mode": 0
    }
  }
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="find-folders-by-name-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[BaseVirtualFolder](#schemabasevirtualfolder)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Update folder

<a id="opIdupdate_folder"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/folders/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "id": 1,
    "name": "string",
    "mapped_path": "string",
    "description": "string",
    "used_quota_size": 0,
    "used_quota_files": 0,
    "last_quota_update": 0,
    "users": [
      "string"
    ],
    "filesystem": {
      "provider": 0,
      "osconfig": {
        "read_buffer_size": 0,
        "write_buffer_size": 0
      },
      "s3config": {
        "bucket": "string",
        "region": "string",
        "access_key": "string",
        "access_secret": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "sse_customer_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "role_arn": "string",
        "session_token": "string",
        "endpoint": "string",
        "storage_class": "string",
        "acl": "string",
        "upload_part_size": 0,
        "upload_concurrency": 0,
        "upload_part_max_time": 0,
        "download_part_size": 0,
        "download_concurrency": 0,
        "download_part_max_time": 0,
        "force_path_style": true,
        "key_prefix": "folder/subfolder/"
      },
      "gcsconfig": {
        "bucket": "string",
        "credentials": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "automatic_credentials": 0,
        "storage_class": "string",
        "acl": "string",
        "key_prefix": "folder/subfolder/",
        "upload_part_size": 0,
        "upload_part_max_time": 0
      },
      "azblobconfig": {
        "container": "string",
        "account_name": "string",
        "account_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "sas_url": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "endpoint": "string",
        "upload_part_size": 0,
        "upload_concurrency": 0,
        "download_part_size": 0,
        "download_concurrency": 0,
        "access_tier": "",
        "key_prefix": "folder/subfolder/",
        "use_emulator": true
      },
      "cryptconfig": {
        "passphrase": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "read_buffer_size": 0,
        "write_buffer_size": 0
      },
      "sftpconfig": {
        "endpoint": "string",
        "username": "string",
        "password": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "private_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "key_passphrase": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "fingerprints": [
          "string"
        ],
        "prefix": "string",
        "disable_concurrent_reads": true,
        "buffer_size": 2,
        "equality_check_mode": 0
      },
      "httpconfig": {
        "endpoint": "string",
        "username": "string",
        "password": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "api_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "skip_tls_verify": true,
        "equality_check_mode": 0
      }
    }
  }'
```

`PUT /folders/{name}`

Updates an existing folder

> Body parameter

```json
{
  "id": 1,
  "name": "string",
  "mapped_path": "string",
  "description": "string",
  "used_quota_size": 0,
  "used_quota_files": 0,
  "last_quota_update": 0,
  "users": [
    "string"
  ],
  "filesystem": {
    "provider": 0,
    "osconfig": {
      "read_buffer_size": 0,
      "write_buffer_size": 0
    },
    "s3config": {
      "bucket": "string",
      "region": "string",
      "access_key": "string",
      "access_secret": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "sse_customer_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "role_arn": "string",
      "session_token": "string",
      "endpoint": "string",
      "storage_class": "string",
      "acl": "string",
      "upload_part_size": 0,
      "upload_concurrency": 0,
      "upload_part_max_time": 0,
      "download_part_size": 0,
      "download_concurrency": 0,
      "download_part_max_time": 0,
      "force_path_style": true,
      "key_prefix": "folder/subfolder/"
    },
    "gcsconfig": {
      "bucket": "string",
      "credentials": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "automatic_credentials": 0,
      "storage_class": "string",
      "acl": "string",
      "key_prefix": "folder/subfolder/",
      "upload_part_size": 0,
      "upload_part_max_time": 0
    },
    "azblobconfig": {
      "container": "string",
      "account_name": "string",
      "account_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "sas_url": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "endpoint": "string",
      "upload_part_size": 0,
      "upload_concurrency": 0,
      "download_part_size": 0,
      "download_concurrency": 0,
      "access_tier": "",
      "key_prefix": "folder/subfolder/",
      "use_emulator": true
    },
    "cryptconfig": {
      "passphrase": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "read_buffer_size": 0,
      "write_buffer_size": 0
    },
    "sftpconfig": {
      "endpoint": "string",
      "username": "string",
      "password": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "private_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "key_passphrase": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "fingerprints": [
        "string"
      ],
      "prefix": "string",
      "disable_concurrent_reads": true,
      "buffer_size": 2,
      "equality_check_mode": 0
    },
    "httpconfig": {
      "endpoint": "string",
      "username": "string",
      "password": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "api_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "skip_tls_verify": true,
      "equality_check_mode": 0
    }
  }
}
```

<h3 id="update-folder-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|folder name|
|body|body|[BaseVirtualFolder](#schemabasevirtualfolder)|true|none|
|» id|body|integer(int32)|false|none|
|» name|body|string|false|unique name for this virtual folder|
|» mapped_path|body|string|false|absolute filesystem path to use as virtual folder|
|» description|body|string|false|optional description|
|» used_quota_size|body|integer(int64)|false|none|
|» used_quota_files|body|integer(int32)|false|none|
|» last_quota_update|body|integer(int64)|false|Last quota update as unix timestamp in milliseconds|
|» users|body|[string]|false|list of usernames associated with this virtual folder|
|» filesystem|body|[FilesystemConfig](#schemafilesystemconfig)|false|Storage filesystem details|

> Example responses

> 200 Response

```json
{
  "message": "Folder updated"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="update-folder-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Delete folder

<a id="opIddelete_folder"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/folders/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /folders/{name}`

Deletes an existing folder. A folder referenced by users or groups cannot be deleted, remove the references first

<h3 id="delete-folder-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|folder name|

> Example responses

> 200 Response

```json
{
  "message": "User deleted"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="delete-folder-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

<h1 id="sftpgo-groups">groups</h1>

## Get groups

<a id="opIdget_groups"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/groups \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /groups`

Returns an array with one or more groups

<h3 id="get-groups-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|offset|query|integer|false|none|
|limit|query|integer|false|The maximum number of items to return. Max value is 500, default is 100|
|order|query|string|false|Ordering groups by name. Default ASC|

#### Enumerated Values

|Parameter|Value|
|---|---|
|order|ASC|
|order|DESC|

> Example responses

> 200 Response

```json
[
  {
    "id": 1,
    "name": "string",
    "description": "string",
    "created_at": 0,
    "updated_at": 0,
    "user_settings": {
      "home_dir": "string",
      "max_sessions": 0,
      "quota_size": 0,
      "quota_files": 0,
      "permissions": {
        "/": [
          "*"
        ],
        "/somedir": [
          "list",
          "download"
        ]
      },
      "upload_bandwidth": 0,
      "download_bandwidth": 0,
      "upload_data_transfer": 0,
      "download_data_transfer": 0,
      "total_data_transfer": 0,
      "expires_in": 0,
      "filters": {
        "allowed_ip": [
          "192.0.2.0/24",
          "2001:db8::/32"
        ],
        "denied_ip": [
          "172.16.0.0/16"
        ],
        "denied_login_methods": [
          "publickey"
        ],
        "denied_protocols": [
          "SSH"
        ],
        "file_patterns": [
          {
            "path": "string",
            "allowed_patterns": [
              "*.jpg",
              "a*b?.png"
            ],
            "denied_patterns": [
              "*.zip"
            ],
            "deny_policy": 0
          }
        ],
        "max_upload_file_size": 0,
        "tls_username": "string",
        "hooks": {
          "external_auth_disabled": false,
          "pre_login_disabled": false,
          "check_password_disabled": false
        },
        "disable_fs_checks": false,
        "web_client": [
          "publickey-change-disabled"
        ],
        "allow_api_key_auth": true,
        "user_type": "",
        "bandwidth_limits": [
          {
            "sources": [
              "string"
            ],
            "upload_bandwidth": 0,
            "download_bandwidth": 0
          }
        ],
        "external_auth_cache_time": 0,
        "start_directory": "string",
        "two_factor_protocols": [
          "SSH"
        ],
        "ftp_security": 0,
        "is_anonymous": true,
        "default_shares_expiration": 0,
        "max_shares_expiration": 0,
        "password_expiration": 0,
        "password_strength": 0,
        "access_time": [
          {
            "day_of_week": 0,
            "from": "string",
            "to": "string"
          }
        ]
      },
      "filesystem": {
        "provider": 0,
        "osconfig": {
          "read_buffer_size": 0,
          "write_buffer_size": 0
        },
        "s3config": {
          "bucket": "string",
          "region": "string",
          "access_key": "string",
          "access_secret": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "sse_customer_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "role_arn": "string",
          "session_token": "string",
          "endpoint": "string",
          "storage_class": "string",
          "acl": "string",
          "upload_part_size": 0,
          "upload_concurrency": 0,
          "upload_part_max_time": 0,
          "download_part_size": 0,
          "download_concurrency": 0,
          "download_part_max_time": 0,
          "force_path_style": true,
          "key_prefix": "folder/subfolder/"
        },
        "gcsconfig": {
          "bucket": "string",
          "credentials": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "automatic_credentials": 0,
          "storage_class": "string",
          "acl": "string",
          "key_prefix": "folder/subfolder/",
          "upload_part_size": 0,
          "upload_part_max_time": 0
        },
        "azblobconfig": {
          "container": "string",
          "account_name": "string",
          "account_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "sas_url": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "endpoint": "string",
          "upload_part_size": 0,
          "upload_concurrency": 0,
          "download_part_size": 0,
          "download_concurrency": 0,
          "access_tier": "",
          "key_prefix": "folder/subfolder/",
          "use_emulator": true
        },
        "cryptconfig": {
          "passphrase": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "read_buffer_size": 0,
          "write_buffer_size": 0
        },
        "sftpconfig": {
          "endpoint": "string",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "private_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "key_passphrase": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "fingerprints": [
            "string"
          ],
          "prefix": "string",
          "disable_concurrent_reads": true,
          "buffer_size": 2,
          "equality_check_mode": 0
        },
        "httpconfig": {
          "endpoint": "string",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "api_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "skip_tls_verify": true,
          "equality_check_mode": 0
        }
      }
    },
    "virtual_folders": [
      {
        "id": 1,
        "name": "string",
        "mapped_path": "string",
        "description": "string",
        "used_quota_size": 0,
        "used_quota_files": 0,
        "last_quota_update": 0,
        "users": [
          "string"
        ],
        "filesystem": {
          "provider": 0,
          "osconfig": {
            "read_buffer_size": 0,
            "write_buffer_size": 0
          },
          "s3config": {
            "bucket": "string",
            "region": "string",
            "access_key": "string",
            "access_secret": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "sse_customer_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "role_arn": "string",
            "session_token": "string",
            "endpoint": "string",
            "storage_class": "string",
            "acl": "string",
            "upload_part_size": 0,
            "upload_concurrency": 0,
            "upload_part_max_time": 0,
            "download_part_size": 0,
            "download_concurrency": 0,
            "download_part_max_time": 0,
            "force_path_style": true,
            "key_prefix": "folder/subfolder/"
          },
          "gcsconfig": {
            "bucket": "string",
            "credentials": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "automatic_credentials": 0,
            "storage_class": "string",
            "acl": "string",
            "key_prefix": "folder/subfolder/",
            "upload_part_size": 0,
            "upload_part_max_time": 0
          },
          "azblobconfig": {
            "container": "string",
            "account_name": "string",
            "account_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "sas_url": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "endpoint": "string",
            "upload_part_size": 0,
            "upload_concurrency": 0,
            "download_part_size": 0,
            "download_concurrency": 0,
            "access_tier": "",
            "key_prefix": "folder/subfolder/",
            "use_emulator": true
          },
          "cryptconfig": {
            "passphrase": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "read_buffer_size": 0,
            "write_buffer_size": 0
          },
          "sftpconfig": {
            "endpoint": "string",
            "username": "string",
            "password": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "private_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "key_passphrase": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "fingerprints": [
              "string"
            ],
            "prefix": "string",
            "disable_concurrent_reads": true,
            "buffer_size": 2,
            "equality_check_mode": 0
          },
          "httpconfig": {
            "endpoint": "string",
            "username": "string",
            "password": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "api_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "skip_tls_verify": true,
            "equality_check_mode": 0
          }
        },
        "virtual_path": "string",
        "quota_size": 0,
        "quota_files": 0,
        "subpath": "string"
      }
    ],
    "users": [
      "string"
    ],
    "admins": [
      "string"
    ]
  }
]
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="get-groups-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|Inline|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<h3 id="get-groups-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[Group](#schemagroup)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Add group

<a id="opIdadd_group"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/groups \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "id": 1,
    "name": "string",
    "description": "string",
    "created_at": 0,
    "updated_at": 0,
    "user_settings": {
      "home_dir": "string",
      "max_sessions": 0,
      "quota_size": 0,
      "quota_files": 0,
      "permissions": {
        "/": [
          "*"
        ],
        "/somedir": [
          "list",
          "download"
        ]
      },
      "upload_bandwidth": 0,
      "download_bandwidth": 0,
      "upload_data_transfer": 0,
      "download_data_transfer": 0,
      "total_data_transfer": 0,
      "expires_in": 0,
      "filters": {
        "allowed_ip": [
          "192.0.2.0/24",
          "2001:db8::/32"
        ],
        "denied_ip": [
          "172.16.0.0/16"
        ],
        "denied_login_methods": [
          "publickey"
        ],
        "denied_protocols": [
          "SSH"
        ],
        "file_patterns": [
          {
            "path": "string",
            "allowed_patterns": [
              "*.jpg",
              "a*b?.png"
            ],
            "denied_patterns": [
              "*.zip"
            ],
            "deny_policy": 0
          }
        ],
        "max_upload_file_size": 0,
        "tls_username": "string",
        "hooks": {
          "external_auth_disabled": false,
          "pre_login_disabled": false,
          "check_password_disabled": false
        },
        "disable_fs_checks": false,
        "web_client": [
          "publickey-change-disabled"
        ],
        "allow_api_key_auth": true,
        "user_type": "",
        "bandwidth_limits": [
          {
            "sources": [
              "string"
            ],
            "upload_bandwidth": 0,
            "download_bandwidth": 0
          }
        ],
        "external_auth_cache_time": 0,
        "start_directory": "string",
        "two_factor_protocols": [
          "SSH"
        ],
        "ftp_security": 0,
        "is_anonymous": true,
        "default_shares_expiration": 0,
        "max_shares_expiration": 0,
        "password_expiration": 0,
        "password_strength": 0,
        "access_time": [
          {
            "day_of_week": 0,
            "from": "string",
            "to": "string"
          }
        ]
      },
      "filesystem": {
        "provider": 0,
        "osconfig": {
          "read_buffer_size": 0,
          "write_buffer_size": 0
        },
        "s3config": {
          "bucket": "string",
          "region": "string",
          "access_key": "string",
          "access_secret": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "sse_customer_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "role_arn": "string",
          "session_token": "string",
          "endpoint": "string",
          "storage_class": "string",
          "acl": "string",
          "upload_part_size": 0,
          "upload_concurrency": 0,
          "upload_part_max_time": 0,
          "download_part_size": 0,
          "download_concurrency": 0,
          "download_part_max_time": 0,
          "force_path_style": true,
          "key_prefix": "folder/subfolder/"
        },
        "gcsconfig": {
          "bucket": "string",
          "credentials": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "automatic_credentials": 0,
          "storage_class": "string",
          "acl": "string",
          "key_prefix": "folder/subfolder/",
          "upload_part_size": 0,
          "upload_part_max_time": 0
        },
        "azblobconfig": {
          "container": "string",
          "account_name": "string",
          "account_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "sas_url": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "endpoint": "string",
          "upload_part_size": 0,
          "upload_concurrency": 0,
          "download_part_size": 0,
          "download_concurrency": 0,
          "access_tier": "",
          "key_prefix": "folder/subfolder/",
          "use_emulator": true
        },
        "cryptconfig": {
          "passphrase": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "read_buffer_size": 0,
          "write_buffer_size": 0
        },
        "sftpconfig": {
          "endpoint": "string",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "private_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "key_passphrase": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "fingerprints": [
            "string"
          ],
          "prefix": "string",
          "disable_concurrent_reads": true,
          "buffer_size": 2,
          "equality_check_mode": 0
        },
        "httpconfig": {
          "endpoint": "string",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "api_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "skip_tls_verify": true,
          "equality_check_mode": 0
        }
      }
    },
    "virtual_folders": [
      {
        "id": 1,
        "name": "string",
        "mapped_path": "string",
        "description": "string",
        "used_quota_size": 0,
        "used_quota_files": 0,
        "last_quota_update": 0,
        "users": [
          "string"
        ],
        "filesystem": {
          "provider": 0,
          "osconfig": {
            "read_buffer_size": 0,
            "write_buffer_size": 0
          },
          "s3config": {
            "bucket": "string",
            "region": "string",
            "access_key": "string",
            "access_secret": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "sse_customer_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "role_arn": "string",
            "session_token": "string",
            "endpoint": "string",
            "storage_class": "string",
            "acl": "string",
            "upload_part_size": 0,
            "upload_concurrency": 0,
            "upload_part_max_time": 0,
            "download_part_size": 0,
            "download_concurrency": 0,
            "download_part_max_time": 0,
            "force_path_style": true,
            "key_prefix": "folder/subfolder/"
          },
          "gcsconfig": {
            "bucket": "string",
            "credentials": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "automatic_credentials": 0,
            "storage_class": "string",
            "acl": "string",
            "key_prefix": "folder/subfolder/",
            "upload_part_size": 0,
            "upload_part_max_time": 0
          },
          "azblobconfig": {
            "container": "string",
            "account_name": "string",
            "account_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "sas_url": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "endpoint": "string",
            "upload_part_size": 0,
            "upload_concurrency": 0,
            "download_part_size": 0,
            "download_concurrency": 0,
            "access_tier": "",
            "key_prefix": "folder/subfolder/",
            "use_emulator": true
          },
          "cryptconfig": {
            "passphrase": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "read_buffer_size": 0,
            "write_buffer_size": 0
          },
          "sftpconfig": {
            "endpoint": "string",
            "username": "string",
            "password": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "private_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "key_passphrase": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "fingerprints": [
              "string"
            ],
            "prefix": "string",
            "disable_concurrent_reads": true,
            "buffer_size": 2,
            "equality_check_mode": 0
          },
          "httpconfig": {
            "endpoint": "string",
            "username": "string",
            "password": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "api_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "skip_tls_verify": true,
            "equality_check_mode": 0
          }
        },
        "virtual_path": "string",
        "quota_size": 0,
        "quota_files": 0,
        "subpath": "string"
      }
    ],
    "users": [
      "string"
    ],
    "admins": [
      "string"
    ]
  }'
```

`POST /groups`

Adds a new group

> Body parameter

```json
{
  "id": 1,
  "name": "string",
  "description": "string",
  "created_at": 0,
  "updated_at": 0,
  "user_settings": {
    "home_dir": "string",
    "max_sessions": 0,
    "quota_size": 0,
    "quota_files": 0,
    "permissions": {
      "/": [
        "*"
      ],
      "/somedir": [
        "list",
        "download"
      ]
    },
    "upload_bandwidth": 0,
    "download_bandwidth": 0,
    "upload_data_transfer": 0,
    "download_data_transfer": 0,
    "total_data_transfer": 0,
    "expires_in": 0,
    "filters": {
      "allowed_ip": [
        "192.0.2.0/24",
        "2001:db8::/32"
      ],
      "denied_ip": [
        "172.16.0.0/16"
      ],
      "denied_login_methods": [
        "publickey"
      ],
      "denied_protocols": [
        "SSH"
      ],
      "file_patterns": [
        {
          "path": "string",
          "allowed_patterns": [
            "*.jpg",
            "a*b?.png"
          ],
          "denied_patterns": [
            "*.zip"
          ],
          "deny_policy": 0
        }
      ],
      "max_upload_file_size": 0,
      "tls_username": "string",
      "hooks": {
        "external_auth_disabled": false,
        "pre_login_disabled": false,
        "check_password_disabled": false
      },
      "disable_fs_checks": false,
      "web_client": [
        "publickey-change-disabled"
      ],
      "allow_api_key_auth": true,
      "user_type": "",
      "bandwidth_limits": [
        {
          "sources": [
            "string"
          ],
          "upload_bandwidth": 0,
          "download_bandwidth": 0
        }
      ],
      "external_auth_cache_time": 0,
      "start_directory": "string",
      "two_factor_protocols": [
        "SSH"
      ],
      "ftp_security": 0,
      "is_anonymous": true,
      "default_shares_expiration": 0,
      "max_shares_expiration": 0,
      "password_expiration": 0,
      "password_strength": 0,
      "access_time": [
        {
          "day_of_week": 0,
          "from": "string",
          "to": "string"
        }
      ]
    },
    "filesystem": {
      "provider": 0,
      "osconfig": {
        "read_buffer_size": 0,
        "write_buffer_size": 0
      },
      "s3config": {
        "bucket": "string",
        "region": "string",
        "access_key": "string",
        "access_secret": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "sse_customer_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "role_arn": "string",
        "session_token": "string",
        "endpoint": "string",
        "storage_class": "string",
        "acl": "string",
        "upload_part_size": 0,
        "upload_concurrency": 0,
        "upload_part_max_time": 0,
        "download_part_size": 0,
        "download_concurrency": 0,
        "download_part_max_time": 0,
        "force_path_style": true,
        "key_prefix": "folder/subfolder/"
      },
      "gcsconfig": {
        "bucket": "string",
        "credentials": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "automatic_credentials": 0,
        "storage_class": "string",
        "acl": "string",
        "key_prefix": "folder/subfolder/",
        "upload_part_size": 0,
        "upload_part_max_time": 0
      },
      "azblobconfig": {
        "container": "string",
        "account_name": "string",
        "account_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "sas_url": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "endpoint": "string",
        "upload_part_size": 0,
        "upload_concurrency": 0,
        "download_part_size": 0,
        "download_concurrency": 0,
        "access_tier": "",
        "key_prefix": "folder/subfolder/",
        "use_emulator": true
      },
      "cryptconfig": {
        "passphrase": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "read_buffer_size": 0,
        "write_buffer_size": 0
      },
      "sftpconfig": {
        "endpoint": "string",
        "username": "string",
        "password": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "private_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "key_passphrase": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "fingerprints": [
          "string"
        ],
        "prefix": "string",
        "disable_concurrent_reads": true,
        "buffer_size": 2,
        "equality_check_mode": 0
      },
      "httpconfig": {
        "endpoint": "string",
        "username": "string",
        "password": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "api_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "skip_tls_verify": true,
        "equality_check_mode": 0
      }
    }
  },
  "virtual_folders": [
    {
      "id": 1,
      "name": "string",
      "mapped_path": "string",
      "description": "string",
      "used_quota_size": 0,
      "used_quota_files": 0,
      "last_quota_update": 0,
      "users": [
        "string"
      ],
      "filesystem": {
        "provider": 0,
        "osconfig": {
          "read_buffer_size": 0,
          "write_buffer_size": 0
        },
        "s3config": {
          "bucket": "string",
          "region": "string",
          "access_key": "string",
          "access_secret": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "sse_customer_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "role_arn": "string",
          "session_token": "string",
          "endpoint": "string",
          "storage_class": "string",
          "acl": "string",
          "upload_part_size": 0,
          "upload_concurrency": 0,
          "upload_part_max_time": 0,
          "download_part_size": 0,
          "download_concurrency": 0,
          "download_part_max_time": 0,
          "force_path_style": true,
          "key_prefix": "folder/subfolder/"
        },
        "gcsconfig": {
          "bucket": "string",
          "credentials": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "automatic_credentials": 0,
          "storage_class": "string",
          "acl": "string",
          "key_prefix": "folder/subfolder/",
          "upload_part_size": 0,
          "upload_part_max_time": 0
        },
        "azblobconfig": {
          "container": "string",
          "account_name": "string",
          "account_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "sas_url": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "endpoint": "string",
          "upload_part_size": 0,
          "upload_concurrency": 0,
          "download_part_size": 0,
          "download_concurrency": 0,
          "access_tier": "",
          "key_prefix": "folder/subfolder/",
          "use_emulator": true
        },
        "cryptconfig": {
          "passphrase": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "read_buffer_size": 0,
          "write_buffer_size": 0
        },
        "sftpconfig": {
          "endpoint": "string",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "private_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "key_passphrase": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "fingerprints": [
            "string"
          ],
          "prefix": "string",
          "disable_concurrent_reads": true,
          "buffer_size": 2,
          "equality_check_mode": 0
        },
        "httpconfig": {
          "endpoint": "string",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "api_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "skip_tls_verify": true,
          "equality_check_mode": 0
        }
      },
      "virtual_path": "string",
      "quota_size": 0,
      "quota_files": 0,
      "subpath": "string"
    }
  ],
  "users": [
    "string"
  ],
  "admins": [
    "string"
  ]
}
```

<h3 id="add-group-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|confidential_data|query|integer|false|If set to 1 confidential data will not be hidden. This means that the response will contain the key and additional data for secrets. If a master key is not set or an external KMS is used, the data returned are enough to get the secrets in cleartext. Ignored if the * permission is not granted.|
|body|body|[Group](#schemagroup)|true|none|
|» id|body|integer(int32)|false|none|
|» name|body|string|false|name is unique|
|» description|body|string|false|optional description|
|» created_at|body|integer(int64)|false|creation time as unix timestamp in milliseconds|
|» updated_at|body|integer(int64)|false|last update time as unix timestamp in milliseconds|
|» user_settings|body|[GroupUserSettings](#schemagroupusersettings)|false|none|
|» virtual_folders|body|[[VirtualFolder](#schemavirtualfolder)]|false|mapping between virtual SFTPGo paths and folders|
|» users|body|[string]|false|list of usernames associated with this group|
|» admins|body|[string]|false|list of admins usernames associated with this group|

> Example responses

> 201 Response

```json
{
  "id": 1,
  "name": "string",
  "description": "string",
  "created_at": 0,
  "updated_at": 0,
  "user_settings": {
    "home_dir": "string",
    "max_sessions": 0,
    "quota_size": 0,
    "quota_files": 0,
    "permissions": {
      "/": [
        "*"
      ],
      "/somedir": [
        "list",
        "download"
      ]
    },
    "upload_bandwidth": 0,
    "download_bandwidth": 0,
    "upload_data_transfer": 0,
    "download_data_transfer": 0,
    "total_data_transfer": 0,
    "expires_in": 0,
    "filters": {
      "allowed_ip": [
        "192.0.2.0/24",
        "2001:db8::/32"
      ],
      "denied_ip": [
        "172.16.0.0/16"
      ],
      "denied_login_methods": [
        "publickey"
      ],
      "denied_protocols": [
        "SSH"
      ],
      "file_patterns": [
        {
          "path": "string",
          "allowed_patterns": [
            "*.jpg",
            "a*b?.png"
          ],
          "denied_patterns": [
            "*.zip"
          ],
          "deny_policy": 0
        }
      ],
      "max_upload_file_size": 0,
      "tls_username": "string",
      "hooks": {
        "external_auth_disabled": false,
        "pre_login_disabled": false,
        "check_password_disabled": false
      },
      "disable_fs_checks": false,
      "web_client": [
        "publickey-change-disabled"
      ],
      "allow_api_key_auth": true,
      "user_type": "",
      "bandwidth_limits": [
        {
          "sources": [
            "string"
          ],
          "upload_bandwidth": 0,
          "download_bandwidth": 0
        }
      ],
      "external_auth_cache_time": 0,
      "start_directory": "string",
      "two_factor_protocols": [
        "SSH"
      ],
      "ftp_security": 0,
      "is_anonymous": true,
      "default_shares_expiration": 0,
      "max_shares_expiration": 0,
      "password_expiration": 0,
      "password_strength": 0,
      "access_time": [
        {
          "day_of_week": 0,
          "from": "string",
          "to": "string"
        }
      ]
    },
    "filesystem": {
      "provider": 0,
      "osconfig": {
        "read_buffer_size": 0,
        "write_buffer_size": 0
      },
      "s3config": {
        "bucket": "string",
        "region": "string",
        "access_key": "string",
        "access_secret": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "sse_customer_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "role_arn": "string",
        "session_token": "string",
        "endpoint": "string",
        "storage_class": "string",
        "acl": "string",
        "upload_part_size": 0,
        "upload_concurrency": 0,
        "upload_part_max_time": 0,
        "download_part_size": 0,
        "download_concurrency": 0,
        "download_part_max_time": 0,
        "force_path_style": true,
        "key_prefix": "folder/subfolder/"
      },
      "gcsconfig": {
        "bucket": "string",
        "credentials": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "automatic_credentials": 0,
        "storage_class": "string",
        "acl": "string",
        "key_prefix": "folder/subfolder/",
        "upload_part_size": 0,
        "upload_part_max_time": 0
      },
      "azblobconfig": {
        "container": "string",
        "account_name": "string",
        "account_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "sas_url": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "endpoint": "string",
        "upload_part_size": 0,
        "upload_concurrency": 0,
        "download_part_size": 0,
        "download_concurrency": 0,
        "access_tier": "",
        "key_prefix": "folder/subfolder/",
        "use_emulator": true
      },
      "cryptconfig": {
        "passphrase": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "read_buffer_size": 0,
        "write_buffer_size": 0
      },
      "sftpconfig": {
        "endpoint": "string",
        "username": "string",
        "password": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "private_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "key_passphrase": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "fingerprints": [
          "string"
        ],
        "prefix": "string",
        "disable_concurrent_reads": true,
        "buffer_size": 2,
        "equality_check_mode": 0
      },
      "httpconfig": {
        "endpoint": "string",
        "username": "string",
        "password": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "api_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "skip_tls_verify": true,
        "equality_check_mode": 0
      }
    }
  },
  "virtual_folders": [
    {
      "id": 1,
      "name": "string",
      "mapped_path": "string",
      "description": "string",
      "used_quota_size": 0,
      "used_quota_files": 0,
      "last_quota_update": 0,
      "users": [
        "string"
      ],
      "filesystem": {
        "provider": 0,
        "osconfig": {
          "read_buffer_size": 0,
          "write_buffer_size": 0
        },
        "s3config": {
          "bucket": "string",
          "region": "string",
          "access_key": "string",
          "access_secret": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "sse_customer_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "role_arn": "string",
          "session_token": "string",
          "endpoint": "string",
          "storage_class": "string",
          "acl": "string",
          "upload_part_size": 0,
          "upload_concurrency": 0,
          "upload_part_max_time": 0,
          "download_part_size": 0,
          "download_concurrency": 0,
          "download_part_max_time": 0,
          "force_path_style": true,
          "key_prefix": "folder/subfolder/"
        },
        "gcsconfig": {
          "bucket": "string",
          "credentials": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "automatic_credentials": 0,
          "storage_class": "string",
          "acl": "string",
          "key_prefix": "folder/subfolder/",
          "upload_part_size": 0,
          "upload_part_max_time": 0
        },
        "azblobconfig": {
          "container": "string",
          "account_name": "string",
          "account_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "sas_url": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "endpoint": "string",
          "upload_part_size": 0,
          "upload_concurrency": 0,
          "download_part_size": 0,
          "download_concurrency": 0,
          "access_tier": "",
          "key_prefix": "folder/subfolder/",
          "use_emulator": true
        },
        "cryptconfig": {
          "passphrase": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "read_buffer_size": 0,
          "write_buffer_size": 0
        },
        "sftpconfig": {
          "endpoint": "string",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "private_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "key_passphrase": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "fingerprints": [
            "string"
          ],
          "prefix": "string",
          "disable_concurrent_reads": true,
          "buffer_size": 2,
          "equality_check_mode": 0
        },
        "httpconfig": {
          "endpoint": "string",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "api_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "skip_tls_verify": true,
          "equality_check_mode": 0
        }
      },
      "virtual_path": "string",
      "quota_size": 0,
      "quota_files": 0,
      "subpath": "string"
    }
  ],
  "users": [
    "string"
  ],
  "admins": [
    "string"
  ]
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="add-group-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|successful operation|[Group](#schemagroup)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|201|Location|string||URI of the newly created object|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Find groups by name

<a id="opIdget_group_by_name"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/groups/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /groups/{name}`

Returns the group with the given name if it exists.

<h3 id="find-groups-by-name-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|confidential_data|query|integer|false|If set to 1 confidential data will not be hidden. This means that the response will contain the key and additional data for secrets. If a master key is not set or an external KMS is used, the data returned are enough to get the secrets in cleartext. Ignored if the * permission is not granted.|
|name|path|string|true|group name|

> Example responses

> 200 Response

```json
{
  "id": 1,
  "name": "string",
  "description": "string",
  "created_at": 0,
  "updated_at": 0,
  "user_settings": {
    "home_dir": "string",
    "max_sessions": 0,
    "quota_size": 0,
    "quota_files": 0,
    "permissions": {
      "/": [
        "*"
      ],
      "/somedir": [
        "list",
        "download"
      ]
    },
    "upload_bandwidth": 0,
    "download_bandwidth": 0,
    "upload_data_transfer": 0,
    "download_data_transfer": 0,
    "total_data_transfer": 0,
    "expires_in": 0,
    "filters": {
      "allowed_ip": [
        "192.0.2.0/24",
        "2001:db8::/32"
      ],
      "denied_ip": [
        "172.16.0.0/16"
      ],
      "denied_login_methods": [
        "publickey"
      ],
      "denied_protocols": [
        "SSH"
      ],
      "file_patterns": [
        {
          "path": "string",
          "allowed_patterns": [
            "*.jpg",
            "a*b?.png"
          ],
          "denied_patterns": [
            "*.zip"
          ],
          "deny_policy": 0
        }
      ],
      "max_upload_file_size": 0,
      "tls_username": "string",
      "hooks": {
        "external_auth_disabled": false,
        "pre_login_disabled": false,
        "check_password_disabled": false
      },
      "disable_fs_checks": false,
      "web_client": [
        "publickey-change-disabled"
      ],
      "allow_api_key_auth": true,
      "user_type": "",
      "bandwidth_limits": [
        {
          "sources": [
            "string"
          ],
          "upload_bandwidth": 0,
          "download_bandwidth": 0
        }
      ],
      "external_auth_cache_time": 0,
      "start_directory": "string",
      "two_factor_protocols": [
        "SSH"
      ],
      "ftp_security": 0,
      "is_anonymous": true,
      "default_shares_expiration": 0,
      "max_shares_expiration": 0,
      "password_expiration": 0,
      "password_strength": 0,
      "access_time": [
        {
          "day_of_week": 0,
          "from": "string",
          "to": "string"
        }
      ]
    },
    "filesystem": {
      "provider": 0,
      "osconfig": {
        "read_buffer_size": 0,
        "write_buffer_size": 0
      },
      "s3config": {
        "bucket": "string",
        "region": "string",
        "access_key": "string",
        "access_secret": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "sse_customer_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "role_arn": "string",
        "session_token": "string",
        "endpoint": "string",
        "storage_class": "string",
        "acl": "string",
        "upload_part_size": 0,
        "upload_concurrency": 0,
        "upload_part_max_time": 0,
        "download_part_size": 0,
        "download_concurrency": 0,
        "download_part_max_time": 0,
        "force_path_style": true,
        "key_prefix": "folder/subfolder/"
      },
      "gcsconfig": {
        "bucket": "string",
        "credentials": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "automatic_credentials": 0,
        "storage_class": "string",
        "acl": "string",
        "key_prefix": "folder/subfolder/",
        "upload_part_size": 0,
        "upload_part_max_time": 0
      },
      "azblobconfig": {
        "container": "string",
        "account_name": "string",
        "account_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "sas_url": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "endpoint": "string",
        "upload_part_size": 0,
        "upload_concurrency": 0,
        "download_part_size": 0,
        "download_concurrency": 0,
        "access_tier": "",
        "key_prefix": "folder/subfolder/",
        "use_emulator": true
      },
      "cryptconfig": {
        "passphrase": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "read_buffer_size": 0,
        "write_buffer_size": 0
      },
      "sftpconfig": {
        "endpoint": "string",
        "username": "string",
        "password": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "private_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "key_passphrase": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "fingerprints": [
          "string"
        ],
        "prefix": "string",
        "disable_concurrent_reads": true,
        "buffer_size": 2,
        "equality_check_mode": 0
      },
      "httpconfig": {
        "endpoint": "string",
        "username": "string",
        "password": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "api_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "skip_tls_verify": true,
        "equality_check_mode": 0
      }
    }
  },
  "virtual_folders": [
    {
      "id": 1,
      "name": "string",
      "mapped_path": "string",
      "description": "string",
      "used_quota_size": 0,
      "used_quota_files": 0,
      "last_quota_update": 0,
      "users": [
        "string"
      ],
      "filesystem": {
        "provider": 0,
        "osconfig": {
          "read_buffer_size": 0,
          "write_buffer_size": 0
        },
        "s3config": {
          "bucket": "string",
          "region": "string",
          "access_key": "string",
          "access_secret": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "sse_customer_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "role_arn": "string",
          "session_token": "string",
          "endpoint": "string",
          "storage_class": "string",
          "acl": "string",
          "upload_part_size": 0,
          "upload_concurrency": 0,
          "upload_part_max_time": 0,
          "download_part_size": 0,
          "download_concurrency": 0,
          "download_part_max_time": 0,
          "force_path_style": true,
          "key_prefix": "folder/subfolder/"
        },
        "gcsconfig": {
          "bucket": "string",
          "credentials": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "automatic_credentials": 0,
          "storage_class": "string",
          "acl": "string",
          "key_prefix": "folder/subfolder/",
          "upload_part_size": 0,
          "upload_part_max_time": 0
        },
        "azblobconfig": {
          "container": "string",
          "account_name": "string",
          "account_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "sas_url": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "endpoint": "string",
          "upload_part_size": 0,
          "upload_concurrency": 0,
          "download_part_size": 0,
          "download_concurrency": 0,
          "access_tier": "",
          "key_prefix": "folder/subfolder/",
          "use_emulator": true
        },
        "cryptconfig": {
          "passphrase": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "read_buffer_size": 0,
          "write_buffer_size": 0
        },
        "sftpconfig": {
          "endpoint": "string",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "private_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "key_passphrase": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "fingerprints": [
            "string"
          ],
          "prefix": "string",
          "disable_concurrent_reads": true,
          "buffer_size": 2,
          "equality_check_mode": 0
        },
        "httpconfig": {
          "endpoint": "string",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "api_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "skip_tls_verify": true,
          "equality_check_mode": 0
        }
      },
      "virtual_path": "string",
      "quota_size": 0,
      "quota_files": 0,
      "subpath": "string"
    }
  ],
  "users": [
    "string"
  ],
  "admins": [
    "string"
  ]
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="find-groups-by-name-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[Group](#schemagroup)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Update group

<a id="opIdupdate_group"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/groups/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "id": 1,
    "name": "string",
    "description": "string",
    "created_at": 0,
    "updated_at": 0,
    "user_settings": {
      "home_dir": "string",
      "max_sessions": 0,
      "quota_size": 0,
      "quota_files": 0,
      "permissions": {
        "/": [
          "*"
        ],
        "/somedir": [
          "list",
          "download"
        ]
      },
      "upload_bandwidth": 0,
      "download_bandwidth": 0,
      "upload_data_transfer": 0,
      "download_data_transfer": 0,
      "total_data_transfer": 0,
      "expires_in": 0,
      "filters": {
        "allowed_ip": [
          "192.0.2.0/24",
          "2001:db8::/32"
        ],
        "denied_ip": [
          "172.16.0.0/16"
        ],
        "denied_login_methods": [
          "publickey"
        ],
        "denied_protocols": [
          "SSH"
        ],
        "file_patterns": [
          {
            "path": "string",
            "allowed_patterns": [
              "*.jpg",
              "a*b?.png"
            ],
            "denied_patterns": [
              "*.zip"
            ],
            "deny_policy": 0
          }
        ],
        "max_upload_file_size": 0,
        "tls_username": "string",
        "hooks": {
          "external_auth_disabled": false,
          "pre_login_disabled": false,
          "check_password_disabled": false
        },
        "disable_fs_checks": false,
        "web_client": [
          "publickey-change-disabled"
        ],
        "allow_api_key_auth": true,
        "user_type": "",
        "bandwidth_limits": [
          {
            "sources": [
              "string"
            ],
            "upload_bandwidth": 0,
            "download_bandwidth": 0
          }
        ],
        "external_auth_cache_time": 0,
        "start_directory": "string",
        "two_factor_protocols": [
          "SSH"
        ],
        "ftp_security": 0,
        "is_anonymous": true,
        "default_shares_expiration": 0,
        "max_shares_expiration": 0,
        "password_expiration": 0,
        "password_strength": 0,
        "access_time": [
          {
            "day_of_week": 0,
            "from": "string",
            "to": "string"
          }
        ]
      },
      "filesystem": {
        "provider": 0,
        "osconfig": {
          "read_buffer_size": 0,
          "write_buffer_size": 0
        },
        "s3config": {
          "bucket": "string",
          "region": "string",
          "access_key": "string",
          "access_secret": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "sse_customer_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "role_arn": "string",
          "session_token": "string",
          "endpoint": "string",
          "storage_class": "string",
          "acl": "string",
          "upload_part_size": 0,
          "upload_concurrency": 0,
          "upload_part_max_time": 0,
          "download_part_size": 0,
          "download_concurrency": 0,
          "download_part_max_time": 0,
          "force_path_style": true,
          "key_prefix": "folder/subfolder/"
        },
        "gcsconfig": {
          "bucket": "string",
          "credentials": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "automatic_credentials": 0,
          "storage_class": "string",
          "acl": "string",
          "key_prefix": "folder/subfolder/",
          "upload_part_size": 0,
          "upload_part_max_time": 0
        },
        "azblobconfig": {
          "container": "string",
          "account_name": "string",
          "account_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "sas_url": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "endpoint": "string",
          "upload_part_size": 0,
          "upload_concurrency": 0,
          "download_part_size": 0,
          "download_concurrency": 0,
          "access_tier": "",
          "key_prefix": "folder/subfolder/",
          "use_emulator": true
        },
        "cryptconfig": {
          "passphrase": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "read_buffer_size": 0,
          "write_buffer_size": 0
        },
        "sftpconfig": {
          "endpoint": "string",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "private_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "key_passphrase": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "fingerprints": [
            "string"
          ],
          "prefix": "string",
          "disable_concurrent_reads": true,
          "buffer_size": 2,
          "equality_check_mode": 0
        },
        "httpconfig": {
          "endpoint": "string",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "api_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "skip_tls_verify": true,
          "equality_check_mode": 0
        }
      }
    },
    "virtual_folders": [
      {
        "id": 1,
        "name": "string",
        "mapped_path": "string",
        "description": "string",
        "used_quota_size": 0,
        "used_quota_files": 0,
        "last_quota_update": 0,
        "users": [
          "string"
        ],
        "filesystem": {
          "provider": 0,
          "osconfig": {
            "read_buffer_size": 0,
            "write_buffer_size": 0
          },
          "s3config": {
            "bucket": "string",
            "region": "string",
            "access_key": "string",
            "access_secret": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "sse_customer_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "role_arn": "string",
            "session_token": "string",
            "endpoint": "string",
            "storage_class": "string",
            "acl": "string",
            "upload_part_size": 0,
            "upload_concurrency": 0,
            "upload_part_max_time": 0,
            "download_part_size": 0,
            "download_concurrency": 0,
            "download_part_max_time": 0,
            "force_path_style": true,
            "key_prefix": "folder/subfolder/"
          },
          "gcsconfig": {
            "bucket": "string",
            "credentials": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "automatic_credentials": 0,
            "storage_class": "string",
            "acl": "string",
            "key_prefix": "folder/subfolder/",
            "upload_part_size": 0,
            "upload_part_max_time": 0
          },
          "azblobconfig": {
            "container": "string",
            "account_name": "string",
            "account_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "sas_url": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "endpoint": "string",
            "upload_part_size": 0,
            "upload_concurrency": 0,
            "download_part_size": 0,
            "download_concurrency": 0,
            "access_tier": "",
            "key_prefix": "folder/subfolder/",
            "use_emulator": true
          },
          "cryptconfig": {
            "passphrase": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "read_buffer_size": 0,
            "write_buffer_size": 0
          },
          "sftpconfig": {
            "endpoint": "string",
            "username": "string",
            "password": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "private_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "key_passphrase": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "fingerprints": [
              "string"
            ],
            "prefix": "string",
            "disable_concurrent_reads": true,
            "buffer_size": 2,
            "equality_check_mode": 0
          },
          "httpconfig": {
            "endpoint": "string",
            "username": "string",
            "password": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "api_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "skip_tls_verify": true,
            "equality_check_mode": 0
          }
        },
        "virtual_path": "string",
        "quota_size": 0,
        "quota_files": 0,
        "subpath": "string"
      }
    ],
    "users": [
      "string"
    ],
    "admins": [
      "string"
    ]
  }'
```

`PUT /groups/{name}`

Updates an existing group

> Body parameter

```json
{
  "id": 1,
  "name": "string",
  "description": "string",
  "created_at": 0,
  "updated_at": 0,
  "user_settings": {
    "home_dir": "string",
    "max_sessions": 0,
    "quota_size": 0,
    "quota_files": 0,
    "permissions": {
      "/": [
        "*"
      ],
      "/somedir": [
        "list",
        "download"
      ]
    },
    "upload_bandwidth": 0,
    "download_bandwidth": 0,
    "upload_data_transfer": 0,
    "download_data_transfer": 0,
    "total_data_transfer": 0,
    "expires_in": 0,
    "filters": {
      "allowed_ip": [
        "192.0.2.0/24",
        "2001:db8::/32"
      ],
      "denied_ip": [
        "172.16.0.0/16"
      ],
      "denied_login_methods": [
        "publickey"
      ],
      "denied_protocols": [
        "SSH"
      ],
      "file_patterns": [
        {
          "path": "string",
          "allowed_patterns": [
            "*.jpg",
            "a*b?.png"
          ],
          "denied_patterns": [
            "*.zip"
          ],
          "deny_policy": 0
        }
      ],
      "max_upload_file_size": 0,
      "tls_username": "string",
      "hooks": {
        "external_auth_disabled": false,
        "pre_login_disabled": false,
        "check_password_disabled": false
      },
      "disable_fs_checks": false,
      "web_client": [
        "publickey-change-disabled"
      ],
      "allow_api_key_auth": true,
      "user_type": "",
      "bandwidth_limits": [
        {
          "sources": [
            "string"
          ],
          "upload_bandwidth": 0,
          "download_bandwidth": 0
        }
      ],
      "external_auth_cache_time": 0,
      "start_directory": "string",
      "two_factor_protocols": [
        "SSH"
      ],
      "ftp_security": 0,
      "is_anonymous": true,
      "default_shares_expiration": 0,
      "max_shares_expiration": 0,
      "password_expiration": 0,
      "password_strength": 0,
      "access_time": [
        {
          "day_of_week": 0,
          "from": "string",
          "to": "string"
        }
      ]
    },
    "filesystem": {
      "provider": 0,
      "osconfig": {
        "read_buffer_size": 0,
        "write_buffer_size": 0
      },
      "s3config": {
        "bucket": "string",
        "region": "string",
        "access_key": "string",
        "access_secret": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "sse_customer_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "role_arn": "string",
        "session_token": "string",
        "endpoint": "string",
        "storage_class": "string",
        "acl": "string",
        "upload_part_size": 0,
        "upload_concurrency": 0,
        "upload_part_max_time": 0,
        "download_part_size": 0,
        "download_concurrency": 0,
        "download_part_max_time": 0,
        "force_path_style": true,
        "key_prefix": "folder/subfolder/"
      },
      "gcsconfig": {
        "bucket": "string",
        "credentials": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "automatic_credentials": 0,
        "storage_class": "string",
        "acl": "string",
        "key_prefix": "folder/subfolder/",
        "upload_part_size": 0,
        "upload_part_max_time": 0
      },
      "azblobconfig": {
        "container": "string",
        "account_name": "string",
        "account_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "sas_url": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "endpoint": "string",
        "upload_part_size": 0,
        "upload_concurrency": 0,
        "download_part_size": 0,
        "download_concurrency": 0,
        "access_tier": "",
        "key_prefix": "folder/subfolder/",
        "use_emulator": true
      },
      "cryptconfig": {
        "passphrase": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "read_buffer_size": 0,
        "write_buffer_size": 0
      },
      "sftpconfig": {
        "endpoint": "string",
        "username": "string",
        "password": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "private_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "key_passphrase": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "fingerprints": [
          "string"
        ],
        "prefix": "string",
        "disable_concurrent_reads": true,
        "buffer_size": 2,
        "equality_check_mode": 0
      },
      "httpconfig": {
        "endpoint": "string",
        "username": "string",
        "password": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "api_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "skip_tls_verify": true,
        "equality_check_mode": 0
      }
    }
  },
  "virtual_folders": [
    {
      "id": 1,
      "name": "string",
      "mapped_path": "string",
      "description": "string",
      "used_quota_size": 0,
      "used_quota_files": 0,
      "last_quota_update": 0,
      "users": [
        "string"
      ],
      "filesystem": {
        "provider": 0,
        "osconfig": {
          "read_buffer_size": 0,
          "write_buffer_size": 0
        },
        "s3config": {
          "bucket": "string",
          "region": "string",
          "access_key": "string",
          "access_secret": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "sse_customer_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "role_arn": "string",
          "session_token": "string",
          "endpoint": "string",
          "storage_class": "string",
          "acl": "string",
          "upload_part_size": 0,
          "upload_concurrency": 0,
          "upload_part_max_time": 0,
          "download_part_size": 0,
          "download_concurrency": 0,
          "download_part_max_time": 0,
          "force_path_style": true,
          "key_prefix": "folder/subfolder/"
        },
        "gcsconfig": {
          "bucket": "string",
          "credentials": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "automatic_credentials": 0,
          "storage_class": "string",
          "acl": "string",
          "key_prefix": "folder/subfolder/",
          "upload_part_size": 0,
          "upload_part_max_time": 0
        },
        "azblobconfig": {
          "container": "string",
          "account_name": "string",
          "account_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "sas_url": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "endpoint": "string",
          "upload_part_size": 0,
          "upload_concurrency": 0,
          "download_part_size": 0,
          "download_concurrency": 0,
          "access_tier": "",
          "key_prefix": "folder/subfolder/",
          "use_emulator": true
        },
        "cryptconfig": {
          "passphrase": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "read_buffer_size": 0,
          "write_buffer_size": 0
        },
        "sftpconfig": {
          "endpoint": "string",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "private_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "key_passphrase": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "fingerprints": [
            "string"
          ],
          "prefix": "string",
          "disable_concurrent_reads": true,
          "buffer_size": 2,
          "equality_check_mode": 0
        },
        "httpconfig": {
          "endpoint": "string",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "api_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "skip_tls_verify": true,
          "equality_check_mode": 0
        }
      },
      "virtual_path": "string",
      "quota_size": 0,
      "quota_files": 0,
      "subpath": "string"
    }
  ],
  "users": [
    "string"
  ],
  "admins": [
    "string"
  ]
}
```

<h3 id="update-group-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|group name|
|body|body|[Group](#schemagroup)|true|none|
|» id|body|integer(int32)|false|none|
|» name|body|string|false|name is unique|
|» description|body|string|false|optional description|
|» created_at|body|integer(int64)|false|creation time as unix timestamp in milliseconds|
|» updated_at|body|integer(int64)|false|last update time as unix timestamp in milliseconds|
|» user_settings|body|[GroupUserSettings](#schemagroupusersettings)|false|none|
|» virtual_folders|body|[[VirtualFolder](#schemavirtualfolder)]|false|mapping between virtual SFTPGo paths and folders|
|» users|body|[string]|false|list of usernames associated with this group|
|» admins|body|[string]|false|list of admins usernames associated with this group|

> Example responses

> 200 Response

```json
{
  "message": "Group updated"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="update-group-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Delete group

<a id="opIddelete_group"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/groups/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /groups/{name}`

Deletes an existing group. A group referenced by users or admins cannot be deleted, remove the references first

<h3 id="delete-group-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|group name|

> Example responses

> 200 Response

```json
{
  "message": "Group deleted"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="delete-group-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

<h1 id="sftpgo-roles">roles</h1>

## Get roles

<a id="opIdget_roles"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/roles \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /roles`

Returns an array with one or more roles

<h3 id="get-roles-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|offset|query|integer|false|none|
|limit|query|integer|false|The maximum number of items to return. Max value is 500, default is 100|
|order|query|string|false|Ordering groups by name. Default ASC|

#### Enumerated Values

|Parameter|Value|
|---|---|
|order|ASC|
|order|DESC|

> Example responses

> 200 Response

```json
[
  {
    "id": 1,
    "name": "string",
    "description": "string",
    "created_at": 0,
    "updated_at": 0,
    "users": [
      "string"
    ],
    "admins": [
      "string"
    ]
  }
]
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="get-roles-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|Inline|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<h3 id="get-roles-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[Role](#schemarole)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Add role

<a id="opIdadd_role"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/roles \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "id": 1,
    "name": "string",
    "description": "string",
    "created_at": 0,
    "updated_at": 0,
    "users": [
      "string"
    ],
    "admins": [
      "string"
    ]
  }'
```

`POST /roles`

Adds a new role

> Body parameter

```json
{
  "id": 1,
  "name": "string",
  "description": "string",
  "created_at": 0,
  "updated_at": 0,
  "users": [
    "string"
  ],
  "admins": [
    "string"
  ]
}
```

<h3 id="add-role-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[Role](#schemarole)|true|none|
|» id|body|integer(int32)|false|none|
|» name|body|string|false|name is unique|
|» description|body|string|false|optional description|
|» created_at|body|integer(int64)|false|creation time as unix timestamp in milliseconds|
|» updated_at|body|integer(int64)|false|last update time as unix timestamp in milliseconds|
|» users|body|[string]|false|list of usernames associated with this group|
|» admins|body|[string]|false|list of admins usernames associated with this group|

> Example responses

> 201 Response

```json
{
  "id": 1,
  "name": "string",
  "description": "string",
  "created_at": 0,
  "updated_at": 0,
  "users": [
    "string"
  ],
  "admins": [
    "string"
  ]
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="add-role-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|successful operation|[Role](#schemarole)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|201|Location|string||URI of the newly created object|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Find roles by name

<a id="opIdget_role_by_name"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/roles/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /roles/{name}`

Returns the role with the given name if it exists.

<h3 id="find-roles-by-name-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|role name|

> Example responses

> 200 Response

```json
{
  "id": 1,
  "name": "string",
  "description": "string",
  "created_at": 0,
  "updated_at": 0,
  "users": [
    "string"
  ],
  "admins": [
    "string"
  ]
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="find-roles-by-name-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[Role](#schemarole)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Update role

<a id="opIdupdate_role"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/roles/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "id": 1,
    "name": "string",
    "description": "string",
    "created_at": 0,
    "updated_at": 0,
    "users": [
      "string"
    ],
    "admins": [
      "string"
    ]
  }'
```

`PUT /roles/{name}`

Updates an existing role

> Body parameter

```json
{
  "id": 1,
  "name": "string",
  "description": "string",
  "created_at": 0,
  "updated_at": 0,
  "users": [
    "string"
  ],
  "admins": [
    "string"
  ]
}
```

<h3 id="update-role-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|role name|
|body|body|[Role](#schemarole)|true|none|
|» id|body|integer(int32)|false|none|
|» name|body|string|false|name is unique|
|» description|body|string|false|optional description|
|» created_at|body|integer(int64)|false|creation time as unix timestamp in milliseconds|
|» updated_at|body|integer(int64)|false|last update time as unix timestamp in milliseconds|
|» users|body|[string]|false|list of usernames associated with this group|
|» admins|body|[string]|false|list of admins usernames associated with this group|

> Example responses

> 200 Response

```json
{
  "message": "Group updated"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="update-role-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Delete role

<a id="opIddelete_role"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/roles/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /roles/{name}`

Deletes an existing role. A role referenced by users or admins cannot be deleted, remove the references first

<h3 id="delete-role-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|role name|

> Example responses

> 200 Response

```json
{
  "message": "Group deleted"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="delete-role-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

<h1 id="sftpgo-users">users</h1>

## Get users

<a id="opIdget_users"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/users \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /users`

Returns an array with one or more users. For security reasons hashed passwords are omitted in the response

<h3 id="get-users-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|offset|query|integer|false|none|
|limit|query|integer|false|The maximum number of items to return. Max value is 500, default is 100|
|order|query|string|false|Ordering users by username. Default ASC|

#### Enumerated Values

|Parameter|Value|
|---|---|
|order|ASC|
|order|DESC|

> Example responses

> 200 Response

```json
[
  {
    "id": 1,
    "status": 0,
    "username": "string",
    "email": "user@example.com",
    "description": "string",
    "expiration_date": 0,
    "password": "password",
    "public_keys": [
      "ecdsa-sha2-nistp256 AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABBBEUWwDwEWhTbF0MqAsp/oXK1HR2cElhM8oo1uVmL3ZeDKDiTm4ljMr92wfTgIGDqIoxmVqgYIkAOAhuykAVWBzc= user@host"
    ],
    "has_password": true,
    "home_dir": "string",
    "virtual_folders": [
      {
        "id": 1,
        "name": "string",
        "mapped_path": "string",
        "description": "string",
        "used_quota_size": 0,
        "used_quota_files": 0,
        "last_quota_update": 0,
        "users": [
          "string"
        ],
        "filesystem": {
          "provider": 0,
          "osconfig": {
            "read_buffer_size": 0,
            "write_buffer_size": 0
          },
          "s3config": {
            "bucket": "string",
            "region": "string",
            "access_key": "string",
            "access_secret": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "sse_customer_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "role_arn": "string",
            "session_token": "string",
            "endpoint": "string",
            "storage_class": "string",
            "acl": "string",
            "upload_part_size": 0,
            "upload_concurrency": 0,
            "upload_part_max_time": 0,
            "download_part_size": 0,
            "download_concurrency": 0,
            "download_part_max_time": 0,
            "force_path_style": true,
            "key_prefix": "folder/subfolder/"
          },
          "gcsconfig": {
            "bucket": "string",
            "credentials": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "automatic_credentials": 0,
            "storage_class": "string",
            "acl": "string",
            "key_prefix": "folder/subfolder/",
            "upload_part_size": 0,
            "upload_part_max_time": 0
          },
          "azblobconfig": {
            "container": "string",
            "account_name": "string",
            "account_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "sas_url": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "endpoint": "string",
            "upload_part_size": 0,
            "upload_concurrency": 0,
            "download_part_size": 0,
            "download_concurrency": 0,
            "access_tier": "",
            "key_prefix": "folder/subfolder/",
            "use_emulator": true
          },
          "cryptconfig": {
            "passphrase": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "read_buffer_size": 0,
            "write_buffer_size": 0
          },
          "sftpconfig": {
            "endpoint": "string",
            "username": "string",
            "password": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "private_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "key_passphrase": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "fingerprints": [
              "string"
            ],
            "prefix": "string",
            "disable_concurrent_reads": true,
            "buffer_size": 2,
            "equality_check_mode": 0
          },
          "httpconfig": {
            "endpoint": "string",
            "username": "string",
            "password": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "api_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "skip_tls_verify": true,
            "equality_check_mode": 0
          }
        },
        "virtual_path": "string",
        "quota_size": 0,
        "quota_files": 0,
        "subpath": "string"
      }
    ],
    "uid": 0,
    "gid": 0,
    "max_sessions": 0,
    "quota_size": 0,
    "quota_files": 0,
    "permissions": {
      "/": [
        "*"
      ],
      "/somedir": [
        "list",
        "download"
      ]
    },
    "used_quota_size": 0,
    "used_quota_files": 0,
    "last_quota_update": 0,
    "upload_bandwidth": 0,
    "download_bandwidth": 0,
    "upload_data_transfer": 0,
    "download_data_transfer": 0,
    "total_data_transfer": 0,
    "used_upload_data_transfer": 0,
    "used_download_data_transfer": 0,
    "created_at": 0,
    "updated_at": 0,
    "last_login": 0,
    "first_download": 0,
    "first_upload": 0,
    "last_password_change": 0,
    "filters": {
      "allowed_ip": [
        "192.0.2.0/24",
        "2001:db8::/32"
      ],
      "denied_ip": [
        "172.16.0.0/16"
      ],
      "denied_login_methods": [
        "publickey"
      ],
      "denied_protocols": [
        "SSH"
      ],
      "file_patterns": [
        {
          "path": "string",
          "allowed_patterns": [
            "*.jpg",
            "a*b?.png"
          ],
          "denied_patterns": [
            "*.zip"
          ],
          "deny_policy": 0
        }
      ],
      "max_upload_file_size": 0,
      "tls_username": "string",
      "hooks": {
        "external_auth_disabled": false,
        "pre_login_disabled": false,
        "check_password_disabled": false
      },
      "disable_fs_checks": false,
      "web_client": [
        "publickey-change-disabled"
      ],
      "allow_api_key_auth": true,
      "user_type": "",
      "bandwidth_limits": [
        {
          "sources": [
            "string"
          ],
          "upload_bandwidth": 0,
          "download_bandwidth": 0
        }
      ],
      "external_auth_cache_time": 0,
      "start_directory": "string",
      "two_factor_protocols": [
        "SSH"
      ],
      "ftp_security": 0,
      "is_anonymous": true,
      "default_shares_expiration": 0,
      "max_shares_expiration": 0,
      "password_expiration": 0,
      "password_strength": 0,
      "access_time": [
        {
          "day_of_week": 0,
          "from": "string",
          "to": "string"
        }
      ],
      "require_password_change": true,
      "totp_config": {
        "enabled": true,
        "config_name": "string",
        "secret": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "protocols": [
          "SSH"
        ]
      },
      "recovery_codes": [
        {
          "secret": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "used": true
        }
      ],
      "tls_certs": [
        "string"
      ],
      "additional_emails": [
        "user@example.com"
      ]
    },
    "filesystem": {
      "provider": 0,
      "osconfig": {
        "read_buffer_size": 0,
        "write_buffer_size": 0
      },
      "s3config": {
        "bucket": "string",
        "region": "string",
        "access_key": "string",
        "access_secret": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "sse_customer_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "role_arn": "string",
        "session_token": "string",
        "endpoint": "string",
        "storage_class": "string",
        "acl": "string",
        "upload_part_size": 0,
        "upload_concurrency": 0,
        "upload_part_max_time": 0,
        "download_part_size": 0,
        "download_concurrency": 0,
        "download_part_max_time": 0,
        "force_path_style": true,
        "key_prefix": "folder/subfolder/"
      },
      "gcsconfig": {
        "bucket": "string",
        "credentials": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "automatic_credentials": 0,
        "storage_class": "string",
        "acl": "string",
        "key_prefix": "folder/subfolder/",
        "upload_part_size": 0,
        "upload_part_max_time": 0
      },
      "azblobconfig": {
        "container": "string",
        "account_name": "string",
        "account_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "sas_url": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "endpoint": "string",
        "upload_part_size": 0,
        "upload_concurrency": 0,
        "download_part_size": 0,
        "download_concurrency": 0,
        "access_tier": "",
        "key_prefix": "folder/subfolder/",
        "use_emulator": true
      },
      "cryptconfig": {
        "passphrase": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "read_buffer_size": 0,
        "write_buffer_size": 0
      },
      "sftpconfig": {
        "endpoint": "string",
        "username": "string",
        "password": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "private_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "key_passphrase": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "fingerprints": [
          "string"
        ],
        "prefix": "string",
        "disable_concurrent_reads": true,
        "buffer_size": 2,
        "equality_check_mode": 0
      },
      "httpconfig": {
        "endpoint": "string",
        "username": "string",
        "password": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "api_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "skip_tls_verify": true,
        "equality_check_mode": 0
      }
    },
    "additional_info": "string",
    "groups": [
      {
        "name": "string",
        "type": 1
      }
    ],
    "oidc_custom_fields": {},
    "role": "string"
  }
]
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="get-users-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|Inline|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<h3 id="get-users-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[User](#schemauser)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Add user

<a id="opIdadd_user"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/users \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "id": 1,
    "status": 0,
    "username": "string",
    "email": "user@example.com",
    "description": "string",
    "expiration_date": 0,
    "password": "password",
    "public_keys": [
      "ecdsa-sha2-nistp256 AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABBBEUWwDwEWhTbF0MqAsp/oXK1HR2cElhM8oo1uVmL3ZeDKDiTm4ljMr92wfTgIGDqIoxmVqgYIkAOAhuykAVWBzc= user@host"
    ],
    "has_password": true,
    "home_dir": "string",
    "virtual_folders": [
      {
        "id": 1,
        "name": "string",
        "mapped_path": "string",
        "description": "string",
        "used_quota_size": 0,
        "used_quota_files": 0,
        "last_quota_update": 0,
        "users": [
          "string"
        ],
        "filesystem": {
          "provider": 0,
          "osconfig": {
            "read_buffer_size": 0,
            "write_buffer_size": 0
          },
          "s3config": {
            "bucket": "string",
            "region": "string",
            "access_key": "string",
            "access_secret": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "sse_customer_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "role_arn": "string",
            "session_token": "string",
            "endpoint": "string",
            "storage_class": "string",
            "acl": "string",
            "upload_part_size": 0,
            "upload_concurrency": 0,
            "upload_part_max_time": 0,
            "download_part_size": 0,
            "download_concurrency": 0,
            "download_part_max_time": 0,
            "force_path_style": true,
            "key_prefix": "folder/subfolder/"
          },
          "gcsconfig": {
            "bucket": "string",
            "credentials": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "automatic_credentials": 0,
            "storage_class": "string",
            "acl": "string",
            "key_prefix": "folder/subfolder/",
            "upload_part_size": 0,
            "upload_part_max_time": 0
          },
          "azblobconfig": {
            "container": "string",
            "account_name": "string",
            "account_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "sas_url": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "endpoint": "string",
            "upload_part_size": 0,
            "upload_concurrency": 0,
            "download_part_size": 0,
            "download_concurrency": 0,
            "access_tier": "",
            "key_prefix": "folder/subfolder/",
            "use_emulator": true
          },
          "cryptconfig": {
            "passphrase": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "read_buffer_size": 0,
            "write_buffer_size": 0
          },
          "sftpconfig": {
            "endpoint": "string",
            "username": "string",
            "password": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "private_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "key_passphrase": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "fingerprints": [
              "string"
            ],
            "prefix": "string",
            "disable_concurrent_reads": true,
            "buffer_size": 2,
            "equality_check_mode": 0
          },
          "httpconfig": {
            "endpoint": "string",
            "username": "string",
            "password": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "api_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "skip_tls_verify": true,
            "equality_check_mode": 0
          }
        },
        "virtual_path": "string",
        "quota_size": 0,
        "quota_files": 0,
        "subpath": "string"
      }
    ],
    "uid": 0,
    "gid": 0,
    "max_sessions": 0,
    "quota_size": 0,
    "quota_files": 0,
    "permissions": {
      "/": [
        "*"
      ],
      "/somedir": [
        "list",
        "download"
      ]
    },
    "used_quota_size": 0,
    "used_quota_files": 0,
    "last_quota_update": 0,
    "upload_bandwidth": 0,
    "download_bandwidth": 0,
    "upload_data_transfer": 0,
    "download_data_transfer": 0,
    "total_data_transfer": 0,
    "used_upload_data_transfer": 0,
    "used_download_data_transfer": 0,
    "created_at": 0,
    "updated_at": 0,
    "last_login": 0,
    "first_download": 0,
    "first_upload": 0,
    "last_password_change": 0,
    "filters": {
      "allowed_ip": [
        "192.0.2.0/24",
        "2001:db8::/32"
      ],
      "denied_ip": [
        "172.16.0.0/16"
      ],
      "denied_login_methods": [
        "publickey"
      ],
      "denied_protocols": [
        "SSH"
      ],
      "file_patterns": [
        {
          "path": "string",
          "allowed_patterns": [
            "*.jpg",
            "a*b?.png"
          ],
          "denied_patterns": [
            "*.zip"
          ],
          "deny_policy": 0
        }
      ],
      "max_upload_file_size": 0,
      "tls_username": "string",
      "hooks": {
        "external_auth_disabled": false,
        "pre_login_disabled": false,
        "check_password_disabled": false
      },
      "disable_fs_checks": false,
      "web_client": [
        "publickey-change-disabled"
      ],
      "allow_api_key_auth": true,
      "user_type": "",
      "bandwidth_limits": [
        {
          "sources": [
            "string"
          ],
          "upload_bandwidth": 0,
          "download_bandwidth": 0
        }
      ],
      "external_auth_cache_time": 0,
      "start_directory": "string",
      "two_factor_protocols": [
        "SSH"
      ],
      "ftp_security": 0,
      "is_anonymous": true,
      "default_shares_expiration": 0,
      "max_shares_expiration": 0,
      "password_expiration": 0,
      "password_strength": 0,
      "access_time": [
        {
          "day_of_week": 0,
          "from": "string",
          "to": "string"
        }
      ],
      "require_password_change": true,
      "totp_config": {
        "enabled": true,
        "config_name": "string",
        "secret": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "protocols": [
          "SSH"
        ]
      },
      "recovery_codes": [
        {
          "secret": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "used": true
        }
      ],
      "tls_certs": [
        "string"
      ],
      "additional_emails": [
        "user@example.com"
      ]
    },
    "filesystem": {
      "provider": 0,
      "osconfig": {
        "read_buffer_size": 0,
        "write_buffer_size": 0
      },
      "s3config": {
        "bucket": "string",
        "region": "string",
        "access_key": "string",
        "access_secret": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "sse_customer_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "role_arn": "string",
        "session_token": "string",
        "endpoint": "string",
        "storage_class": "string",
        "acl": "string",
        "upload_part_size": 0,
        "upload_concurrency": 0,
        "upload_part_max_time": 0,
        "download_part_size": 0,
        "download_concurrency": 0,
        "download_part_max_time": 0,
        "force_path_style": true,
        "key_prefix": "folder/subfolder/"
      },
      "gcsconfig": {
        "bucket": "string",
        "credentials": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "automatic_credentials": 0,
        "storage_class": "string",
        "acl": "string",
        "key_prefix": "folder/subfolder/",
        "upload_part_size": 0,
        "upload_part_max_time": 0
      },
      "azblobconfig": {
        "container": "string",
        "account_name": "string",
        "account_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "sas_url": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "endpoint": "string",
        "upload_part_size": 0,
        "upload_concurrency": 0,
        "download_part_size": 0,
        "download_concurrency": 0,
        "access_tier": "",
        "key_prefix": "folder/subfolder/",
        "use_emulator": true
      },
      "cryptconfig": {
        "passphrase": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "read_buffer_size": 0,
        "write_buffer_size": 0
      },
      "sftpconfig": {
        "endpoint": "string",
        "username": "string",
        "password": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "private_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "key_passphrase": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "fingerprints": [
          "string"
        ],
        "prefix": "string",
        "disable_concurrent_reads": true,
        "buffer_size": 2,
        "equality_check_mode": 0
      },
      "httpconfig": {
        "endpoint": "string",
        "username": "string",
        "password": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "api_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "skip_tls_verify": true,
        "equality_check_mode": 0
      }
    },
    "additional_info": "string",
    "groups": [
      {
        "name": "string",
        "type": 1
      }
    ],
    "oidc_custom_fields": {},
    "role": "string"
  }'
```

`POST /users`

Adds a new user.Recovery codes and TOTP configuration cannot be set using this API: each user must use the specific APIs

> Body parameter

```json
{
  "id": 1,
  "status": 0,
  "username": "string",
  "email": "user@example.com",
  "description": "string",
  "expiration_date": 0,
  "password": "password",
  "public_keys": [
    "ecdsa-sha2-nistp256 AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABBBEUWwDwEWhTbF0MqAsp/oXK1HR2cElhM8oo1uVmL3ZeDKDiTm4ljMr92wfTgIGDqIoxmVqgYIkAOAhuykAVWBzc= user@host"
  ],
  "has_password": true,
  "home_dir": "string",
  "virtual_folders": [
    {
      "id": 1,
      "name": "string",
      "mapped_path": "string",
      "description": "string",
      "used_quota_size": 0,
      "used_quota_files": 0,
      "last_quota_update": 0,
      "users": [
        "string"
      ],
      "filesystem": {
        "provider": 0,
        "osconfig": {
          "read_buffer_size": 0,
          "write_buffer_size": 0
        },
        "s3config": {
          "bucket": "string",
          "region": "string",
          "access_key": "string",
          "access_secret": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "sse_customer_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "role_arn": "string",
          "session_token": "string",
          "endpoint": "string",
          "storage_class": "string",
          "acl": "string",
          "upload_part_size": 0,
          "upload_concurrency": 0,
          "upload_part_max_time": 0,
          "download_part_size": 0,
          "download_concurrency": 0,
          "download_part_max_time": 0,
          "force_path_style": true,
          "key_prefix": "folder/subfolder/"
        },
        "gcsconfig": {
          "bucket": "string",
          "credentials": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "automatic_credentials": 0,
          "storage_class": "string",
          "acl": "string",
          "key_prefix": "folder/subfolder/",
          "upload_part_size": 0,
          "upload_part_max_time": 0
        },
        "azblobconfig": {
          "container": "string",
          "account_name": "string",
          "account_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "sas_url": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "endpoint": "string",
          "upload_part_size": 0,
          "upload_concurrency": 0,
          "download_part_size": 0,
          "download_concurrency": 0,
          "access_tier": "",
          "key_prefix": "folder/subfolder/",
          "use_emulator": true
        },
        "cryptconfig": {
          "passphrase": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "read_buffer_size": 0,
          "write_buffer_size": 0
        },
        "sftpconfig": {
          "endpoint": "string",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "private_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "key_passphrase": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "fingerprints": [
            "string"
          ],
          "prefix": "string",
          "disable_concurrent_reads": true,
          "buffer_size": 2,
          "equality_check_mode": 0
        },
        "httpconfig": {
          "endpoint": "string",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "api_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "skip_tls_verify": true,
          "equality_check_mode": 0
        }
      },
      "virtual_path": "string",
      "quota_size": 0,
      "quota_files": 0,
      "subpath": "string"
    }
  ],
  "uid": 0,
  "gid": 0,
  "max_sessions": 0,
  "quota_size": 0,
  "quota_files": 0,
  "permissions": {
    "/": [
      "*"
    ],
    "/somedir": [
      "list",
      "download"
    ]
  },
  "used_quota_size": 0,
  "used_quota_files": 0,
  "last_quota_update": 0,
  "upload_bandwidth": 0,
  "download_bandwidth": 0,
  "upload_data_transfer": 0,
  "download_data_transfer": 0,
  "total_data_transfer": 0,
  "used_upload_data_transfer": 0,
  "used_download_data_transfer": 0,
  "created_at": 0,
  "updated_at": 0,
  "last_login": 0,
  "first_download": 0,
  "first_upload": 0,
  "last_password_change": 0,
  "filters": {
    "allowed_ip": [
      "192.0.2.0/24",
      "2001:db8::/32"
    ],
    "denied_ip": [
      "172.16.0.0/16"
    ],
    "denied_login_methods": [
      "publickey"
    ],
    "denied_protocols": [
      "SSH"
    ],
    "file_patterns": [
      {
        "path": "string",
        "allowed_patterns": [
          "*.jpg",
          "a*b?.png"
        ],
        "denied_patterns": [
          "*.zip"
        ],
        "deny_policy": 0
      }
    ],
    "max_upload_file_size": 0,
    "tls_username": "string",
    "hooks": {
      "external_auth_disabled": false,
      "pre_login_disabled": false,
      "check_password_disabled": false
    },
    "disable_fs_checks": false,
    "web_client": [
      "publickey-change-disabled"
    ],
    "allow_api_key_auth": true,
    "user_type": "",
    "bandwidth_limits": [
      {
        "sources": [
          "string"
        ],
        "upload_bandwidth": 0,
        "download_bandwidth": 0
      }
    ],
    "external_auth_cache_time": 0,
    "start_directory": "string",
    "two_factor_protocols": [
      "SSH"
    ],
    "ftp_security": 0,
    "is_anonymous": true,
    "default_shares_expiration": 0,
    "max_shares_expiration": 0,
    "password_expiration": 0,
    "password_strength": 0,
    "access_time": [
      {
        "day_of_week": 0,
        "from": "string",
        "to": "string"
      }
    ],
    "require_password_change": true,
    "totp_config": {
      "enabled": true,
      "config_name": "string",
      "secret": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "protocols": [
        "SSH"
      ]
    },
    "recovery_codes": [
      {
        "secret": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "used": true
      }
    ],
    "tls_certs": [
      "string"
    ],
    "additional_emails": [
      "user@example.com"
    ]
  },
  "filesystem": {
    "provider": 0,
    "osconfig": {
      "read_buffer_size": 0,
      "write_buffer_size": 0
    },
    "s3config": {
      "bucket": "string",
      "region": "string",
      "access_key": "string",
      "access_secret": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "sse_customer_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "role_arn": "string",
      "session_token": "string",
      "endpoint": "string",
      "storage_class": "string",
      "acl": "string",
      "upload_part_size": 0,
      "upload_concurrency": 0,
      "upload_part_max_time": 0,
      "download_part_size": 0,
      "download_concurrency": 0,
      "download_part_max_time": 0,
      "force_path_style": true,
      "key_prefix": "folder/subfolder/"
    },
    "gcsconfig": {
      "bucket": "string",
      "credentials": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "automatic_credentials": 0,
      "storage_class": "string",
      "acl": "string",
      "key_prefix": "folder/subfolder/",
      "upload_part_size": 0,
      "upload_part_max_time": 0
    },
    "azblobconfig": {
      "container": "string",
      "account_name": "string",
      "account_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "sas_url": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "endpoint": "string",
      "upload_part_size": 0,
      "upload_concurrency": 0,
      "download_part_size": 0,
      "download_concurrency": 0,
      "access_tier": "",
      "key_prefix": "folder/subfolder/",
      "use_emulator": true
    },
    "cryptconfig": {
      "passphrase": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "read_buffer_size": 0,
      "write_buffer_size": 0
    },
    "sftpconfig": {
      "endpoint": "string",
      "username": "string",
      "password": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "private_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "key_passphrase": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "fingerprints": [
        "string"
      ],
      "prefix": "string",
      "disable_concurrent_reads": true,
      "buffer_size": 2,
      "equality_check_mode": 0
    },
    "httpconfig": {
      "endpoint": "string",
      "username": "string",
      "password": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "api_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "skip_tls_verify": true,
      "equality_check_mode": 0
    }
  },
  "additional_info": "string",
  "groups": [
    {
      "name": "string",
      "type": 1
    }
  ],
  "oidc_custom_fields": {},
  "role": "string"
}
```

<h3 id="add-user-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|confidential_data|query|integer|false|If set to 1 confidential data will not be hidden. This means that the response will contain the hash of the password and the key and additional data for secrets. If a master key is not set or an external KMS is used, the data returned are enough to get the secrets in cleartext. Ignored if the * permission is not granted.|
|body|body|[User](#schemauser)|true|none|
|» id|body|integer(int32)|false|none|
|» status|body|integer|false|status:<br>  * `0` user is disabled, login is not allowed<br>  * `1` user is enabled<br>|
|» username|body|string|false|username is unique|
|» email|body|string(email)|false|none|
|» description|body|string|false|optional description, for example the user full name|
|» expiration_date|body|integer(int64)|false|expiration date as unix timestamp in milliseconds. An expired account cannot login. 0 means no expiration|
|» password|body|string(password)|false|If the password has no known hashing algo prefix it will be stored, by default, using bcrypt, argon2id is supported too. You can send a password hashed as bcrypt ($2a$ prefix), argon2id, pbkdf2 or unix crypt and it will be stored as is. For security reasons this field is omitted when you search/get users|
|» public_keys|body|[string]|false|Public keys in OpenSSH format.|
|» has_password|body|boolean|false|Indicates whether the password is set|
|» home_dir|body|string|false|path to the user home directory. The user cannot upload or download files outside this directory. SFTPGo tries to automatically create this folder if missing. Must be an absolute path|
|» virtual_folders|body|[[VirtualFolder](#schemavirtualfolder)]|false|mapping between virtual SFTPGo paths and virtual folders|
|» uid|body|integer(int32)|false|if you run SFTPGo as root user, the created files and directories will be assigned to this uid. 0 means no change, the owner will be the user that runs SFTPGo. Ignored on windows|
|» gid|body|integer(int32)|false|if you run SFTPGo as root user, the created files and directories will be assigned to this gid. 0 means no change, the group will be the one of the user that runs SFTPGo. Ignored on windows|
|» max_sessions|body|integer(int32)|false|Maximum number of concurrent sessions and file transfers for the user. Under bursts of near-simultaneous connections, the count can briefly exceed the configured limit. 0 means unlimited|
|» quota_size|body|integer(int64)|false|Quota as size in bytes. 0 means unlimited. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed|
|» quota_files|body|integer(int32)|false|Quota as number of files. 0 means unlimited. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed|
|» permissions|body|object|false|hash map with directory as key and an array of permissions as value. Directories must be absolute paths, permissions for root directory ("/") are required|
|» » **additionalProperties**|body|[[Permission](#schemapermission)]|false|none|
|» used_quota_size|body|integer(int64)|false|none|
|» used_quota_files|body|integer(int32)|false|none|
|» last_quota_update|body|integer(int64)|false|Last quota update as unix timestamp in milliseconds|
|» upload_bandwidth|body|integer|false|Maximum upload bandwidth in KB/s per upload, 0 means unlimited|
|» download_bandwidth|body|integer|false|Maximum download bandwidth in KB/s per upload, 0 means unlimited|
|» upload_data_transfer|body|integer|false|Maximum data transfer allowed for uploads as MB. 0 means no limit|
|» download_data_transfer|body|integer|false|Maximum data transfer allowed for downloads as MB. 0 means no limit|
|» total_data_transfer|body|integer|false|Maximum total data transfer as MB. 0 means unlimited. You can set a total data transfer instead of the individual values for uploads and downloads|
|» used_upload_data_transfer|body|integer|false|Uploaded size, as bytes, since the last reset|
|» used_download_data_transfer|body|integer|false|Downloaded size, as bytes, since the last reset|
|» created_at|body|integer(int64)|false|creation time as unix timestamp in milliseconds. It will be 0 for users created before v2.2.0|
|» updated_at|body|integer(int64)|false|last update time as unix timestamp in milliseconds|
|» last_login|body|integer(int64)|false|Last user login as unix timestamp in milliseconds. It is saved at most once every 10 minutes|
|» first_download|body|integer(int64)|false|first download time as unix timestamp in milliseconds|
|» first_upload|body|integer(int64)|false|first upload time as unix timestamp in milliseconds|
|» last_password_change|body|integer(int64)|false|last password change time as unix timestamp in milliseconds|
|» filters|body|[UserFilters](#schemauserfilters)|false|none|
|» filesystem|body|[FilesystemConfig](#schemafilesystemconfig)|false|Storage filesystem details|
|» additional_info|body|string|false|Free form text field for external systems|
|» groups|body|[[GroupMapping](#schemagroupmapping)]|false|none|
|» oidc_custom_fields|body|object|false|This field is passed to the pre-login hook if custom OIDC token fields have been configured. Field values can be of any type (this is a free form object) and depend on the type of the configured OIDC token fields|
|» role|body|string|false|none|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» status|0|
|» status|1|
|» » **additionalProperties**|*|
|» » **additionalProperties**|list|
|» » **additionalProperties**|download|
|» » **additionalProperties**|upload|
|» » **additionalProperties**|overwrite|
|» » **additionalProperties**|delete|
|» » **additionalProperties**|delete_files|
|» » **additionalProperties**|delete_dirs|
|» » **additionalProperties**|rename|
|» » **additionalProperties**|rename_files|
|» » **additionalProperties**|rename_dirs|
|» » **additionalProperties**|create_dirs|
|» » **additionalProperties**|create_symlinks|
|» » **additionalProperties**|chmod|
|» » **additionalProperties**|chown|
|» » **additionalProperties**|chtimes|
|» » **additionalProperties**|copy|

> Example responses

> 201 Response

```json
{
  "id": 1,
  "status": 0,
  "username": "string",
  "email": "user@example.com",
  "description": "string",
  "expiration_date": 0,
  "password": "password",
  "public_keys": [
    "ecdsa-sha2-nistp256 AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABBBEUWwDwEWhTbF0MqAsp/oXK1HR2cElhM8oo1uVmL3ZeDKDiTm4ljMr92wfTgIGDqIoxmVqgYIkAOAhuykAVWBzc= user@host"
  ],
  "has_password": true,
  "home_dir": "string",
  "virtual_folders": [
    {
      "id": 1,
      "name": "string",
      "mapped_path": "string",
      "description": "string",
      "used_quota_size": 0,
      "used_quota_files": 0,
      "last_quota_update": 0,
      "users": [
        "string"
      ],
      "filesystem": {
        "provider": 0,
        "osconfig": {
          "read_buffer_size": 0,
          "write_buffer_size": 0
        },
        "s3config": {
          "bucket": "string",
          "region": "string",
          "access_key": "string",
          "access_secret": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "sse_customer_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "role_arn": "string",
          "session_token": "string",
          "endpoint": "string",
          "storage_class": "string",
          "acl": "string",
          "upload_part_size": 0,
          "upload_concurrency": 0,
          "upload_part_max_time": 0,
          "download_part_size": 0,
          "download_concurrency": 0,
          "download_part_max_time": 0,
          "force_path_style": true,
          "key_prefix": "folder/subfolder/"
        },
        "gcsconfig": {
          "bucket": "string",
          "credentials": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "automatic_credentials": 0,
          "storage_class": "string",
          "acl": "string",
          "key_prefix": "folder/subfolder/",
          "upload_part_size": 0,
          "upload_part_max_time": 0
        },
        "azblobconfig": {
          "container": "string",
          "account_name": "string",
          "account_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "sas_url": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "endpoint": "string",
          "upload_part_size": 0,
          "upload_concurrency": 0,
          "download_part_size": 0,
          "download_concurrency": 0,
          "access_tier": "",
          "key_prefix": "folder/subfolder/",
          "use_emulator": true
        },
        "cryptconfig": {
          "passphrase": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "read_buffer_size": 0,
          "write_buffer_size": 0
        },
        "sftpconfig": {
          "endpoint": "string",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "private_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "key_passphrase": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "fingerprints": [
            "string"
          ],
          "prefix": "string",
          "disable_concurrent_reads": true,
          "buffer_size": 2,
          "equality_check_mode": 0
        },
        "httpconfig": {
          "endpoint": "string",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "api_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "skip_tls_verify": true,
          "equality_check_mode": 0
        }
      },
      "virtual_path": "string",
      "quota_size": 0,
      "quota_files": 0,
      "subpath": "string"
    }
  ],
  "uid": 0,
  "gid": 0,
  "max_sessions": 0,
  "quota_size": 0,
  "quota_files": 0,
  "permissions": {
    "/": [
      "*"
    ],
    "/somedir": [
      "list",
      "download"
    ]
  },
  "used_quota_size": 0,
  "used_quota_files": 0,
  "last_quota_update": 0,
  "upload_bandwidth": 0,
  "download_bandwidth": 0,
  "upload_data_transfer": 0,
  "download_data_transfer": 0,
  "total_data_transfer": 0,
  "used_upload_data_transfer": 0,
  "used_download_data_transfer": 0,
  "created_at": 0,
  "updated_at": 0,
  "last_login": 0,
  "first_download": 0,
  "first_upload": 0,
  "last_password_change": 0,
  "filters": {
    "allowed_ip": [
      "192.0.2.0/24",
      "2001:db8::/32"
    ],
    "denied_ip": [
      "172.16.0.0/16"
    ],
    "denied_login_methods": [
      "publickey"
    ],
    "denied_protocols": [
      "SSH"
    ],
    "file_patterns": [
      {
        "path": "string",
        "allowed_patterns": [
          "*.jpg",
          "a*b?.png"
        ],
        "denied_patterns": [
          "*.zip"
        ],
        "deny_policy": 0
      }
    ],
    "max_upload_file_size": 0,
    "tls_username": "string",
    "hooks": {
      "external_auth_disabled": false,
      "pre_login_disabled": false,
      "check_password_disabled": false
    },
    "disable_fs_checks": false,
    "web_client": [
      "publickey-change-disabled"
    ],
    "allow_api_key_auth": true,
    "user_type": "",
    "bandwidth_limits": [
      {
        "sources": [
          "string"
        ],
        "upload_bandwidth": 0,
        "download_bandwidth": 0
      }
    ],
    "external_auth_cache_time": 0,
    "start_directory": "string",
    "two_factor_protocols": [
      "SSH"
    ],
    "ftp_security": 0,
    "is_anonymous": true,
    "default_shares_expiration": 0,
    "max_shares_expiration": 0,
    "password_expiration": 0,
    "password_strength": 0,
    "access_time": [
      {
        "day_of_week": 0,
        "from": "string",
        "to": "string"
      }
    ],
    "require_password_change": true,
    "totp_config": {
      "enabled": true,
      "config_name": "string",
      "secret": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "protocols": [
        "SSH"
      ]
    },
    "recovery_codes": [
      {
        "secret": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "used": true
      }
    ],
    "tls_certs": [
      "string"
    ],
    "additional_emails": [
      "user@example.com"
    ]
  },
  "filesystem": {
    "provider": 0,
    "osconfig": {
      "read_buffer_size": 0,
      "write_buffer_size": 0
    },
    "s3config": {
      "bucket": "string",
      "region": "string",
      "access_key": "string",
      "access_secret": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "sse_customer_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "role_arn": "string",
      "session_token": "string",
      "endpoint": "string",
      "storage_class": "string",
      "acl": "string",
      "upload_part_size": 0,
      "upload_concurrency": 0,
      "upload_part_max_time": 0,
      "download_part_size": 0,
      "download_concurrency": 0,
      "download_part_max_time": 0,
      "force_path_style": true,
      "key_prefix": "folder/subfolder/"
    },
    "gcsconfig": {
      "bucket": "string",
      "credentials": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "automatic_credentials": 0,
      "storage_class": "string",
      "acl": "string",
      "key_prefix": "folder/subfolder/",
      "upload_part_size": 0,
      "upload_part_max_time": 0
    },
    "azblobconfig": {
      "container": "string",
      "account_name": "string",
      "account_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "sas_url": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "endpoint": "string",
      "upload_part_size": 0,
      "upload_concurrency": 0,
      "download_part_size": 0,
      "download_concurrency": 0,
      "access_tier": "",
      "key_prefix": "folder/subfolder/",
      "use_emulator": true
    },
    "cryptconfig": {
      "passphrase": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "read_buffer_size": 0,
      "write_buffer_size": 0
    },
    "sftpconfig": {
      "endpoint": "string",
      "username": "string",
      "password": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "private_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "key_passphrase": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "fingerprints": [
        "string"
      ],
      "prefix": "string",
      "disable_concurrent_reads": true,
      "buffer_size": 2,
      "equality_check_mode": 0
    },
    "httpconfig": {
      "endpoint": "string",
      "username": "string",
      "password": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "api_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "skip_tls_verify": true,
      "equality_check_mode": 0
    }
  },
  "additional_info": "string",
  "groups": [
    {
      "name": "string",
      "type": 1
    }
  ],
  "oidc_custom_fields": {},
  "role": "string"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="add-user-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|successful operation|[User](#schemauser)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|201|Location|string||URI of the newly created object|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Find users by username

<a id="opIdget_user_by_username"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/users/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /users/{username}`

Returns the user with the given username if it exists. For security reasons the hashed password is omitted in the response

<h3 id="find-users-by-username-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|confidential_data|query|integer|false|If set to 1 confidential data will not be hidden. This means that the response will contain the hash of the password and the key and additional data for secrets. If a master key is not set or an external KMS is used, the data returned are enough to get the secrets in cleartext. Ignored if the * permission is not granted.|
|username|path|string|true|the username|

> Example responses

> 200 Response

```json
{
  "id": 1,
  "status": 0,
  "username": "string",
  "email": "user@example.com",
  "description": "string",
  "expiration_date": 0,
  "password": "password",
  "public_keys": [
    "ecdsa-sha2-nistp256 AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABBBEUWwDwEWhTbF0MqAsp/oXK1HR2cElhM8oo1uVmL3ZeDKDiTm4ljMr92wfTgIGDqIoxmVqgYIkAOAhuykAVWBzc= user@host"
  ],
  "has_password": true,
  "home_dir": "string",
  "virtual_folders": [
    {
      "id": 1,
      "name": "string",
      "mapped_path": "string",
      "description": "string",
      "used_quota_size": 0,
      "used_quota_files": 0,
      "last_quota_update": 0,
      "users": [
        "string"
      ],
      "filesystem": {
        "provider": 0,
        "osconfig": {
          "read_buffer_size": 0,
          "write_buffer_size": 0
        },
        "s3config": {
          "bucket": "string",
          "region": "string",
          "access_key": "string",
          "access_secret": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "sse_customer_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "role_arn": "string",
          "session_token": "string",
          "endpoint": "string",
          "storage_class": "string",
          "acl": "string",
          "upload_part_size": 0,
          "upload_concurrency": 0,
          "upload_part_max_time": 0,
          "download_part_size": 0,
          "download_concurrency": 0,
          "download_part_max_time": 0,
          "force_path_style": true,
          "key_prefix": "folder/subfolder/"
        },
        "gcsconfig": {
          "bucket": "string",
          "credentials": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "automatic_credentials": 0,
          "storage_class": "string",
          "acl": "string",
          "key_prefix": "folder/subfolder/",
          "upload_part_size": 0,
          "upload_part_max_time": 0
        },
        "azblobconfig": {
          "container": "string",
          "account_name": "string",
          "account_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "sas_url": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "endpoint": "string",
          "upload_part_size": 0,
          "upload_concurrency": 0,
          "download_part_size": 0,
          "download_concurrency": 0,
          "access_tier": "",
          "key_prefix": "folder/subfolder/",
          "use_emulator": true
        },
        "cryptconfig": {
          "passphrase": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "read_buffer_size": 0,
          "write_buffer_size": 0
        },
        "sftpconfig": {
          "endpoint": "string",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "private_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "key_passphrase": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "fingerprints": [
            "string"
          ],
          "prefix": "string",
          "disable_concurrent_reads": true,
          "buffer_size": 2,
          "equality_check_mode": 0
        },
        "httpconfig": {
          "endpoint": "string",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "api_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "skip_tls_verify": true,
          "equality_check_mode": 0
        }
      },
      "virtual_path": "string",
      "quota_size": 0,
      "quota_files": 0,
      "subpath": "string"
    }
  ],
  "uid": 0,
  "gid": 0,
  "max_sessions": 0,
  "quota_size": 0,
  "quota_files": 0,
  "permissions": {
    "/": [
      "*"
    ],
    "/somedir": [
      "list",
      "download"
    ]
  },
  "used_quota_size": 0,
  "used_quota_files": 0,
  "last_quota_update": 0,
  "upload_bandwidth": 0,
  "download_bandwidth": 0,
  "upload_data_transfer": 0,
  "download_data_transfer": 0,
  "total_data_transfer": 0,
  "used_upload_data_transfer": 0,
  "used_download_data_transfer": 0,
  "created_at": 0,
  "updated_at": 0,
  "last_login": 0,
  "first_download": 0,
  "first_upload": 0,
  "last_password_change": 0,
  "filters": {
    "allowed_ip": [
      "192.0.2.0/24",
      "2001:db8::/32"
    ],
    "denied_ip": [
      "172.16.0.0/16"
    ],
    "denied_login_methods": [
      "publickey"
    ],
    "denied_protocols": [
      "SSH"
    ],
    "file_patterns": [
      {
        "path": "string",
        "allowed_patterns": [
          "*.jpg",
          "a*b?.png"
        ],
        "denied_patterns": [
          "*.zip"
        ],
        "deny_policy": 0
      }
    ],
    "max_upload_file_size": 0,
    "tls_username": "string",
    "hooks": {
      "external_auth_disabled": false,
      "pre_login_disabled": false,
      "check_password_disabled": false
    },
    "disable_fs_checks": false,
    "web_client": [
      "publickey-change-disabled"
    ],
    "allow_api_key_auth": true,
    "user_type": "",
    "bandwidth_limits": [
      {
        "sources": [
          "string"
        ],
        "upload_bandwidth": 0,
        "download_bandwidth": 0
      }
    ],
    "external_auth_cache_time": 0,
    "start_directory": "string",
    "two_factor_protocols": [
      "SSH"
    ],
    "ftp_security": 0,
    "is_anonymous": true,
    "default_shares_expiration": 0,
    "max_shares_expiration": 0,
    "password_expiration": 0,
    "password_strength": 0,
    "access_time": [
      {
        "day_of_week": 0,
        "from": "string",
        "to": "string"
      }
    ],
    "require_password_change": true,
    "totp_config": {
      "enabled": true,
      "config_name": "string",
      "secret": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "protocols": [
        "SSH"
      ]
    },
    "recovery_codes": [
      {
        "secret": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "used": true
      }
    ],
    "tls_certs": [
      "string"
    ],
    "additional_emails": [
      "user@example.com"
    ]
  },
  "filesystem": {
    "provider": 0,
    "osconfig": {
      "read_buffer_size": 0,
      "write_buffer_size": 0
    },
    "s3config": {
      "bucket": "string",
      "region": "string",
      "access_key": "string",
      "access_secret": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "sse_customer_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "role_arn": "string",
      "session_token": "string",
      "endpoint": "string",
      "storage_class": "string",
      "acl": "string",
      "upload_part_size": 0,
      "upload_concurrency": 0,
      "upload_part_max_time": 0,
      "download_part_size": 0,
      "download_concurrency": 0,
      "download_part_max_time": 0,
      "force_path_style": true,
      "key_prefix": "folder/subfolder/"
    },
    "gcsconfig": {
      "bucket": "string",
      "credentials": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "automatic_credentials": 0,
      "storage_class": "string",
      "acl": "string",
      "key_prefix": "folder/subfolder/",
      "upload_part_size": 0,
      "upload_part_max_time": 0
    },
    "azblobconfig": {
      "container": "string",
      "account_name": "string",
      "account_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "sas_url": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "endpoint": "string",
      "upload_part_size": 0,
      "upload_concurrency": 0,
      "download_part_size": 0,
      "download_concurrency": 0,
      "access_tier": "",
      "key_prefix": "folder/subfolder/",
      "use_emulator": true
    },
    "cryptconfig": {
      "passphrase": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "read_buffer_size": 0,
      "write_buffer_size": 0
    },
    "sftpconfig": {
      "endpoint": "string",
      "username": "string",
      "password": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "private_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "key_passphrase": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "fingerprints": [
        "string"
      ],
      "prefix": "string",
      "disable_concurrent_reads": true,
      "buffer_size": 2,
      "equality_check_mode": 0
    },
    "httpconfig": {
      "endpoint": "string",
      "username": "string",
      "password": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "api_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "skip_tls_verify": true,
      "equality_check_mode": 0
    }
  },
  "additional_info": "string",
  "groups": [
    {
      "name": "string",
      "type": 1
    }
  ],
  "oidc_custom_fields": {},
  "role": "string"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="find-users-by-username-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[User](#schemauser)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Update user

<a id="opIdupdate_user"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/users/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "id": 1,
    "status": 0,
    "username": "string",
    "email": "user@example.com",
    "description": "string",
    "expiration_date": 0,
    "password": "password",
    "public_keys": [
      "ecdsa-sha2-nistp256 AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABBBEUWwDwEWhTbF0MqAsp/oXK1HR2cElhM8oo1uVmL3ZeDKDiTm4ljMr92wfTgIGDqIoxmVqgYIkAOAhuykAVWBzc= user@host"
    ],
    "has_password": true,
    "home_dir": "string",
    "virtual_folders": [
      {
        "id": 1,
        "name": "string",
        "mapped_path": "string",
        "description": "string",
        "used_quota_size": 0,
        "used_quota_files": 0,
        "last_quota_update": 0,
        "users": [
          "string"
        ],
        "filesystem": {
          "provider": 0,
          "osconfig": {
            "read_buffer_size": 0,
            "write_buffer_size": 0
          },
          "s3config": {
            "bucket": "string",
            "region": "string",
            "access_key": "string",
            "access_secret": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "sse_customer_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "role_arn": "string",
            "session_token": "string",
            "endpoint": "string",
            "storage_class": "string",
            "acl": "string",
            "upload_part_size": 0,
            "upload_concurrency": 0,
            "upload_part_max_time": 0,
            "download_part_size": 0,
            "download_concurrency": 0,
            "download_part_max_time": 0,
            "force_path_style": true,
            "key_prefix": "folder/subfolder/"
          },
          "gcsconfig": {
            "bucket": "string",
            "credentials": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "automatic_credentials": 0,
            "storage_class": "string",
            "acl": "string",
            "key_prefix": "folder/subfolder/",
            "upload_part_size": 0,
            "upload_part_max_time": 0
          },
          "azblobconfig": {
            "container": "string",
            "account_name": "string",
            "account_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "sas_url": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "endpoint": "string",
            "upload_part_size": 0,
            "upload_concurrency": 0,
            "download_part_size": 0,
            "download_concurrency": 0,
            "access_tier": "",
            "key_prefix": "folder/subfolder/",
            "use_emulator": true
          },
          "cryptconfig": {
            "passphrase": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "read_buffer_size": 0,
            "write_buffer_size": 0
          },
          "sftpconfig": {
            "endpoint": "string",
            "username": "string",
            "password": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "private_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "key_passphrase": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "fingerprints": [
              "string"
            ],
            "prefix": "string",
            "disable_concurrent_reads": true,
            "buffer_size": 2,
            "equality_check_mode": 0
          },
          "httpconfig": {
            "endpoint": "string",
            "username": "string",
            "password": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "api_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "skip_tls_verify": true,
            "equality_check_mode": 0
          }
        },
        "virtual_path": "string",
        "quota_size": 0,
        "quota_files": 0,
        "subpath": "string"
      }
    ],
    "uid": 0,
    "gid": 0,
    "max_sessions": 0,
    "quota_size": 0,
    "quota_files": 0,
    "permissions": {
      "/": [
        "*"
      ],
      "/somedir": [
        "list",
        "download"
      ]
    },
    "used_quota_size": 0,
    "used_quota_files": 0,
    "last_quota_update": 0,
    "upload_bandwidth": 0,
    "download_bandwidth": 0,
    "upload_data_transfer": 0,
    "download_data_transfer": 0,
    "total_data_transfer": 0,
    "used_upload_data_transfer": 0,
    "used_download_data_transfer": 0,
    "created_at": 0,
    "updated_at": 0,
    "last_login": 0,
    "first_download": 0,
    "first_upload": 0,
    "last_password_change": 0,
    "filters": {
      "allowed_ip": [
        "192.0.2.0/24",
        "2001:db8::/32"
      ],
      "denied_ip": [
        "172.16.0.0/16"
      ],
      "denied_login_methods": [
        "publickey"
      ],
      "denied_protocols": [
        "SSH"
      ],
      "file_patterns": [
        {
          "path": "string",
          "allowed_patterns": [
            "*.jpg",
            "a*b?.png"
          ],
          "denied_patterns": [
            "*.zip"
          ],
          "deny_policy": 0
        }
      ],
      "max_upload_file_size": 0,
      "tls_username": "string",
      "hooks": {
        "external_auth_disabled": false,
        "pre_login_disabled": false,
        "check_password_disabled": false
      },
      "disable_fs_checks": false,
      "web_client": [
        "publickey-change-disabled"
      ],
      "allow_api_key_auth": true,
      "user_type": "",
      "bandwidth_limits": [
        {
          "sources": [
            "string"
          ],
          "upload_bandwidth": 0,
          "download_bandwidth": 0
        }
      ],
      "external_auth_cache_time": 0,
      "start_directory": "string",
      "two_factor_protocols": [
        "SSH"
      ],
      "ftp_security": 0,
      "is_anonymous": true,
      "default_shares_expiration": 0,
      "max_shares_expiration": 0,
      "password_expiration": 0,
      "password_strength": 0,
      "access_time": [
        {
          "day_of_week": 0,
          "from": "string",
          "to": "string"
        }
      ],
      "require_password_change": true,
      "totp_config": {
        "enabled": true,
        "config_name": "string",
        "secret": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "protocols": [
          "SSH"
        ]
      },
      "recovery_codes": [
        {
          "secret": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "used": true
        }
      ],
      "tls_certs": [
        "string"
      ],
      "additional_emails": [
        "user@example.com"
      ]
    },
    "filesystem": {
      "provider": 0,
      "osconfig": {
        "read_buffer_size": 0,
        "write_buffer_size": 0
      },
      "s3config": {
        "bucket": "string",
        "region": "string",
        "access_key": "string",
        "access_secret": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "sse_customer_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "role_arn": "string",
        "session_token": "string",
        "endpoint": "string",
        "storage_class": "string",
        "acl": "string",
        "upload_part_size": 0,
        "upload_concurrency": 0,
        "upload_part_max_time": 0,
        "download_part_size": 0,
        "download_concurrency": 0,
        "download_part_max_time": 0,
        "force_path_style": true,
        "key_prefix": "folder/subfolder/"
      },
      "gcsconfig": {
        "bucket": "string",
        "credentials": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "automatic_credentials": 0,
        "storage_class": "string",
        "acl": "string",
        "key_prefix": "folder/subfolder/",
        "upload_part_size": 0,
        "upload_part_max_time": 0
      },
      "azblobconfig": {
        "container": "string",
        "account_name": "string",
        "account_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "sas_url": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "endpoint": "string",
        "upload_part_size": 0,
        "upload_concurrency": 0,
        "download_part_size": 0,
        "download_concurrency": 0,
        "access_tier": "",
        "key_prefix": "folder/subfolder/",
        "use_emulator": true
      },
      "cryptconfig": {
        "passphrase": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "read_buffer_size": 0,
        "write_buffer_size": 0
      },
      "sftpconfig": {
        "endpoint": "string",
        "username": "string",
        "password": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "private_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "key_passphrase": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "fingerprints": [
          "string"
        ],
        "prefix": "string",
        "disable_concurrent_reads": true,
        "buffer_size": 2,
        "equality_check_mode": 0
      },
      "httpconfig": {
        "endpoint": "string",
        "username": "string",
        "password": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "api_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "skip_tls_verify": true,
        "equality_check_mode": 0
      }
    },
    "additional_info": "string",
    "groups": [
      {
        "name": "string",
        "type": 1
      }
    ],
    "oidc_custom_fields": {},
    "role": "string"
  }'
```

`PUT /users/{username}`

Updates an existing user and optionally disconnects it, if connected, to apply the new settings. The current password will be preserved if the password field is omitted in the request body. Recovery codes and TOTP configuration cannot be set/updated using this API: each user must use the specific APIs

> Body parameter

```json
{
  "id": 1,
  "status": 0,
  "username": "string",
  "email": "user@example.com",
  "description": "string",
  "expiration_date": 0,
  "password": "password",
  "public_keys": [
    "ecdsa-sha2-nistp256 AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABBBEUWwDwEWhTbF0MqAsp/oXK1HR2cElhM8oo1uVmL3ZeDKDiTm4ljMr92wfTgIGDqIoxmVqgYIkAOAhuykAVWBzc= user@host"
  ],
  "has_password": true,
  "home_dir": "string",
  "virtual_folders": [
    {
      "id": 1,
      "name": "string",
      "mapped_path": "string",
      "description": "string",
      "used_quota_size": 0,
      "used_quota_files": 0,
      "last_quota_update": 0,
      "users": [
        "string"
      ],
      "filesystem": {
        "provider": 0,
        "osconfig": {
          "read_buffer_size": 0,
          "write_buffer_size": 0
        },
        "s3config": {
          "bucket": "string",
          "region": "string",
          "access_key": "string",
          "access_secret": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "sse_customer_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "role_arn": "string",
          "session_token": "string",
          "endpoint": "string",
          "storage_class": "string",
          "acl": "string",
          "upload_part_size": 0,
          "upload_concurrency": 0,
          "upload_part_max_time": 0,
          "download_part_size": 0,
          "download_concurrency": 0,
          "download_part_max_time": 0,
          "force_path_style": true,
          "key_prefix": "folder/subfolder/"
        },
        "gcsconfig": {
          "bucket": "string",
          "credentials": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "automatic_credentials": 0,
          "storage_class": "string",
          "acl": "string",
          "key_prefix": "folder/subfolder/",
          "upload_part_size": 0,
          "upload_part_max_time": 0
        },
        "azblobconfig": {
          "container": "string",
          "account_name": "string",
          "account_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "sas_url": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "endpoint": "string",
          "upload_part_size": 0,
          "upload_concurrency": 0,
          "download_part_size": 0,
          "download_concurrency": 0,
          "access_tier": "",
          "key_prefix": "folder/subfolder/",
          "use_emulator": true
        },
        "cryptconfig": {
          "passphrase": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "read_buffer_size": 0,
          "write_buffer_size": 0
        },
        "sftpconfig": {
          "endpoint": "string",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "private_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "key_passphrase": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "fingerprints": [
            "string"
          ],
          "prefix": "string",
          "disable_concurrent_reads": true,
          "buffer_size": 2,
          "equality_check_mode": 0
        },
        "httpconfig": {
          "endpoint": "string",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "api_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "skip_tls_verify": true,
          "equality_check_mode": 0
        }
      },
      "virtual_path": "string",
      "quota_size": 0,
      "quota_files": 0,
      "subpath": "string"
    }
  ],
  "uid": 0,
  "gid": 0,
  "max_sessions": 0,
  "quota_size": 0,
  "quota_files": 0,
  "permissions": {
    "/": [
      "*"
    ],
    "/somedir": [
      "list",
      "download"
    ]
  },
  "used_quota_size": 0,
  "used_quota_files": 0,
  "last_quota_update": 0,
  "upload_bandwidth": 0,
  "download_bandwidth": 0,
  "upload_data_transfer": 0,
  "download_data_transfer": 0,
  "total_data_transfer": 0,
  "used_upload_data_transfer": 0,
  "used_download_data_transfer": 0,
  "created_at": 0,
  "updated_at": 0,
  "last_login": 0,
  "first_download": 0,
  "first_upload": 0,
  "last_password_change": 0,
  "filters": {
    "allowed_ip": [
      "192.0.2.0/24",
      "2001:db8::/32"
    ],
    "denied_ip": [
      "172.16.0.0/16"
    ],
    "denied_login_methods": [
      "publickey"
    ],
    "denied_protocols": [
      "SSH"
    ],
    "file_patterns": [
      {
        "path": "string",
        "allowed_patterns": [
          "*.jpg",
          "a*b?.png"
        ],
        "denied_patterns": [
          "*.zip"
        ],
        "deny_policy": 0
      }
    ],
    "max_upload_file_size": 0,
    "tls_username": "string",
    "hooks": {
      "external_auth_disabled": false,
      "pre_login_disabled": false,
      "check_password_disabled": false
    },
    "disable_fs_checks": false,
    "web_client": [
      "publickey-change-disabled"
    ],
    "allow_api_key_auth": true,
    "user_type": "",
    "bandwidth_limits": [
      {
        "sources": [
          "string"
        ],
        "upload_bandwidth": 0,
        "download_bandwidth": 0
      }
    ],
    "external_auth_cache_time": 0,
    "start_directory": "string",
    "two_factor_protocols": [
      "SSH"
    ],
    "ftp_security": 0,
    "is_anonymous": true,
    "default_shares_expiration": 0,
    "max_shares_expiration": 0,
    "password_expiration": 0,
    "password_strength": 0,
    "access_time": [
      {
        "day_of_week": 0,
        "from": "string",
        "to": "string"
      }
    ],
    "require_password_change": true,
    "totp_config": {
      "enabled": true,
      "config_name": "string",
      "secret": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "protocols": [
        "SSH"
      ]
    },
    "recovery_codes": [
      {
        "secret": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "used": true
      }
    ],
    "tls_certs": [
      "string"
    ],
    "additional_emails": [
      "user@example.com"
    ]
  },
  "filesystem": {
    "provider": 0,
    "osconfig": {
      "read_buffer_size": 0,
      "write_buffer_size": 0
    },
    "s3config": {
      "bucket": "string",
      "region": "string",
      "access_key": "string",
      "access_secret": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "sse_customer_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "role_arn": "string",
      "session_token": "string",
      "endpoint": "string",
      "storage_class": "string",
      "acl": "string",
      "upload_part_size": 0,
      "upload_concurrency": 0,
      "upload_part_max_time": 0,
      "download_part_size": 0,
      "download_concurrency": 0,
      "download_part_max_time": 0,
      "force_path_style": true,
      "key_prefix": "folder/subfolder/"
    },
    "gcsconfig": {
      "bucket": "string",
      "credentials": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "automatic_credentials": 0,
      "storage_class": "string",
      "acl": "string",
      "key_prefix": "folder/subfolder/",
      "upload_part_size": 0,
      "upload_part_max_time": 0
    },
    "azblobconfig": {
      "container": "string",
      "account_name": "string",
      "account_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "sas_url": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "endpoint": "string",
      "upload_part_size": 0,
      "upload_concurrency": 0,
      "download_part_size": 0,
      "download_concurrency": 0,
      "access_tier": "",
      "key_prefix": "folder/subfolder/",
      "use_emulator": true
    },
    "cryptconfig": {
      "passphrase": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "read_buffer_size": 0,
      "write_buffer_size": 0
    },
    "sftpconfig": {
      "endpoint": "string",
      "username": "string",
      "password": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "private_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "key_passphrase": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "fingerprints": [
        "string"
      ],
      "prefix": "string",
      "disable_concurrent_reads": true,
      "buffer_size": 2,
      "equality_check_mode": 0
    },
    "httpconfig": {
      "endpoint": "string",
      "username": "string",
      "password": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "api_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "skip_tls_verify": true,
      "equality_check_mode": 0
    }
  },
  "additional_info": "string",
  "groups": [
    {
      "name": "string",
      "type": 1
    }
  ],
  "oidc_custom_fields": {},
  "role": "string"
}
```

<h3 id="update-user-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|disconnect|query|integer|false|Disconnect:<br>  * `0` The user will not be disconnected and it will continue to use the old configuration until connected. This is the default<br>  * `1` The user will be disconnected after a successful update. It must login again and so it will be forced to use the new configuration<br>|
|username|path|string|true|the username|
|body|body|[User](#schemauser)|true|none|
|» id|body|integer(int32)|false|none|
|» status|body|integer|false|status:<br>  * `0` user is disabled, login is not allowed<br>  * `1` user is enabled<br>|
|» username|body|string|false|username is unique|
|» email|body|string(email)|false|none|
|» description|body|string|false|optional description, for example the user full name|
|» expiration_date|body|integer(int64)|false|expiration date as unix timestamp in milliseconds. An expired account cannot login. 0 means no expiration|
|» password|body|string(password)|false|If the password has no known hashing algo prefix it will be stored, by default, using bcrypt, argon2id is supported too. You can send a password hashed as bcrypt ($2a$ prefix), argon2id, pbkdf2 or unix crypt and it will be stored as is. For security reasons this field is omitted when you search/get users|
|» public_keys|body|[string]|false|Public keys in OpenSSH format.|
|» has_password|body|boolean|false|Indicates whether the password is set|
|» home_dir|body|string|false|path to the user home directory. The user cannot upload or download files outside this directory. SFTPGo tries to automatically create this folder if missing. Must be an absolute path|
|» virtual_folders|body|[[VirtualFolder](#schemavirtualfolder)]|false|mapping between virtual SFTPGo paths and virtual folders|
|» uid|body|integer(int32)|false|if you run SFTPGo as root user, the created files and directories will be assigned to this uid. 0 means no change, the owner will be the user that runs SFTPGo. Ignored on windows|
|» gid|body|integer(int32)|false|if you run SFTPGo as root user, the created files and directories will be assigned to this gid. 0 means no change, the group will be the one of the user that runs SFTPGo. Ignored on windows|
|» max_sessions|body|integer(int32)|false|Maximum number of concurrent sessions and file transfers for the user. Under bursts of near-simultaneous connections, the count can briefly exceed the configured limit. 0 means unlimited|
|» quota_size|body|integer(int64)|false|Quota as size in bytes. 0 means unlimited. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed|
|» quota_files|body|integer(int32)|false|Quota as number of files. 0 means unlimited. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed|
|» permissions|body|object|false|hash map with directory as key and an array of permissions as value. Directories must be absolute paths, permissions for root directory ("/") are required|
|» » **additionalProperties**|body|[[Permission](#schemapermission)]|false|none|
|» used_quota_size|body|integer(int64)|false|none|
|» used_quota_files|body|integer(int32)|false|none|
|» last_quota_update|body|integer(int64)|false|Last quota update as unix timestamp in milliseconds|
|» upload_bandwidth|body|integer|false|Maximum upload bandwidth in KB/s per upload, 0 means unlimited|
|» download_bandwidth|body|integer|false|Maximum download bandwidth in KB/s per upload, 0 means unlimited|
|» upload_data_transfer|body|integer|false|Maximum data transfer allowed for uploads as MB. 0 means no limit|
|» download_data_transfer|body|integer|false|Maximum data transfer allowed for downloads as MB. 0 means no limit|
|» total_data_transfer|body|integer|false|Maximum total data transfer as MB. 0 means unlimited. You can set a total data transfer instead of the individual values for uploads and downloads|
|» used_upload_data_transfer|body|integer|false|Uploaded size, as bytes, since the last reset|
|» used_download_data_transfer|body|integer|false|Downloaded size, as bytes, since the last reset|
|» created_at|body|integer(int64)|false|creation time as unix timestamp in milliseconds. It will be 0 for users created before v2.2.0|
|» updated_at|body|integer(int64)|false|last update time as unix timestamp in milliseconds|
|» last_login|body|integer(int64)|false|Last user login as unix timestamp in milliseconds. It is saved at most once every 10 minutes|
|» first_download|body|integer(int64)|false|first download time as unix timestamp in milliseconds|
|» first_upload|body|integer(int64)|false|first upload time as unix timestamp in milliseconds|
|» last_password_change|body|integer(int64)|false|last password change time as unix timestamp in milliseconds|
|» filters|body|[UserFilters](#schemauserfilters)|false|none|
|» filesystem|body|[FilesystemConfig](#schemafilesystemconfig)|false|Storage filesystem details|
|» additional_info|body|string|false|Free form text field for external systems|
|» groups|body|[[GroupMapping](#schemagroupmapping)]|false|none|
|» oidc_custom_fields|body|object|false|This field is passed to the pre-login hook if custom OIDC token fields have been configured. Field values can be of any type (this is a free form object) and depend on the type of the configured OIDC token fields|
|» role|body|string|false|none|

#### Enumerated Values

|Parameter|Value|
|---|---|
|disconnect|0|
|disconnect|1|
|» status|0|
|» status|1|
|» » **additionalProperties**|*|
|» » **additionalProperties**|list|
|» » **additionalProperties**|download|
|» » **additionalProperties**|upload|
|» » **additionalProperties**|overwrite|
|» » **additionalProperties**|delete|
|» » **additionalProperties**|delete_files|
|» » **additionalProperties**|delete_dirs|
|» » **additionalProperties**|rename|
|» » **additionalProperties**|rename_files|
|» » **additionalProperties**|rename_dirs|
|» » **additionalProperties**|create_dirs|
|» » **additionalProperties**|create_symlinks|
|» » **additionalProperties**|chmod|
|» » **additionalProperties**|chown|
|» » **additionalProperties**|chtimes|
|» » **additionalProperties**|copy|

> Example responses

> 200 Response

```json
{
  "message": "User updated"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="update-user-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Delete user

<a id="opIddelete_user"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/users/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /users/{username}`

Deletes an existing user

<h3 id="delete-user-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|username|path|string|true|the username|

> Example responses

> 200 Response

```json
{
  "message": "User deleted"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="delete-user-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Disable second factor authentication

<a id="opIddisable_user_2fa"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/users/string/2fa/disable \
  -X PUT \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`PUT /users/{username}/2fa/disable`

Disables second factor authentication for the given user. This API must be used if the user loses access to their second factor auth device and has no recovery codes

<h3 id="disable-second-factor-authentication-1-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|username|path|string|true|the username|

> Example responses

> 200 Response

```json
{
  "message": "2FA disabled"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="disable-second-factor-authentication-1-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Send a password reset code by email

<a id="opIduser_forgot_password"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/users/string/forgot-password \
  -X POST \
  -H 'Accept: application/json'
```

`POST /users/{username}/forgot-password`

You must configure an SMTP server. SFTPGo will send a code via email to reset the password if the specified user exists, has a valid email address and does not have the "reset-password-disabled" restriction. Requests that do not meet these conditions are silently ignored (a success response will be returned) to avoid disclosing existing users

<h3 id="send-a-password-reset-code-by-email-1-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|username|path|string|true|the username|

> Example responses

> 200 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="send-a-password-reset-code-by-email-1-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="success">
This operation does not require authentication
</aside>

## Reset the password

<a id="opIduser_reset_password"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/users/string/reset-password \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -d '{
    "code": "string",
    "password": "string"
  }'
```

`POST /users/{username}/reset-password`

Set a new password using the code received via email

> Body parameter

```json
{
  "code": "string",
  "password": "string"
}
```

<h3 id="reset-the-password-1-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|username|path|string|true|the username|
|body|body|object|true|none|
|» code|body|string|false|none|
|» password|body|string|false|none|

> Example responses

> 200 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="reset-the-password-1-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="success">
This operation does not require authentication
</aside>

<h1 id="sftpgo-data-retention">data retention</h1>

## Get retention checks

<a id="opIdget_users_retention_checks"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/retention/users/checks \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /retention/users/checks`

Returns the active retention checks

> Example responses

> 200 Response

```json
[
  {
    "username": "string",
    "folders": [
      {
        "path": "/",
        "retention": 24,
        "delete_empty_dirs": true
      }
    ],
    "start_time": 0
  }
]
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="get-retention-checks-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|Inline|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<h3 id="get-retention-checks-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[RetentionCheck](#schemaretentioncheck)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

<h1 id="sftpgo-events">events</h1>

## Get filesystem events

<a id="opIdget_fs_events"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/events/fs \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /events/fs`

Returns an array with one or more filesystem events applying the specified filters. This API is only available if you configure an "eventsearcher" plugin

<h3 id="get-filesystem-events-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|start_timestamp|query|integer(int64)|false|the event timestamp, unix timestamp in nanoseconds, must be greater than or equal to the specified one. 0 or missing means omit this filter|
|end_timestamp|query|integer(int64)|false|the event timestamp, unix timestamp in nanoseconds, must be less than or equal to the specified one. 0 or missing means omit this filter|
|actions|query|[[FsEventAction](#schemafseventaction)]|false|the event action must be included among those specified. Empty or missing means omit this filter. Actions must be specified comma separated|
|username|query|string|false|the event username must be the same as the one specified. Empty or missing means omit this filter|
|ip|query|string|false|the event IP must be the same as the one specified. Empty or missing means omit this filter|
|ssh_cmd|query|string|false|the event SSH command must be the same as the one specified. Empty or missing means omit this filter|
|fs_provider|query|[FsProviders](#schemafsproviders)|false|the event filesystem provider must be the same as the one specified. Empty or missing means omit this filter|
|bucket|query|string|false|the bucket must be the same as the one specified. Empty or missing means omit this filter|
|endpoint|query|string|false|the endpoint must be the same as the one specified. Empty or missing means omit this filter|
|protocols|query|[[EventProtocols](#schemaeventprotocols)]|false|the event protocol must be included among those specified. Empty or missing means omit this filter. Values must be specified comma separated|
|statuses|query|[[FsEventStatus](#schemafseventstatus)]|false|the event status must be included among those specified. Empty or missing means omit this filter. Values must be specified comma separated|
|instance_ids|query|[string]|false|the event instance id must be included among those specified. Empty or missing means omit this filter. Values must be specified comma separated|
|from_id|query|string|false|the event id to start from. This is useful for cursor based pagination. Empty or missing means omit this filter.|
|role|query|string|false|User role. Empty or missing means omit this filter. Ignored if the admin has a role|
|csv_export|query|boolean|false|If enabled, events are exported as a CSV file|
|limit|query|integer|false|The maximum number of items to return. Max value is 1000, default is 100|
|order|query|string|false|Ordering events by timestamp. Default DESC|

#### Enumerated Values

|Parameter|Value|
|---|---|
|actions|download|
|actions|upload|
|actions|first-upload|
|actions|first-download|
|actions|delete|
|actions|rename|
|actions|mkdir|
|actions|rmdir|
|actions|ssh_cmd|
|fs_provider|0|
|fs_provider|1|
|fs_provider|2|
|fs_provider|3|
|fs_provider|4|
|fs_provider|5|
|fs_provider|6|
|protocols|SSH|
|protocols|SFTP|
|protocols|SCP|
|protocols|FTP|
|protocols|DAV|
|protocols|HTTP|
|protocols|HTTPShare|
|protocols|DataRetention|
|protocols|EventAction|
|protocols|OIDC|
|statuses|1|
|statuses|2|
|statuses|3|
|order|ASC|
|order|DESC|

> Example responses

> 200 Response

```json
[
  {
    "id": "string",
    "timestamp": 0,
    "action": "download",
    "username": "string",
    "fs_path": "string",
    "fs_target_path": "string",
    "virtual_path": "string",
    "virtual_target_path": "string",
    "ssh_cmd": "string",
    "file_size": 0,
    "elapsed": 0,
    "status": 1,
    "protocol": "SSH",
    "ip": "string",
    "session_id": "string",
    "fs_provider": 0,
    "bucket": "string",
    "endpoint": "string",
    "open_flags": "string",
    "role": "string",
    "instance_id": "string"
  }
]
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="get-filesystem-events-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|Inline|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<h3 id="get-filesystem-events-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[FsEvent](#schemafsevent)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Get provider events

<a id="opIdget_provider_events"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/events/provider \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /events/provider`

Returns an array with one or more provider events applying the specified filters. This API is only available if you configure an "eventsearcher" plugin

<h3 id="get-provider-events-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|start_timestamp|query|integer(int64)|false|the event timestamp, unix timestamp in nanoseconds, must be greater than or equal to the specified one. 0 or missing means omit this filter|
|end_timestamp|query|integer(int64)|false|the event timestamp, unix timestamp in nanoseconds, must be less than or equal to the specified one. 0 or missing means omit this filter|
|actions|query|[[ProviderEventAction](#schemaprovidereventaction)]|false|the event action must be included among those specified. Empty or missing means omit this filter. Actions must be specified comma separated|
|username|query|string|false|the event username must be the same as the one specified. Empty or missing means omit this filter|
|ip|query|string|false|the event IP must be the same as the one specified. Empty or missing means omit this filter|
|object_name|query|string|false|the event object name must be the same as the one specified. Empty or missing means omit this filter|
|object_types|query|[[ProviderEventObjectType](#schemaprovidereventobjecttype)]|false|the event object type must be included among those specified. Empty or missing means omit this filter. Values must be specified comma separated|
|instance_ids|query|[string]|false|the event instance id must be included among those specified. Empty or missing means omit this filter. Values must be specified comma separated|
|from_id|query|string|false|the event id to start from. This is useful for cursor based pagination. Empty or missing means omit this filter.|
|role|query|string|false|Admin role. Empty or missing means omit this filter. Ignored if the admin has a role|
|csv_export|query|boolean|false|If enabled, events are exported as a CSV file|
|omit_object_data|query|boolean|false|If enabled, returned events will not contain the `object_data` field|
|limit|query|integer|false|The maximum number of items to return. Max value is 1000, default is 100|
|order|query|string|false|Ordering events by timestamp. Default DESC|

#### Enumerated Values

|Parameter|Value|
|---|---|
|actions|add|
|actions|update|
|actions|delete|
|object_types|user|
|object_types|folder|
|object_types|group|
|object_types|admin|
|object_types|api_key|
|object_types|share|
|object_types|event_action|
|object_types|event_rule|
|object_types|role|
|order|ASC|
|order|DESC|

> Example responses

> 200 Response

```json
[
  {
    "id": "string",
    "timestamp": 0,
    "action": "add",
    "username": "string",
    "ip": "string",
    "object_type": "user",
    "object_name": "string",
    "object_data": "string",
    "role": "string",
    "instance_id": "string"
  }
]
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="get-provider-events-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|Inline|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<h3 id="get-provider-events-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[ProviderEvent](#schemaproviderevent)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Get log events

<a id="opIdget_log_events"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/events/logs \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /events/logs`

Returns an array with one or more log events applying the specified filters. This API is only available if you configure an "eventsearcher" plugin

<h3 id="get-log-events-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|start_timestamp|query|integer(int64)|false|the event timestamp, unix timestamp in nanoseconds, must be greater than or equal to the specified one. 0 or missing means omit this filter|
|end_timestamp|query|integer(int64)|false|the event timestamp, unix timestamp in nanoseconds, must be less than or equal to the specified one. 0 or missing means omit this filter|
|events|query|[[LogEventType](#schemalogeventtype)]|false|the log events must be included among those specified. Empty or missing means omit this filter. Events must be specified comma separated|
|username|query|string|false|the event username must be the same as the one specified. Empty or missing means omit this filter|
|ip|query|string|false|the event IP must be the same as the one specified. Empty or missing means omit this filter|
|protocols|query|[[EventProtocols](#schemaeventprotocols)]|false|the event protocol must be included among those specified. Empty or missing means omit this filter. Values must be specified comma separated|
|instance_ids|query|[string]|false|the event instance id must be included among those specified. Empty or missing means omit this filter. Values must be specified comma separated|
|from_id|query|string|false|the event id to start from. This is useful for cursor based pagination. Empty or missing means omit this filter.|
|role|query|string|false|User role. Empty or missing means omit this filter. Ignored if the admin has a role|
|csv_export|query|boolean|false|If enabled, events are exported as a CSV file|
|limit|query|integer|false|The maximum number of items to return. Max value is 1000, default is 100|
|order|query|string|false|Ordering events by timestamp. Default DESC|

#### Enumerated Values

|Parameter|Value|
|---|---|
|events|1|
|events|2|
|events|3|
|events|4|
|events|5|
|protocols|SSH|
|protocols|SFTP|
|protocols|SCP|
|protocols|FTP|
|protocols|DAV|
|protocols|HTTP|
|protocols|HTTPShare|
|protocols|DataRetention|
|protocols|EventAction|
|protocols|OIDC|
|order|ASC|
|order|DESC|

> Example responses

> 200 Response

```json
[
  {
    "id": "string",
    "timestamp": 0,
    "event": 1,
    "protocol": "SSH",
    "username": "string",
    "ip": "string",
    "message": "string",
    "role": "string",
    "instance_id": "string"
  }
]
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="get-log-events-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|Inline|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<h3 id="get-log-events-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[LogEvent](#schemalogevent)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

<h1 id="sftpgo-user-apis">user APIs</h1>

## Change user password

<a id="opIdchange_user_password"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/user/changepwd \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "current_password": "string",
    "new_password": "string"
  }'
```

`PUT /user/changepwd`

Changes the password for the logged in user

> Body parameter

```json
{
  "current_password": "string",
  "new_password": "string"
}
```

<h3 id="change-user-password-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[PwdChange](#schemapwdchange)|true|none|
|» current_password|body|string|false|none|
|» new_password|body|string|false|none|

> Example responses

> 200 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 409 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="change-user-password-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|409|Conflict|Conflict|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth
</aside>

## Get user profile

<a id="opIdget_user_profile"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/user/profile \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /user/profile`

Returns the profile for the logged in user

> Example responses

> 200 Response

```json
{
  "email": "user@example.com",
  "description": "string",
  "allow_api_key_auth": true,
  "public_keys": [
    "ecdsa-sha2-nistp256 AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABBBEUWwDwEWhTbF0MqAsp/oXK1HR2cElhM8oo1uVmL3ZeDKDiTm4ljMr92wfTgIGDqIoxmVqgYIkAOAhuykAVWBzc= user@host"
  ]
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="get-user-profile-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[UserProfile](#schemauserprofile)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth
</aside>

## Update user profile

<a id="opIdupdate_user_profile"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/user/profile \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "email": "user@example.com",
    "description": "string",
    "allow_api_key_auth": true,
    "public_keys": [
      "ecdsa-sha2-nistp256 AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABBBEUWwDwEWhTbF0MqAsp/oXK1HR2cElhM8oo1uVmL3ZeDKDiTm4ljMr92wfTgIGDqIoxmVqgYIkAOAhuykAVWBzc= user@host"
    ]
  }'
```

`PUT /user/profile`

Allows to update the profile for the logged in user

> Body parameter

```json
{
  "email": "user@example.com",
  "description": "string",
  "allow_api_key_auth": true,
  "public_keys": [
    "ecdsa-sha2-nistp256 AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABBBEUWwDwEWhTbF0MqAsp/oXK1HR2cElhM8oo1uVmL3ZeDKDiTm4ljMr92wfTgIGDqIoxmVqgYIkAOAhuykAVWBzc= user@host"
  ]
}
```

<h3 id="update-user-profile-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[UserProfile](#schemauserprofile)|true|none|
|» email|body|string(email)|false|none|
|» description|body|string|false|none|
|» allow_api_key_auth|body|boolean|false|If enabled, you can impersonate this user, in REST API, using an API key. If disabled user credentials are required for impersonation|
|» public_keys|body|[string]|false|none|

> Example responses

> 200 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 409 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="update-user-profile-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|409|Conflict|Conflict|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth
</aside>

## Get recovery codes

<a id="opIdget_user_recovery_codes"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/user/2fa/recoverycodes \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /user/2fa/recoverycodes`

Returns the recovery codes for the logged in user. Recovery codes can be used if the user loses access to their second factor auth device. Recovery codes are returned unencrypted

> Example responses

> 200 Response

```json
[
  {
    "secret": {
      "status": "Plain",
      "payload": "string",
      "key": "string",
      "additional_data": "string",
      "mode": 0
    },
    "used": true
  }
]
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="get-recovery-codes-1-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|Inline|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<h3 id="get-recovery-codes-1-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[RecoveryCode](#schemarecoverycode)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth
</aside>

## Generate recovery codes

<a id="opIdgenerate_user_recovery_codes"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/user/2fa/recoverycodes \
  -X POST \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`POST /user/2fa/recoverycodes`

Generates new recovery codes for the logged in user. Generating new recovery codes you automatically invalidate old ones

> Example responses

> 200 Response

```json
[
  "string"
]
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 409 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="generate-recovery-codes-1-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|Inline|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|409|Conflict|Conflict|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<h3 id="generate-recovery-codes-1-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[string]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth
</aside>

## Get available TOTP configuration

<a id="opIdget_user_totp_configs"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/user/totp/configs \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /user/totp/configs`

Returns the available TOTP configurations for the logged in user

> Example responses

> 200 Response

```json
[
  {
    "name": "string",
    "issuer": "string",
    "algo": "sha1"
  }
]
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="get-available-totp-configuration-1-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|Inline|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<h3 id="get-available-totp-configuration-1-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[TOTPConfig](#schematotpconfig)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth
</aside>

## Generate a new TOTP secret

<a id="opIdgenerate_user_totp_secret"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/user/totp/generate \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "config_name": "string"
  }'
```

`POST /user/totp/generate`

Generates a new TOTP secret, including the QR code as png, using the specified configuration for the logged in user

> Body parameter

```json
{
  "config_name": "string"
}
```

<h3 id="generate-a-new-totp-secret-1-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|true|none|
|» config_name|body|string|false|name of the configuration to use to generate the secret|

> Example responses

> 200 Response

```json
{
  "config_name": "string",
  "issuer": "string",
  "secret": "string",
  "qr_code": "string"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="generate-a-new-totp-secret-1-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|Inline|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<h3 id="generate-a-new-totp-secret-1-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|config_name|string|false|none|none|
|issuer|string|false|none|none|
|secret|string|false|none|none|
|qr_code|string(byte)|false|none|QR code png encoded as BASE64|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth
</aside>

## Validate a one time authentication code

<a id="opIdvalidate_user_totp_secret"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/user/totp/validate \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "config_name": "string",
    "passcode": "string",
    "secret": "string"
  }'
```

`POST /user/totp/validate`

Checks if the given authentication code can be validated using the specified secret and config name

> Body parameter

```json
{
  "config_name": "string",
  "passcode": "string",
  "secret": "string"
}
```

<h3 id="validate-a-one-time-authentication-code-1-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|true|none|
|» config_name|body|string|false|name of the configuration to use to validate the passcode|
|» passcode|body|string|false|passcode to validate|
|» secret|body|string|false|secret to use to validate the passcode|

> Example responses

> 200 Response

```json
{
  "message": "Passcode successfully validated"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="validate-a-one-time-authentication-code-1-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth
</aside>

## Save a TOTP config

<a id="opIdsave_user_totp_config"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/user/totp/save \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "enabled": true,
    "config_name": "string",
    "secret": {
      "status": "Plain",
      "payload": "string",
      "key": "string",
      "additional_data": "string",
      "mode": 0
    },
    "protocols": [
      "SSH"
    ]
  }'
```

`POST /user/totp/save`

Saves the specified TOTP config for the logged in user

> Body parameter

```json
{
  "enabled": true,
  "config_name": "string",
  "secret": {
    "status": "Plain",
    "payload": "string",
    "key": "string",
    "additional_data": "string",
    "mode": 0
  },
  "protocols": [
    "SSH"
  ]
}
```

<h3 id="save-a-totp-config-1-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[UserTOTPConfig](#schemausertotpconfig)|true|none|
|» enabled|body|boolean|false|none|
|» config_name|body|string|false|This name must be defined within the "totp" section of the SFTPGo configuration file. You will be unable to save a user/admin referencing a missing config_name|
|» secret|body|[Secret](#schemasecret)|false|The secret is encrypted before saving, so to set a new secret you must provide a payload and set the status to "Plain". The encryption key and additional data will be generated automatically. If you set the status to "Redacted" the existing secret will be preserved|
|» protocols|body|[[MFAProtocols](#schemamfaprotocols)]|false|TOTP will be required for the specified protocols. SSH protocol (SFTP/SCP/SSH commands) will ask for the TOTP passcode if the client uses keyboard interactive authentication. FTP has no standard way to support two factor authentication, if you enable the FTP support, you have to add the TOTP passcode after the password. For example if your password is "password" and your one time passcode is "123456" you have to use "password123456" as password. WebDAV is not supported since each single request must be authenticated and a passcode cannot be reused.|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» protocols|SSH|
|» protocols|FTP|
|» protocols|HTTP|

> Example responses

> 200 Response

```json
{
  "message": "TOTP configuration saved"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 409 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="save-a-totp-config-1-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|409|Conflict|Conflict|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth
</aside>

## List user shares

<a id="opIdget_user_shares"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/user/shares \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /user/shares`

Returns the share for the logged in user

<h3 id="list-user-shares-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|offset|query|integer|false|none|
|limit|query|integer|false|The maximum number of items to return. Max value is 500, default is 100|
|order|query|string|false|Ordering shares by ID. Default ASC|

#### Enumerated Values

|Parameter|Value|
|---|---|
|order|ASC|
|order|DESC|

> Example responses

> 200 Response

```json
[
  {
    "id": "string",
    "name": "string",
    "description": "string",
    "scope": 1,
    "paths": [
      "/dir1",
      "/dir2/file.txt",
      "/dir3/subdir"
    ],
    "username": "string",
    "created_at": 0,
    "updated_at": 0,
    "last_use_at": 0,
    "expires_at": 0,
    "password": "string",
    "max_tokens": 0,
    "used_tokens": 0,
    "allow_from": [
      "192.0.2.0/24",
      "2001:db8::/32"
    ]
  }
]
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="list-user-shares-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|Inline|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<h3 id="list-user-shares-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[Share](#schemashare)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Add a share

<a id="opIdadd_share"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/user/shares \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "id": "string",
    "name": "string",
    "description": "string",
    "scope": 1,
    "paths": [
      "/dir1",
      "/dir2/file.txt",
      "/dir3/subdir"
    ],
    "username": "string",
    "created_at": 0,
    "updated_at": 0,
    "last_use_at": 0,
    "expires_at": 0,
    "password": "string",
    "max_tokens": 0,
    "used_tokens": 0,
    "allow_from": [
      "192.0.2.0/24",
      "2001:db8::/32"
    ]
  }'
```

`POST /user/shares`

Adds a new share. The share id will be auto-generated

> Body parameter

```json
{
  "id": "string",
  "name": "string",
  "description": "string",
  "scope": 1,
  "paths": [
    "/dir1",
    "/dir2/file.txt",
    "/dir3/subdir"
  ],
  "username": "string",
  "created_at": 0,
  "updated_at": 0,
  "last_use_at": 0,
  "expires_at": 0,
  "password": "string",
  "max_tokens": 0,
  "used_tokens": 0,
  "allow_from": [
    "192.0.2.0/24",
    "2001:db8::/32"
  ]
}
```

<h3 id="add-a-share-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[Share](#schemashare)|true|none|
|» id|body|string|false|auto-generated unique share identifier|
|» name|body|string|false|none|
|» description|body|string|false|optional description|
|» scope|body|[ShareScope](#schemasharescope)|false|Options:<br>  * `1` - read scope<br>  * `2` - write scope<br>|
|» paths|body|[string]|false|paths to files or directories, for share scope write this array must contain exactly one directory. Paths will not be validated on save so you can also create them after creating the share|
|» username|body|string|false|none|
|» created_at|body|integer(int64)|false|creation time as unix timestamp in milliseconds|
|» updated_at|body|integer(int64)|false|last update time as unix timestamp in milliseconds|
|» last_use_at|body|integer(int64)|false|last use time as unix timestamp in milliseconds|
|» expires_at|body|integer(int64)|false|optional share expiration, as unix timestamp in milliseconds. 0 means no expiration|
|» password|body|string|false|optional password to protect the share. The special value "[**redacted**]" means that a password has been set, you can use this value if you want to preserve the current password when you update a share|
|» max_tokens|body|integer|false|maximum allowed access tokens. 0 means no limit|
|» used_tokens|body|integer|false|none|
|» allow_from|body|[string]|false|Limit the share availability to these IP/Mask. IP/Mask must be in CIDR notation as defined in RFC 4632 and RFC 4291, for example "192.0.2.0/24" or "2001:db8::/32". An empty list means no restrictions|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» scope|1|
|» scope|2|

> Example responses

> 201 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="add-a-share-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|201|X-Object-ID|string||ID for the new created share|
|201|Location|string||URI to retrieve the details for the new created share|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Get share by id

<a id="opIdget_user_share_by_id"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/user/shares/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /user/shares/{id}`

Returns a share by id for the logged in user

<h3 id="get-share-by-id-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|string|true|the share id|

> Example responses

> 200 Response

```json
{
  "id": "string",
  "name": "string",
  "description": "string",
  "scope": 1,
  "paths": [
    "/dir1",
    "/dir2/file.txt",
    "/dir3/subdir"
  ],
  "username": "string",
  "created_at": 0,
  "updated_at": 0,
  "last_use_at": 0,
  "expires_at": 0,
  "password": "string",
  "max_tokens": 0,
  "used_tokens": 0,
  "allow_from": [
    "192.0.2.0/24",
    "2001:db8::/32"
  ]
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="get-share-by-id-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[Share](#schemashare)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Update share

<a id="opIdupdate_user_share"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/user/shares/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "id": "string",
    "name": "string",
    "description": "string",
    "scope": 1,
    "paths": [
      "/dir1",
      "/dir2/file.txt",
      "/dir3/subdir"
    ],
    "username": "string",
    "created_at": 0,
    "updated_at": 0,
    "last_use_at": 0,
    "expires_at": 0,
    "password": "string",
    "max_tokens": 0,
    "used_tokens": 0,
    "allow_from": [
      "192.0.2.0/24",
      "2001:db8::/32"
    ]
  }'
```

`PUT /user/shares/{id}`

Updates an existing share belonging to the logged in user

> Body parameter

```json
{
  "id": "string",
  "name": "string",
  "description": "string",
  "scope": 1,
  "paths": [
    "/dir1",
    "/dir2/file.txt",
    "/dir3/subdir"
  ],
  "username": "string",
  "created_at": 0,
  "updated_at": 0,
  "last_use_at": 0,
  "expires_at": 0,
  "password": "string",
  "max_tokens": 0,
  "used_tokens": 0,
  "allow_from": [
    "192.0.2.0/24",
    "2001:db8::/32"
  ]
}
```

<h3 id="update-share-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|string|true|the share id|
|body|body|[Share](#schemashare)|true|none|
|» id|body|string|false|auto-generated unique share identifier|
|» name|body|string|false|none|
|» description|body|string|false|optional description|
|» scope|body|[ShareScope](#schemasharescope)|false|Options:<br>  * `1` - read scope<br>  * `2` - write scope<br>|
|» paths|body|[string]|false|paths to files or directories, for share scope write this array must contain exactly one directory. Paths will not be validated on save so you can also create them after creating the share|
|» username|body|string|false|none|
|» created_at|body|integer(int64)|false|creation time as unix timestamp in milliseconds|
|» updated_at|body|integer(int64)|false|last update time as unix timestamp in milliseconds|
|» last_use_at|body|integer(int64)|false|last use time as unix timestamp in milliseconds|
|» expires_at|body|integer(int64)|false|optional share expiration, as unix timestamp in milliseconds. 0 means no expiration|
|» password|body|string|false|optional password to protect the share. The special value "[**redacted**]" means that a password has been set, you can use this value if you want to preserve the current password when you update a share|
|» max_tokens|body|integer|false|maximum allowed access tokens. 0 means no limit|
|» used_tokens|body|integer|false|none|
|» allow_from|body|[string]|false|Limit the share availability to these IP/Mask. IP/Mask must be in CIDR notation as defined in RFC 4632 and RFC 4291, for example "192.0.2.0/24" or "2001:db8::/32". An empty list means no restrictions|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» scope|1|
|» scope|2|

> Example responses

> 200 Response

```json
{
  "message": "Share updated"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="update-share-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Delete share

<a id="opIddelete_user_share"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/user/shares/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /user/shares/{id}`

Deletes an existing share belonging to the logged in user

<h3 id="delete-share-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|string|true|the share id|

> Example responses

> 200 Response

```json
{
  "message": "Share deleted"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="delete-share-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Copy a file or a directory

> Code samples

```bash
curl 'http://localhost:8080/api/v2/user/file-actions/copy?path=string&target=string' \
  -X POST \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`POST /user/file-actions/copy`

<h3 id="copy-a-file-or-a-directory-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|path|query|string|true|Path to the file/folder to copy. It must be URL encoded, for example the path "my dir/àdir" must be sent as "my%20dir%2F%C3%A0dir"|
|target|query|string|true|New name. It must be URL encoded, for example the path "my dir/àdir" must be sent as "my%20dir%2F%C3%A0dir"|

> Example responses

> 200 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="copy-a-file-or-a-directory-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Move (rename) a file or a directory

> Code samples

```bash
curl 'http://localhost:8080/api/v2/user/file-actions/move?path=string&target=string' \
  -X POST \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`POST /user/file-actions/move`

<h3 id="move-rename-a-file-or-a-directory-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|path|query|string|true|Path to the file/folder to rename. It must be URL encoded, for example the path "my dir/àdir" must be sent as "my%20dir%2F%C3%A0dir"|
|target|query|string|true|New name. It must be URL encoded, for example the path "my dir/àdir" must be sent as "my%20dir%2F%C3%A0dir"|

> Example responses

> 200 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="move-rename-a-file-or-a-directory-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Read directory contents

<a id="opIdget_user_dir_contents"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/user/dirs \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /user/dirs`

Returns the contents of the specified directory for the logged in user

<h3 id="read-directory-contents-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|path|query|string|false|Path to the folder to read. It must be URL encoded, for example the path "my dir/àdir" must be sent as "my%20dir%2F%C3%A0dir". If empty or missing the user's start directory is assumed. If relative, the user's start directory is used as the base|

> Example responses

> 200 Response

```json
[
  {
    "name": "string",
    "size": 0,
    "mode": 0,
    "last_modified": "1970-01-01T00:00:00Z"
  }
]
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="read-directory-contents-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|Inline|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<h3 id="read-directory-contents-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[DirEntry](#schemadirentry)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Create a directory

<a id="opIdcreate_user_dir"></a>

> Code samples

```bash
curl 'http://localhost:8080/api/v2/user/dirs?path=string' \
  -X POST \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`POST /user/dirs`

Create a directory for the logged in user

<h3 id="create-a-directory-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|path|query|string|true|Path to the folder to create. It must be URL encoded, for example the path "my dir/àdir" must be sent as "my%20dir%2F%C3%A0dir"|
|mkdir_parents|query|boolean|false|Create parent directories if they do not exist?|

> Example responses

> 201 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="create-a-directory-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Delete a directory

<a id="opIddelete_user_dir"></a>

> Code samples

```bash
curl 'http://localhost:8080/api/v2/user/dirs?path=string' \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /user/dirs`

Delete a directory and any children it contains for the logged in user

<h3 id="delete-a-directory-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|path|query|string|true|Path to the folder to delete. It must be URL encoded, for example the path "my dir/àdir" must be sent as "my%20dir%2F%C3%A0dir"|

> Example responses

> 200 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="delete-a-directory-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Rename a directory. Deprecated, use &quot;file-actions/move&quot;

<a id="opIdrename_user_dir"></a>

> Code samples

```bash
curl 'http://localhost:8080/api/v2/user/dirs?path=string&target=string' \
  -X PATCH \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`PATCH /user/dirs`

<aside class="warning">
This operation is deprecated
</aside>

Rename a directory for the logged in user. The rename is allowed for empty directory or for non empty local directories, with no virtual folders inside

<h3 id="rename-a-directory-deprecated-use-file-actionsmove-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|path|query|string|true|Path to the folder to rename. It must be URL encoded, for example the path "my dir/àdir" must be sent as "my%20dir%2F%C3%A0dir"|
|target|query|string|true|New name. It must be URL encoded, for example the path "my dir/àdir" must be sent as "my%20dir%2F%C3%A0dir"|

> Example responses

> 200 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="rename-a-directory-deprecated-use-file-actionsmove-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Download a single file

<a id="opIddownload_user_file"></a>

> Code samples

```bash
curl 'http://localhost:8080/api/v2/user/files?path=string' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /user/files`

Returns the file contents as response body

<h3 id="download-a-single-file-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|path|query|string|true|Path to the file to download. It must be URL encoded, for example the path "my dir/àdir/file.txt" must be sent as "my%20dir%2F%C3%A0dir%2Ffile.txt"|

> Example responses

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="download-a-single-file-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|Inline|
|206|Partial Content|successful operation|Inline|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Upload files

<a id="opIdcreate_user_files"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/user/files \
  -X POST \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -F 'filenames=["string"]'
```

`POST /user/files`

Upload one or more files for the logged in user

> Body parameter

```yaml
filenames:
  - string
```

<h3 id="upload-files-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|path|query|string|false|Parent directory for the uploaded files. It must be URL encoded, for example the path "my dir/àdir" must be sent as "my%20dir%2F%C3%A0dir". If empty or missing the root path is assumed. If a file with the same name already exists, it will be overwritten|
|mkdir_parents|query|boolean|false|Create parent directories if they do not exist?|
|body|body|object|true|none|
|» filenames|body|[string(binary)]|false|none|

> Example responses

> 201 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 413 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="upload-files-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|413|Payload Too Large|Request Entity Too Large, max allowed size exceeded|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Delete a file

<a id="opIddelete_user_file"></a>

> Code samples

```bash
curl 'http://localhost:8080/api/v2/user/files?path=string' \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /user/files`

Delete a file for the logged in user.

<h3 id="delete-a-file-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|path|query|string|true|Path to the file to delete. It must be URL encoded|

> Example responses

> 200 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="delete-a-file-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Rename a file

<a id="opIdrename_user_file"></a>

> Code samples

```bash
curl 'http://localhost:8080/api/v2/user/files?path=string&target=string' \
  -X PATCH \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`PATCH /user/files`

<aside class="warning">
This operation is deprecated
</aside>

Rename a file for the logged in user. Deprecated, use "file-actions/move"

<h3 id="rename-a-file-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|path|query|string|true|Path to the file to rename. It must be URL encoded|
|target|query|string|true|New name. It must be URL encoded|

> Example responses

> 200 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="rename-a-file-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Upload a single file

<a id="opIdcreate_user_file"></a>

> Code samples

```bash
curl 'http://localhost:8080/api/v2/user/files/upload?path=string' \
  -X POST \
  -H 'Content-Type: application/*' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  --data-binary '@/path/to/file'
```

`POST /user/files/upload`

Upload a single file for the logged in user to an existing directory. This API does not use multipart/form-data and so no temporary files are created server side but only a single file can be uploaded as POST body

<h3 id="upload-a-single-file-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|path|query|string|true|Full file path. It must be path encoded, for example the path "my dir/àdir/file.txt" must be sent as "my%20dir%2F%C3%A0dir%2Ffile.txt". The parent directory must exist. If a file with the same name already exists, it will be overwritten|
|mkdir_parents|query|boolean|false|Create parent directories if they do not exist?|
|X-SFTPGO-MTIME|header|integer|false|File modification time as unix timestamp in milliseconds|
|body|body|string(binary)|true|none|

> Example responses

> 201 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 413 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="upload-a-single-file-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|413|Payload Too Large|Request Entity Too Large, max allowed size exceeded|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Set metadata for a file/directory

<a id="opIdsetprops_user_file"></a>

> Code samples

```bash
curl 'http://localhost:8080/api/v2/user/files/metadata?path=string' \
  -X PATCH \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "modification_time": 0
  }'
```

`PATCH /user/files/metadata`

Set supported metadata attributes for the specified file or directory

> Body parameter

```json
{
  "modification_time": 0
}
```

<h3 id="set-metadata-for-a-filedirectory-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|path|query|string|true|Full file/directory path. It must be URL encoded, for example the path "my dir/àdir/file.txt" must be sent as "my%20dir%2F%C3%A0dir%2Ffile.txt"|
|body|body|object|true|none|
|» modification_time|body|integer|false|File modification time as unix timestamp in milliseconds|

> Example responses

> 200 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 413 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="set-metadata-for-a-filedirectory-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|413|Payload Too Large|Request Entity Too Large, max allowed size exceeded|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Download multiple files and folders as a single zip file

<a id="opIdstreamzip"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/user/streamzip \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '[
    "string"
  ]'
```

`POST /user/streamzip`

A zip file, containing the specified files and folders, will be generated on the fly and returned as response body. Only folders and regular files will be included in the zip

> Body parameter

```json
[
  "string"
]
```

<h3 id="download-multiple-files-and-folders-as-a-single-zip-file-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[string]|true|none|

> Example responses

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="download-multiple-files-and-folders-as-a-single-zip-file-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|Inline|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

<h1 id="sftpgo-public-shares">public shares</h1>

## Download shared files and folders as a single zip file

<a id="opIdget_share"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/shares/string \
  -H 'Accept: application/json' \
  -H "Authorization: Basic ${CREDENTIALS}"
```

`GET /shares/{id}`

A zip file, containing the shared files and folders, will be generated on the fly and returned as response body. Only folders and regular files will be included in the zip. The share must be defined with the read scope and the associated user must have list and download permissions

<h3 id="download-shared-files-and-folders-as-a-single-zip-file-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|compress|query|boolean|false|none|
|id|path|string|true|the share id|

> Example responses

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="download-shared-files-and-folders-as-a-single-zip-file-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|Inline|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BasicAuth
</aside>

## Upload one or more files to the shared path

<a id="opIdupload_to_share"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/shares/string \
  -X POST \
  -H 'Accept: application/json' \
  -H "Authorization: Basic ${CREDENTIALS}" \
  -F 'filenames=["string"]'
```

`POST /shares/{id}`

The share must be defined with the write scope and the associated user must have the upload permission

> Body parameter

```yaml
filenames:
  - string
```

<h3 id="upload-one-or-more-files-to-the-shared-path-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|string|true|the share id|
|body|body|object|true|none|
|» filenames|body|[string(binary)]|false|none|

> Example responses

> 201 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 413 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="upload-one-or-more-files-to-the-shared-path-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|413|Payload Too Large|Request Entity Too Large, max allowed size exceeded|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BasicAuth
</aside>

## Download a single file

<a id="opIddownload_share_file"></a>

> Code samples

```bash
curl 'http://localhost:8080/api/v2/shares/string/files?path=string' \
  -H 'Accept: application/json' \
  -H "Authorization: Basic ${CREDENTIALS}"
```

`GET /shares/{id}/files`

Returns the file contents as response body. The share must have exactly one path defined and it must be a directory for this to work

<h3 id="download-a-single-file-1-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|path|query|string|true|Path to the file to download. It must be URL encoded, for example the path "my dir/àdir/file.txt" must be sent as "my%20dir%2F%C3%A0dir%2Ffile.txt"|
|id|path|string|true|the share id|

> Example responses

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="download-a-single-file-1-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|Inline|
|206|Partial Content|successful operation|Inline|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BasicAuth
</aside>

## Read directory contents

<a id="opIdget_share_dir_contents"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/shares/string/dirs \
  -H 'Accept: application/json' \
  -H "Authorization: Basic ${CREDENTIALS}"
```

`GET /shares/{id}/dirs`

Returns the contents of the specified directory for the specified share. The share must have exactly one path defined and it must be a directory for this to work

<h3 id="read-directory-contents-1-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|path|query|string|false|Path to the folder to read. It must be URL encoded, for example the path "my dir/àdir" must be sent as "my%20dir%2F%C3%A0dir". If empty or missing the user's start directory is assumed. If relative, the user's start directory is used as the base|
|id|path|string|true|the share id|

> Example responses

> 200 Response

```json
[
  {
    "name": "string",
    "size": 0,
    "mode": 0,
    "last_modified": "1970-01-01T00:00:00Z"
  }
]
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="read-directory-contents-1-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|Inline|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<h3 id="read-directory-contents-1-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[DirEntry](#schemadirentry)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BasicAuth
</aside>

## Upload a single file to the shared path

<a id="opIdupload_single_to_share"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/shares/string/string \
  -X POST \
  -H 'Content-Type: application/*' \
  -H 'Accept: application/json' \
  -H "Authorization: Basic ${CREDENTIALS}" \
  --data-binary '@/path/to/file'
```

`POST /shares/{id}/{fileName}`

The share must be defined with the write scope and the associated user must have the upload/overwrite permissions

<h3 id="upload-a-single-file-to-the-shared-path-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|string|true|the share id|
|fileName|path|string|true|the name of the new file. It must be path encoded. Sub directories are not accepted|
|X-SFTPGO-MTIME|header|integer|false|File modification time as unix timestamp in milliseconds|
|body|body|string(binary)|true|none|

> Example responses

> 201 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 413 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="upload-a-single-file-to-the-shared-path-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|413|Payload Too Large|Request Entity Too Large, max allowed size exceeded|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BasicAuth
</aside>

<h1 id="sftpgo-event-manager">event manager</h1>

## Get event actions

<a id="opIdget_event_actons"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/eventactions \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /eventactions`

Returns an array with one or more event actions

<h3 id="get-event-actions-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|offset|query|integer|false|none|
|limit|query|integer|false|The maximum number of items to return. Max value is 500, default is 100|
|order|query|string|false|Ordering actions by name. Default ASC|

#### Enumerated Values

|Parameter|Value|
|---|---|
|order|ASC|
|order|DESC|

> Example responses

> 200 Response

```json
[
  {
    "id": 1,
    "name": "string",
    "description": "string",
    "type": 1,
    "options": {
      "http_config": {
        "endpoint": "https://example.com",
        "username": "string",
        "password": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "headers": [
          {
            "key": "string",
            "value": "string"
          }
        ],
        "timeout": 1,
        "skip_tls_verify": true,
        "method": "GET",
        "query_parameters": [
          {
            "key": "string",
            "value": "string"
          }
        ],
        "body": "string",
        "parts": [
          {
            "name": "string",
            "headers": [
              {
                "key": "string",
                "value": "string"
              }
            ],
            "filepath": "string",
            "body": "string"
          }
        ]
      },
      "cmd_config": {
        "cmd": "string",
        "args": [
          "string"
        ],
        "timeout": 1,
        "env_vars": [
          {
            "key": "string",
            "value": "string"
          }
        ]
      },
      "email_config": {
        "recipients": [
          "string"
        ],
        "bcc": [
          "string"
        ],
        "subject": "string",
        "body": "string",
        "content_type": 0,
        "attachments": [
          "string"
        ]
      },
      "retention_config": {
        "folders": [
          {
            "path": "/",
            "retention": 24,
            "delete_empty_dirs": true
          }
        ]
      },
      "fs_config": {
        "type": 1,
        "renames": [
          {
            "key": "string",
            "value": "string",
            "update_modtime": true
          }
        ],
        "mkdirs": [
          "string"
        ],
        "deletes": [
          "string"
        ],
        "exist": [
          "string"
        ],
        "copy": [
          {
            "key": "string",
            "value": "string"
          }
        ],
        "compress": {
          "name": "string",
          "paths": [
            "string"
          ]
        }
      },
      "pwd_expiration_config": {
        "threshold": 0
      },
      "user_inactivity_config": {
        "disable_threshold": 0,
        "delete_threshold": 0
      },
      "idp_config": {
        "mode": 0,
        "template_user": "string",
        "template_admin": "string"
      }
    },
    "rules": [
      "string"
    ]
  }
]
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="get-event-actions-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|Inline|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<h3 id="get-event-actions-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[BaseEventAction](#schemabaseeventaction)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Add event action

<a id="opIdadd_event_action"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/eventactions \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "id": 1,
    "name": "string",
    "description": "string",
    "type": 1,
    "options": {
      "http_config": {
        "endpoint": "https://example.com",
        "username": "string",
        "password": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "headers": [
          {
            "key": "string",
            "value": "string"
          }
        ],
        "timeout": 1,
        "skip_tls_verify": true,
        "method": "GET",
        "query_parameters": [
          {
            "key": "string",
            "value": "string"
          }
        ],
        "body": "string",
        "parts": [
          {
            "name": "string",
            "headers": [
              {
                "key": "string",
                "value": "string"
              }
            ],
            "filepath": "string",
            "body": "string"
          }
        ]
      },
      "cmd_config": {
        "cmd": "string",
        "args": [
          "string"
        ],
        "timeout": 1,
        "env_vars": [
          {
            "key": "string",
            "value": "string"
          }
        ]
      },
      "email_config": {
        "recipients": [
          "string"
        ],
        "bcc": [
          "string"
        ],
        "subject": "string",
        "body": "string",
        "content_type": 0,
        "attachments": [
          "string"
        ]
      },
      "retention_config": {
        "folders": [
          {
            "path": "/",
            "retention": 24,
            "delete_empty_dirs": true
          }
        ]
      },
      "fs_config": {
        "type": 1,
        "renames": [
          {
            "key": "string",
            "value": "string",
            "update_modtime": true
          }
        ],
        "mkdirs": [
          "string"
        ],
        "deletes": [
          "string"
        ],
        "exist": [
          "string"
        ],
        "copy": [
          {
            "key": "string",
            "value": "string"
          }
        ],
        "compress": {
          "name": "string",
          "paths": [
            "string"
          ]
        }
      },
      "pwd_expiration_config": {
        "threshold": 0
      },
      "user_inactivity_config": {
        "disable_threshold": 0,
        "delete_threshold": 0
      },
      "idp_config": {
        "mode": 0,
        "template_user": "string",
        "template_admin": "string"
      }
    },
    "rules": [
      "string"
    ]
  }'
```

`POST /eventactions`

Adds a new event actions

> Body parameter

```json
{
  "id": 1,
  "name": "string",
  "description": "string",
  "type": 1,
  "options": {
    "http_config": {
      "endpoint": "https://example.com",
      "username": "string",
      "password": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "headers": [
        {
          "key": "string",
          "value": "string"
        }
      ],
      "timeout": 1,
      "skip_tls_verify": true,
      "method": "GET",
      "query_parameters": [
        {
          "key": "string",
          "value": "string"
        }
      ],
      "body": "string",
      "parts": [
        {
          "name": "string",
          "headers": [
            {
              "key": "string",
              "value": "string"
            }
          ],
          "filepath": "string",
          "body": "string"
        }
      ]
    },
    "cmd_config": {
      "cmd": "string",
      "args": [
        "string"
      ],
      "timeout": 1,
      "env_vars": [
        {
          "key": "string",
          "value": "string"
        }
      ]
    },
    "email_config": {
      "recipients": [
        "string"
      ],
      "bcc": [
        "string"
      ],
      "subject": "string",
      "body": "string",
      "content_type": 0,
      "attachments": [
        "string"
      ]
    },
    "retention_config": {
      "folders": [
        {
          "path": "/",
          "retention": 24,
          "delete_empty_dirs": true
        }
      ]
    },
    "fs_config": {
      "type": 1,
      "renames": [
        {
          "key": "string",
          "value": "string",
          "update_modtime": true
        }
      ],
      "mkdirs": [
        "string"
      ],
      "deletes": [
        "string"
      ],
      "exist": [
        "string"
      ],
      "copy": [
        {
          "key": "string",
          "value": "string"
        }
      ],
      "compress": {
        "name": "string",
        "paths": [
          "string"
        ]
      }
    },
    "pwd_expiration_config": {
      "threshold": 0
    },
    "user_inactivity_config": {
      "disable_threshold": 0,
      "delete_threshold": 0
    },
    "idp_config": {
      "mode": 0,
      "template_user": "string",
      "template_admin": "string"
    }
  },
  "rules": [
    "string"
  ]
}
```

<h3 id="add-event-action-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|confidential_data|query|integer|false|If set to 1 confidential data will not be hidden. This means that the response will contain the key and additional data for secrets. If a master key is not set or an external KMS is used, the data returned are enough to get the secrets in cleartext. Ignored if the * permission is not granted.|
|body|body|[BaseEventAction](#schemabaseeventaction)|true|none|
|» id|body|integer(int32)|false|none|
|» name|body|string|false|unique name|
|» description|body|string|false|optional description|
|» type|body|[EventActionTypes](#schemaeventactiontypes)|false|Supported event action types:<br>  * `1` - HTTP<br>  * `2` - Command<br>  * `3` - Email<br>  * `4` - Backup<br>  * `5` - User quota reset<br>  * `6` - Folder quota reset<br>  * `7` - Transfer quota reset<br>  * `8` - Data retention check<br>  * `9` - Filesystem<br>  * `11` - Password expiration check<br>  * `12` - User expiration check<br>  * `13` - Identity Provider account check<br>  * `14` - User inactivity check<br>  * `15` - Rotate log file<br>|
|» options|body|[BaseEventActionOptions](#schemabaseeventactionoptions)|false|none|
|» rules|body|[string]|false|list of event rules names associated with this action|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» type|1|
|» type|2|
|» type|3|
|» type|4|
|» type|5|
|» type|6|
|» type|7|
|» type|8|
|» type|9|
|» type|11|
|» type|12|
|» type|13|
|» type|14|
|» type|15|

> Example responses

> 201 Response

```json
{
  "id": 1,
  "name": "string",
  "description": "string",
  "type": 1,
  "options": {
    "http_config": {
      "endpoint": "https://example.com",
      "username": "string",
      "password": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "headers": [
        {
          "key": "string",
          "value": "string"
        }
      ],
      "timeout": 1,
      "skip_tls_verify": true,
      "method": "GET",
      "query_parameters": [
        {
          "key": "string",
          "value": "string"
        }
      ],
      "body": "string",
      "parts": [
        {
          "name": "string",
          "headers": [
            {
              "key": "string",
              "value": "string"
            }
          ],
          "filepath": "string",
          "body": "string"
        }
      ]
    },
    "cmd_config": {
      "cmd": "string",
      "args": [
        "string"
      ],
      "timeout": 1,
      "env_vars": [
        {
          "key": "string",
          "value": "string"
        }
      ]
    },
    "email_config": {
      "recipients": [
        "string"
      ],
      "bcc": [
        "string"
      ],
      "subject": "string",
      "body": "string",
      "content_type": 0,
      "attachments": [
        "string"
      ]
    },
    "retention_config": {
      "folders": [
        {
          "path": "/",
          "retention": 24,
          "delete_empty_dirs": true
        }
      ]
    },
    "fs_config": {
      "type": 1,
      "renames": [
        {
          "key": "string",
          "value": "string",
          "update_modtime": true
        }
      ],
      "mkdirs": [
        "string"
      ],
      "deletes": [
        "string"
      ],
      "exist": [
        "string"
      ],
      "copy": [
        {
          "key": "string",
          "value": "string"
        }
      ],
      "compress": {
        "name": "string",
        "paths": [
          "string"
        ]
      }
    },
    "pwd_expiration_config": {
      "threshold": 0
    },
    "user_inactivity_config": {
      "disable_threshold": 0,
      "delete_threshold": 0
    },
    "idp_config": {
      "mode": 0,
      "template_user": "string",
      "template_admin": "string"
    }
  },
  "rules": [
    "string"
  ]
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="add-event-action-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|successful operation|[BaseEventAction](#schemabaseeventaction)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|201|Location|string||URI of the newly created object|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Find event actions by name

<a id="opIdget_event_action_by_name"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/eventactions/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /eventactions/{name}`

Returns the event action with the given name if it exists.

<h3 id="find-event-actions-by-name-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|confidential_data|query|integer|false|If set to 1 confidential data will not be hidden. This means that the response will contain the key and additional data for secrets. If a master key is not set or an external KMS is used, the data returned are enough to get the secrets in cleartext. Ignored if the * permission is not granted.|
|name|path|string|true|action name|

> Example responses

> 200 Response

```json
{
  "id": 1,
  "name": "string",
  "description": "string",
  "type": 1,
  "options": {
    "http_config": {
      "endpoint": "https://example.com",
      "username": "string",
      "password": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "headers": [
        {
          "key": "string",
          "value": "string"
        }
      ],
      "timeout": 1,
      "skip_tls_verify": true,
      "method": "GET",
      "query_parameters": [
        {
          "key": "string",
          "value": "string"
        }
      ],
      "body": "string",
      "parts": [
        {
          "name": "string",
          "headers": [
            {
              "key": "string",
              "value": "string"
            }
          ],
          "filepath": "string",
          "body": "string"
        }
      ]
    },
    "cmd_config": {
      "cmd": "string",
      "args": [
        "string"
      ],
      "timeout": 1,
      "env_vars": [
        {
          "key": "string",
          "value": "string"
        }
      ]
    },
    "email_config": {
      "recipients": [
        "string"
      ],
      "bcc": [
        "string"
      ],
      "subject": "string",
      "body": "string",
      "content_type": 0,
      "attachments": [
        "string"
      ]
    },
    "retention_config": {
      "folders": [
        {
          "path": "/",
          "retention": 24,
          "delete_empty_dirs": true
        }
      ]
    },
    "fs_config": {
      "type": 1,
      "renames": [
        {
          "key": "string",
          "value": "string",
          "update_modtime": true
        }
      ],
      "mkdirs": [
        "string"
      ],
      "deletes": [
        "string"
      ],
      "exist": [
        "string"
      ],
      "copy": [
        {
          "key": "string",
          "value": "string"
        }
      ],
      "compress": {
        "name": "string",
        "paths": [
          "string"
        ]
      }
    },
    "pwd_expiration_config": {
      "threshold": 0
    },
    "user_inactivity_config": {
      "disable_threshold": 0,
      "delete_threshold": 0
    },
    "idp_config": {
      "mode": 0,
      "template_user": "string",
      "template_admin": "string"
    }
  },
  "rules": [
    "string"
  ]
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="find-event-actions-by-name-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[BaseEventAction](#schemabaseeventaction)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Update event action

<a id="opIdupdate_event_action"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/eventactions/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "id": 1,
    "name": "string",
    "description": "string",
    "type": 1,
    "options": {
      "http_config": {
        "endpoint": "https://example.com",
        "username": "string",
        "password": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "headers": [
          {
            "key": "string",
            "value": "string"
          }
        ],
        "timeout": 1,
        "skip_tls_verify": true,
        "method": "GET",
        "query_parameters": [
          {
            "key": "string",
            "value": "string"
          }
        ],
        "body": "string",
        "parts": [
          {
            "name": "string",
            "headers": [
              {
                "key": "string",
                "value": "string"
              }
            ],
            "filepath": "string",
            "body": "string"
          }
        ]
      },
      "cmd_config": {
        "cmd": "string",
        "args": [
          "string"
        ],
        "timeout": 1,
        "env_vars": [
          {
            "key": "string",
            "value": "string"
          }
        ]
      },
      "email_config": {
        "recipients": [
          "string"
        ],
        "bcc": [
          "string"
        ],
        "subject": "string",
        "body": "string",
        "content_type": 0,
        "attachments": [
          "string"
        ]
      },
      "retention_config": {
        "folders": [
          {
            "path": "/",
            "retention": 24,
            "delete_empty_dirs": true
          }
        ]
      },
      "fs_config": {
        "type": 1,
        "renames": [
          {
            "key": "string",
            "value": "string",
            "update_modtime": true
          }
        ],
        "mkdirs": [
          "string"
        ],
        "deletes": [
          "string"
        ],
        "exist": [
          "string"
        ],
        "copy": [
          {
            "key": "string",
            "value": "string"
          }
        ],
        "compress": {
          "name": "string",
          "paths": [
            "string"
          ]
        }
      },
      "pwd_expiration_config": {
        "threshold": 0
      },
      "user_inactivity_config": {
        "disable_threshold": 0,
        "delete_threshold": 0
      },
      "idp_config": {
        "mode": 0,
        "template_user": "string",
        "template_admin": "string"
      }
    },
    "rules": [
      "string"
    ]
  }'
```

`PUT /eventactions/{name}`

Updates an existing event action

> Body parameter

```json
{
  "id": 1,
  "name": "string",
  "description": "string",
  "type": 1,
  "options": {
    "http_config": {
      "endpoint": "https://example.com",
      "username": "string",
      "password": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "headers": [
        {
          "key": "string",
          "value": "string"
        }
      ],
      "timeout": 1,
      "skip_tls_verify": true,
      "method": "GET",
      "query_parameters": [
        {
          "key": "string",
          "value": "string"
        }
      ],
      "body": "string",
      "parts": [
        {
          "name": "string",
          "headers": [
            {
              "key": "string",
              "value": "string"
            }
          ],
          "filepath": "string",
          "body": "string"
        }
      ]
    },
    "cmd_config": {
      "cmd": "string",
      "args": [
        "string"
      ],
      "timeout": 1,
      "env_vars": [
        {
          "key": "string",
          "value": "string"
        }
      ]
    },
    "email_config": {
      "recipients": [
        "string"
      ],
      "bcc": [
        "string"
      ],
      "subject": "string",
      "body": "string",
      "content_type": 0,
      "attachments": [
        "string"
      ]
    },
    "retention_config": {
      "folders": [
        {
          "path": "/",
          "retention": 24,
          "delete_empty_dirs": true
        }
      ]
    },
    "fs_config": {
      "type": 1,
      "renames": [
        {
          "key": "string",
          "value": "string",
          "update_modtime": true
        }
      ],
      "mkdirs": [
        "string"
      ],
      "deletes": [
        "string"
      ],
      "exist": [
        "string"
      ],
      "copy": [
        {
          "key": "string",
          "value": "string"
        }
      ],
      "compress": {
        "name": "string",
        "paths": [
          "string"
        ]
      }
    },
    "pwd_expiration_config": {
      "threshold": 0
    },
    "user_inactivity_config": {
      "disable_threshold": 0,
      "delete_threshold": 0
    },
    "idp_config": {
      "mode": 0,
      "template_user": "string",
      "template_admin": "string"
    }
  },
  "rules": [
    "string"
  ]
}
```

<h3 id="update-event-action-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|action name|
|body|body|[BaseEventAction](#schemabaseeventaction)|true|none|
|» id|body|integer(int32)|false|none|
|» name|body|string|false|unique name|
|» description|body|string|false|optional description|
|» type|body|[EventActionTypes](#schemaeventactiontypes)|false|Supported event action types:<br>  * `1` - HTTP<br>  * `2` - Command<br>  * `3` - Email<br>  * `4` - Backup<br>  * `5` - User quota reset<br>  * `6` - Folder quota reset<br>  * `7` - Transfer quota reset<br>  * `8` - Data retention check<br>  * `9` - Filesystem<br>  * `11` - Password expiration check<br>  * `12` - User expiration check<br>  * `13` - Identity Provider account check<br>  * `14` - User inactivity check<br>  * `15` - Rotate log file<br>|
|» options|body|[BaseEventActionOptions](#schemabaseeventactionoptions)|false|none|
|» rules|body|[string]|false|list of event rules names associated with this action|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» type|1|
|» type|2|
|» type|3|
|» type|4|
|» type|5|
|» type|6|
|» type|7|
|» type|8|
|» type|9|
|» type|11|
|» type|12|
|» type|13|
|» type|14|
|» type|15|

> Example responses

> 200 Response

```json
{
  "message": "Event action updated"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="update-event-action-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Delete event action

<a id="opIddelete_event_action"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/eventactions/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /eventactions/{name}`

Deletes an existing event action

<h3 id="delete-event-action-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|action name|

> Example responses

> 200 Response

```json
{
  "message": "Event action deleted"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="delete-event-action-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Get event rules

<a id="opIdget_event_rules"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/eventrules \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /eventrules`

Returns an array with one or more event rules

<h3 id="get-event-rules-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|offset|query|integer|false|none|
|limit|query|integer|false|The maximum number of items to return. Max value is 500, default is 100|
|order|query|string|false|Ordering rules by name. Default ASC|

#### Enumerated Values

|Parameter|Value|
|---|---|
|order|ASC|
|order|DESC|

> Example responses

> 200 Response

```json
[
  {
    "id": 1,
    "name": "string",
    "status": 0,
    "description": "string",
    "created_at": 0,
    "updated_at": 0,
    "trigger": 1,
    "conditions": {
      "fs_events": [
        "upload"
      ],
      "provider_events": [
        "add"
      ],
      "schedules": [
        {
          "hour": "string",
          "day_of_week": "string",
          "day_of_month": "string",
          "month": "string"
        }
      ],
      "idp_login_event": 0,
      "options": {
        "names": [
          {
            "pattern": "string",
            "inverse_match": true
          }
        ],
        "group_names": [
          {
            "pattern": "string",
            "inverse_match": true
          }
        ],
        "role_names": [
          {
            "pattern": "string",
            "inverse_match": true
          }
        ],
        "fs_paths": [
          {
            "pattern": "string",
            "inverse_match": true
          }
        ],
        "protocols": [
          "SFTP"
        ],
        "provider_objects": [
          "user"
        ],
        "min_size": 0,
        "max_size": 0,
        "event_statuses": [
          1
        ],
        "concurrent_execution": true
      }
    },
    "actions": [
      {
        "id": 1,
        "name": "string",
        "description": "string",
        "type": 1,
        "options": {
          "http_config": {
            "endpoint": "https://example.com",
            "username": "string",
            "password": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "headers": [
              {
                "key": "string",
                "value": "string"
              }
            ],
            "timeout": 1,
            "skip_tls_verify": true,
            "method": "GET",
            "query_parameters": [
              {
                "key": "string",
                "value": "string"
              }
            ],
            "body": "string",
            "parts": [
              {
                "name": "string",
                "headers": [
                  {
                    "key": "string",
                    "value": "string"
                  }
                ],
                "filepath": "string",
                "body": "string"
              }
            ]
          },
          "cmd_config": {
            "cmd": "string",
            "args": [
              "string"
            ],
            "timeout": 1,
            "env_vars": [
              {
                "key": "string",
                "value": "string"
              }
            ]
          },
          "email_config": {
            "recipients": [
              "string"
            ],
            "bcc": [
              "string"
            ],
            "subject": "string",
            "body": "string",
            "content_type": 0,
            "attachments": [
              "string"
            ]
          },
          "retention_config": {
            "folders": [
              {
                "path": "/",
                "retention": 24,
                "delete_empty_dirs": true
              }
            ]
          },
          "fs_config": {
            "type": 1,
            "renames": [
              {
                "key": "string",
                "value": "string",
                "update_modtime": true
              }
            ],
            "mkdirs": [
              "string"
            ],
            "deletes": [
              "string"
            ],
            "exist": [
              "string"
            ],
            "copy": [
              {
                "key": "string",
                "value": "string"
              }
            ],
            "compress": {
              "name": "string",
              "paths": [
                "string"
              ]
            }
          },
          "pwd_expiration_config": {
            "threshold": 0
          },
          "user_inactivity_config": {
            "disable_threshold": 0,
            "delete_threshold": 0
          },
          "idp_config": {
            "mode": 0,
            "template_user": "string",
            "template_admin": "string"
          }
        },
        "rules": [
          "string"
        ],
        "order": 0,
        "relation_options": {
          "is_failure_action": true,
          "stop_on_failure": true,
          "execute_sync": true
        }
      }
    ]
  }
]
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="get-event-rules-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|Inline|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<h3 id="get-event-rules-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[EventRule](#schemaeventrule)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Add event rule

<a id="opIdadd_event_rule"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/eventrules \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "id": 1,
    "name": "string",
    "status": 0,
    "description": "string",
    "created_at": 0,
    "updated_at": 0,
    "trigger": 1,
    "conditions": {
      "fs_events": [
        "upload"
      ],
      "provider_events": [
        "add"
      ],
      "schedules": [
        {
          "hour": "string",
          "day_of_week": "string",
          "day_of_month": "string",
          "month": "string"
        }
      ],
      "idp_login_event": 0,
      "options": {
        "names": [
          {
            "pattern": "string",
            "inverse_match": true
          }
        ],
        "group_names": [
          {
            "pattern": "string",
            "inverse_match": true
          }
        ],
        "role_names": [
          {
            "pattern": "string",
            "inverse_match": true
          }
        ],
        "fs_paths": [
          {
            "pattern": "string",
            "inverse_match": true
          }
        ],
        "protocols": [
          "SFTP"
        ],
        "provider_objects": [
          "user"
        ],
        "min_size": 0,
        "max_size": 0,
        "event_statuses": [
          1
        ],
        "concurrent_execution": true
      }
    },
    "actions": [
      {
        "name": "string",
        "order": 0,
        "relation_options": {
          "is_failure_action": true,
          "stop_on_failure": true,
          "execute_sync": true
        }
      }
    ]
  }'
```

`POST /eventrules`

Adds a new event rule

> Body parameter

```json
{
  "id": 1,
  "name": "string",
  "status": 0,
  "description": "string",
  "created_at": 0,
  "updated_at": 0,
  "trigger": 1,
  "conditions": {
    "fs_events": [
      "upload"
    ],
    "provider_events": [
      "add"
    ],
    "schedules": [
      {
        "hour": "string",
        "day_of_week": "string",
        "day_of_month": "string",
        "month": "string"
      }
    ],
    "idp_login_event": 0,
    "options": {
      "names": [
        {
          "pattern": "string",
          "inverse_match": true
        }
      ],
      "group_names": [
        {
          "pattern": "string",
          "inverse_match": true
        }
      ],
      "role_names": [
        {
          "pattern": "string",
          "inverse_match": true
        }
      ],
      "fs_paths": [
        {
          "pattern": "string",
          "inverse_match": true
        }
      ],
      "protocols": [
        "SFTP"
      ],
      "provider_objects": [
        "user"
      ],
      "min_size": 0,
      "max_size": 0,
      "event_statuses": [
        1
      ],
      "concurrent_execution": true
    }
  },
  "actions": [
    {
      "name": "string",
      "order": 0,
      "relation_options": {
        "is_failure_action": true,
        "stop_on_failure": true,
        "execute_sync": true
      }
    }
  ]
}
```

<h3 id="add-event-rule-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|confidential_data|query|integer|false|If set to 1 confidential data will not be hidden. This means that the response will contain the key and additional data for secrets. If a master key is not set or an external KMS is used, the data returned are enough to get the secrets in cleartext. Ignored if the * permission is not granted.|
|body|body|[EventRuleMinimal](#schemaeventruleminimal)|true|none|
|» id|body|integer(int32)|false|none|
|» name|body|string|false|unique name|
|» status|body|integer|false|status:<br>  * `0` disabled<br>  * `1` enabled<br>|
|» description|body|string|false|optional description|
|» created_at|body|integer(int64)|false|creation time as unix timestamp in milliseconds|
|» updated_at|body|integer(int64)|false|last update time as unix timestamp in millisecond|
|» trigger|body|[EventTriggerTypes](#schemaeventtriggertypes)|false|Supported event trigger types:<br>  * `1` - Filesystem event<br>  * `2` - Provider event<br>  * `3` - Schedule<br>  * `4` - IP blocked<br>  * `5` - Certificate renewal<br>  * `6` - On demand, like schedule but executed on demand<br>  * `7` - Identity provider login<br>|
|» conditions|body|[EventConditions](#schemaeventconditions)|false|none|
|» actions|body|[[EventActionMinimal](#schemaeventactionminimal)]|false|none|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» status|0|
|» status|1|
|» trigger|1|
|» trigger|2|
|» trigger|3|
|» trigger|4|
|» trigger|5|
|» trigger|6|
|» trigger|7|

> Example responses

> 201 Response

```json
{
  "id": 1,
  "name": "string",
  "status": 0,
  "description": "string",
  "created_at": 0,
  "updated_at": 0,
  "trigger": 1,
  "conditions": {
    "fs_events": [
      "upload"
    ],
    "provider_events": [
      "add"
    ],
    "schedules": [
      {
        "hour": "string",
        "day_of_week": "string",
        "day_of_month": "string",
        "month": "string"
      }
    ],
    "idp_login_event": 0,
    "options": {
      "names": [
        {
          "pattern": "string",
          "inverse_match": true
        }
      ],
      "group_names": [
        {
          "pattern": "string",
          "inverse_match": true
        }
      ],
      "role_names": [
        {
          "pattern": "string",
          "inverse_match": true
        }
      ],
      "fs_paths": [
        {
          "pattern": "string",
          "inverse_match": true
        }
      ],
      "protocols": [
        "SFTP"
      ],
      "provider_objects": [
        "user"
      ],
      "min_size": 0,
      "max_size": 0,
      "event_statuses": [
        1
      ],
      "concurrent_execution": true
    }
  },
  "actions": [
    {
      "id": 1,
      "name": "string",
      "description": "string",
      "type": 1,
      "options": {
        "http_config": {
          "endpoint": "https://example.com",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "headers": [
            {
              "key": "string",
              "value": "string"
            }
          ],
          "timeout": 1,
          "skip_tls_verify": true,
          "method": "GET",
          "query_parameters": [
            {
              "key": "string",
              "value": "string"
            }
          ],
          "body": "string",
          "parts": [
            {
              "name": "string",
              "headers": [
                {
                  "key": "string",
                  "value": "string"
                }
              ],
              "filepath": "string",
              "body": "string"
            }
          ]
        },
        "cmd_config": {
          "cmd": "string",
          "args": [
            "string"
          ],
          "timeout": 1,
          "env_vars": [
            {
              "key": "string",
              "value": "string"
            }
          ]
        },
        "email_config": {
          "recipients": [
            "string"
          ],
          "bcc": [
            "string"
          ],
          "subject": "string",
          "body": "string",
          "content_type": 0,
          "attachments": [
            "string"
          ]
        },
        "retention_config": {
          "folders": [
            {
              "path": "/",
              "retention": 24,
              "delete_empty_dirs": true
            }
          ]
        },
        "fs_config": {
          "type": 1,
          "renames": [
            {
              "key": "string",
              "value": "string",
              "update_modtime": true
            }
          ],
          "mkdirs": [
            "string"
          ],
          "deletes": [
            "string"
          ],
          "exist": [
            "string"
          ],
          "copy": [
            {
              "key": "string",
              "value": "string"
            }
          ],
          "compress": {
            "name": "string",
            "paths": [
              "string"
            ]
          }
        },
        "pwd_expiration_config": {
          "threshold": 0
        },
        "user_inactivity_config": {
          "disable_threshold": 0,
          "delete_threshold": 0
        },
        "idp_config": {
          "mode": 0,
          "template_user": "string",
          "template_admin": "string"
        }
      },
      "rules": [
        "string"
      ],
      "order": 0,
      "relation_options": {
        "is_failure_action": true,
        "stop_on_failure": true,
        "execute_sync": true
      }
    }
  ]
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="add-event-rule-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|successful operation|[EventRule](#schemaeventrule)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|201|Location|string||URI of the newly created object|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Find event rules by name

<a id="opIdget_event_rile_by_name"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/eventrules/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /eventrules/{name}`

Returns the event rule with the given name if it exists.

<h3 id="find-event-rules-by-name-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|confidential_data|query|integer|false|If set to 1 confidential data will not be hidden. This means that the response will contain the key and additional data for secrets. If a master key is not set or an external KMS is used, the data returned are enough to get the secrets in cleartext. Ignored if the * permission is not granted.|
|name|path|string|true|rule name|

> Example responses

> 200 Response

```json
{
  "id": 1,
  "name": "string",
  "status": 0,
  "description": "string",
  "created_at": 0,
  "updated_at": 0,
  "trigger": 1,
  "conditions": {
    "fs_events": [
      "upload"
    ],
    "provider_events": [
      "add"
    ],
    "schedules": [
      {
        "hour": "string",
        "day_of_week": "string",
        "day_of_month": "string",
        "month": "string"
      }
    ],
    "idp_login_event": 0,
    "options": {
      "names": [
        {
          "pattern": "string",
          "inverse_match": true
        }
      ],
      "group_names": [
        {
          "pattern": "string",
          "inverse_match": true
        }
      ],
      "role_names": [
        {
          "pattern": "string",
          "inverse_match": true
        }
      ],
      "fs_paths": [
        {
          "pattern": "string",
          "inverse_match": true
        }
      ],
      "protocols": [
        "SFTP"
      ],
      "provider_objects": [
        "user"
      ],
      "min_size": 0,
      "max_size": 0,
      "event_statuses": [
        1
      ],
      "concurrent_execution": true
    }
  },
  "actions": [
    {
      "id": 1,
      "name": "string",
      "description": "string",
      "type": 1,
      "options": {
        "http_config": {
          "endpoint": "https://example.com",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "headers": [
            {
              "key": "string",
              "value": "string"
            }
          ],
          "timeout": 1,
          "skip_tls_verify": true,
          "method": "GET",
          "query_parameters": [
            {
              "key": "string",
              "value": "string"
            }
          ],
          "body": "string",
          "parts": [
            {
              "name": "string",
              "headers": [
                {
                  "key": "string",
                  "value": "string"
                }
              ],
              "filepath": "string",
              "body": "string"
            }
          ]
        },
        "cmd_config": {
          "cmd": "string",
          "args": [
            "string"
          ],
          "timeout": 1,
          "env_vars": [
            {
              "key": "string",
              "value": "string"
            }
          ]
        },
        "email_config": {
          "recipients": [
            "string"
          ],
          "bcc": [
            "string"
          ],
          "subject": "string",
          "body": "string",
          "content_type": 0,
          "attachments": [
            "string"
          ]
        },
        "retention_config": {
          "folders": [
            {
              "path": "/",
              "retention": 24,
              "delete_empty_dirs": true
            }
          ]
        },
        "fs_config": {
          "type": 1,
          "renames": [
            {
              "key": "string",
              "value": "string",
              "update_modtime": true
            }
          ],
          "mkdirs": [
            "string"
          ],
          "deletes": [
            "string"
          ],
          "exist": [
            "string"
          ],
          "copy": [
            {
              "key": "string",
              "value": "string"
            }
          ],
          "compress": {
            "name": "string",
            "paths": [
              "string"
            ]
          }
        },
        "pwd_expiration_config": {
          "threshold": 0
        },
        "user_inactivity_config": {
          "disable_threshold": 0,
          "delete_threshold": 0
        },
        "idp_config": {
          "mode": 0,
          "template_user": "string",
          "template_admin": "string"
        }
      },
      "rules": [
        "string"
      ],
      "order": 0,
      "relation_options": {
        "is_failure_action": true,
        "stop_on_failure": true,
        "execute_sync": true
      }
    }
  ]
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="find-event-rules-by-name-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[EventRule](#schemaeventrule)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Update event rule

<a id="opIdupdate_event_rule"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/eventrules/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "id": 1,
    "name": "string",
    "status": 0,
    "description": "string",
    "created_at": 0,
    "updated_at": 0,
    "trigger": 1,
    "conditions": {
      "fs_events": [
        "upload"
      ],
      "provider_events": [
        "add"
      ],
      "schedules": [
        {
          "hour": "string",
          "day_of_week": "string",
          "day_of_month": "string",
          "month": "string"
        }
      ],
      "idp_login_event": 0,
      "options": {
        "names": [
          {
            "pattern": "string",
            "inverse_match": true
          }
        ],
        "group_names": [
          {
            "pattern": "string",
            "inverse_match": true
          }
        ],
        "role_names": [
          {
            "pattern": "string",
            "inverse_match": true
          }
        ],
        "fs_paths": [
          {
            "pattern": "string",
            "inverse_match": true
          }
        ],
        "protocols": [
          "SFTP"
        ],
        "provider_objects": [
          "user"
        ],
        "min_size": 0,
        "max_size": 0,
        "event_statuses": [
          1
        ],
        "concurrent_execution": true
      }
    },
    "actions": [
      {
        "name": "string",
        "order": 0,
        "relation_options": {
          "is_failure_action": true,
          "stop_on_failure": true,
          "execute_sync": true
        }
      }
    ]
  }'
```

`PUT /eventrules/{name}`

Updates an existing event rule

> Body parameter

```json
{
  "id": 1,
  "name": "string",
  "status": 0,
  "description": "string",
  "created_at": 0,
  "updated_at": 0,
  "trigger": 1,
  "conditions": {
    "fs_events": [
      "upload"
    ],
    "provider_events": [
      "add"
    ],
    "schedules": [
      {
        "hour": "string",
        "day_of_week": "string",
        "day_of_month": "string",
        "month": "string"
      }
    ],
    "idp_login_event": 0,
    "options": {
      "names": [
        {
          "pattern": "string",
          "inverse_match": true
        }
      ],
      "group_names": [
        {
          "pattern": "string",
          "inverse_match": true
        }
      ],
      "role_names": [
        {
          "pattern": "string",
          "inverse_match": true
        }
      ],
      "fs_paths": [
        {
          "pattern": "string",
          "inverse_match": true
        }
      ],
      "protocols": [
        "SFTP"
      ],
      "provider_objects": [
        "user"
      ],
      "min_size": 0,
      "max_size": 0,
      "event_statuses": [
        1
      ],
      "concurrent_execution": true
    }
  },
  "actions": [
    {
      "name": "string",
      "order": 0,
      "relation_options": {
        "is_failure_action": true,
        "stop_on_failure": true,
        "execute_sync": true
      }
    }
  ]
}
```

<h3 id="update-event-rule-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|rule name|
|body|body|[EventRuleMinimal](#schemaeventruleminimal)|true|none|
|» id|body|integer(int32)|false|none|
|» name|body|string|false|unique name|
|» status|body|integer|false|status:<br>  * `0` disabled<br>  * `1` enabled<br>|
|» description|body|string|false|optional description|
|» created_at|body|integer(int64)|false|creation time as unix timestamp in milliseconds|
|» updated_at|body|integer(int64)|false|last update time as unix timestamp in millisecond|
|» trigger|body|[EventTriggerTypes](#schemaeventtriggertypes)|false|Supported event trigger types:<br>  * `1` - Filesystem event<br>  * `2` - Provider event<br>  * `3` - Schedule<br>  * `4` - IP blocked<br>  * `5` - Certificate renewal<br>  * `6` - On demand, like schedule but executed on demand<br>  * `7` - Identity provider login<br>|
|» conditions|body|[EventConditions](#schemaeventconditions)|false|none|
|» actions|body|[[EventActionMinimal](#schemaeventactionminimal)]|false|none|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» status|0|
|» status|1|
|» trigger|1|
|» trigger|2|
|» trigger|3|
|» trigger|4|
|» trigger|5|
|» trigger|6|
|» trigger|7|

> Example responses

> 200 Response

```json
{
  "message": "Event rules updated"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="update-event-rule-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Delete event rule

<a id="opIddelete_event_rule"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/eventrules/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /eventrules/{name}`

Deletes an existing event rule

<h3 id="delete-event-rule-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|rule name|

> Example responses

> 200 Response

```json
{
  "message": "Event rules deleted"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="delete-event-rule-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

## Run an on-demand event rule

<a id="opIdrun_event_rule"></a>

> Code samples

```bash
curl http://localhost:8080/api/v2/eventrules/run/string \
  -X POST \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`POST /eventrules/run/{name}`

The rule's actions will run in background. SFTPGo will not monitor any concurrency and such. If you want to be notified at the end of the execution please add an appropriate action

<h3 id="run-an-on-demand-event-rule-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|on-demand rule name|

> Example responses

> 202 Response

```json
{
  "message": "Event rule started"
}
```

> 400 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 401 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 403 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 404 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> 500 Response

```json
{
  "message": "string",
  "error": "string"
}
```

> default Response

```json
{
  "message": "string",
  "error": "string"
}
```

<h3 id="run-an-on-demand-event-rule-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|successful operation|[ApiResponse](#schemaapiresponse)|
|400|Bad Request|Bad Request|[ApiResponse](#schemaapiresponse)|
|401|Unauthorized|Unauthorized|[ApiResponse](#schemaapiresponse)|
|403|Forbidden|Forbidden|[ApiResponse](#schemaapiresponse)|
|404|Not Found|Not Found|[ApiResponse](#schemaapiresponse)|
|500|Internal Server Error|Internal Server Error|[ApiResponse](#schemaapiresponse)|
|default|Default|Unexpected Error|[ApiResponse](#schemaapiresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, APIKeyAuth
</aside>

# Schemas

<h2 id="tocS_Permission">Permission</h2>
<!-- backwards compatibility -->
<a id="schemapermission"></a>
<a id="schema_Permission"></a>
<a id="tocSpermission"></a>
<a id="tocspermission"></a>

```json
"*"
```

Permissions:
  * `*` - all permissions are granted
  * `list` - list items is allowed
  * `download` - download files is allowed
  * `upload` - upload files is allowed
  * `overwrite` - overwrite an existing file, while uploading, is allowed. upload permission is required to allow file overwrite
  * `delete` - delete files or directories is allowed
  * `delete_files` - delete files is allowed
  * `delete_dirs` - delete directories is allowed
  * `rename` - rename files or directories is allowed
  * `rename_files` - rename files is allowed
  * `rename_dirs` - rename directories is allowed
  * `create_dirs` - create directories is allowed
  * `create_symlinks` - accepted for compatibility, without effect: clients cannot create symbolic links
  * `chmod` changing file or directory permissions is allowed
  * `chown` changing file or directory owner and group is allowed
  * `chtimes` changing file or directory access and modification time is allowed
  * `copy`, server-side copy of files or directories is allowed (REST API, WebClient and the `sftpgo-copy` SSH command)

<h2 id="tocS_AdminPermissions">AdminPermissions</h2>
<!-- backwards compatibility -->
<a id="schemaadminpermissions"></a>
<a id="schema_AdminPermissions"></a>
<a id="tocSadminpermissions"></a>
<a id="tocsadminpermissions"></a>

```json
"*"
```

Admin permissions:
  * `*` - super admin permissions are granted
  * `add_users` - add new users is allowed
  * `edit_users` - change existing users is allowed
  * `del_users` - remove users is allowed
  * `view_users` - list users is allowed
  * `view_conns` - list active connections is allowed
  * `close_conns` - close active connections is allowed
  * `view_status` - view the server status is allowed
  * `manage_folders` - manage folders is allowed
  * `manage_groups` - manage groups is allowed
  * `quota_scans` - view and start quota scans is allowed
  * `manage_defender` - remove ip from the dynamic blocklist is allowed
  * `view_defender` - list the dynamic blocklist is allowed
  * `view_events` - view and search filesystem and provider events is allowed
  * `disable_mfa` - allow to disable two-factor authentication for users

<h2 id="tocS_FsProviders">FsProviders</h2>
<!-- backwards compatibility -->
<a id="schemafsproviders"></a>
<a id="schema_FsProviders"></a>
<a id="tocSfsproviders"></a>
<a id="tocsfsproviders"></a>

```json
0
```

Filesystem providers:
  * `0` - Local filesystem
  * `1` - S3 Compatible Object Storage
  * `2` - Google Cloud Storage
  * `3` - Azure Blob Storage
  * `4` - Local filesystem encrypted
  * `5` - SFTP
  * `6` - HTTP filesystem

<h2 id="tocS_EventActionTypes">EventActionTypes</h2>
<!-- backwards compatibility -->
<a id="schemaeventactiontypes"></a>
<a id="schema_EventActionTypes"></a>
<a id="tocSeventactiontypes"></a>
<a id="tocseventactiontypes"></a>

```json
1
```

Supported event action types:
  * `1` - HTTP
  * `2` - Command
  * `3` - Email
  * `4` - Backup
  * `5` - User quota reset
  * `6` - Folder quota reset
  * `7` - Transfer quota reset
  * `8` - Data retention check
  * `9` - Filesystem
  * `11` - Password expiration check
  * `12` - User expiration check
  * `13` - Identity Provider account check
  * `14` - User inactivity check
  * `15` - Rotate log file

<h2 id="tocS_FilesystemActionTypes">FilesystemActionTypes</h2>
<!-- backwards compatibility -->
<a id="schemafilesystemactiontypes"></a>
<a id="schema_FilesystemActionTypes"></a>
<a id="tocSfilesystemactiontypes"></a>
<a id="tocsfilesystemactiontypes"></a>

```json
1
```

Supported filesystem action types:
  * `1` - Rename
  * `2` - Delete
  * `3` - Mkdis
  * `4` - Exist
  * `5` - Compress
  * `6` - Copy

<h2 id="tocS_EventTriggerTypes">EventTriggerTypes</h2>
<!-- backwards compatibility -->
<a id="schemaeventtriggertypes"></a>
<a id="schema_EventTriggerTypes"></a>
<a id="tocSeventtriggertypes"></a>
<a id="tocseventtriggertypes"></a>

```json
1
```

Supported event trigger types:
  * `1` - Filesystem event
  * `2` - Provider event
  * `3` - Schedule
  * `4` - IP blocked
  * `5` - Certificate renewal
  * `6` - On demand, like schedule but executed on demand
  * `7` - Identity provider login

<h2 id="tocS_LoginMethods">LoginMethods</h2>
<!-- backwards compatibility -->
<a id="schemaloginmethods"></a>
<a id="schema_LoginMethods"></a>
<a id="tocSloginmethods"></a>
<a id="tocsloginmethods"></a>

```json
"publickey"
```

Available login methods. To enable multi-step authentication you have to allow only multi-step login methods
  * `publickey`
  * `password`, password for all the supported protocols
  * `password-over-SSH`, password over SSH protocol (SSH/SFTP/SCP)
  * `keyboard-interactive`
  * `publickey+password` - multi-step auth: public key and password
  * `publickey+keyboard-interactive` - multi-step auth: public key and keyboard interactive
  * `TLSCertificate`
  * `TLSCertificate+password` - multi-step auth: TLS client certificate and password

<h2 id="tocS_SupportedProtocols">SupportedProtocols</h2>
<!-- backwards compatibility -->
<a id="schemasupportedprotocols"></a>
<a id="schema_SupportedProtocols"></a>
<a id="tocSsupportedprotocols"></a>
<a id="tocssupportedprotocols"></a>

```json
"SSH"
```

Protocols:
  * `SSH` - includes both SFTP and SSH commands
  * `FTP` - plain FTP and FTPES/FTPS
  * `DAV` - WebDAV over HTTP/HTTPS
  * `HTTP` - WebClient/REST API

<h2 id="tocS_MFAProtocols">MFAProtocols</h2>
<!-- backwards compatibility -->
<a id="schemamfaprotocols"></a>
<a id="schema_MFAProtocols"></a>
<a id="tocSmfaprotocols"></a>
<a id="tocsmfaprotocols"></a>

```json
"SSH"
```

Protocols:
  * `SSH` - includes both SFTP and SSH commands
  * `FTP` - plain FTP and FTPES/FTPS
  * `HTTP` - WebClient/REST API

<h2 id="tocS_EventProtocols">EventProtocols</h2>
<!-- backwards compatibility -->
<a id="schemaeventprotocols"></a>
<a id="schema_EventProtocols"></a>
<a id="tocSeventprotocols"></a>
<a id="tocseventprotocols"></a>

```json
"SSH"
```

Protocols:
  * `SSH` - SSH commands
  * `SFTP` - SFTP protocol
  * `SCP` - SCP protocol
  * `FTP` - plain FTP and FTPES/FTPS
  * `DAV` - WebDAV
  * `HTTP` - WebClient/REST API
  * `HTTPShare` - the event is generated in a public share
  * `DataRetention` - the event is generated by a data retention check
  * `EventAction` - the event is generated by an EventManager action
  * `OIDC` - OpenID Connect

<h2 id="tocS_WebClientOptions">WebClientOptions</h2>
<!-- backwards compatibility -->
<a id="schemawebclientoptions"></a>
<a id="schema_WebClientOptions"></a>
<a id="tocSwebclientoptions"></a>
<a id="tocswebclientoptions"></a>

```json
"publickey-change-disabled"
```

Options:
  * `publickey-change-disabled` - changing SSH public keys is not allowed
  * `tls-cert-change-disabled` - changing TLS certificates is not allowed
  * `write-disabled` - upload, rename, delete are not allowed even if the user has permissions for these actions
  * `mfa-disabled` - enabling multi-factor authentication is not allowed. This option cannot be set if the user has MFA already enabled
  * `password-change-disabled` - changing password is not allowed
  * `api-key-auth-change-disabled` - enabling/disabling API key authentication is not allowed
  * `info-change-disabled` - changing info such as email and description is not allowed
  * `shares-disabled` - sharing files and directories with external users is not allowed
  * `password-reset-disabled` - resetting the password is not allowed
  * `shares-without-password-disabled` - creating shares without password protection is not allowed

<h2 id="tocS_APIKeyScope">APIKeyScope</h2>
<!-- backwards compatibility -->
<a id="schemaapikeyscope"></a>
<a id="schema_APIKeyScope"></a>
<a id="tocSapikeyscope"></a>
<a id="tocsapikeyscope"></a>

```json
1
```

Options:
  * `1` - admin scope. The API key will be used to impersonate an SFTPGo admin
  * `2` - user scope. The API key will be used to impersonate an SFTPGo user

<h2 id="tocS_ShareScope">ShareScope</h2>
<!-- backwards compatibility -->
<a id="schemasharescope"></a>
<a id="schema_ShareScope"></a>
<a id="tocSsharescope"></a>
<a id="tocssharescope"></a>

```json
1
```

Options:
  * `1` - read scope
  * `2` - write scope

<h2 id="tocS_TOTPHMacAlgo">TOTPHMacAlgo</h2>
<!-- backwards compatibility -->
<a id="schematotphmacalgo"></a>
<a id="schema_TOTPHMacAlgo"></a>
<a id="tocStotphmacalgo"></a>
<a id="tocstotphmacalgo"></a>

```json
"sha1"
```

Supported HMAC algorithms for Time-based one time passwords

<h2 id="tocS_UserType">UserType</h2>
<!-- backwards compatibility -->
<a id="schemausertype"></a>
<a id="schema_UserType"></a>
<a id="tocSusertype"></a>
<a id="tocsusertype"></a>

```json
""
```

This is an hint for authentication plugins. It is ignored when using SFTPGo internal authentication

<h2 id="tocS_DumpDataScopes">DumpDataScopes</h2>
<!-- backwards compatibility -->
<a id="schemadumpdatascopes"></a>
<a id="schema_DumpDataScopes"></a>
<a id="tocSdumpdatascopes"></a>
<a id="tocsdumpdatascopes"></a>

```json
"users"
```

<h2 id="tocS_LogEventType">LogEventType</h2>
<!-- backwards compatibility -->
<a id="schemalogeventtype"></a>
<a id="schema_LogEventType"></a>
<a id="tocSlogeventtype"></a>
<a id="tocslogeventtype"></a>

```json
1
```

Event status:
  * `1` - Login failed
  * `2` - Login failed non-existent user
  * `3` - No login tried
  * `4` - Algorithm negotiation failed
  * `5` - Login succeeded

<h2 id="tocS_FsEventStatus">FsEventStatus</h2>
<!-- backwards compatibility -->
<a id="schemafseventstatus"></a>
<a id="schema_FsEventStatus"></a>
<a id="tocSfseventstatus"></a>
<a id="tocsfseventstatus"></a>

```json
1
```

Event status:
  * `1` - no error
  * `2` - generic error
  * `3` - quota exceeded error

<h2 id="tocS_FsEventAction">FsEventAction</h2>
<!-- backwards compatibility -->
<a id="schemafseventaction"></a>
<a id="schema_FsEventAction"></a>
<a id="tocSfseventaction"></a>
<a id="tocsfseventaction"></a>

```json
"download"
```

<h2 id="tocS_ProviderEventAction">ProviderEventAction</h2>
<!-- backwards compatibility -->
<a id="schemaprovidereventaction"></a>
<a id="schema_ProviderEventAction"></a>
<a id="tocSprovidereventaction"></a>
<a id="tocsprovidereventaction"></a>

```json
"add"
```

<h2 id="tocS_ProviderEventObjectType">ProviderEventObjectType</h2>
<!-- backwards compatibility -->
<a id="schemaprovidereventobjecttype"></a>
<a id="schema_ProviderEventObjectType"></a>
<a id="tocSprovidereventobjecttype"></a>
<a id="tocsprovidereventobjecttype"></a>

```json
"user"
```

<h2 id="tocS_SSHAuthentications">SSHAuthentications</h2>
<!-- backwards compatibility -->
<a id="schemasshauthentications"></a>
<a id="schema_SSHAuthentications"></a>
<a id="tocSsshauthentications"></a>
<a id="tocssshauthentications"></a>

```json
"publickey"
```

<h2 id="tocS_TLSVersions">TLSVersions</h2>
<!-- backwards compatibility -->
<a id="schematlsversions"></a>
<a id="schema_TLSVersions"></a>
<a id="tocStlsversions"></a>
<a id="tocstlsversions"></a>

```json
12
```

TLS version:
  * `12` - TLS 1.2
  * `13` - TLS 1.3

<h2 id="tocS_IPListType">IPListType</h2>
<!-- backwards compatibility -->
<a id="schemaiplisttype"></a>
<a id="schema_IPListType"></a>
<a id="tocSiplisttype"></a>
<a id="tocsiplisttype"></a>

```json
1
```

IP List types:
  * `1` - allow list
  * `2` - defender
  * `3` - rate limiter safe list

<h2 id="tocS_IPListMode">IPListMode</h2>
<!-- backwards compatibility -->
<a id="schemaiplistmode"></a>
<a id="schema_IPListMode"></a>
<a id="tocSiplistmode"></a>
<a id="tocsiplistmode"></a>

```json
1
```

IP list modes
  * `1` - allow
  * `2` - deny, supported for defender list type only

<h2 id="tocS_TOTPConfig">TOTPConfig</h2>
<!-- backwards compatibility -->
<a id="schematotpconfig"></a>
<a id="schema_TOTPConfig"></a>
<a id="tocStotpconfig"></a>
<a id="tocstotpconfig"></a>

```json
{
  "name": "string",
  "issuer": "string",
  "algo": "sha1"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|name|string|false|none|none|
|issuer|string|false|none|none|
|algo|[TOTPHMacAlgo](#schematotphmacalgo)|false|none|Supported HMAC algorithms for Time-based one time passwords|

#### Enumerated Values

|Property|Value|
|---|---|
|algo|sha1|
|algo|sha256|
|algo|sha512|

<h2 id="tocS_RecoveryCode">RecoveryCode</h2>
<!-- backwards compatibility -->
<a id="schemarecoverycode"></a>
<a id="schema_RecoveryCode"></a>
<a id="tocSrecoverycode"></a>
<a id="tocsrecoverycode"></a>

```json
{
  "secret": {
    "status": "Plain",
    "payload": "string",
    "key": "string",
    "additional_data": "string",
    "mode": 0
  },
  "used": true
}
```

Recovery codes to use if the user loses access to their second factor auth device. Each code can only be used once, you should use these codes to login and disable or reset 2FA for your account

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|secret|[Secret](#schemasecret)|false|none|The secret is encrypted before saving, so to set a new secret you must provide a payload and set the status to "Plain". The encryption key and additional data will be generated automatically. If you set the status to "Redacted" the existing secret will be preserved|
|used|boolean|false|none|none|

<h2 id="tocS_BaseTOTPConfig">BaseTOTPConfig</h2>
<!-- backwards compatibility -->
<a id="schemabasetotpconfig"></a>
<a id="schema_BaseTOTPConfig"></a>
<a id="tocSbasetotpconfig"></a>
<a id="tocsbasetotpconfig"></a>

```json
{
  "enabled": true,
  "config_name": "string",
  "secret": {
    "status": "Plain",
    "payload": "string",
    "key": "string",
    "additional_data": "string",
    "mode": 0
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|enabled|boolean|false|none|none|
|config_name|string|false|none|This name must be defined within the "totp" section of the SFTPGo configuration file. You will be unable to save a user/admin referencing a missing config_name|
|secret|[Secret](#schemasecret)|false|none|The secret is encrypted before saving, so to set a new secret you must provide a payload and set the status to "Plain". The encryption key and additional data will be generated automatically. If you set the status to "Redacted" the existing secret will be preserved|

<h2 id="tocS_AdminTOTPConfig">AdminTOTPConfig</h2>
<!-- backwards compatibility -->
<a id="schemaadmintotpconfig"></a>
<a id="schema_AdminTOTPConfig"></a>
<a id="tocSadmintotpconfig"></a>
<a id="tocsadmintotpconfig"></a>

```json
{
  "enabled": true,
  "config_name": "string",
  "secret": {
    "status": "Plain",
    "payload": "string",
    "key": "string",
    "additional_data": "string",
    "mode": 0
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|enabled|boolean|false|none|none|
|config_name|string|false|none|This name must be defined within the "totp" section of the SFTPGo configuration file. You will be unable to save a user/admin referencing a missing config_name|
|secret|[Secret](#schemasecret)|false|none|The secret is encrypted before saving, so to set a new secret you must provide a payload and set the status to "Plain". The encryption key and additional data will be generated automatically. If you set the status to "Redacted" the existing secret will be preserved|

<h2 id="tocS_UserTOTPConfig">UserTOTPConfig</h2>
<!-- backwards compatibility -->
<a id="schemausertotpconfig"></a>
<a id="schema_UserTOTPConfig"></a>
<a id="tocSusertotpconfig"></a>
<a id="tocsusertotpconfig"></a>

```json
{
  "enabled": true,
  "config_name": "string",
  "secret": {
    "status": "Plain",
    "payload": "string",
    "key": "string",
    "additional_data": "string",
    "mode": 0
  },
  "protocols": [
    "SSH"
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|enabled|boolean|false|none|none|
|config_name|string|false|none|This name must be defined within the "totp" section of the SFTPGo configuration file. You will be unable to save a user/admin referencing a missing config_name|
|secret|[Secret](#schemasecret)|false|none|The secret is encrypted before saving, so to set a new secret you must provide a payload and set the status to "Plain". The encryption key and additional data will be generated automatically. If you set the status to "Redacted" the existing secret will be preserved|
|protocols|[[MFAProtocols](#schemamfaprotocols)]|false|none|TOTP will be required for the specified protocols. SSH protocol (SFTP/SCP/SSH commands) will ask for the TOTP passcode if the client uses keyboard interactive authentication. FTP has no standard way to support two factor authentication, if you enable the FTP support, you have to add the TOTP passcode after the password. For example if your password is "password" and your one time passcode is "123456" you have to use "password123456" as password. WebDAV is not supported since each single request must be authenticated and a passcode cannot be reused.|

#### Enumerated Values

|Property|Value|
|---|---|
|protocols|SSH|
|protocols|FTP|
|protocols|HTTP|

<h2 id="tocS_PatternsFilter">PatternsFilter</h2>
<!-- backwards compatibility -->
<a id="schemapatternsfilter"></a>
<a id="schema_PatternsFilter"></a>
<a id="tocSpatternsfilter"></a>
<a id="tocspatternsfilter"></a>

```json
{
  "path": "string",
  "allowed_patterns": [
    "*.jpg",
    "a*b?.png"
  ],
  "denied_patterns": [
    "*.zip"
  ],
  "deny_policy": 0
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|path|string|false|none|virtual path as seen by users, if no other specific filter is defined, the filter applies for sub directories too. For example if filters are defined for the paths "/" and "/sub" then the filters for "/" are applied for any file outside the "/sub" directory|
|allowed_patterns|[string]|false|none|list of, case insensitive, allowed shell like patterns. Allowed patterns are evaluated before the denied ones|
|denied_patterns|[string]|false|none|list of, case insensitive, denied shell like patterns|
|deny_policy|integer|false|none|Policies for denied patterns<br>  * `0` - default policy. Denied files/directories matching the filters are visible in directory listing but cannot be uploaded/downloaded/overwritten/renamed<br>  * `1` - deny policy hide. This policy applies the same restrictions as the default one and denied files/directories matching the filters will also be hidden in directory listing. This mode may cause performance issues for large directories<br>|

#### Enumerated Values

|Property|Value|
|---|---|
|deny_policy|0|
|deny_policy|1|

<h2 id="tocS_HooksFilter">HooksFilter</h2>
<!-- backwards compatibility -->
<a id="schemahooksfilter"></a>
<a id="schema_HooksFilter"></a>
<a id="tocShooksfilter"></a>
<a id="tocshooksfilter"></a>

```json
{
  "external_auth_disabled": false,
  "pre_login_disabled": false,
  "check_password_disabled": false
}
```

User specific hook overrides

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|external_auth_disabled|boolean|false|none|If true, the external auth hook, if defined, will not be executed|
|pre_login_disabled|boolean|false|none|If true, the pre-login hook, if defined, will not be executed|
|check_password_disabled|boolean|false|none|If true, the check password hook, if defined, will not be executed|

<h2 id="tocS_BandwidthLimit">BandwidthLimit</h2>
<!-- backwards compatibility -->
<a id="schemabandwidthlimit"></a>
<a id="schema_BandwidthLimit"></a>
<a id="tocSbandwidthlimit"></a>
<a id="tocsbandwidthlimit"></a>

```json
{
  "sources": [
    "string"
  ],
  "upload_bandwidth": 0,
  "download_bandwidth": 0
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|sources|[string]|false|none|Source networks in CIDR notation as defined in RFC 4632 and RFC 4291 for example `192.0.2.0/24` or `2001:db8::/32`. The limit applies if the defined networks contain the client IP|
|upload_bandwidth|integer(int32)|false|none|Maximum upload bandwidth in KB/s per upload, 0 means unlimited|
|download_bandwidth|integer(int32)|false|none|Maximum download bandwidth in KB/s per upload, 0 means unlimited|

<h2 id="tocS_TimePeriod">TimePeriod</h2>
<!-- backwards compatibility -->
<a id="schematimeperiod"></a>
<a id="schema_TimePeriod"></a>
<a id="tocStimeperiod"></a>
<a id="tocstimeperiod"></a>

```json
{
  "day_of_week": 0,
  "from": "string",
  "to": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|day_of_week|integer|false|none|Day of week, 0 Sunday, 6 Saturday|
|from|string|false|none|Start time in HH:MM format|
|to|string|false|none|End time in HH:MM format|

#### Enumerated Values

|Property|Value|
|---|---|
|day_of_week|0|
|day_of_week|1|
|day_of_week|2|
|day_of_week|3|
|day_of_week|4|
|day_of_week|5|
|day_of_week|6|

<h2 id="tocS_BaseUserFilters">BaseUserFilters</h2>
<!-- backwards compatibility -->
<a id="schemabaseuserfilters"></a>
<a id="schema_BaseUserFilters"></a>
<a id="tocSbaseuserfilters"></a>
<a id="tocsbaseuserfilters"></a>

```json
{
  "allowed_ip": [
    "192.0.2.0/24",
    "2001:db8::/32"
  ],
  "denied_ip": [
    "172.16.0.0/16"
  ],
  "denied_login_methods": [
    "publickey"
  ],
  "denied_protocols": [
    "SSH"
  ],
  "file_patterns": [
    {
      "path": "string",
      "allowed_patterns": [
        "*.jpg",
        "a*b?.png"
      ],
      "denied_patterns": [
        "*.zip"
      ],
      "deny_policy": 0
    }
  ],
  "max_upload_file_size": 0,
  "tls_username": "string",
  "hooks": {
    "external_auth_disabled": false,
    "pre_login_disabled": false,
    "check_password_disabled": false
  },
  "disable_fs_checks": false,
  "web_client": [
    "publickey-change-disabled"
  ],
  "allow_api_key_auth": true,
  "user_type": "",
  "bandwidth_limits": [
    {
      "sources": [
        "string"
      ],
      "upload_bandwidth": 0,
      "download_bandwidth": 0
    }
  ],
  "external_auth_cache_time": 0,
  "start_directory": "string",
  "two_factor_protocols": [
    "SSH"
  ],
  "ftp_security": 0,
  "is_anonymous": true,
  "default_shares_expiration": 0,
  "max_shares_expiration": 0,
  "password_expiration": 0,
  "password_strength": 0,
  "access_time": [
    {
      "day_of_week": 0,
      "from": "string",
      "to": "string"
    }
  ]
}
```

Additional user options

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|allowed_ip|[string]|false|none|only clients connecting from these IP/Mask are allowed. IP/Mask must be in CIDR notation as defined in RFC 4632 and RFC 4291, for example "192.0.2.0/24" or "2001:db8::/32"|
|denied_ip|[string]|false|none|clients connecting from these IP/Mask are not allowed. Denied rules are evaluated before allowed ones|
|denied_login_methods|[[LoginMethods](#schemaloginmethods)]|false|none|if null or empty any available login method is allowed|
|denied_protocols|[[SupportedProtocols](#schemasupportedprotocols)]|false|none|if null or empty any available protocol is allowed|
|file_patterns|[[PatternsFilter](#schemapatternsfilter)]|false|none|filters based on shell like file patterns. These restrictions do not apply to files listing for performance reasons, so a denied file cannot be downloaded/overwritten/renamed but it will still be in the list of files. Please note that these restrictions can be easily bypassed|
|max_upload_file_size|integer(int64)|false|none|maximum allowed size, as bytes, for a single file upload. The upload will be aborted if/when the size of the file being sent exceeds this limit. 0 means unlimited|
|tls_username|string|false|none|defines the TLS certificate field to use as username. For FTP clients it must match the name provided using the "USER" command. For WebDAV, if no username is provided, the CN will be used as username. For WebDAV clients it must match the implicit or provided username. Ignored if mutual TLS is disabled. Currently the only supported value is `CommonName`|
|hooks|[HooksFilter](#schemahooksfilter)|false|none|User specific hook overrides|
|disable_fs_checks|boolean|false|none|Disable checks for existence and automatic creation of home directory and virtual folders. SFTPGo requires that the user's home directory, virtual folder root, and intermediate paths to virtual folders exist to work properly. If you already know that the required directories exist, disabling these checks will speed up login. You could, for example, disable these checks after the first login|
|web_client|[[WebClientOptions](#schemawebclientoptions)]|false|none|WebClient/user REST API related configuration options|
|allow_api_key_auth|boolean|false|none|API key authentication allows to impersonate this user with an API key|
|user_type|[UserType](#schemausertype)|false|none|This is an hint for authentication plugins. It is ignored when using SFTPGo internal authentication|
|bandwidth_limits|[[BandwidthLimit](#schemabandwidthlimit)]|false|none|none|
|external_auth_cache_time|integer|false|none|Defines the cache time, in seconds, for users authenticated using an external auth hook. 0 means no cache|
|start_directory|string|false|none|Specifies an alternate starting directory. If not set, the default is "/". This option is supported for SFTP/SCP, FTP and HTTP (WebClient/REST API) protocols. Relative paths will use this directory as base.|
|two_factor_protocols|[[MFAProtocols](#schemamfaprotocols)]|false|none|Defines protocols that require two factor authentication|
|ftp_security|integer|false|none|Set to `1` to require TLS for both data and control connection. This setting is useful to allow both encrypted and plain text FTP sessions globally and require encrypted sessions on a per-user basis. The requirement is enforced after the authentication, so it holds for accounts resolved during the login as well; cleartext sessions are closed before the password is sent when the account can be resolved beforehand. It has no effect if TLS is already required for all users in the configuration file.|
|is_anonymous|boolean|false|none|If enabled the user can login with any password or no password at all. Anonymous users are supported for FTP and WebDAV protocols and permissions will be automatically set to "list" and "download" (read only)|
|default_shares_expiration|integer|false|none|Defines the default expiration for newly created shares as number of days. 0 means no expiration|
|max_shares_expiration|integer|false|none|Defines the maximum allowed expiration, as a number of days, when a user creates or updates a share. 0 means no expiration|
|password_expiration|integer|false|none|The password expires after the defined number of days. 0 means no expiration|
|password_strength|integer|false|none|Defines the minimum password strength. 0 means disabled, any password will be accepted. Values in the 50-70 range are suggested for common use cases|
|access_time|[[TimePeriod](#schematimeperiod)]|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|denied_login_methods|publickey|
|denied_login_methods|password|
|denied_login_methods|password-over-SSH|
|denied_login_methods|keyboard-interactive|
|denied_login_methods|publickey+password|
|denied_login_methods|publickey+keyboard-interactive|
|denied_login_methods|TLSCertificate|
|denied_login_methods|TLSCertificate+password|
|denied_protocols|SSH|
|denied_protocols|FTP|
|denied_protocols|DAV|
|denied_protocols|HTTP|
|web_client|publickey-change-disabled|
|web_client|tls-cert-change-disabled|
|web_client|write-disabled|
|web_client|mfa-disabled|
|web_client|password-change-disabled|
|web_client|api-key-auth-change-disabled|
|web_client|info-change-disabled|
|web_client|shares-disabled|
|web_client|password-reset-disabled|
|web_client|shares-without-password-disabled|
|user_type|""|
|user_type|LDAPUser|
|user_type|OSUser|
|two_factor_protocols|SSH|
|two_factor_protocols|FTP|
|two_factor_protocols|HTTP|
|ftp_security|0|
|ftp_security|1|

<h2 id="tocS_UserFilters">UserFilters</h2>
<!-- backwards compatibility -->
<a id="schemauserfilters"></a>
<a id="schema_UserFilters"></a>
<a id="tocSuserfilters"></a>
<a id="tocsuserfilters"></a>

```json
{
  "allowed_ip": [
    "192.0.2.0/24",
    "2001:db8::/32"
  ],
  "denied_ip": [
    "172.16.0.0/16"
  ],
  "denied_login_methods": [
    "publickey"
  ],
  "denied_protocols": [
    "SSH"
  ],
  "file_patterns": [
    {
      "path": "string",
      "allowed_patterns": [
        "*.jpg",
        "a*b?.png"
      ],
      "denied_patterns": [
        "*.zip"
      ],
      "deny_policy": 0
    }
  ],
  "max_upload_file_size": 0,
  "tls_username": "string",
  "hooks": {
    "external_auth_disabled": false,
    "pre_login_disabled": false,
    "check_password_disabled": false
  },
  "disable_fs_checks": false,
  "web_client": [
    "publickey-change-disabled"
  ],
  "allow_api_key_auth": true,
  "user_type": "",
  "bandwidth_limits": [
    {
      "sources": [
        "string"
      ],
      "upload_bandwidth": 0,
      "download_bandwidth": 0
    }
  ],
  "external_auth_cache_time": 0,
  "start_directory": "string",
  "two_factor_protocols": [
    "SSH"
  ],
  "ftp_security": 0,
  "is_anonymous": true,
  "default_shares_expiration": 0,
  "max_shares_expiration": 0,
  "password_expiration": 0,
  "password_strength": 0,
  "access_time": [
    {
      "day_of_week": 0,
      "from": "string",
      "to": "string"
    }
  ],
  "require_password_change": true,
  "totp_config": {
    "enabled": true,
    "config_name": "string",
    "secret": {
      "status": "Plain",
      "payload": "string",
      "key": "string",
      "additional_data": "string",
      "mode": 0
    },
    "protocols": [
      "SSH"
    ]
  },
  "recovery_codes": [
    {
      "secret": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "used": true
    }
  ],
  "tls_certs": [
    "string"
  ],
  "additional_emails": [
    "user@example.com"
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|allowed_ip|[string]|false|none|only clients connecting from these IP/Mask are allowed. IP/Mask must be in CIDR notation as defined in RFC 4632 and RFC 4291, for example "192.0.2.0/24" or "2001:db8::/32"|
|denied_ip|[string]|false|none|clients connecting from these IP/Mask are not allowed. Denied rules are evaluated before allowed ones|
|denied_login_methods|[[LoginMethods](#schemaloginmethods)]|false|none|if null or empty any available login method is allowed|
|denied_protocols|[[SupportedProtocols](#schemasupportedprotocols)]|false|none|if null or empty any available protocol is allowed|
|file_patterns|[[PatternsFilter](#schemapatternsfilter)]|false|none|filters based on shell like file patterns. These restrictions do not apply to files listing for performance reasons, so a denied file cannot be downloaded/overwritten/renamed but it will still be in the list of files. Please note that these restrictions can be easily bypassed|
|max_upload_file_size|integer(int64)|false|none|maximum allowed size, as bytes, for a single file upload. The upload will be aborted if/when the size of the file being sent exceeds this limit. 0 means unlimited|
|tls_username|string|false|none|defines the TLS certificate field to use as username. For FTP clients it must match the name provided using the "USER" command. For WebDAV, if no username is provided, the CN will be used as username. For WebDAV clients it must match the implicit or provided username. Ignored if mutual TLS is disabled. Currently the only supported value is `CommonName`|
|hooks|[HooksFilter](#schemahooksfilter)|false|none|User specific hook overrides|
|disable_fs_checks|boolean|false|none|Disable checks for existence and automatic creation of home directory and virtual folders. SFTPGo requires that the user's home directory, virtual folder root, and intermediate paths to virtual folders exist to work properly. If you already know that the required directories exist, disabling these checks will speed up login. You could, for example, disable these checks after the first login|
|web_client|[[WebClientOptions](#schemawebclientoptions)]|false|none|WebClient/user REST API related configuration options|
|allow_api_key_auth|boolean|false|none|API key authentication allows to impersonate this user with an API key|
|user_type|[UserType](#schemausertype)|false|none|This is an hint for authentication plugins. It is ignored when using SFTPGo internal authentication|
|bandwidth_limits|[[BandwidthLimit](#schemabandwidthlimit)]|false|none|none|
|external_auth_cache_time|integer|false|none|Defines the cache time, in seconds, for users authenticated using an external auth hook. 0 means no cache|
|start_directory|string|false|none|Specifies an alternate starting directory. If not set, the default is "/". This option is supported for SFTP/SCP, FTP and HTTP (WebClient/REST API) protocols. Relative paths will use this directory as base.|
|two_factor_protocols|[[MFAProtocols](#schemamfaprotocols)]|false|none|Defines protocols that require two factor authentication|
|ftp_security|integer|false|none|Set to `1` to require TLS for both data and control connection. This setting is useful to allow both encrypted and plain text FTP sessions globally and require encrypted sessions on a per-user basis. The requirement is enforced after the authentication, so it holds for accounts resolved during the login as well; cleartext sessions are closed before the password is sent when the account can be resolved beforehand. It has no effect if TLS is already required for all users in the configuration file.|
|is_anonymous|boolean|false|none|If enabled the user can login with any password or no password at all. Anonymous users are supported for FTP and WebDAV protocols and permissions will be automatically set to "list" and "download" (read only)|
|default_shares_expiration|integer|false|none|Defines the default expiration for newly created shares as number of days. 0 means no expiration|
|max_shares_expiration|integer|false|none|Defines the maximum allowed expiration, as a number of days, when a user creates or updates a share. 0 means no expiration|
|password_expiration|integer|false|none|The password expires after the defined number of days. 0 means no expiration|
|password_strength|integer|false|none|Defines the minimum password strength. 0 means disabled, any password will be accepted. Values in the 50-70 range are suggested for common use cases|
|access_time|[[TimePeriod](#schematimeperiod)]|false|none|none|
|require_password_change|boolean|false|none|User must change password from WebClient/REST API at next login|
|totp_config|[UserTOTPConfig](#schemausertotpconfig)|false|none|none|
|recovery_codes|[[RecoveryCode](#schemarecoverycode)]|false|none|none|
|tls_certs|[string]|false|none|none|
|additional_emails|[string(email)]|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|denied_login_methods|publickey|
|denied_login_methods|password|
|denied_login_methods|password-over-SSH|
|denied_login_methods|keyboard-interactive|
|denied_login_methods|publickey+password|
|denied_login_methods|publickey+keyboard-interactive|
|denied_login_methods|TLSCertificate|
|denied_login_methods|TLSCertificate+password|
|denied_protocols|SSH|
|denied_protocols|FTP|
|denied_protocols|DAV|
|denied_protocols|HTTP|
|web_client|publickey-change-disabled|
|web_client|tls-cert-change-disabled|
|web_client|write-disabled|
|web_client|mfa-disabled|
|web_client|password-change-disabled|
|web_client|api-key-auth-change-disabled|
|web_client|info-change-disabled|
|web_client|shares-disabled|
|web_client|password-reset-disabled|
|web_client|shares-without-password-disabled|
|user_type|""|
|user_type|LDAPUser|
|user_type|OSUser|
|two_factor_protocols|SSH|
|two_factor_protocols|FTP|
|two_factor_protocols|HTTP|
|ftp_security|0|
|ftp_security|1|

<h2 id="tocS_Secret">Secret</h2>
<!-- backwards compatibility -->
<a id="schemasecret"></a>
<a id="schema_Secret"></a>
<a id="tocSsecret"></a>
<a id="tocssecret"></a>

```json
{
  "status": "Plain",
  "payload": "string",
  "key": "string",
  "additional_data": "string",
  "mode": 0
}
```

The secret is encrypted before saving, so to set a new secret you must provide a payload and set the status to "Plain". The encryption key and additional data will be generated automatically. If you set the status to "Redacted" the existing secret will be preserved

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|status|string|false|none|Set to "Plain" to add or update an existing secret, set to "Redacted" to preserve the existing value|
|payload|string|false|none|none|
|key|string|false|none|none|
|additional_data|string|false|none|none|
|mode|integer|false|none|1 means encrypted using a master key|

#### Enumerated Values

|Property|Value|
|---|---|
|status|Plain|
|status|AES-256-GCM|
|status|Secretbox|
|status|GCP|
|status|AWS|
|status|VaultTransit|
|status|AzureKeyVault|
|status|Redacted|

<h2 id="tocS_S3Config">S3Config</h2>
<!-- backwards compatibility -->
<a id="schemas3config"></a>
<a id="schema_S3Config"></a>
<a id="tocSs3config"></a>
<a id="tocss3config"></a>

```json
{
  "bucket": "string",
  "region": "string",
  "access_key": "string",
  "access_secret": {
    "status": "Plain",
    "payload": "string",
    "key": "string",
    "additional_data": "string",
    "mode": 0
  },
  "sse_customer_key": {
    "status": "Plain",
    "payload": "string",
    "key": "string",
    "additional_data": "string",
    "mode": 0
  },
  "role_arn": "string",
  "session_token": "string",
  "endpoint": "string",
  "storage_class": "string",
  "acl": "string",
  "upload_part_size": 0,
  "upload_concurrency": 0,
  "upload_part_max_time": 0,
  "download_part_size": 0,
  "download_concurrency": 0,
  "download_part_max_time": 0,
  "force_path_style": true,
  "key_prefix": "folder/subfolder/"
}
```

S3 Compatible Object Storage configuration details

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|bucket|string|false|none|none|
|region|string|false|none|none|
|access_key|string|false|none|none|
|access_secret|[Secret](#schemasecret)|false|none|The secret is encrypted before saving, so to set a new secret you must provide a payload and set the status to "Plain". The encryption key and additional data will be generated automatically. If you set the status to "Redacted" the existing secret will be preserved|
|sse_customer_key|object|false|none|Customer-provided key for S3 server-side encryption (SSE-C). This is encryption key material, not a memorable password: it must be high-entropy and random, for example a base64-encoded random value. When submitted in plain text it must pass a configurable minimum-entropy check (the "common.secret_min_entropy" setting); this is a heuristic estimate used to reject weak secrets, not a measure of cryptographic strength, so always supply key material generated by a CSPRNG. Keep a safe backup: if this key is lost, objects encrypted with it cannot be decrypted, by SFTPGo or by AWS.|
|role_arn|string|false|none|Optional IAM Role ARN to assume|
|session_token|string|false|none|Optional Session token that is a part of temporary security credentials provisioned by AWS STS|
|endpoint|string|false|none|optional endpoint|
|storage_class|string|false|none|none|
|acl|string|false|none|The canned ACL to apply to uploaded objects. Leave empty to use the default ACL. For more information and available ACLs, see here: https://docs.aws.amazon.com/AmazonS3/latest/userguide/acl-overview.html#canned-acl|
|upload_part_size|integer|false|none|the buffer size (in MB) to use for multipart uploads. The minimum allowed part size is 5MB, and if this value is set to zero, the default value (5MB) for the AWS SDK will be used. The minimum allowed value is 5.|
|upload_concurrency|integer|false|none|the number of parts to upload in parallel. If this value is set to zero, the default value (5) will be used|
|upload_part_max_time|integer|false|none|the maximum time allowed, in seconds, to upload a single chunk (the chunk size is defined via "upload_part_size"). 0 means no timeout|
|download_part_size|integer|false|none|the buffer size (in MB) to use for multipart downloads. The minimum allowed part size is 5MB, and if this value is set to zero, the default value (5MB) for the AWS SDK will be used. The minimum allowed value is 5. Ignored for partial downloads|
|download_concurrency|integer|false|none|the number of parts to download in parallel. If this value is set to zero, the default value (5) will be used. Ignored for partial downloads|
|download_part_max_time|integer|false|none|the maximum time allowed, in seconds, to download a single chunk (the chunk size is defined via "download_part_size"). 0 means no timeout. Ignored for partial downloads.|
|force_path_style|boolean|false|none|Set this to "true" to force the request to use path-style addressing, i.e., "http://s3.amazonaws.com/BUCKET/KEY". By default, the S3 client will use virtual hosted bucket addressing when possible ("http://BUCKET.s3.amazonaws.com/KEY")|
|key_prefix|string|false|none|key_prefix is similar to a chroot directory for a local filesystem. If specified the user will only see contents that starts with this prefix and so you can restrict access to a specific virtual folder. The prefix is normalized on save: a leading "/" is removed and a trailing "/" is added; a non-empty value that resolves to the storage root is rejected. If empty the whole bucket contents will be available|

<h2 id="tocS_GCSConfig">GCSConfig</h2>
<!-- backwards compatibility -->
<a id="schemagcsconfig"></a>
<a id="schema_GCSConfig"></a>
<a id="tocSgcsconfig"></a>
<a id="tocsgcsconfig"></a>

```json
{
  "bucket": "string",
  "credentials": {
    "status": "Plain",
    "payload": "string",
    "key": "string",
    "additional_data": "string",
    "mode": 0
  },
  "automatic_credentials": 0,
  "storage_class": "string",
  "acl": "string",
  "key_prefix": "folder/subfolder/",
  "upload_part_size": 0,
  "upload_part_max_time": 0
}
```

Google Cloud Storage configuration details. The "credentials" field must be populated only when adding/updating a user. It will be always omitted, since there are sensitive data, when you search/get users

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|bucket|string|false|none|none|
|credentials|[Secret](#schemasecret)|false|none|The secret is encrypted before saving, so to set a new secret you must provide a payload and set the status to "Plain". The encryption key and additional data will be generated automatically. If you set the status to "Redacted" the existing secret will be preserved|
|automatic_credentials|integer|false|none|Automatic credentials:<br>  * `0` - disabled, explicit credentials, using a JSON credentials file, must be provided. This is the default value if the field is null<br>  * `1` - enabled, we try to use the Application Default Credentials (ADC) strategy to find your application's credentials<br>|
|storage_class|string|false|none|none|
|acl|string|false|none|The ACL to apply to uploaded objects. Leave empty to use the default ACL. For more information and available ACLs, refer to the JSON API here: https://cloud.google.com/storage/docs/access-control/lists#predefined-acl|
|key_prefix|string|false|none|key_prefix is similar to a chroot directory for a local filesystem. If specified the user will only see contents that starts with this prefix and so you can restrict access to a specific virtual folder. The prefix is normalized on save: a leading "/" is removed and a trailing "/" is added; a non-empty value that resolves to the storage root is rejected. If empty the whole bucket contents will be available|
|upload_part_size|integer|false|none|The buffer size (in MB) to use for multipart uploads. The default value is 16MB. 0 means use the default|
|upload_part_max_time|integer|false|none|The maximum time allowed, in seconds, to upload a single chunk. The default value is 32. 0 means use the default|

#### Enumerated Values

|Property|Value|
|---|---|
|automatic_credentials|0|
|automatic_credentials|1|

<h2 id="tocS_AzureBlobFsConfig">AzureBlobFsConfig</h2>
<!-- backwards compatibility -->
<a id="schemaazureblobfsconfig"></a>
<a id="schema_AzureBlobFsConfig"></a>
<a id="tocSazureblobfsconfig"></a>
<a id="tocsazureblobfsconfig"></a>

```json
{
  "container": "string",
  "account_name": "string",
  "account_key": {
    "status": "Plain",
    "payload": "string",
    "key": "string",
    "additional_data": "string",
    "mode": 0
  },
  "sas_url": {
    "status": "Plain",
    "payload": "string",
    "key": "string",
    "additional_data": "string",
    "mode": 0
  },
  "endpoint": "string",
  "upload_part_size": 0,
  "upload_concurrency": 0,
  "download_part_size": 0,
  "download_concurrency": 0,
  "access_tier": "",
  "key_prefix": "folder/subfolder/",
  "use_emulator": true
}
```

Azure Blob Storage configuration details

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|container|string|false|none|none|
|account_name|string|false|none|Storage Account Name, leave blank to use SAS URL|
|account_key|[Secret](#schemasecret)|false|none|The secret is encrypted before saving, so to set a new secret you must provide a payload and set the status to "Plain". The encryption key and additional data will be generated automatically. If you set the status to "Redacted" the existing secret will be preserved|
|sas_url|[Secret](#schemasecret)|false|none|The secret is encrypted before saving, so to set a new secret you must provide a payload and set the status to "Plain". The encryption key and additional data will be generated automatically. If you set the status to "Redacted" the existing secret will be preserved|
|endpoint|string|false|none|optional endpoint. Default is "blob.core.windows.net". If you use the emulator the endpoint must include the protocol, for example "http://127.0.0.1:10000"|
|upload_part_size|integer|false|none|the buffer size (in MB) to use for multipart uploads. If this value is set to zero, the default value (5MB) will be used.|
|upload_concurrency|integer|false|none|the number of parts to upload in parallel. If this value is set to zero, the default value (5) will be used|
|download_part_size|integer|false|none|the buffer size (in MB) to use for multipart downloads. If this value is set to zero, the default value (5MB) will be used.|
|download_concurrency|integer|false|none|the number of parts to download in parallel. If this value is set to zero, the default value (5) will be used|
|access_tier|string|false|none|none|
|key_prefix|string|false|none|key_prefix is similar to a chroot directory for a local filesystem. If specified the user will only see contents that starts with this prefix and so you can restrict access to a specific virtual folder. The prefix is normalized on save: a leading "/" is removed and a trailing "/" is added; a non-empty value that resolves to the storage root is rejected. If empty the whole container contents will be available|
|use_emulator|boolean|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|access_tier|""|
|access_tier|Archive|
|access_tier|Hot|
|access_tier|Cool|

<h2 id="tocS_OSFsConfig">OSFsConfig</h2>
<!-- backwards compatibility -->
<a id="schemaosfsconfig"></a>
<a id="schema_OSFsConfig"></a>
<a id="tocSosfsconfig"></a>
<a id="tocsosfsconfig"></a>

```json
{
  "read_buffer_size": 0,
  "write_buffer_size": 0
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|read_buffer_size|integer|false|none|The read buffer size, as MB, to use for downloads. 0 means no buffering, that's fine in most use cases.|
|write_buffer_size|integer|false|none|The write buffer size, as MB, to use for uploads. 0 means no buffering, that's fine in most use cases.|

<h2 id="tocS_CryptFsConfig">CryptFsConfig</h2>
<!-- backwards compatibility -->
<a id="schemacryptfsconfig"></a>
<a id="schema_CryptFsConfig"></a>
<a id="tocScryptfsconfig"></a>
<a id="tocscryptfsconfig"></a>

```json
{
  "passphrase": {
    "status": "Plain",
    "payload": "string",
    "key": "string",
    "additional_data": "string",
    "mode": 0
  },
  "read_buffer_size": 0,
  "write_buffer_size": 0
}
```

Crypt filesystem configuration details

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|passphrase|object|false|none|Master passphrase used to derive the per-file encryption keys. This is encryption key material, not a memorable password: it must be high-entropy and random, for example a base64-encoded random value, since the confidentiality of the stored data depends on its strength. When submitted in plain text it must pass a configurable minimum-entropy check (the "common.secret_min_entropy" setting); this is a heuristic estimate used to reject weak secrets, not a measure of cryptographic strength, so always supply key material generated by a CSPRNG. Store it safely and back it up: if it is lost, the encrypted files are permanently unrecoverable.|
|read_buffer_size|integer|false|none|The read buffer size, as MB, to use for downloads. 0 means no buffering, that's fine in most use cases.|
|write_buffer_size|integer|false|none|The write buffer size, as MB, to use for uploads. 0 means no buffering, that's fine in most use cases.|

<h2 id="tocS_SFTPFsConfig">SFTPFsConfig</h2>
<!-- backwards compatibility -->
<a id="schemasftpfsconfig"></a>
<a id="schema_SFTPFsConfig"></a>
<a id="tocSsftpfsconfig"></a>
<a id="tocssftpfsconfig"></a>

```json
{
  "endpoint": "string",
  "username": "string",
  "password": {
    "status": "Plain",
    "payload": "string",
    "key": "string",
    "additional_data": "string",
    "mode": 0
  },
  "private_key": {
    "status": "Plain",
    "payload": "string",
    "key": "string",
    "additional_data": "string",
    "mode": 0
  },
  "key_passphrase": {
    "status": "Plain",
    "payload": "string",
    "key": "string",
    "additional_data": "string",
    "mode": 0
  },
  "fingerprints": [
    "string"
  ],
  "prefix": "string",
  "disable_concurrent_reads": true,
  "buffer_size": 2,
  "equality_check_mode": 0
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|endpoint|string|false|none|remote SFTP endpoint as host:port|
|username|string|false|none|you can specify a password or private key or both. In the latter case the private key will be tried first.|
|password|[Secret](#schemasecret)|false|none|The secret is encrypted before saving, so to set a new secret you must provide a payload and set the status to "Plain". The encryption key and additional data will be generated automatically. If you set the status to "Redacted" the existing secret will be preserved|
|private_key|[Secret](#schemasecret)|false|none|The secret is encrypted before saving, so to set a new secret you must provide a payload and set the status to "Plain". The encryption key and additional data will be generated automatically. If you set the status to "Redacted" the existing secret will be preserved|
|key_passphrase|[Secret](#schemasecret)|false|none|The secret is encrypted before saving, so to set a new secret you must provide a payload and set the status to "Plain". The encryption key and additional data will be generated automatically. If you set the status to "Redacted" the existing secret will be preserved|
|fingerprints|[string]|false|none|SHA256 fingerprints to use for host key verification. If you don't provide any fingerprint the remote host key will not be verified, this is a security risk|
|prefix|string|false|none|Specifying a prefix you can restrict all operations to a given path within the remote SFTP server.|
|disable_concurrent_reads|boolean|false|none|Concurrent reads are safe to use and disabling them will degrade performance. Some servers automatically delete files once they are downloaded. Using concurrent reads is problematic with such servers.|
|buffer_size|integer|false|none|The size of the buffer (in MB) to use for transfers. By enabling buffering, the reads and writes, from/to the remote SFTP server, are split in multiple concurrent requests and this allows data to be transferred at a faster rate, over high latency networks, by overlapping round-trip times. With buffering enabled, resuming uploads is not supported and a file cannot be opened for both reading and writing at the same time. 0 means disabled.|
|equality_check_mode|integer|false|none|Defines how to check if this config points to the same server as another config. If different configs point to the same server the renaming between the fs configs is allowed:<br> * `0` username and endpoint must match. This is the default<br> * `1` only the endpoint must match<br>|

#### Enumerated Values

|Property|Value|
|---|---|
|equality_check_mode|0|
|equality_check_mode|1|

<h2 id="tocS_HTTPFsConfig">HTTPFsConfig</h2>
<!-- backwards compatibility -->
<a id="schemahttpfsconfig"></a>
<a id="schema_HTTPFsConfig"></a>
<a id="tocShttpfsconfig"></a>
<a id="tocshttpfsconfig"></a>

```json
{
  "endpoint": "string",
  "username": "string",
  "password": {
    "status": "Plain",
    "payload": "string",
    "key": "string",
    "additional_data": "string",
    "mode": 0
  },
  "api_key": {
    "status": "Plain",
    "payload": "string",
    "key": "string",
    "additional_data": "string",
    "mode": 0
  },
  "skip_tls_verify": true,
  "equality_check_mode": 0
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|endpoint|string|false|none|HTTP/S endpoint URL. SFTPGo will use this URL as base, for example for the `stat` API, SFTPGo will add `/stat/{name}`|
|username|string|false|none|none|
|password|[Secret](#schemasecret)|false|none|The secret is encrypted before saving, so to set a new secret you must provide a payload and set the status to "Plain". The encryption key and additional data will be generated automatically. If you set the status to "Redacted" the existing secret will be preserved|
|api_key|[Secret](#schemasecret)|false|none|The secret is encrypted before saving, so to set a new secret you must provide a payload and set the status to "Plain". The encryption key and additional data will be generated automatically. If you set the status to "Redacted" the existing secret will be preserved|
|skip_tls_verify|boolean|false|none|none|
|equality_check_mode|integer|false|none|Defines how to check if this config points to the same server as another config. If different configs point to the same server the renaming between the fs configs is allowed:<br> * `0` username, API key and endpoint must match. This is the default<br> * `1` only the endpoint must match<br>|

#### Enumerated Values

|Property|Value|
|---|---|
|equality_check_mode|0|
|equality_check_mode|1|

<h2 id="tocS_FilesystemConfig">FilesystemConfig</h2>
<!-- backwards compatibility -->
<a id="schemafilesystemconfig"></a>
<a id="schema_FilesystemConfig"></a>
<a id="tocSfilesystemconfig"></a>
<a id="tocsfilesystemconfig"></a>

```json
{
  "provider": 0,
  "osconfig": {
    "read_buffer_size": 0,
    "write_buffer_size": 0
  },
  "s3config": {
    "bucket": "string",
    "region": "string",
    "access_key": "string",
    "access_secret": {
      "status": "Plain",
      "payload": "string",
      "key": "string",
      "additional_data": "string",
      "mode": 0
    },
    "sse_customer_key": {
      "status": "Plain",
      "payload": "string",
      "key": "string",
      "additional_data": "string",
      "mode": 0
    },
    "role_arn": "string",
    "session_token": "string",
    "endpoint": "string",
    "storage_class": "string",
    "acl": "string",
    "upload_part_size": 0,
    "upload_concurrency": 0,
    "upload_part_max_time": 0,
    "download_part_size": 0,
    "download_concurrency": 0,
    "download_part_max_time": 0,
    "force_path_style": true,
    "key_prefix": "folder/subfolder/"
  },
  "gcsconfig": {
    "bucket": "string",
    "credentials": {
      "status": "Plain",
      "payload": "string",
      "key": "string",
      "additional_data": "string",
      "mode": 0
    },
    "automatic_credentials": 0,
    "storage_class": "string",
    "acl": "string",
    "key_prefix": "folder/subfolder/",
    "upload_part_size": 0,
    "upload_part_max_time": 0
  },
  "azblobconfig": {
    "container": "string",
    "account_name": "string",
    "account_key": {
      "status": "Plain",
      "payload": "string",
      "key": "string",
      "additional_data": "string",
      "mode": 0
    },
    "sas_url": {
      "status": "Plain",
      "payload": "string",
      "key": "string",
      "additional_data": "string",
      "mode": 0
    },
    "endpoint": "string",
    "upload_part_size": 0,
    "upload_concurrency": 0,
    "download_part_size": 0,
    "download_concurrency": 0,
    "access_tier": "",
    "key_prefix": "folder/subfolder/",
    "use_emulator": true
  },
  "cryptconfig": {
    "passphrase": {
      "status": "Plain",
      "payload": "string",
      "key": "string",
      "additional_data": "string",
      "mode": 0
    },
    "read_buffer_size": 0,
    "write_buffer_size": 0
  },
  "sftpconfig": {
    "endpoint": "string",
    "username": "string",
    "password": {
      "status": "Plain",
      "payload": "string",
      "key": "string",
      "additional_data": "string",
      "mode": 0
    },
    "private_key": {
      "status": "Plain",
      "payload": "string",
      "key": "string",
      "additional_data": "string",
      "mode": 0
    },
    "key_passphrase": {
      "status": "Plain",
      "payload": "string",
      "key": "string",
      "additional_data": "string",
      "mode": 0
    },
    "fingerprints": [
      "string"
    ],
    "prefix": "string",
    "disable_concurrent_reads": true,
    "buffer_size": 2,
    "equality_check_mode": 0
  },
  "httpconfig": {
    "endpoint": "string",
    "username": "string",
    "password": {
      "status": "Plain",
      "payload": "string",
      "key": "string",
      "additional_data": "string",
      "mode": 0
    },
    "api_key": {
      "status": "Plain",
      "payload": "string",
      "key": "string",
      "additional_data": "string",
      "mode": 0
    },
    "skip_tls_verify": true,
    "equality_check_mode": 0
  }
}
```

Storage filesystem details

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|provider|[FsProviders](#schemafsproviders)|false|none|Filesystem providers:<br>  * `0` - Local filesystem<br>  * `1` - S3 Compatible Object Storage<br>  * `2` - Google Cloud Storage<br>  * `3` - Azure Blob Storage<br>  * `4` - Local filesystem encrypted<br>  * `5` - SFTP<br>  * `6` - HTTP filesystem<br>|
|osconfig|[OSFsConfig](#schemaosfsconfig)|false|none|none|
|s3config|[S3Config](#schemas3config)|false|none|S3 Compatible Object Storage configuration details|
|gcsconfig|[GCSConfig](#schemagcsconfig)|false|none|Google Cloud Storage configuration details. The "credentials" field must be populated only when adding/updating a user. It will be always omitted, since there are sensitive data, when you search/get users|
|azblobconfig|[AzureBlobFsConfig](#schemaazureblobfsconfig)|false|none|Azure Blob Storage configuration details|
|cryptconfig|[CryptFsConfig](#schemacryptfsconfig)|false|none|Crypt filesystem configuration details|
|sftpconfig|[SFTPFsConfig](#schemasftpfsconfig)|false|none|none|
|httpconfig|[HTTPFsConfig](#schemahttpfsconfig)|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|provider|0|
|provider|1|
|provider|2|
|provider|3|
|provider|4|
|provider|5|
|provider|6|

<h2 id="tocS_BaseVirtualFolder">BaseVirtualFolder</h2>
<!-- backwards compatibility -->
<a id="schemabasevirtualfolder"></a>
<a id="schema_BaseVirtualFolder"></a>
<a id="tocSbasevirtualfolder"></a>
<a id="tocsbasevirtualfolder"></a>

```json
{
  "id": 1,
  "name": "string",
  "mapped_path": "string",
  "description": "string",
  "used_quota_size": 0,
  "used_quota_files": 0,
  "last_quota_update": 0,
  "users": [
    "string"
  ],
  "filesystem": {
    "provider": 0,
    "osconfig": {
      "read_buffer_size": 0,
      "write_buffer_size": 0
    },
    "s3config": {
      "bucket": "string",
      "region": "string",
      "access_key": "string",
      "access_secret": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "sse_customer_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "role_arn": "string",
      "session_token": "string",
      "endpoint": "string",
      "storage_class": "string",
      "acl": "string",
      "upload_part_size": 0,
      "upload_concurrency": 0,
      "upload_part_max_time": 0,
      "download_part_size": 0,
      "download_concurrency": 0,
      "download_part_max_time": 0,
      "force_path_style": true,
      "key_prefix": "folder/subfolder/"
    },
    "gcsconfig": {
      "bucket": "string",
      "credentials": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "automatic_credentials": 0,
      "storage_class": "string",
      "acl": "string",
      "key_prefix": "folder/subfolder/",
      "upload_part_size": 0,
      "upload_part_max_time": 0
    },
    "azblobconfig": {
      "container": "string",
      "account_name": "string",
      "account_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "sas_url": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "endpoint": "string",
      "upload_part_size": 0,
      "upload_concurrency": 0,
      "download_part_size": 0,
      "download_concurrency": 0,
      "access_tier": "",
      "key_prefix": "folder/subfolder/",
      "use_emulator": true
    },
    "cryptconfig": {
      "passphrase": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "read_buffer_size": 0,
      "write_buffer_size": 0
    },
    "sftpconfig": {
      "endpoint": "string",
      "username": "string",
      "password": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "private_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "key_passphrase": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "fingerprints": [
        "string"
      ],
      "prefix": "string",
      "disable_concurrent_reads": true,
      "buffer_size": 2,
      "equality_check_mode": 0
    },
    "httpconfig": {
      "endpoint": "string",
      "username": "string",
      "password": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "api_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "skip_tls_verify": true,
      "equality_check_mode": 0
    }
  }
}
```

Defines the filesystem for the virtual folder and the used quota limits. The same folder can be shared among multiple users and each user can have different quota limits or a different virtual path.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|integer(int32)|false|none|none|
|name|string|false|none|unique name for this virtual folder|
|mapped_path|string|false|none|absolute filesystem path to use as virtual folder|
|description|string|false|none|optional description|
|used_quota_size|integer(int64)|false|none|none|
|used_quota_files|integer(int32)|false|none|none|
|last_quota_update|integer(int64)|false|none|Last quota update as unix timestamp in milliseconds|
|users|[string]|false|none|list of usernames associated with this virtual folder|
|filesystem|[FilesystemConfig](#schemafilesystemconfig)|false|none|Storage filesystem details|

<h2 id="tocS_VirtualFolder">VirtualFolder</h2>
<!-- backwards compatibility -->
<a id="schemavirtualfolder"></a>
<a id="schema_VirtualFolder"></a>
<a id="tocSvirtualfolder"></a>
<a id="tocsvirtualfolder"></a>

```json
{
  "id": 1,
  "name": "string",
  "mapped_path": "string",
  "description": "string",
  "used_quota_size": 0,
  "used_quota_files": 0,
  "last_quota_update": 0,
  "users": [
    "string"
  ],
  "filesystem": {
    "provider": 0,
    "osconfig": {
      "read_buffer_size": 0,
      "write_buffer_size": 0
    },
    "s3config": {
      "bucket": "string",
      "region": "string",
      "access_key": "string",
      "access_secret": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "sse_customer_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "role_arn": "string",
      "session_token": "string",
      "endpoint": "string",
      "storage_class": "string",
      "acl": "string",
      "upload_part_size": 0,
      "upload_concurrency": 0,
      "upload_part_max_time": 0,
      "download_part_size": 0,
      "download_concurrency": 0,
      "download_part_max_time": 0,
      "force_path_style": true,
      "key_prefix": "folder/subfolder/"
    },
    "gcsconfig": {
      "bucket": "string",
      "credentials": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "automatic_credentials": 0,
      "storage_class": "string",
      "acl": "string",
      "key_prefix": "folder/subfolder/",
      "upload_part_size": 0,
      "upload_part_max_time": 0
    },
    "azblobconfig": {
      "container": "string",
      "account_name": "string",
      "account_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "sas_url": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "endpoint": "string",
      "upload_part_size": 0,
      "upload_concurrency": 0,
      "download_part_size": 0,
      "download_concurrency": 0,
      "access_tier": "",
      "key_prefix": "folder/subfolder/",
      "use_emulator": true
    },
    "cryptconfig": {
      "passphrase": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "read_buffer_size": 0,
      "write_buffer_size": 0
    },
    "sftpconfig": {
      "endpoint": "string",
      "username": "string",
      "password": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "private_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "key_passphrase": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "fingerprints": [
        "string"
      ],
      "prefix": "string",
      "disable_concurrent_reads": true,
      "buffer_size": 2,
      "equality_check_mode": 0
    },
    "httpconfig": {
      "endpoint": "string",
      "username": "string",
      "password": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "api_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "skip_tls_verify": true,
      "equality_check_mode": 0
    }
  },
  "virtual_path": "string",
  "quota_size": 0,
  "quota_files": 0,
  "subpath": "string"
}
```

A virtual folder is a mapping between a SFTPGo virtual path and a filesystem path outside the user home directory. The specified paths must be absolute and the virtual path cannot be "/", it must be a sub directory. The parent directory for the specified virtual path must exist. SFTPGo will try to automatically create any missing parent directory for the configured virtual folders at user login.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|integer(int32)|false|none|none|
|name|string|false|none|unique name for this virtual folder|
|mapped_path|string|false|none|absolute filesystem path to use as virtual folder|
|description|string|false|none|optional description|
|used_quota_size|integer(int64)|false|none|none|
|used_quota_files|integer(int32)|false|none|none|
|last_quota_update|integer(int64)|false|none|Last quota update as unix timestamp in milliseconds|
|users|[string]|false|none|list of usernames associated with this virtual folder|
|filesystem|[FilesystemConfig](#schemafilesystemconfig)|false|none|Storage filesystem details|
|virtual_path|string|true|none|none|
|quota_size|integer(int64)|false|none|Quota as size in bytes. 0 means unlimited, -1 means included in user quota. Quota applies to the whole folder, so every mapping of the same folder uses the same limits. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed|
|quota_files|integer(int32)|false|none|Quota as number of files. 0 means unlimited, -1 means included in user quota. Quota applies to the whole folder, so every mapping of the same folder uses the same limits. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed|
|subpath|string|false|none|Re-roots the mapping: the mount at `virtual_path` serves the folder starting from this sub-path. Canonical POSIX path with a leading slash. Supported for local, encrypted, S3, GCS, Azure Blob and SFTP folders. On group mappings the `%username%` and `%role%` placeholders are supported.|

<h2 id="tocS_User">User</h2>
<!-- backwards compatibility -->
<a id="schemauser"></a>
<a id="schema_User"></a>
<a id="tocSuser"></a>
<a id="tocsuser"></a>

```json
{
  "id": 1,
  "status": 0,
  "username": "string",
  "email": "user@example.com",
  "description": "string",
  "expiration_date": 0,
  "password": "password",
  "public_keys": [
    "ecdsa-sha2-nistp256 AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABBBEUWwDwEWhTbF0MqAsp/oXK1HR2cElhM8oo1uVmL3ZeDKDiTm4ljMr92wfTgIGDqIoxmVqgYIkAOAhuykAVWBzc= user@host"
  ],
  "has_password": true,
  "home_dir": "string",
  "virtual_folders": [
    {
      "id": 1,
      "name": "string",
      "mapped_path": "string",
      "description": "string",
      "used_quota_size": 0,
      "used_quota_files": 0,
      "last_quota_update": 0,
      "users": [
        "string"
      ],
      "filesystem": {
        "provider": 0,
        "osconfig": {
          "read_buffer_size": 0,
          "write_buffer_size": 0
        },
        "s3config": {
          "bucket": "string",
          "region": "string",
          "access_key": "string",
          "access_secret": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "sse_customer_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "role_arn": "string",
          "session_token": "string",
          "endpoint": "string",
          "storage_class": "string",
          "acl": "string",
          "upload_part_size": 0,
          "upload_concurrency": 0,
          "upload_part_max_time": 0,
          "download_part_size": 0,
          "download_concurrency": 0,
          "download_part_max_time": 0,
          "force_path_style": true,
          "key_prefix": "folder/subfolder/"
        },
        "gcsconfig": {
          "bucket": "string",
          "credentials": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "automatic_credentials": 0,
          "storage_class": "string",
          "acl": "string",
          "key_prefix": "folder/subfolder/",
          "upload_part_size": 0,
          "upload_part_max_time": 0
        },
        "azblobconfig": {
          "container": "string",
          "account_name": "string",
          "account_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "sas_url": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "endpoint": "string",
          "upload_part_size": 0,
          "upload_concurrency": 0,
          "download_part_size": 0,
          "download_concurrency": 0,
          "access_tier": "",
          "key_prefix": "folder/subfolder/",
          "use_emulator": true
        },
        "cryptconfig": {
          "passphrase": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "read_buffer_size": 0,
          "write_buffer_size": 0
        },
        "sftpconfig": {
          "endpoint": "string",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "private_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "key_passphrase": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "fingerprints": [
            "string"
          ],
          "prefix": "string",
          "disable_concurrent_reads": true,
          "buffer_size": 2,
          "equality_check_mode": 0
        },
        "httpconfig": {
          "endpoint": "string",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "api_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "skip_tls_verify": true,
          "equality_check_mode": 0
        }
      },
      "virtual_path": "string",
      "quota_size": 0,
      "quota_files": 0,
      "subpath": "string"
    }
  ],
  "uid": 0,
  "gid": 0,
  "max_sessions": 0,
  "quota_size": 0,
  "quota_files": 0,
  "permissions": {
    "/": [
      "*"
    ],
    "/somedir": [
      "list",
      "download"
    ]
  },
  "used_quota_size": 0,
  "used_quota_files": 0,
  "last_quota_update": 0,
  "upload_bandwidth": 0,
  "download_bandwidth": 0,
  "upload_data_transfer": 0,
  "download_data_transfer": 0,
  "total_data_transfer": 0,
  "used_upload_data_transfer": 0,
  "used_download_data_transfer": 0,
  "created_at": 0,
  "updated_at": 0,
  "last_login": 0,
  "first_download": 0,
  "first_upload": 0,
  "last_password_change": 0,
  "filters": {
    "allowed_ip": [
      "192.0.2.0/24",
      "2001:db8::/32"
    ],
    "denied_ip": [
      "172.16.0.0/16"
    ],
    "denied_login_methods": [
      "publickey"
    ],
    "denied_protocols": [
      "SSH"
    ],
    "file_patterns": [
      {
        "path": "string",
        "allowed_patterns": [
          "*.jpg",
          "a*b?.png"
        ],
        "denied_patterns": [
          "*.zip"
        ],
        "deny_policy": 0
      }
    ],
    "max_upload_file_size": 0,
    "tls_username": "string",
    "hooks": {
      "external_auth_disabled": false,
      "pre_login_disabled": false,
      "check_password_disabled": false
    },
    "disable_fs_checks": false,
    "web_client": [
      "publickey-change-disabled"
    ],
    "allow_api_key_auth": true,
    "user_type": "",
    "bandwidth_limits": [
      {
        "sources": [
          "string"
        ],
        "upload_bandwidth": 0,
        "download_bandwidth": 0
      }
    ],
    "external_auth_cache_time": 0,
    "start_directory": "string",
    "two_factor_protocols": [
      "SSH"
    ],
    "ftp_security": 0,
    "is_anonymous": true,
    "default_shares_expiration": 0,
    "max_shares_expiration": 0,
    "password_expiration": 0,
    "password_strength": 0,
    "access_time": [
      {
        "day_of_week": 0,
        "from": "string",
        "to": "string"
      }
    ],
    "require_password_change": true,
    "totp_config": {
      "enabled": true,
      "config_name": "string",
      "secret": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "protocols": [
        "SSH"
      ]
    },
    "recovery_codes": [
      {
        "secret": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "used": true
      }
    ],
    "tls_certs": [
      "string"
    ],
    "additional_emails": [
      "user@example.com"
    ]
  },
  "filesystem": {
    "provider": 0,
    "osconfig": {
      "read_buffer_size": 0,
      "write_buffer_size": 0
    },
    "s3config": {
      "bucket": "string",
      "region": "string",
      "access_key": "string",
      "access_secret": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "sse_customer_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "role_arn": "string",
      "session_token": "string",
      "endpoint": "string",
      "storage_class": "string",
      "acl": "string",
      "upload_part_size": 0,
      "upload_concurrency": 0,
      "upload_part_max_time": 0,
      "download_part_size": 0,
      "download_concurrency": 0,
      "download_part_max_time": 0,
      "force_path_style": true,
      "key_prefix": "folder/subfolder/"
    },
    "gcsconfig": {
      "bucket": "string",
      "credentials": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "automatic_credentials": 0,
      "storage_class": "string",
      "acl": "string",
      "key_prefix": "folder/subfolder/",
      "upload_part_size": 0,
      "upload_part_max_time": 0
    },
    "azblobconfig": {
      "container": "string",
      "account_name": "string",
      "account_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "sas_url": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "endpoint": "string",
      "upload_part_size": 0,
      "upload_concurrency": 0,
      "download_part_size": 0,
      "download_concurrency": 0,
      "access_tier": "",
      "key_prefix": "folder/subfolder/",
      "use_emulator": true
    },
    "cryptconfig": {
      "passphrase": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "read_buffer_size": 0,
      "write_buffer_size": 0
    },
    "sftpconfig": {
      "endpoint": "string",
      "username": "string",
      "password": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "private_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "key_passphrase": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "fingerprints": [
        "string"
      ],
      "prefix": "string",
      "disable_concurrent_reads": true,
      "buffer_size": 2,
      "equality_check_mode": 0
    },
    "httpconfig": {
      "endpoint": "string",
      "username": "string",
      "password": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "api_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "skip_tls_verify": true,
      "equality_check_mode": 0
    }
  },
  "additional_info": "string",
  "groups": [
    {
      "name": "string",
      "type": 1
    }
  ],
  "oidc_custom_fields": {},
  "role": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|integer(int32)|false|none|none|
|status|integer|false|none|status:<br>  * `0` user is disabled, login is not allowed<br>  * `1` user is enabled<br>|
|username|string|false|none|username is unique|
|email|string(email)|false|none|none|
|description|string|false|none|optional description, for example the user full name|
|expiration_date|integer(int64)|false|none|expiration date as unix timestamp in milliseconds. An expired account cannot login. 0 means no expiration|
|password|string(password)|false|none|If the password has no known hashing algo prefix it will be stored, by default, using bcrypt, argon2id is supported too. You can send a password hashed as bcrypt ($2a$ prefix), argon2id, pbkdf2 or unix crypt and it will be stored as is. For security reasons this field is omitted when you search/get users|
|public_keys|[string]|false|none|Public keys in OpenSSH format.|
|has_password|boolean|false|none|Indicates whether the password is set|
|home_dir|string|false|none|path to the user home directory. The user cannot upload or download files outside this directory. SFTPGo tries to automatically create this folder if missing. Must be an absolute path|
|virtual_folders|[[VirtualFolder](#schemavirtualfolder)]|false|none|mapping between virtual SFTPGo paths and virtual folders|
|uid|integer(int32)|false|none|if you run SFTPGo as root user, the created files and directories will be assigned to this uid. 0 means no change, the owner will be the user that runs SFTPGo. Ignored on windows|
|gid|integer(int32)|false|none|if you run SFTPGo as root user, the created files and directories will be assigned to this gid. 0 means no change, the group will be the one of the user that runs SFTPGo. Ignored on windows|
|max_sessions|integer(int32)|false|none|Maximum number of concurrent sessions and file transfers for the user. Under bursts of near-simultaneous connections, the count can briefly exceed the configured limit. 0 means unlimited|
|quota_size|integer(int64)|false|none|Quota as size in bytes. 0 means unlimited. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed|
|quota_files|integer(int32)|false|none|Quota as number of files. 0 means unlimited. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed|
|permissions|object|false|none|hash map with directory as key and an array of permissions as value. Directories must be absolute paths, permissions for root directory ("/") are required|
|used_quota_size|integer(int64)|false|none|none|
|used_quota_files|integer(int32)|false|none|none|
|last_quota_update|integer(int64)|false|none|Last quota update as unix timestamp in milliseconds|
|upload_bandwidth|integer|false|none|Maximum upload bandwidth in KB/s per upload, 0 means unlimited|
|download_bandwidth|integer|false|none|Maximum download bandwidth in KB/s per upload, 0 means unlimited|
|upload_data_transfer|integer|false|none|Maximum data transfer allowed for uploads as MB. 0 means no limit|
|download_data_transfer|integer|false|none|Maximum data transfer allowed for downloads as MB. 0 means no limit|
|total_data_transfer|integer|false|none|Maximum total data transfer as MB. 0 means unlimited. You can set a total data transfer instead of the individual values for uploads and downloads|
|used_upload_data_transfer|integer|false|none|Uploaded size, as bytes, since the last reset|
|used_download_data_transfer|integer|false|none|Downloaded size, as bytes, since the last reset|
|created_at|integer(int64)|false|none|creation time as unix timestamp in milliseconds. It will be 0 for users created before v2.2.0|
|updated_at|integer(int64)|false|none|last update time as unix timestamp in milliseconds|
|last_login|integer(int64)|false|none|Last user login as unix timestamp in milliseconds. It is saved at most once every 10 minutes|
|first_download|integer(int64)|false|none|first download time as unix timestamp in milliseconds|
|first_upload|integer(int64)|false|none|first upload time as unix timestamp in milliseconds|
|last_password_change|integer(int64)|false|none|last password change time as unix timestamp in milliseconds|
|filters|[UserFilters](#schemauserfilters)|false|none|none|
|filesystem|[FilesystemConfig](#schemafilesystemconfig)|false|none|Storage filesystem details|
|additional_info|string|false|none|Free form text field for external systems|
|groups|[[GroupMapping](#schemagroupmapping)]|false|none|none|
|oidc_custom_fields|object|false|none|This field is passed to the pre-login hook if custom OIDC token fields have been configured. Field values can be of any type (this is a free form object) and depend on the type of the configured OIDC token fields|
|role|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|status|0|
|status|1|

<h2 id="tocS_AdminPreferences">AdminPreferences</h2>
<!-- backwards compatibility -->
<a id="schemaadminpreferences"></a>
<a id="schema_AdminPreferences"></a>
<a id="tocSadminpreferences"></a>
<a id="tocsadminpreferences"></a>

```json
{
  "hide_user_page_sections": 0,
  "default_users_expiration": 0
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|hide_user_page_sections|integer|false|none|Allow to hide some sections from the user page. These are not security settings and are not enforced server side in any way. They are only intended to simplify the user page in the WebAdmin UI. 1 means hide groups section, 2 means hide filesystem section, "users_base_dir" must be set in the config file otherwise this setting is ignored, 4 means hide virtual folders section, 8 means hide profile section, 16 means hide ACLs section, 32 means hide disk and bandwidth quota limits section, 64 means hide advanced settings section. The settings can be combined|
|default_users_expiration|integer|false|none|Defines the default expiration for newly created users as number of days. 0 means no expiration|

<h2 id="tocS_AdminFilters">AdminFilters</h2>
<!-- backwards compatibility -->
<a id="schemaadminfilters"></a>
<a id="schema_AdminFilters"></a>
<a id="tocSadminfilters"></a>
<a id="tocsadminfilters"></a>

```json
{
  "allow_list": [
    "192.0.2.0/24",
    "2001:db8::/32"
  ],
  "allow_api_key_auth": true,
  "require_two_factor": true,
  "require_password_change": true,
  "totp_config": {
    "enabled": true,
    "config_name": "string",
    "secret": {
      "status": "Plain",
      "payload": "string",
      "key": "string",
      "additional_data": "string",
      "mode": 0
    }
  },
  "recovery_codes": [
    {
      "secret": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "used": true
    }
  ],
  "preferences": {
    "hide_user_page_sections": 0,
    "default_users_expiration": 0
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|allow_list|[string]|false|none|only clients connecting from these IP/Mask are allowed. IP/Mask must be in CIDR notation as defined in RFC 4632 and RFC 4291, for example "192.0.2.0/24" or "2001:db8::/32"|
|allow_api_key_auth|boolean|false|none|API key auth allows to impersonate this administrator with an API key|
|require_two_factor|boolean|false|none|none|
|require_password_change|boolean|false|none|none|
|totp_config|[AdminTOTPConfig](#schemaadmintotpconfig)|false|none|none|
|recovery_codes|[[RecoveryCode](#schemarecoverycode)]|false|none|none|
|preferences|[AdminPreferences](#schemaadminpreferences)|false|none|none|

<h2 id="tocS_Admin">Admin</h2>
<!-- backwards compatibility -->
<a id="schemaadmin"></a>
<a id="schema_Admin"></a>
<a id="tocSadmin"></a>
<a id="tocsadmin"></a>

```json
{
  "id": 1,
  "status": 0,
  "username": "string",
  "description": "string",
  "password": "password",
  "email": "user@example.com",
  "permissions": [
    "*"
  ],
  "filters": {
    "allow_list": [
      "192.0.2.0/24",
      "2001:db8::/32"
    ],
    "allow_api_key_auth": true,
    "require_two_factor": true,
    "require_password_change": true,
    "totp_config": {
      "enabled": true,
      "config_name": "string",
      "secret": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      }
    },
    "recovery_codes": [
      {
        "secret": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "used": true
      }
    ],
    "preferences": {
      "hide_user_page_sections": 0,
      "default_users_expiration": 0
    }
  },
  "additional_info": "string",
  "groups": [
    {
      "name": "string",
      "options": {
        "add_to_users_as": 0
      }
    }
  ],
  "created_at": 0,
  "updated_at": 0,
  "last_login": 0,
  "role": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|integer(int32)|false|none|none|
|status|integer|false|none|status:<br>  * `0` user is disabled, login is not allowed<br>  * `1` user is enabled<br>|
|username|string|false|none|username is unique|
|description|string|false|none|optional description, for example the admin full name|
|password|string(password)|false|none|Admin password. For security reasons this field is omitted when you search/get admins|
|email|string(email)|false|none|none|
|permissions|[[AdminPermissions](#schemaadminpermissions)]|false|none|none|
|filters|[AdminFilters](#schemaadminfilters)|false|none|none|
|additional_info|string|false|none|Free form text field|
|groups|[[AdminGroupMapping](#schemaadmingroupmapping)]|false|none|Groups automatically selected for new users created by this admin. The admin will still be able to choose different groups. These settings are only used for this admin UI and they will be ignored in REST API/hooks.|
|created_at|integer(int64)|false|none|creation time as unix timestamp in milliseconds. It will be 0 for admins created before v2.2.0|
|updated_at|integer(int64)|false|none|last update time as unix timestamp in milliseconds|
|last_login|integer(int64)|false|none|Last user login as unix timestamp in milliseconds. It is saved at most once every 10 minutes|
|role|string|false|none|If set the admin can only administer users with the same role. Role admins cannot have the "*" permission|

#### Enumerated Values

|Property|Value|
|---|---|
|status|0|
|status|1|
|permissions|*|
|permissions|add_users|
|permissions|edit_users|
|permissions|del_users|
|permissions|view_users|
|permissions|view_conns|
|permissions|close_conns|
|permissions|view_status|
|permissions|manage_folders|
|permissions|manage_groups|
|permissions|quota_scans|
|permissions|manage_defender|
|permissions|view_defender|
|permissions|view_events|
|permissions|disable_mfa|

<h2 id="tocS_AdminProfile">AdminProfile</h2>
<!-- backwards compatibility -->
<a id="schemaadminprofile"></a>
<a id="schema_AdminProfile"></a>
<a id="tocSadminprofile"></a>
<a id="tocsadminprofile"></a>

```json
{
  "email": "user@example.com",
  "description": "string",
  "allow_api_key_auth": true
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|email|string(email)|false|none|none|
|description|string|false|none|none|
|allow_api_key_auth|boolean|false|none|If enabled, you can impersonate this admin, in REST API, using an API key. If disabled admin credentials are required for impersonation|

<h2 id="tocS_UserProfile">UserProfile</h2>
<!-- backwards compatibility -->
<a id="schemauserprofile"></a>
<a id="schema_UserProfile"></a>
<a id="tocSuserprofile"></a>
<a id="tocsuserprofile"></a>

```json
{
  "email": "user@example.com",
  "description": "string",
  "allow_api_key_auth": true,
  "public_keys": [
    "ecdsa-sha2-nistp256 AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABBBEUWwDwEWhTbF0MqAsp/oXK1HR2cElhM8oo1uVmL3ZeDKDiTm4ljMr92wfTgIGDqIoxmVqgYIkAOAhuykAVWBzc= user@host"
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|email|string(email)|false|none|none|
|description|string|false|none|none|
|allow_api_key_auth|boolean|false|none|If enabled, you can impersonate this user, in REST API, using an API key. If disabled user credentials are required for impersonation|
|public_keys|[string]|false|none|none|

<h2 id="tocS_APIKey">APIKey</h2>
<!-- backwards compatibility -->
<a id="schemaapikey"></a>
<a id="schema_APIKey"></a>
<a id="tocSapikey"></a>
<a id="tocsapikey"></a>

```json
{
  "id": "string",
  "name": "string",
  "key": "password",
  "scope": 1,
  "created_at": 0,
  "updated_at": 0,
  "last_use_at": 0,
  "expires_at": 0,
  "description": "string",
  "user": "string",
  "admin": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string|false|none|unique key identifier|
|name|string|false|none|User friendly key name|
|key|string(password)|false|none|We store the hash of the key. This is just like a password. For security reasons this field is omitted when you search/get API keys|
|scope|[APIKeyScope](#schemaapikeyscope)|false|none|Options:<br>  * `1` - admin scope. The API key will be used to impersonate an SFTPGo admin<br>  * `2` - user scope. The API key will be used to impersonate an SFTPGo user<br>|
|created_at|integer(int64)|false|none|creation time as unix timestamp in milliseconds|
|updated_at|integer(int64)|false|none|last update time as unix timestamp in milliseconds|
|last_use_at|integer(int64)|false|none|last use time as unix timestamp in milliseconds. It is saved at most once every 10 minutes|
|expires_at|integer(int64)|false|none|expiration time as unix timestamp in milliseconds|
|description|string|false|none|optional description|
|user|string|false|none|username associated with this API key. If empty and the scope is "user scope" the key can impersonate any user|
|admin|string|false|none|admin associated with this API key. If empty and the scope is "admin scope" the key can impersonate any admin|

#### Enumerated Values

|Property|Value|
|---|---|
|scope|1|
|scope|2|

<h2 id="tocS_QuotaUsage">QuotaUsage</h2>
<!-- backwards compatibility -->
<a id="schemaquotausage"></a>
<a id="schema_QuotaUsage"></a>
<a id="tocSquotausage"></a>
<a id="tocsquotausage"></a>

```json
{
  "used_quota_size": 0,
  "used_quota_files": 0
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|used_quota_size|integer(int64)|false|none|none|
|used_quota_files|integer(int32)|false|none|none|

<h2 id="tocS_TransferQuotaUsage">TransferQuotaUsage</h2>
<!-- backwards compatibility -->
<a id="schematransferquotausage"></a>
<a id="schema_TransferQuotaUsage"></a>
<a id="tocStransferquotausage"></a>
<a id="tocstransferquotausage"></a>

```json
{
  "used_upload_data_transfer": 0,
  "used_download_data_transfer": 0
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|used_upload_data_transfer|integer(int64)|false|none|The value must be specified as bytes|
|used_download_data_transfer|integer(int64)|false|none|The value must be specified as bytes|

<h2 id="tocS_Transfer">Transfer</h2>
<!-- backwards compatibility -->
<a id="schematransfer"></a>
<a id="schema_Transfer"></a>
<a id="tocStransfer"></a>
<a id="tocstransfer"></a>

```json
{
  "operation_type": "upload",
  "path": "string",
  "start_time": 0,
  "size": 0
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|operation_type|string|false|none|Operations:<br>  * `upload`<br>  * `download`<br>|
|path|string|false|none|file path for the upload/download|
|start_time|integer(int64)|false|none|start time as unix timestamp in milliseconds|
|size|integer(int64)|false|none|bytes transferred|

#### Enumerated Values

|Property|Value|
|---|---|
|operation_type|upload|
|operation_type|download|

<h2 id="tocS_ConnectionStatus">ConnectionStatus</h2>
<!-- backwards compatibility -->
<a id="schemaconnectionstatus"></a>
<a id="schema_ConnectionStatus"></a>
<a id="tocSconnectionstatus"></a>
<a id="tocsconnectionstatus"></a>

```json
{
  "username": "string",
  "connection_id": "string",
  "client_version": "string",
  "remote_address": "string",
  "connection_time": 0,
  "command": "string",
  "last_activity": 0,
  "protocol": "SFTP",
  "active_transfers": [
    {
      "operation_type": "upload",
      "path": "string",
      "start_time": 0,
      "size": 0
    }
  ],
  "node": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|username|string|false|none|connected username|
|connection_id|string|false|none|unique connection identifier|
|client_version|string|false|none|client version|
|remote_address|string|false|none|Remote address for the connected client|
|connection_time|integer(int64)|false|none|connection time as unix timestamp in milliseconds|
|command|string|false|none|Last SSH/FTP command or WebDAV method|
|last_activity|integer(int64)|false|none|last client activity as unix timestamp in milliseconds|
|protocol|string|false|none|none|
|active_transfers|[[Transfer](#schematransfer)]|false|none|none|
|node|string|false|none|Node identifier, omitted for single node installations|

#### Enumerated Values

|Property|Value|
|---|---|
|protocol|SFTP|
|protocol|SCP|
|protocol|SSH|
|protocol|FTP|
|protocol|DAV|

<h2 id="tocS_FolderRetention">FolderRetention</h2>
<!-- backwards compatibility -->
<a id="schemafolderretention"></a>
<a id="schema_FolderRetention"></a>
<a id="tocSfolderretention"></a>
<a id="tocsfolderretention"></a>

```json
{
  "path": "/",
  "retention": 24,
  "delete_empty_dirs": true
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|path|string|false|none|virtual directory path as seen by users, if no other specific retention is defined, the retention applies for sub directories too. For example if retention is defined for the paths "/" and "/sub" then the retention for "/" is applied for any file outside the "/sub" directory|
|retention|integer|false|none|retention time in hours. All the files with a modification time older than the defined value will be deleted. 0 means exclude this path|
|delete_empty_dirs|boolean|false|none|if enabled, empty directories will be deleted|

<h2 id="tocS_RetentionCheck">RetentionCheck</h2>
<!-- backwards compatibility -->
<a id="schemaretentioncheck"></a>
<a id="schema_RetentionCheck"></a>
<a id="tocSretentioncheck"></a>
<a id="tocsretentioncheck"></a>

```json
{
  "username": "string",
  "folders": [
    {
      "path": "/",
      "retention": 24,
      "delete_empty_dirs": true
    }
  ],
  "start_time": 0
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|username|string|false|none|username to which the retention check refers|
|folders|[[FolderRetention](#schemafolderretention)]|false|none|none|
|start_time|integer(int64)|false|none|check start time as unix timestamp in milliseconds|

<h2 id="tocS_QuotaScan">QuotaScan</h2>
<!-- backwards compatibility -->
<a id="schemaquotascan"></a>
<a id="schema_QuotaScan"></a>
<a id="tocSquotascan"></a>
<a id="tocsquotascan"></a>

```json
{
  "username": "string",
  "start_time": 0
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|username|string|false|none|username to which the quota scan refers|
|start_time|integer(int64)|false|none|scan start time as unix timestamp in milliseconds|

<h2 id="tocS_FolderQuotaScan">FolderQuotaScan</h2>
<!-- backwards compatibility -->
<a id="schemafolderquotascan"></a>
<a id="schema_FolderQuotaScan"></a>
<a id="tocSfolderquotascan"></a>
<a id="tocsfolderquotascan"></a>

```json
{
  "name": "string",
  "start_time": 0
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|name|string|false|none|folder name to which the quota scan refers|
|start_time|integer(int64)|false|none|scan start time as unix timestamp in milliseconds|

<h2 id="tocS_DefenderEntry">DefenderEntry</h2>
<!-- backwards compatibility -->
<a id="schemadefenderentry"></a>
<a id="schema_DefenderEntry"></a>
<a id="tocSdefenderentry"></a>
<a id="tocsdefenderentry"></a>

```json
{
  "id": "string",
  "ip": "string",
  "score": 0,
  "ban_time": "1970-01-01T00:00:00Z"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string|false|none|none|
|ip|string|false|none|none|
|score|integer|false|none|the score increases whenever a violation is detected, such as an attempt to log in using an incorrect password or invalid username. If the score exceeds the configured threshold, the IP is banned. Omitted for banned IPs|
|ban_time|string(date-time)|false|none|date time until the IP is banned. For already banned hosts, the ban time is increased each time a new violation is detected. Omitted if the IP is not banned|

<h2 id="tocS_SSHHostKey">SSHHostKey</h2>
<!-- backwards compatibility -->
<a id="schemasshhostkey"></a>
<a id="schema_SSHHostKey"></a>
<a id="tocSsshhostkey"></a>
<a id="tocssshhostkey"></a>

```json
{
  "path": "string",
  "fingerprint": "string",
  "algorithms": [
    "string"
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|path|string|false|none|none|
|fingerprint|string|false|none|none|
|algorithms|[string]|false|none|none|

<h2 id="tocS_SSHBinding">SSHBinding</h2>
<!-- backwards compatibility -->
<a id="schemasshbinding"></a>
<a id="schema_SSHBinding"></a>
<a id="tocSsshbinding"></a>
<a id="tocssshbinding"></a>

```json
{
  "address": "string",
  "port": 0,
  "apply_proxy_config": true
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|address|string|false|none|TCP address the server listen on|
|port|integer|false|none|the port used for serving requests|
|apply_proxy_config|boolean|false|none|apply the proxy configuration, if any|

<h2 id="tocS_WebDAVBinding">WebDAVBinding</h2>
<!-- backwards compatibility -->
<a id="schemawebdavbinding"></a>
<a id="schema_WebDAVBinding"></a>
<a id="tocSwebdavbinding"></a>
<a id="tocswebdavbinding"></a>

```json
{
  "address": "string",
  "port": 0,
  "enable_https": true,
  "min_tls_version": 12,
  "client_auth_type": 0,
  "tls_cipher_suites": [
    "string"
  ],
  "prefix": "string",
  "proxy_allowed": [
    "string"
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|address|string|false|none|TCP address the server listen on|
|port|integer|false|none|the port used for serving requests|
|enable_https|boolean|false|none|none|
|min_tls_version|[TLSVersions](#schematlsversions)|false|none|TLS version:<br>  * `12` - TLS 1.2<br>  * `13` - TLS 1.3<br>|
|client_auth_type|integer|false|none|1 means that client certificate authentication is required in addition to HTTP basic authentication|
|tls_cipher_suites|[string]|false|none|List of supported cipher suites for TLS version 1.2. If empty  a default list of secure cipher suites is used, with a preference order based on hardware performance|
|prefix|string|false|none|Prefix for WebDAV resources, if empty WebDAV resources will be available at the `/` URI|
|proxy_allowed|[string]|false|none|List of IP addresses and IP ranges allowed to set proxy headers|

#### Enumerated Values

|Property|Value|
|---|---|
|min_tls_version|12|
|min_tls_version|13|

<h2 id="tocS_PassiveIPOverride">PassiveIPOverride</h2>
<!-- backwards compatibility -->
<a id="schemapassiveipoverride"></a>
<a id="schema_PassiveIPOverride"></a>
<a id="tocSpassiveipoverride"></a>
<a id="tocspassiveipoverride"></a>

```json
{
  "networks": [
    "string"
  ],
  "ip": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|networks|[string]|false|none|none|
|ip|string|false|none|none|

<h2 id="tocS_FTPDBinding">FTPDBinding</h2>
<!-- backwards compatibility -->
<a id="schemaftpdbinding"></a>
<a id="schema_FTPDBinding"></a>
<a id="tocSftpdbinding"></a>
<a id="tocsftpdbinding"></a>

```json
{
  "address": "string",
  "port": 0,
  "apply_proxy_config": true,
  "tls_mode": 0,
  "min_tls_version": 12,
  "force_passive_ip": "string",
  "passive_ip_overrides": [
    {
      "networks": [
        "string"
      ],
      "ip": "string"
    }
  ],
  "client_auth_type": 0,
  "tls_cipher_suites": [
    "string"
  ],
  "passive_connections_security": 0,
  "active_connections_security": 0,
  "ignore_ascii_transfer_type": 0,
  "debug": true
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|address|string|false|none|TCP address the server listen on|
|port|integer|false|none|the port used for serving requests|
|apply_proxy_config|boolean|false|none|apply the proxy configuration, if any|
|tls_mode|integer|false|none|TLS mode:<br>  * `0` - clear or explicit TLS<br>  * `1` - explicit TLS required<br>  * `2` - implicit TLS<br>|
|min_tls_version|[TLSVersions](#schematlsversions)|false|none|TLS version:<br>  * `12` - TLS 1.2<br>  * `13` - TLS 1.3<br>|
|force_passive_ip|string|false|none|External IP address for passive connections|
|passive_ip_overrides|[[PassiveIPOverride](#schemapassiveipoverride)]|false|none|none|
|client_auth_type|integer|false|none|1 means that client certificate authentication is required in addition to FTP authentication|
|tls_cipher_suites|[string]|false|none|List of supported cipher suites for TLS version 1.2. If empty  a default list of secure cipher suites is used, with a preference order based on hardware performance|
|passive_connections_security|integer|false|none|Active connections security:<br>  * `0` - require matching peer IP addresses of control and data connection<br>  * `1` - disable any checks<br>|
|active_connections_security|integer|false|none|Active connections security:<br>  * `0` - require matching peer IP addresses of control and data connection<br>  * `1` - disable any checks<br>|
|ignore_ascii_transfer_type|integer|false|none|Ignore client requests to perform ASCII translations:<br>  * `0` - ASCII translations are enabled<br>  * `1` - ASCII translations are silently ignored<br>|
|debug|boolean|false|none|If enabled any FTP command will be logged|

#### Enumerated Values

|Property|Value|
|---|---|
|tls_mode|0|
|tls_mode|1|
|tls_mode|2|
|min_tls_version|12|
|min_tls_version|13|
|passive_connections_security|0|
|passive_connections_security|1|
|active_connections_security|0|
|active_connections_security|1|
|ignore_ascii_transfer_type|0|
|ignore_ascii_transfer_type|1|

<h2 id="tocS_SSHServiceStatus">SSHServiceStatus</h2>
<!-- backwards compatibility -->
<a id="schemasshservicestatus"></a>
<a id="schema_SSHServiceStatus"></a>
<a id="tocSsshservicestatus"></a>
<a id="tocssshservicestatus"></a>

```json
{
  "is_active": true,
  "bindings": [
    {
      "address": "string",
      "port": 0,
      "apply_proxy_config": true
    }
  ],
  "host_keys": [
    {
      "path": "string",
      "fingerprint": "string",
      "algorithms": [
        "string"
      ]
    }
  ],
  "ssh_commands": [
    "string"
  ],
  "authentications": [
    "publickey"
  ],
  "public_key_algorithms": [
    "string"
  ],
  "macs": [
    "string"
  ],
  "kex_algorithms": [
    "string"
  ],
  "ciphers": [
    "string"
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|is_active|boolean|false|none|none|
|bindings|[[SSHBinding](#schemasshbinding)]|false|none|none|
|host_keys|[[SSHHostKey](#schemasshhostkey)]|false|none|none|
|ssh_commands|[string]|false|none|none|
|authentications|[[SSHAuthentications](#schemasshauthentications)]|false|none|none|
|public_key_algorithms|[string]|false|none|none|
|macs|[string]|false|none|none|
|kex_algorithms|[string]|false|none|none|
|ciphers|[string]|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|authentications|publickey|
|authentications|password|
|authentications|keyboard-interactive|
|authentications|publickey+password|
|authentications|publickey+keyboard-interactive|

<h2 id="tocS_FTPPassivePortRange">FTPPassivePortRange</h2>
<!-- backwards compatibility -->
<a id="schemaftppassiveportrange"></a>
<a id="schema_FTPPassivePortRange"></a>
<a id="tocSftppassiveportrange"></a>
<a id="tocsftppassiveportrange"></a>

```json
{
  "start": 0,
  "end": 0
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|start|integer|false|none|none|
|end|integer|false|none|none|

<h2 id="tocS_FTPServiceStatus">FTPServiceStatus</h2>
<!-- backwards compatibility -->
<a id="schemaftpservicestatus"></a>
<a id="schema_FTPServiceStatus"></a>
<a id="tocSftpservicestatus"></a>
<a id="tocsftpservicestatus"></a>

```json
{
  "is_active": true,
  "bindings": [
    {
      "address": "string",
      "port": 0,
      "apply_proxy_config": true,
      "tls_mode": 0,
      "min_tls_version": 12,
      "force_passive_ip": "string",
      "passive_ip_overrides": [
        {
          "networks": [
            "string"
          ],
          "ip": "string"
        }
      ],
      "client_auth_type": 0,
      "tls_cipher_suites": [
        "string"
      ],
      "passive_connections_security": 0,
      "active_connections_security": 0,
      "ignore_ascii_transfer_type": 0,
      "debug": true
    }
  ],
  "passive_port_range": {
    "start": 0,
    "end": 0
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|is_active|boolean|false|none|none|
|bindings|[[FTPDBinding](#schemaftpdbinding)]|false|none|none|
|passive_port_range|[FTPPassivePortRange](#schemaftppassiveportrange)|false|none|none|

<h2 id="tocS_WebDAVServiceStatus">WebDAVServiceStatus</h2>
<!-- backwards compatibility -->
<a id="schemawebdavservicestatus"></a>
<a id="schema_WebDAVServiceStatus"></a>
<a id="tocSwebdavservicestatus"></a>
<a id="tocswebdavservicestatus"></a>

```json
{
  "is_active": true,
  "bindings": [
    {
      "address": "string",
      "port": 0,
      "enable_https": true,
      "min_tls_version": 12,
      "client_auth_type": 0,
      "tls_cipher_suites": [
        "string"
      ],
      "prefix": "string",
      "proxy_allowed": [
        "string"
      ]
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|is_active|boolean|false|none|none|
|bindings|[[WebDAVBinding](#schemawebdavbinding)]|false|none|none|

<h2 id="tocS_DataProviderStatus">DataProviderStatus</h2>
<!-- backwards compatibility -->
<a id="schemadataproviderstatus"></a>
<a id="schema_DataProviderStatus"></a>
<a id="tocSdataproviderstatus"></a>
<a id="tocsdataproviderstatus"></a>

```json
{
  "is_active": true,
  "driver": "string",
  "error": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|is_active|boolean|false|none|none|
|driver|string|false|none|none|
|error|string|false|none|none|

<h2 id="tocS_MFAStatus">MFAStatus</h2>
<!-- backwards compatibility -->
<a id="schemamfastatus"></a>
<a id="schema_MFAStatus"></a>
<a id="tocSmfastatus"></a>
<a id="tocsmfastatus"></a>

```json
{
  "is_active": true,
  "totp_configs": [
    {
      "name": "string",
      "issuer": "string",
      "algo": "sha1"
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|is_active|boolean|false|none|none|
|totp_configs|[[TOTPConfig](#schematotpconfig)]|false|none|none|

<h2 id="tocS_ServicesStatus">ServicesStatus</h2>
<!-- backwards compatibility -->
<a id="schemaservicesstatus"></a>
<a id="schema_ServicesStatus"></a>
<a id="tocSservicesstatus"></a>
<a id="tocsservicesstatus"></a>

```json
{
  "ssh": {
    "is_active": true,
    "bindings": [
      {
        "address": "string",
        "port": 0,
        "apply_proxy_config": true
      }
    ],
    "host_keys": [
      {
        "path": "string",
        "fingerprint": "string",
        "algorithms": [
          "string"
        ]
      }
    ],
    "ssh_commands": [
      "string"
    ],
    "authentications": [
      "publickey"
    ],
    "public_key_algorithms": [
      "string"
    ],
    "macs": [
      "string"
    ],
    "kex_algorithms": [
      "string"
    ],
    "ciphers": [
      "string"
    ]
  },
  "ftp": {
    "is_active": true,
    "bindings": [
      {
        "address": "string",
        "port": 0,
        "apply_proxy_config": true,
        "tls_mode": 0,
        "min_tls_version": 12,
        "force_passive_ip": "string",
        "passive_ip_overrides": [
          {
            "networks": [
              "string"
            ],
            "ip": "string"
          }
        ],
        "client_auth_type": 0,
        "tls_cipher_suites": [
          "string"
        ],
        "passive_connections_security": 0,
        "active_connections_security": 0,
        "ignore_ascii_transfer_type": 0,
        "debug": true
      }
    ],
    "passive_port_range": {
      "start": 0,
      "end": 0
    }
  },
  "webdav": {
    "is_active": true,
    "bindings": [
      {
        "address": "string",
        "port": 0,
        "enable_https": true,
        "min_tls_version": 12,
        "client_auth_type": 0,
        "tls_cipher_suites": [
          "string"
        ],
        "prefix": "string",
        "proxy_allowed": [
          "string"
        ]
      }
    ]
  },
  "data_provider": {
    "is_active": true,
    "driver": "string",
    "error": "string"
  },
  "defender": {
    "is_active": true
  },
  "mfa": {
    "is_active": true,
    "totp_configs": [
      {
        "name": "string",
        "issuer": "string",
        "algo": "sha1"
      }
    ]
  },
  "allow_list": {
    "is_active": true
  },
  "rate_limiters": {
    "is_active": true,
    "protocols": [
      "SSH"
    ]
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|ssh|[SSHServiceStatus](#schemasshservicestatus)|false|none|none|
|ftp|[FTPServiceStatus](#schemaftpservicestatus)|false|none|none|
|webdav|[WebDAVServiceStatus](#schemawebdavservicestatus)|false|none|none|
|data_provider|[DataProviderStatus](#schemadataproviderstatus)|false|none|none|
|defender|object|false|none|none|
|mfa|[MFAStatus](#schemamfastatus)|false|none|none|
|allow_list|object|false|none|none|
|rate_limiters|object|false|none|none|

<h2 id="tocS_Share">Share</h2>
<!-- backwards compatibility -->
<a id="schemashare"></a>
<a id="schema_Share"></a>
<a id="tocSshare"></a>
<a id="tocsshare"></a>

```json
{
  "id": "string",
  "name": "string",
  "description": "string",
  "scope": 1,
  "paths": [
    "/dir1",
    "/dir2/file.txt",
    "/dir3/subdir"
  ],
  "username": "string",
  "created_at": 0,
  "updated_at": 0,
  "last_use_at": 0,
  "expires_at": 0,
  "password": "string",
  "max_tokens": 0,
  "used_tokens": 0,
  "allow_from": [
    "192.0.2.0/24",
    "2001:db8::/32"
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string|false|none|auto-generated unique share identifier|
|name|string|false|none|none|
|description|string|false|none|optional description|
|scope|[ShareScope](#schemasharescope)|false|none|Options:<br>  * `1` - read scope<br>  * `2` - write scope<br>|
|paths|[string]|false|none|paths to files or directories, for share scope write this array must contain exactly one directory. Paths will not be validated on save so you can also create them after creating the share|
|username|string|false|none|none|
|created_at|integer(int64)|false|none|creation time as unix timestamp in milliseconds|
|updated_at|integer(int64)|false|none|last update time as unix timestamp in milliseconds|
|last_use_at|integer(int64)|false|none|last use time as unix timestamp in milliseconds|
|expires_at|integer(int64)|false|none|optional share expiration, as unix timestamp in milliseconds. 0 means no expiration|
|password|string|false|none|optional password to protect the share. The special value "[**redacted**]" means that a password has been set, you can use this value if you want to preserve the current password when you update a share|
|max_tokens|integer|false|none|maximum allowed access tokens. 0 means no limit|
|used_tokens|integer|false|none|none|
|allow_from|[string]|false|none|Limit the share availability to these IP/Mask. IP/Mask must be in CIDR notation as defined in RFC 4632 and RFC 4291, for example "192.0.2.0/24" or "2001:db8::/32". An empty list means no restrictions|

#### Enumerated Values

|Property|Value|
|---|---|
|scope|1|
|scope|2|

<h2 id="tocS_GroupUserSettings">GroupUserSettings</h2>
<!-- backwards compatibility -->
<a id="schemagroupusersettings"></a>
<a id="schema_GroupUserSettings"></a>
<a id="tocSgroupusersettings"></a>
<a id="tocsgroupusersettings"></a>

```json
{
  "home_dir": "string",
  "max_sessions": 0,
  "quota_size": 0,
  "quota_files": 0,
  "permissions": {
    "/": [
      "*"
    ],
    "/somedir": [
      "list",
      "download"
    ]
  },
  "upload_bandwidth": 0,
  "download_bandwidth": 0,
  "upload_data_transfer": 0,
  "download_data_transfer": 0,
  "total_data_transfer": 0,
  "expires_in": 0,
  "filters": {
    "allowed_ip": [
      "192.0.2.0/24",
      "2001:db8::/32"
    ],
    "denied_ip": [
      "172.16.0.0/16"
    ],
    "denied_login_methods": [
      "publickey"
    ],
    "denied_protocols": [
      "SSH"
    ],
    "file_patterns": [
      {
        "path": "string",
        "allowed_patterns": [
          "*.jpg",
          "a*b?.png"
        ],
        "denied_patterns": [
          "*.zip"
        ],
        "deny_policy": 0
      }
    ],
    "max_upload_file_size": 0,
    "tls_username": "string",
    "hooks": {
      "external_auth_disabled": false,
      "pre_login_disabled": false,
      "check_password_disabled": false
    },
    "disable_fs_checks": false,
    "web_client": [
      "publickey-change-disabled"
    ],
    "allow_api_key_auth": true,
    "user_type": "",
    "bandwidth_limits": [
      {
        "sources": [
          "string"
        ],
        "upload_bandwidth": 0,
        "download_bandwidth": 0
      }
    ],
    "external_auth_cache_time": 0,
    "start_directory": "string",
    "two_factor_protocols": [
      "SSH"
    ],
    "ftp_security": 0,
    "is_anonymous": true,
    "default_shares_expiration": 0,
    "max_shares_expiration": 0,
    "password_expiration": 0,
    "password_strength": 0,
    "access_time": [
      {
        "day_of_week": 0,
        "from": "string",
        "to": "string"
      }
    ]
  },
  "filesystem": {
    "provider": 0,
    "osconfig": {
      "read_buffer_size": 0,
      "write_buffer_size": 0
    },
    "s3config": {
      "bucket": "string",
      "region": "string",
      "access_key": "string",
      "access_secret": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "sse_customer_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "role_arn": "string",
      "session_token": "string",
      "endpoint": "string",
      "storage_class": "string",
      "acl": "string",
      "upload_part_size": 0,
      "upload_concurrency": 0,
      "upload_part_max_time": 0,
      "download_part_size": 0,
      "download_concurrency": 0,
      "download_part_max_time": 0,
      "force_path_style": true,
      "key_prefix": "folder/subfolder/"
    },
    "gcsconfig": {
      "bucket": "string",
      "credentials": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "automatic_credentials": 0,
      "storage_class": "string",
      "acl": "string",
      "key_prefix": "folder/subfolder/",
      "upload_part_size": 0,
      "upload_part_max_time": 0
    },
    "azblobconfig": {
      "container": "string",
      "account_name": "string",
      "account_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "sas_url": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "endpoint": "string",
      "upload_part_size": 0,
      "upload_concurrency": 0,
      "download_part_size": 0,
      "download_concurrency": 0,
      "access_tier": "",
      "key_prefix": "folder/subfolder/",
      "use_emulator": true
    },
    "cryptconfig": {
      "passphrase": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "read_buffer_size": 0,
      "write_buffer_size": 0
    },
    "sftpconfig": {
      "endpoint": "string",
      "username": "string",
      "password": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "private_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "key_passphrase": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "fingerprints": [
        "string"
      ],
      "prefix": "string",
      "disable_concurrent_reads": true,
      "buffer_size": 2,
      "equality_check_mode": 0
    },
    "httpconfig": {
      "endpoint": "string",
      "username": "string",
      "password": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "api_key": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "skip_tls_verify": true,
      "equality_check_mode": 0
    }
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|home_dir|string|false|none|none|
|max_sessions|integer(int32)|false|none|Maximum number of concurrent sessions and file transfers for the user. Under bursts of near-simultaneous connections, the count can briefly exceed the configured limit. 0 means unlimited|
|quota_size|integer(int64)|false|none|none|
|quota_files|integer(int32)|false|none|none|
|permissions|object|false|none|hash map with directory as key and an array of permissions as value. Directories must be absolute paths, permissions for root directory ("/") are required|
|upload_bandwidth|integer|false|none|Maximum upload bandwidth in KB/s per upload, 0 means unlimited|
|download_bandwidth|integer|false|none|Maximum download bandwidth in KB/s per upload, 0 means unlimited|
|upload_data_transfer|integer|false|none|Maximum data transfer allowed for uploads as MB|
|download_data_transfer|integer|false|none|Maximum data transfer allowed for downloads as MB|
|total_data_transfer|integer|false|none|Maximum total data transfer as MB|
|expires_in|integer|false|none|Account expiration in number of days from creation. 0 means no expiration|
|filters|[BaseUserFilters](#schemabaseuserfilters)|false|none|Additional user options|
|filesystem|[FilesystemConfig](#schemafilesystemconfig)|false|none|Storage filesystem details|

<h2 id="tocS_Role">Role</h2>
<!-- backwards compatibility -->
<a id="schemarole"></a>
<a id="schema_Role"></a>
<a id="tocSrole"></a>
<a id="tocsrole"></a>

```json
{
  "id": 1,
  "name": "string",
  "description": "string",
  "created_at": 0,
  "updated_at": 0,
  "users": [
    "string"
  ],
  "admins": [
    "string"
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|integer(int32)|false|none|none|
|name|string|false|none|name is unique|
|description|string|false|none|optional description|
|created_at|integer(int64)|false|none|creation time as unix timestamp in milliseconds|
|updated_at|integer(int64)|false|none|last update time as unix timestamp in milliseconds|
|users|[string]|false|none|list of usernames associated with this group|
|admins|[string]|false|none|list of admins usernames associated with this group|

<h2 id="tocS_Group">Group</h2>
<!-- backwards compatibility -->
<a id="schemagroup"></a>
<a id="schema_Group"></a>
<a id="tocSgroup"></a>
<a id="tocsgroup"></a>

```json
{
  "id": 1,
  "name": "string",
  "description": "string",
  "created_at": 0,
  "updated_at": 0,
  "user_settings": {
    "home_dir": "string",
    "max_sessions": 0,
    "quota_size": 0,
    "quota_files": 0,
    "permissions": {
      "/": [
        "*"
      ],
      "/somedir": [
        "list",
        "download"
      ]
    },
    "upload_bandwidth": 0,
    "download_bandwidth": 0,
    "upload_data_transfer": 0,
    "download_data_transfer": 0,
    "total_data_transfer": 0,
    "expires_in": 0,
    "filters": {
      "allowed_ip": [
        "192.0.2.0/24",
        "2001:db8::/32"
      ],
      "denied_ip": [
        "172.16.0.0/16"
      ],
      "denied_login_methods": [
        "publickey"
      ],
      "denied_protocols": [
        "SSH"
      ],
      "file_patterns": [
        {
          "path": "string",
          "allowed_patterns": [
            "*.jpg",
            "a*b?.png"
          ],
          "denied_patterns": [
            "*.zip"
          ],
          "deny_policy": 0
        }
      ],
      "max_upload_file_size": 0,
      "tls_username": "string",
      "hooks": {
        "external_auth_disabled": false,
        "pre_login_disabled": false,
        "check_password_disabled": false
      },
      "disable_fs_checks": false,
      "web_client": [
        "publickey-change-disabled"
      ],
      "allow_api_key_auth": true,
      "user_type": "",
      "bandwidth_limits": [
        {
          "sources": [
            "string"
          ],
          "upload_bandwidth": 0,
          "download_bandwidth": 0
        }
      ],
      "external_auth_cache_time": 0,
      "start_directory": "string",
      "two_factor_protocols": [
        "SSH"
      ],
      "ftp_security": 0,
      "is_anonymous": true,
      "default_shares_expiration": 0,
      "max_shares_expiration": 0,
      "password_expiration": 0,
      "password_strength": 0,
      "access_time": [
        {
          "day_of_week": 0,
          "from": "string",
          "to": "string"
        }
      ]
    },
    "filesystem": {
      "provider": 0,
      "osconfig": {
        "read_buffer_size": 0,
        "write_buffer_size": 0
      },
      "s3config": {
        "bucket": "string",
        "region": "string",
        "access_key": "string",
        "access_secret": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "sse_customer_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "role_arn": "string",
        "session_token": "string",
        "endpoint": "string",
        "storage_class": "string",
        "acl": "string",
        "upload_part_size": 0,
        "upload_concurrency": 0,
        "upload_part_max_time": 0,
        "download_part_size": 0,
        "download_concurrency": 0,
        "download_part_max_time": 0,
        "force_path_style": true,
        "key_prefix": "folder/subfolder/"
      },
      "gcsconfig": {
        "bucket": "string",
        "credentials": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "automatic_credentials": 0,
        "storage_class": "string",
        "acl": "string",
        "key_prefix": "folder/subfolder/",
        "upload_part_size": 0,
        "upload_part_max_time": 0
      },
      "azblobconfig": {
        "container": "string",
        "account_name": "string",
        "account_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "sas_url": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "endpoint": "string",
        "upload_part_size": 0,
        "upload_concurrency": 0,
        "download_part_size": 0,
        "download_concurrency": 0,
        "access_tier": "",
        "key_prefix": "folder/subfolder/",
        "use_emulator": true
      },
      "cryptconfig": {
        "passphrase": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "read_buffer_size": 0,
        "write_buffer_size": 0
      },
      "sftpconfig": {
        "endpoint": "string",
        "username": "string",
        "password": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "private_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "key_passphrase": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "fingerprints": [
          "string"
        ],
        "prefix": "string",
        "disable_concurrent_reads": true,
        "buffer_size": 2,
        "equality_check_mode": 0
      },
      "httpconfig": {
        "endpoint": "string",
        "username": "string",
        "password": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "api_key": {
          "status": "Plain",
          "payload": "string",
          "key": "string",
          "additional_data": "string",
          "mode": 0
        },
        "skip_tls_verify": true,
        "equality_check_mode": 0
      }
    }
  },
  "virtual_folders": [
    {
      "id": 1,
      "name": "string",
      "mapped_path": "string",
      "description": "string",
      "used_quota_size": 0,
      "used_quota_files": 0,
      "last_quota_update": 0,
      "users": [
        "string"
      ],
      "filesystem": {
        "provider": 0,
        "osconfig": {
          "read_buffer_size": 0,
          "write_buffer_size": 0
        },
        "s3config": {
          "bucket": "string",
          "region": "string",
          "access_key": "string",
          "access_secret": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "sse_customer_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "role_arn": "string",
          "session_token": "string",
          "endpoint": "string",
          "storage_class": "string",
          "acl": "string",
          "upload_part_size": 0,
          "upload_concurrency": 0,
          "upload_part_max_time": 0,
          "download_part_size": 0,
          "download_concurrency": 0,
          "download_part_max_time": 0,
          "force_path_style": true,
          "key_prefix": "folder/subfolder/"
        },
        "gcsconfig": {
          "bucket": "string",
          "credentials": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "automatic_credentials": 0,
          "storage_class": "string",
          "acl": "string",
          "key_prefix": "folder/subfolder/",
          "upload_part_size": 0,
          "upload_part_max_time": 0
        },
        "azblobconfig": {
          "container": "string",
          "account_name": "string",
          "account_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "sas_url": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "endpoint": "string",
          "upload_part_size": 0,
          "upload_concurrency": 0,
          "download_part_size": 0,
          "download_concurrency": 0,
          "access_tier": "",
          "key_prefix": "folder/subfolder/",
          "use_emulator": true
        },
        "cryptconfig": {
          "passphrase": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "read_buffer_size": 0,
          "write_buffer_size": 0
        },
        "sftpconfig": {
          "endpoint": "string",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "private_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "key_passphrase": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "fingerprints": [
            "string"
          ],
          "prefix": "string",
          "disable_concurrent_reads": true,
          "buffer_size": 2,
          "equality_check_mode": 0
        },
        "httpconfig": {
          "endpoint": "string",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "api_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "skip_tls_verify": true,
          "equality_check_mode": 0
        }
      },
      "virtual_path": "string",
      "quota_size": 0,
      "quota_files": 0,
      "subpath": "string"
    }
  ],
  "users": [
    "string"
  ],
  "admins": [
    "string"
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|integer(int32)|false|none|none|
|name|string|false|none|name is unique|
|description|string|false|none|optional description|
|created_at|integer(int64)|false|none|creation time as unix timestamp in milliseconds|
|updated_at|integer(int64)|false|none|last update time as unix timestamp in milliseconds|
|user_settings|[GroupUserSettings](#schemagroupusersettings)|false|none|none|
|virtual_folders|[[VirtualFolder](#schemavirtualfolder)]|false|none|mapping between virtual SFTPGo paths and folders|
|users|[string]|false|none|list of usernames associated with this group|
|admins|[string]|false|none|list of admins usernames associated with this group|

<h2 id="tocS_GroupMapping">GroupMapping</h2>
<!-- backwards compatibility -->
<a id="schemagroupmapping"></a>
<a id="schema_GroupMapping"></a>
<a id="tocSgroupmapping"></a>
<a id="tocsgroupmapping"></a>

```json
{
  "name": "string",
  "type": 1
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|name|string|false|none|group name|
|type|integer|false|none|Group type:<br>  * `1` - Primary group<br>  * `2` - Secondary group<br>  * `3` - Membership only, no settings are inherited from this group type<br>|

#### Enumerated Values

|Property|Value|
|---|---|
|type|1|
|type|2|
|type|3|

<h2 id="tocS_AdminGroupMappingOptions">AdminGroupMappingOptions</h2>
<!-- backwards compatibility -->
<a id="schemaadmingroupmappingoptions"></a>
<a id="schema_AdminGroupMappingOptions"></a>
<a id="tocSadmingroupmappingoptions"></a>
<a id="tocsadmingroupmappingoptions"></a>

```json
{
  "add_to_users_as": 0
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|add_to_users_as|integer|false|none|Add to new users as:<br>  * `0` - the admin's group will be added as membership group for new users<br>  * `1` - the admin's group will be added as primary group for new users<br>  * `2` - the admin's group will be added as secondary group for new users<br>|

#### Enumerated Values

|Property|Value|
|---|---|
|add_to_users_as|0|
|add_to_users_as|1|
|add_to_users_as|2|

<h2 id="tocS_AdminGroupMapping">AdminGroupMapping</h2>
<!-- backwards compatibility -->
<a id="schemaadmingroupmapping"></a>
<a id="schema_AdminGroupMapping"></a>
<a id="tocSadmingroupmapping"></a>
<a id="tocsadmingroupmapping"></a>

```json
{
  "name": "string",
  "options": {
    "add_to_users_as": 0
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|name|string|false|none|group name|
|options|[AdminGroupMappingOptions](#schemaadmingroupmappingoptions)|false|none|none|

<h2 id="tocS_BackupData">BackupData</h2>
<!-- backwards compatibility -->
<a id="schemabackupdata"></a>
<a id="schema_BackupData"></a>
<a id="tocSbackupdata"></a>
<a id="tocsbackupdata"></a>

```json
{
  "users": [
    {
      "id": 1,
      "status": 0,
      "username": "string",
      "email": "user@example.com",
      "description": "string",
      "expiration_date": 0,
      "password": "password",
      "public_keys": [
        "ecdsa-sha2-nistp256 AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABBBEUWwDwEWhTbF0MqAsp/oXK1HR2cElhM8oo1uVmL3ZeDKDiTm4ljMr92wfTgIGDqIoxmVqgYIkAOAhuykAVWBzc= user@host"
      ],
      "has_password": true,
      "home_dir": "string",
      "virtual_folders": [
        {
          "id": 1,
          "name": "string",
          "mapped_path": "string",
          "description": "string",
          "used_quota_size": 0,
          "used_quota_files": 0,
          "last_quota_update": 0,
          "users": [
            "string"
          ],
          "filesystem": {
            "provider": 0,
            "osconfig": {
              "read_buffer_size": 0,
              "write_buffer_size": 0
            },
            "s3config": {
              "bucket": "string",
              "region": "string",
              "access_key": "string",
              "access_secret": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "sse_customer_key": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "role_arn": "string",
              "session_token": "string",
              "endpoint": "string",
              "storage_class": "string",
              "acl": "string",
              "upload_part_size": 0,
              "upload_concurrency": 0,
              "upload_part_max_time": 0,
              "download_part_size": 0,
              "download_concurrency": 0,
              "download_part_max_time": 0,
              "force_path_style": true,
              "key_prefix": "folder/subfolder/"
            },
            "gcsconfig": {
              "bucket": "string",
              "credentials": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "automatic_credentials": 0,
              "storage_class": "string",
              "acl": "string",
              "key_prefix": "folder/subfolder/",
              "upload_part_size": 0,
              "upload_part_max_time": 0
            },
            "azblobconfig": {
              "container": "string",
              "account_name": "string",
              "account_key": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "sas_url": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "endpoint": "string",
              "upload_part_size": 0,
              "upload_concurrency": 0,
              "download_part_size": 0,
              "download_concurrency": 0,
              "access_tier": "",
              "key_prefix": "folder/subfolder/",
              "use_emulator": true
            },
            "cryptconfig": {
              "passphrase": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "read_buffer_size": 0,
              "write_buffer_size": 0
            },
            "sftpconfig": {
              "endpoint": "string",
              "username": "string",
              "password": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "private_key": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "key_passphrase": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "fingerprints": [
                "string"
              ],
              "prefix": "string",
              "disable_concurrent_reads": true,
              "buffer_size": 2,
              "equality_check_mode": 0
            },
            "httpconfig": {
              "endpoint": "string",
              "username": "string",
              "password": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "api_key": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "skip_tls_verify": true,
              "equality_check_mode": 0
            }
          },
          "virtual_path": "string",
          "quota_size": 0,
          "quota_files": 0,
          "subpath": "string"
        }
      ],
      "uid": 0,
      "gid": 0,
      "max_sessions": 0,
      "quota_size": 0,
      "quota_files": 0,
      "permissions": {
        "/": [
          "*"
        ],
        "/somedir": [
          "list",
          "download"
        ]
      },
      "used_quota_size": 0,
      "used_quota_files": 0,
      "last_quota_update": 0,
      "upload_bandwidth": 0,
      "download_bandwidth": 0,
      "upload_data_transfer": 0,
      "download_data_transfer": 0,
      "total_data_transfer": 0,
      "used_upload_data_transfer": 0,
      "used_download_data_transfer": 0,
      "created_at": 0,
      "updated_at": 0,
      "last_login": 0,
      "first_download": 0,
      "first_upload": 0,
      "last_password_change": 0,
      "filters": {
        "allowed_ip": [
          "192.0.2.0/24",
          "2001:db8::/32"
        ],
        "denied_ip": [
          "172.16.0.0/16"
        ],
        "denied_login_methods": [
          "publickey"
        ],
        "denied_protocols": [
          "SSH"
        ],
        "file_patterns": [
          {
            "path": "string",
            "allowed_patterns": [
              "*.jpg",
              "a*b?.png"
            ],
            "denied_patterns": [
              "*.zip"
            ],
            "deny_policy": 0
          }
        ],
        "max_upload_file_size": 0,
        "tls_username": "string",
        "hooks": {
          "external_auth_disabled": false,
          "pre_login_disabled": false,
          "check_password_disabled": false
        },
        "disable_fs_checks": false,
        "web_client": [
          "publickey-change-disabled"
        ],
        "allow_api_key_auth": true,
        "user_type": "",
        "bandwidth_limits": [
          {
            "sources": [
              "string"
            ],
            "upload_bandwidth": 0,
            "download_bandwidth": 0
          }
        ],
        "external_auth_cache_time": 0,
        "start_directory": "string",
        "two_factor_protocols": [
          "SSH"
        ],
        "ftp_security": 0,
        "is_anonymous": true,
        "default_shares_expiration": 0,
        "max_shares_expiration": 0,
        "password_expiration": 0,
        "password_strength": 0,
        "access_time": [
          {
            "day_of_week": 0,
            "from": "string",
            "to": "string"
          }
        ],
        "require_password_change": true,
        "totp_config": {
          "enabled": true,
          "config_name": "string",
          "secret": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "protocols": [
            "SSH"
          ]
        },
        "recovery_codes": [
          {
            "secret": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "used": true
          }
        ],
        "tls_certs": [
          "string"
        ],
        "additional_emails": [
          "user@example.com"
        ]
      },
      "filesystem": {
        "provider": 0,
        "osconfig": {
          "read_buffer_size": 0,
          "write_buffer_size": 0
        },
        "s3config": {
          "bucket": "string",
          "region": "string",
          "access_key": "string",
          "access_secret": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "sse_customer_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "role_arn": "string",
          "session_token": "string",
          "endpoint": "string",
          "storage_class": "string",
          "acl": "string",
          "upload_part_size": 0,
          "upload_concurrency": 0,
          "upload_part_max_time": 0,
          "download_part_size": 0,
          "download_concurrency": 0,
          "download_part_max_time": 0,
          "force_path_style": true,
          "key_prefix": "folder/subfolder/"
        },
        "gcsconfig": {
          "bucket": "string",
          "credentials": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "automatic_credentials": 0,
          "storage_class": "string",
          "acl": "string",
          "key_prefix": "folder/subfolder/",
          "upload_part_size": 0,
          "upload_part_max_time": 0
        },
        "azblobconfig": {
          "container": "string",
          "account_name": "string",
          "account_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "sas_url": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "endpoint": "string",
          "upload_part_size": 0,
          "upload_concurrency": 0,
          "download_part_size": 0,
          "download_concurrency": 0,
          "access_tier": "",
          "key_prefix": "folder/subfolder/",
          "use_emulator": true
        },
        "cryptconfig": {
          "passphrase": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "read_buffer_size": 0,
          "write_buffer_size": 0
        },
        "sftpconfig": {
          "endpoint": "string",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "private_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "key_passphrase": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "fingerprints": [
            "string"
          ],
          "prefix": "string",
          "disable_concurrent_reads": true,
          "buffer_size": 2,
          "equality_check_mode": 0
        },
        "httpconfig": {
          "endpoint": "string",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "api_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "skip_tls_verify": true,
          "equality_check_mode": 0
        }
      },
      "additional_info": "string",
      "groups": [
        {
          "name": "string",
          "type": 1
        }
      ],
      "oidc_custom_fields": {},
      "role": "string"
    }
  ],
  "folders": [
    {
      "id": 1,
      "name": "string",
      "mapped_path": "string",
      "description": "string",
      "used_quota_size": 0,
      "used_quota_files": 0,
      "last_quota_update": 0,
      "users": [
        "string"
      ],
      "filesystem": {
        "provider": 0,
        "osconfig": {
          "read_buffer_size": 0,
          "write_buffer_size": 0
        },
        "s3config": {
          "bucket": "string",
          "region": "string",
          "access_key": "string",
          "access_secret": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "sse_customer_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "role_arn": "string",
          "session_token": "string",
          "endpoint": "string",
          "storage_class": "string",
          "acl": "string",
          "upload_part_size": 0,
          "upload_concurrency": 0,
          "upload_part_max_time": 0,
          "download_part_size": 0,
          "download_concurrency": 0,
          "download_part_max_time": 0,
          "force_path_style": true,
          "key_prefix": "folder/subfolder/"
        },
        "gcsconfig": {
          "bucket": "string",
          "credentials": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "automatic_credentials": 0,
          "storage_class": "string",
          "acl": "string",
          "key_prefix": "folder/subfolder/",
          "upload_part_size": 0,
          "upload_part_max_time": 0
        },
        "azblobconfig": {
          "container": "string",
          "account_name": "string",
          "account_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "sas_url": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "endpoint": "string",
          "upload_part_size": 0,
          "upload_concurrency": 0,
          "download_part_size": 0,
          "download_concurrency": 0,
          "access_tier": "",
          "key_prefix": "folder/subfolder/",
          "use_emulator": true
        },
        "cryptconfig": {
          "passphrase": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "read_buffer_size": 0,
          "write_buffer_size": 0
        },
        "sftpconfig": {
          "endpoint": "string",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "private_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "key_passphrase": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "fingerprints": [
            "string"
          ],
          "prefix": "string",
          "disable_concurrent_reads": true,
          "buffer_size": 2,
          "equality_check_mode": 0
        },
        "httpconfig": {
          "endpoint": "string",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "api_key": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "skip_tls_verify": true,
          "equality_check_mode": 0
        }
      }
    }
  ],
  "groups": [
    {
      "id": 1,
      "name": "string",
      "description": "string",
      "created_at": 0,
      "updated_at": 0,
      "user_settings": {
        "home_dir": "string",
        "max_sessions": 0,
        "quota_size": 0,
        "quota_files": 0,
        "permissions": {
          "/": [
            "*"
          ],
          "/somedir": [
            "list",
            "download"
          ]
        },
        "upload_bandwidth": 0,
        "download_bandwidth": 0,
        "upload_data_transfer": 0,
        "download_data_transfer": 0,
        "total_data_transfer": 0,
        "expires_in": 0,
        "filters": {
          "allowed_ip": [
            "192.0.2.0/24",
            "2001:db8::/32"
          ],
          "denied_ip": [
            "172.16.0.0/16"
          ],
          "denied_login_methods": [
            "publickey"
          ],
          "denied_protocols": [
            "SSH"
          ],
          "file_patterns": [
            {
              "path": "string",
              "allowed_patterns": [
                "*.jpg",
                "a*b?.png"
              ],
              "denied_patterns": [
                "*.zip"
              ],
              "deny_policy": 0
            }
          ],
          "max_upload_file_size": 0,
          "tls_username": "string",
          "hooks": {
            "external_auth_disabled": false,
            "pre_login_disabled": false,
            "check_password_disabled": false
          },
          "disable_fs_checks": false,
          "web_client": [
            "publickey-change-disabled"
          ],
          "allow_api_key_auth": true,
          "user_type": "",
          "bandwidth_limits": [
            {
              "sources": [
                "string"
              ],
              "upload_bandwidth": 0,
              "download_bandwidth": 0
            }
          ],
          "external_auth_cache_time": 0,
          "start_directory": "string",
          "two_factor_protocols": [
            "SSH"
          ],
          "ftp_security": 0,
          "is_anonymous": true,
          "default_shares_expiration": 0,
          "max_shares_expiration": 0,
          "password_expiration": 0,
          "password_strength": 0,
          "access_time": [
            {
              "day_of_week": 0,
              "from": "string",
              "to": "string"
            }
          ]
        },
        "filesystem": {
          "provider": 0,
          "osconfig": {
            "read_buffer_size": 0,
            "write_buffer_size": 0
          },
          "s3config": {
            "bucket": "string",
            "region": "string",
            "access_key": "string",
            "access_secret": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "sse_customer_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "role_arn": "string",
            "session_token": "string",
            "endpoint": "string",
            "storage_class": "string",
            "acl": "string",
            "upload_part_size": 0,
            "upload_concurrency": 0,
            "upload_part_max_time": 0,
            "download_part_size": 0,
            "download_concurrency": 0,
            "download_part_max_time": 0,
            "force_path_style": true,
            "key_prefix": "folder/subfolder/"
          },
          "gcsconfig": {
            "bucket": "string",
            "credentials": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "automatic_credentials": 0,
            "storage_class": "string",
            "acl": "string",
            "key_prefix": "folder/subfolder/",
            "upload_part_size": 0,
            "upload_part_max_time": 0
          },
          "azblobconfig": {
            "container": "string",
            "account_name": "string",
            "account_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "sas_url": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "endpoint": "string",
            "upload_part_size": 0,
            "upload_concurrency": 0,
            "download_part_size": 0,
            "download_concurrency": 0,
            "access_tier": "",
            "key_prefix": "folder/subfolder/",
            "use_emulator": true
          },
          "cryptconfig": {
            "passphrase": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "read_buffer_size": 0,
            "write_buffer_size": 0
          },
          "sftpconfig": {
            "endpoint": "string",
            "username": "string",
            "password": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "private_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "key_passphrase": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "fingerprints": [
              "string"
            ],
            "prefix": "string",
            "disable_concurrent_reads": true,
            "buffer_size": 2,
            "equality_check_mode": 0
          },
          "httpconfig": {
            "endpoint": "string",
            "username": "string",
            "password": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "api_key": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "skip_tls_verify": true,
            "equality_check_mode": 0
          }
        }
      },
      "virtual_folders": [
        {
          "id": 1,
          "name": "string",
          "mapped_path": "string",
          "description": "string",
          "used_quota_size": 0,
          "used_quota_files": 0,
          "last_quota_update": 0,
          "users": [
            "string"
          ],
          "filesystem": {
            "provider": 0,
            "osconfig": {
              "read_buffer_size": 0,
              "write_buffer_size": 0
            },
            "s3config": {
              "bucket": "string",
              "region": "string",
              "access_key": "string",
              "access_secret": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "sse_customer_key": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "role_arn": "string",
              "session_token": "string",
              "endpoint": "string",
              "storage_class": "string",
              "acl": "string",
              "upload_part_size": 0,
              "upload_concurrency": 0,
              "upload_part_max_time": 0,
              "download_part_size": 0,
              "download_concurrency": 0,
              "download_part_max_time": 0,
              "force_path_style": true,
              "key_prefix": "folder/subfolder/"
            },
            "gcsconfig": {
              "bucket": "string",
              "credentials": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "automatic_credentials": 0,
              "storage_class": "string",
              "acl": "string",
              "key_prefix": "folder/subfolder/",
              "upload_part_size": 0,
              "upload_part_max_time": 0
            },
            "azblobconfig": {
              "container": "string",
              "account_name": "string",
              "account_key": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "sas_url": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "endpoint": "string",
              "upload_part_size": 0,
              "upload_concurrency": 0,
              "download_part_size": 0,
              "download_concurrency": 0,
              "access_tier": "",
              "key_prefix": "folder/subfolder/",
              "use_emulator": true
            },
            "cryptconfig": {
              "passphrase": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "read_buffer_size": 0,
              "write_buffer_size": 0
            },
            "sftpconfig": {
              "endpoint": "string",
              "username": "string",
              "password": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "private_key": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "key_passphrase": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "fingerprints": [
                "string"
              ],
              "prefix": "string",
              "disable_concurrent_reads": true,
              "buffer_size": 2,
              "equality_check_mode": 0
            },
            "httpconfig": {
              "endpoint": "string",
              "username": "string",
              "password": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "api_key": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "skip_tls_verify": true,
              "equality_check_mode": 0
            }
          },
          "virtual_path": "string",
          "quota_size": 0,
          "quota_files": 0,
          "subpath": "string"
        }
      ],
      "users": [
        "string"
      ],
      "admins": [
        "string"
      ]
    }
  ],
  "admins": [
    {
      "id": 1,
      "status": 0,
      "username": "string",
      "description": "string",
      "password": "password",
      "email": "user@example.com",
      "permissions": [
        "*"
      ],
      "filters": {
        "allow_list": [
          "192.0.2.0/24",
          "2001:db8::/32"
        ],
        "allow_api_key_auth": true,
        "require_two_factor": true,
        "require_password_change": true,
        "totp_config": {
          "enabled": true,
          "config_name": "string",
          "secret": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          }
        },
        "recovery_codes": [
          {
            "secret": {
              "status": "Plain",
              "payload": "string",
              "key": "string",
              "additional_data": "string",
              "mode": 0
            },
            "used": true
          }
        ],
        "preferences": {
          "hide_user_page_sections": 0,
          "default_users_expiration": 0
        }
      },
      "additional_info": "string",
      "groups": [
        {
          "name": "string",
          "options": {
            "add_to_users_as": 0
          }
        }
      ],
      "created_at": 0,
      "updated_at": 0,
      "last_login": 0,
      "role": "string"
    }
  ],
  "api_keys": [
    {
      "id": "string",
      "name": "string",
      "key": "password",
      "scope": 1,
      "created_at": 0,
      "updated_at": 0,
      "last_use_at": 0,
      "expires_at": 0,
      "description": "string",
      "user": "string",
      "admin": "string"
    }
  ],
  "shares": [
    {
      "id": "string",
      "name": "string",
      "description": "string",
      "scope": 1,
      "paths": [
        "/dir1",
        "/dir2/file.txt",
        "/dir3/subdir"
      ],
      "username": "string",
      "created_at": 0,
      "updated_at": 0,
      "last_use_at": 0,
      "expires_at": 0,
      "password": "string",
      "max_tokens": 0,
      "used_tokens": 0,
      "allow_from": [
        "192.0.2.0/24",
        "2001:db8::/32"
      ]
    }
  ],
  "event_actions": [
    {
      "id": 1,
      "name": "string",
      "description": "string",
      "type": 1,
      "options": {
        "http_config": {
          "endpoint": "https://example.com",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "headers": [
            {
              "key": "string",
              "value": "string"
            }
          ],
          "timeout": 1,
          "skip_tls_verify": true,
          "method": "GET",
          "query_parameters": [
            {
              "key": "string",
              "value": "string"
            }
          ],
          "body": "string",
          "parts": [
            {
              "name": "string",
              "headers": [
                {
                  "key": "string",
                  "value": "string"
                }
              ],
              "filepath": "string",
              "body": "string"
            }
          ]
        },
        "cmd_config": {
          "cmd": "string",
          "args": [
            "string"
          ],
          "timeout": 1,
          "env_vars": [
            {
              "key": "string",
              "value": "string"
            }
          ]
        },
        "email_config": {
          "recipients": [
            "string"
          ],
          "bcc": [
            "string"
          ],
          "subject": "string",
          "body": "string",
          "content_type": 0,
          "attachments": [
            "string"
          ]
        },
        "retention_config": {
          "folders": [
            {
              "path": "/",
              "retention": 24,
              "delete_empty_dirs": true
            }
          ]
        },
        "fs_config": {
          "type": 1,
          "renames": [
            {
              "key": "string",
              "value": "string",
              "update_modtime": true
            }
          ],
          "mkdirs": [
            "string"
          ],
          "deletes": [
            "string"
          ],
          "exist": [
            "string"
          ],
          "copy": [
            {
              "key": "string",
              "value": "string"
            }
          ],
          "compress": {
            "name": "string",
            "paths": [
              "string"
            ]
          }
        },
        "pwd_expiration_config": {
          "threshold": 0
        },
        "user_inactivity_config": {
          "disable_threshold": 0,
          "delete_threshold": 0
        },
        "idp_config": {
          "mode": 0,
          "template_user": "string",
          "template_admin": "string"
        }
      },
      "rules": [
        "string"
      ],
      "order": 0,
      "relation_options": {
        "is_failure_action": true,
        "stop_on_failure": true,
        "execute_sync": true
      }
    }
  ],
  "event_rules": [
    {
      "id": 1,
      "name": "string",
      "status": 0,
      "description": "string",
      "created_at": 0,
      "updated_at": 0,
      "trigger": 1,
      "conditions": {
        "fs_events": [
          "upload"
        ],
        "provider_events": [
          "add"
        ],
        "schedules": [
          {
            "hour": "string",
            "day_of_week": "string",
            "day_of_month": "string",
            "month": "string"
          }
        ],
        "idp_login_event": 0,
        "options": {
          "names": [
            {
              "pattern": "string",
              "inverse_match": true
            }
          ],
          "group_names": [
            {
              "pattern": "string",
              "inverse_match": true
            }
          ],
          "role_names": [
            {
              "pattern": "string",
              "inverse_match": true
            }
          ],
          "fs_paths": [
            {
              "pattern": "string",
              "inverse_match": true
            }
          ],
          "protocols": [
            "SFTP"
          ],
          "provider_objects": [
            "user"
          ],
          "min_size": 0,
          "max_size": 0,
          "event_statuses": [
            1
          ],
          "concurrent_execution": true
        }
      },
      "actions": [
        {
          "id": 1,
          "name": "string",
          "description": "string",
          "type": 1,
          "options": {
            "http_config": {
              "endpoint": "https://example.com",
              "username": "string",
              "password": {
                "status": "Plain",
                "payload": "string",
                "key": "string",
                "additional_data": "string",
                "mode": 0
              },
              "headers": [
                {
                  "key": "string",
                  "value": "string"
                }
              ],
              "timeout": 1,
              "skip_tls_verify": true,
              "method": "GET",
              "query_parameters": [
                {
                  "key": "string",
                  "value": "string"
                }
              ],
              "body": "string",
              "parts": [
                {
                  "name": "string",
                  "headers": [
                    {
                      "key": "string",
                      "value": "string"
                    }
                  ],
                  "filepath": "string",
                  "body": "string"
                }
              ]
            },
            "cmd_config": {
              "cmd": "string",
              "args": [
                "string"
              ],
              "timeout": 1,
              "env_vars": [
                {
                  "key": "string",
                  "value": "string"
                }
              ]
            },
            "email_config": {
              "recipients": [
                "string"
              ],
              "bcc": [
                "string"
              ],
              "subject": "string",
              "body": "string",
              "content_type": 0,
              "attachments": [
                "string"
              ]
            },
            "retention_config": {
              "folders": [
                {
                  "path": "/",
                  "retention": 24,
                  "delete_empty_dirs": true
                }
              ]
            },
            "fs_config": {
              "type": 1,
              "renames": [
                {
                  "key": "string",
                  "value": "string",
                  "update_modtime": true
                }
              ],
              "mkdirs": [
                "string"
              ],
              "deletes": [
                "string"
              ],
              "exist": [
                "string"
              ],
              "copy": [
                {
                  "key": "string",
                  "value": "string"
                }
              ],
              "compress": {
                "name": "string",
                "paths": [
                  "string"
                ]
              }
            },
            "pwd_expiration_config": {
              "threshold": 0
            },
            "user_inactivity_config": {
              "disable_threshold": 0,
              "delete_threshold": 0
            },
            "idp_config": {
              "mode": 0,
              "template_user": "string",
              "template_admin": "string"
            }
          },
          "rules": [
            "string"
          ],
          "order": 0,
          "relation_options": {
            "is_failure_action": true,
            "stop_on_failure": true,
            "execute_sync": true
          }
        }
      ]
    }
  ],
  "roles": [
    {
      "id": 1,
      "name": "string",
      "description": "string",
      "created_at": 0,
      "updated_at": 0,
      "users": [
        "string"
      ],
      "admins": [
        "string"
      ]
    }
  ],
  "version": 0
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|users|[[User](#schemauser)]|false|none|none|
|folders|[[BaseVirtualFolder](#schemabasevirtualfolder)]|false|none|none|
|groups|[[Group](#schemagroup)]|false|none|none|
|admins|[[Admin](#schemaadmin)]|false|none|none|
|api_keys|[[APIKey](#schemaapikey)]|false|none|none|
|shares|[[Share](#schemashare)]|false|none|none|
|event_actions|[[EventAction](#schemaeventaction)]|false|none|none|
|event_rules|[[EventRule](#schemaeventrule)]|false|none|none|
|roles|[[Role](#schemarole)]|false|none|none|
|version|integer|false|none|none|

<h2 id="tocS_PwdChange">PwdChange</h2>
<!-- backwards compatibility -->
<a id="schemapwdchange"></a>
<a id="schema_PwdChange"></a>
<a id="tocSpwdchange"></a>
<a id="tocspwdchange"></a>

```json
{
  "current_password": "string",
  "new_password": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|current_password|string|false|none|none|
|new_password|string|false|none|none|

<h2 id="tocS_DirEntry">DirEntry</h2>
<!-- backwards compatibility -->
<a id="schemadirentry"></a>
<a id="schema_DirEntry"></a>
<a id="tocSdirentry"></a>
<a id="tocsdirentry"></a>

```json
{
  "name": "string",
  "size": 0,
  "mode": 0,
  "last_modified": "1970-01-01T00:00:00Z"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|name|string|false|none|name of the file (or subdirectory) described by the entry. This name is the final element of the path (the base name), not the entire path|
|size|integer(int64)|false|none|file size, omitted for folders and non regular files|
|mode|integer|false|none|File mode and permission bits. More details here: https://golang.org/pkg/io/fs/#FileMode.<br>Let's see some examples:<br>- for a directory mode&2147483648 != 0<br>- for a symlink mode&134217728 != 0<br>- for a regular file mode&2401763328 == 0<br>|
|last_modified|string(date-time)|false|none|none|

<h2 id="tocS_FsEvent">FsEvent</h2>
<!-- backwards compatibility -->
<a id="schemafsevent"></a>
<a id="schema_FsEvent"></a>
<a id="tocSfsevent"></a>
<a id="tocsfsevent"></a>

```json
{
  "id": "string",
  "timestamp": 0,
  "action": "download",
  "username": "string",
  "fs_path": "string",
  "fs_target_path": "string",
  "virtual_path": "string",
  "virtual_target_path": "string",
  "ssh_cmd": "string",
  "file_size": 0,
  "elapsed": 0,
  "status": 1,
  "protocol": "SSH",
  "ip": "string",
  "session_id": "string",
  "fs_provider": 0,
  "bucket": "string",
  "endpoint": "string",
  "open_flags": "string",
  "role": "string",
  "instance_id": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string|false|none|none|
|timestamp|integer(int64)|false|none|unix timestamp in nanoseconds|
|action|[FsEventAction](#schemafseventaction)|false|none|none|
|username|string|false|none|none|
|fs_path|string|false|none|none|
|fs_target_path|string|false|none|none|
|virtual_path|string|false|none|none|
|virtual_target_path|string|false|none|none|
|ssh_cmd|string|false|none|none|
|file_size|integer(int64)|false|none|none|
|elapsed|integer(int64)|false|none|elapsed time as milliseconds|
|status|[FsEventStatus](#schemafseventstatus)|false|none|Event status:<br>  * `1` - no error<br>  * `2` - generic error<br>  * `3` - quota exceeded error<br>|
|protocol|[EventProtocols](#schemaeventprotocols)|false|none|Protocols:<br>  * `SSH` - SSH commands<br>  * `SFTP` - SFTP protocol<br>  * `SCP` - SCP protocol<br>  * `FTP` - plain FTP and FTPES/FTPS<br>  * `DAV` - WebDAV<br>  * `HTTP` - WebClient/REST API<br>  * `HTTPShare` - the event is generated in a public share<br>  * `DataRetention` - the event is generated by a data retention check<br>  * `EventAction` - the event is generated by an EventManager action<br>  * `OIDC` - OpenID Connect<br>|
|ip|string|false|none|none|
|session_id|string|false|none|none|
|fs_provider|[FsProviders](#schemafsproviders)|false|none|Filesystem providers:<br>  * `0` - Local filesystem<br>  * `1` - S3 Compatible Object Storage<br>  * `2` - Google Cloud Storage<br>  * `3` - Azure Blob Storage<br>  * `4` - Local filesystem encrypted<br>  * `5` - SFTP<br>  * `6` - HTTP filesystem<br>|
|bucket|string|false|none|none|
|endpoint|string|false|none|none|
|open_flags|string|false|none|none|
|role|string|false|none|none|
|instance_id|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|action|download|
|action|upload|
|action|first-upload|
|action|first-download|
|action|delete|
|action|rename|
|action|mkdir|
|action|rmdir|
|action|ssh_cmd|
|status|1|
|status|2|
|status|3|
|protocol|SSH|
|protocol|SFTP|
|protocol|SCP|
|protocol|FTP|
|protocol|DAV|
|protocol|HTTP|
|protocol|HTTPShare|
|protocol|DataRetention|
|protocol|EventAction|
|protocol|OIDC|
|fs_provider|0|
|fs_provider|1|
|fs_provider|2|
|fs_provider|3|
|fs_provider|4|
|fs_provider|5|
|fs_provider|6|

<h2 id="tocS_ProviderEvent">ProviderEvent</h2>
<!-- backwards compatibility -->
<a id="schemaproviderevent"></a>
<a id="schema_ProviderEvent"></a>
<a id="tocSproviderevent"></a>
<a id="tocsproviderevent"></a>

```json
{
  "id": "string",
  "timestamp": 0,
  "action": "add",
  "username": "string",
  "ip": "string",
  "object_type": "user",
  "object_name": "string",
  "object_data": "string",
  "role": "string",
  "instance_id": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string|false|none|none|
|timestamp|integer(int64)|false|none|unix timestamp in nanoseconds|
|action|[ProviderEventAction](#schemaprovidereventaction)|false|none|none|
|username|string|false|none|none|
|ip|string|false|none|none|
|object_type|[ProviderEventObjectType](#schemaprovidereventobjecttype)|false|none|none|
|object_name|string|false|none|none|
|object_data|string(byte)|false|none|base64 of the JSON serialized object with sensitive fields removed|
|role|string|false|none|none|
|instance_id|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|action|add|
|action|update|
|action|delete|
|object_type|user|
|object_type|folder|
|object_type|group|
|object_type|admin|
|object_type|api_key|
|object_type|share|
|object_type|event_action|
|object_type|event_rule|
|object_type|role|

<h2 id="tocS_LogEvent">LogEvent</h2>
<!-- backwards compatibility -->
<a id="schemalogevent"></a>
<a id="schema_LogEvent"></a>
<a id="tocSlogevent"></a>
<a id="tocslogevent"></a>

```json
{
  "id": "string",
  "timestamp": 0,
  "event": 1,
  "protocol": "SSH",
  "username": "string",
  "ip": "string",
  "message": "string",
  "role": "string",
  "instance_id": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string|false|none|none|
|timestamp|integer(int64)|false|none|unix timestamp in nanoseconds|
|event|[LogEventType](#schemalogeventtype)|false|none|Event status:<br>  * `1` - Login failed<br>  * `2` - Login failed non-existent user<br>  * `3` - No login tried<br>  * `4` - Algorithm negotiation failed<br>  * `5` - Login succeeded<br>|
|protocol|[EventProtocols](#schemaeventprotocols)|false|none|Protocols:<br>  * `SSH` - SSH commands<br>  * `SFTP` - SFTP protocol<br>  * `SCP` - SCP protocol<br>  * `FTP` - plain FTP and FTPES/FTPS<br>  * `DAV` - WebDAV<br>  * `HTTP` - WebClient/REST API<br>  * `HTTPShare` - the event is generated in a public share<br>  * `DataRetention` - the event is generated by a data retention check<br>  * `EventAction` - the event is generated by an EventManager action<br>  * `OIDC` - OpenID Connect<br>|
|username|string|false|none|none|
|ip|string|false|none|none|
|message|string|false|none|none|
|role|string|false|none|none|
|instance_id|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|event|1|
|event|2|
|event|3|
|event|4|
|event|5|
|protocol|SSH|
|protocol|SFTP|
|protocol|SCP|
|protocol|FTP|
|protocol|DAV|
|protocol|HTTP|
|protocol|HTTPShare|
|protocol|DataRetention|
|protocol|EventAction|
|protocol|OIDC|

<h2 id="tocS_KeyValue">KeyValue</h2>
<!-- backwards compatibility -->
<a id="schemakeyvalue"></a>
<a id="schema_KeyValue"></a>
<a id="tocSkeyvalue"></a>
<a id="tocskeyvalue"></a>

```json
{
  "key": "string",
  "value": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|key|string|false|none|none|
|value|string|false|none|none|

<h2 id="tocS_RenameConfig">RenameConfig</h2>
<!-- backwards compatibility -->
<a id="schemarenameconfig"></a>
<a id="schema_RenameConfig"></a>
<a id="tocSrenameconfig"></a>
<a id="tocsrenameconfig"></a>

```json
{
  "key": "string",
  "value": "string",
  "update_modtime": true
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|key|string|false|none|none|
|value|string|false|none|none|
|update_modtime|boolean|false|none|Update modification time. This setting is not recursive and only applies to storage providers that support changing modification times|

<h2 id="tocS_HTTPPart">HTTPPart</h2>
<!-- backwards compatibility -->
<a id="schemahttppart"></a>
<a id="schema_HTTPPart"></a>
<a id="tocShttppart"></a>
<a id="tocshttppart"></a>

```json
{
  "name": "string",
  "headers": [
    {
      "key": "string",
      "value": "string"
    }
  ],
  "filepath": "string",
  "body": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|name|string|false|none|none|
|headers|[[KeyValue](#schemakeyvalue)]|false|none|Additional headers. Content-Disposition header is automatically set. Content-Type header is automatically detect for files to attach|
|filepath|string|false|none|path to the file to be sent as an attachment|
|body|string|false|none|none|

<h2 id="tocS_EventActionHTTPConfig">EventActionHTTPConfig</h2>
<!-- backwards compatibility -->
<a id="schemaeventactionhttpconfig"></a>
<a id="schema_EventActionHTTPConfig"></a>
<a id="tocSeventactionhttpconfig"></a>
<a id="tocseventactionhttpconfig"></a>

```json
{
  "endpoint": "https://example.com",
  "username": "string",
  "password": {
    "status": "Plain",
    "payload": "string",
    "key": "string",
    "additional_data": "string",
    "mode": 0
  },
  "headers": [
    {
      "key": "string",
      "value": "string"
    }
  ],
  "timeout": 1,
  "skip_tls_verify": true,
  "method": "GET",
  "query_parameters": [
    {
      "key": "string",
      "value": "string"
    }
  ],
  "body": "string",
  "parts": [
    {
      "name": "string",
      "headers": [
        {
          "key": "string",
          "value": "string"
        }
      ],
      "filepath": "string",
      "body": "string"
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|endpoint|string|false|none|HTTP endpoint|
|username|string|false|none|none|
|password|[Secret](#schemasecret)|false|none|The secret is encrypted before saving, so to set a new secret you must provide a payload and set the status to "Plain". The encryption key and additional data will be generated automatically. If you set the status to "Redacted" the existing secret will be preserved|
|headers|[[KeyValue](#schemakeyvalue)]|false|none|headers to add|
|timeout|integer|false|none|Ignored for multipart requests with files as attachments|
|skip_tls_verify|boolean|false|none|if enabled the HTTP client accepts any TLS certificate presented by the server and any host name in that certificate. In this mode, TLS is susceptible to man-in-the-middle attacks. This should be used only for testing.|
|method|string|false|none|none|
|query_parameters|[[KeyValue](#schemakeyvalue)]|false|none|none|
|body|string|false|none|HTTP POST/PUT body|
|parts|[[HTTPPart](#schemahttppart)]|false|none|Multipart requests allow to combine one or more sets of data into a single body. For each part, you can set a file path or a body as text. Placeholders are supported in file path, body, header values.|

#### Enumerated Values

|Property|Value|
|---|---|
|method|GET|
|method|POST|
|method|PUT|
|method|DELETE|

<h2 id="tocS_EventActionCommandConfig">EventActionCommandConfig</h2>
<!-- backwards compatibility -->
<a id="schemaeventactioncommandconfig"></a>
<a id="schema_EventActionCommandConfig"></a>
<a id="tocSeventactioncommandconfig"></a>
<a id="tocseventactioncommandconfig"></a>

```json
{
  "cmd": "string",
  "args": [
    "string"
  ],
  "timeout": 1,
  "env_vars": [
    {
      "key": "string",
      "value": "string"
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|cmd|string|false|none|absolute path to the command to execute|
|args|[string]|false|none|command line arguments|
|timeout|integer|false|none|none|
|env_vars|[[KeyValue](#schemakeyvalue)]|false|none|none|

<h2 id="tocS_EventActionEmailConfig">EventActionEmailConfig</h2>
<!-- backwards compatibility -->
<a id="schemaeventactionemailconfig"></a>
<a id="schema_EventActionEmailConfig"></a>
<a id="tocSeventactionemailconfig"></a>
<a id="tocseventactionemailconfig"></a>

```json
{
  "recipients": [
    "string"
  ],
  "bcc": [
    "string"
  ],
  "subject": "string",
  "body": "string",
  "content_type": 0,
  "attachments": [
    "string"
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|recipients|[string]|false|none|none|
|bcc|[string]|false|none|none|
|subject|string|false|none|none|
|body|string|false|none|none|
|content_type|integer|false|none|Content type:<br>  * `0` text/plain<br>  * `1` text/html<br>|
|attachments|[string]|false|none|list of file paths to attach. The total size is limited to 10 MB|

#### Enumerated Values

|Property|Value|
|---|---|
|content_type|0|
|content_type|1|

<h2 id="tocS_EventActionDataRetentionConfig">EventActionDataRetentionConfig</h2>
<!-- backwards compatibility -->
<a id="schemaeventactiondataretentionconfig"></a>
<a id="schema_EventActionDataRetentionConfig"></a>
<a id="tocSeventactiondataretentionconfig"></a>
<a id="tocseventactiondataretentionconfig"></a>

```json
{
  "folders": [
    {
      "path": "/",
      "retention": 24,
      "delete_empty_dirs": true
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|folders|[[FolderRetention](#schemafolderretention)]|false|none|none|

<h2 id="tocS_EventActionFsCompress">EventActionFsCompress</h2>
<!-- backwards compatibility -->
<a id="schemaeventactionfscompress"></a>
<a id="schema_EventActionFsCompress"></a>
<a id="tocSeventactionfscompress"></a>
<a id="tocseventactionfscompress"></a>

```json
{
  "name": "string",
  "paths": [
    "string"
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|name|string|false|none|Full path to the (zip) archive to create. The parent dir must exist|
|paths|[string]|false|none|paths to add the archive|

<h2 id="tocS_EventActionFilesystemConfig">EventActionFilesystemConfig</h2>
<!-- backwards compatibility -->
<a id="schemaeventactionfilesystemconfig"></a>
<a id="schema_EventActionFilesystemConfig"></a>
<a id="tocSeventactionfilesystemconfig"></a>
<a id="tocseventactionfilesystemconfig"></a>

```json
{
  "type": 1,
  "renames": [
    {
      "key": "string",
      "value": "string",
      "update_modtime": true
    }
  ],
  "mkdirs": [
    "string"
  ],
  "deletes": [
    "string"
  ],
  "exist": [
    "string"
  ],
  "copy": [
    {
      "key": "string",
      "value": "string"
    }
  ],
  "compress": {
    "name": "string",
    "paths": [
      "string"
    ]
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|[FilesystemActionTypes](#schemafilesystemactiontypes)|false|none|Supported filesystem action types:<br>  * `1` - Rename<br>  * `2` - Delete<br>  * `3` - Mkdis<br>  * `4` - Exist<br>  * `5` - Compress<br>  * `6` - Copy<br>|
|renames|[[RenameConfig](#schemarenameconfig)]|false|none|none|
|mkdirs|[string]|false|none|none|
|deletes|[string]|false|none|none|
|exist|[string]|false|none|none|
|copy|[[KeyValue](#schemakeyvalue)]|false|none|none|
|compress|[EventActionFsCompress](#schemaeventactionfscompress)|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|1|
|type|2|
|type|3|
|type|4|
|type|5|
|type|6|

<h2 id="tocS_EventActionPasswordExpiration">EventActionPasswordExpiration</h2>
<!-- backwards compatibility -->
<a id="schemaeventactionpasswordexpiration"></a>
<a id="schema_EventActionPasswordExpiration"></a>
<a id="tocSeventactionpasswordexpiration"></a>
<a id="tocseventactionpasswordexpiration"></a>

```json
{
  "threshold": 0
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|threshold|integer|false|none|An email notification will be generated for users whose password expires in a number of days less than or equal to this threshold|

<h2 id="tocS_EventActionUserInactivity">EventActionUserInactivity</h2>
<!-- backwards compatibility -->
<a id="schemaeventactionuserinactivity"></a>
<a id="schema_EventActionUserInactivity"></a>
<a id="tocSeventactionuserinactivity"></a>
<a id="tocseventactionuserinactivity"></a>

```json
{
  "disable_threshold": 0,
  "delete_threshold": 0
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|disable_threshold|integer|false|none|Inactivity threshold, in days, before disabling the account|
|delete_threshold|integer|false|none|Inactivity threshold, in days, before deleting the account|

<h2 id="tocS_EventActionIDPAccountCheck">EventActionIDPAccountCheck</h2>
<!-- backwards compatibility -->
<a id="schemaeventactionidpaccountcheck"></a>
<a id="schema_EventActionIDPAccountCheck"></a>
<a id="tocSeventactionidpaccountcheck"></a>
<a id="tocseventactionidpaccountcheck"></a>

```json
{
  "mode": 0,
  "template_user": "string",
  "template_admin": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|mode|integer|false|none|Account check mode:<br>  * `0` Create or update the account<br>  * `1` Create the account if it doesn't exist<br>|
|template_user|string|false|none|SFTPGo user template in JSON format|
|template_admin|string|false|none|SFTPGo admin template in JSON format|

#### Enumerated Values

|Property|Value|
|---|---|
|mode|0|
|mode|1|

<h2 id="tocS_BaseEventActionOptions">BaseEventActionOptions</h2>
<!-- backwards compatibility -->
<a id="schemabaseeventactionoptions"></a>
<a id="schema_BaseEventActionOptions"></a>
<a id="tocSbaseeventactionoptions"></a>
<a id="tocsbaseeventactionoptions"></a>

```json
{
  "http_config": {
    "endpoint": "https://example.com",
    "username": "string",
    "password": {
      "status": "Plain",
      "payload": "string",
      "key": "string",
      "additional_data": "string",
      "mode": 0
    },
    "headers": [
      {
        "key": "string",
        "value": "string"
      }
    ],
    "timeout": 1,
    "skip_tls_verify": true,
    "method": "GET",
    "query_parameters": [
      {
        "key": "string",
        "value": "string"
      }
    ],
    "body": "string",
    "parts": [
      {
        "name": "string",
        "headers": [
          {
            "key": "string",
            "value": "string"
          }
        ],
        "filepath": "string",
        "body": "string"
      }
    ]
  },
  "cmd_config": {
    "cmd": "string",
    "args": [
      "string"
    ],
    "timeout": 1,
    "env_vars": [
      {
        "key": "string",
        "value": "string"
      }
    ]
  },
  "email_config": {
    "recipients": [
      "string"
    ],
    "bcc": [
      "string"
    ],
    "subject": "string",
    "body": "string",
    "content_type": 0,
    "attachments": [
      "string"
    ]
  },
  "retention_config": {
    "folders": [
      {
        "path": "/",
        "retention": 24,
        "delete_empty_dirs": true
      }
    ]
  },
  "fs_config": {
    "type": 1,
    "renames": [
      {
        "key": "string",
        "value": "string",
        "update_modtime": true
      }
    ],
    "mkdirs": [
      "string"
    ],
    "deletes": [
      "string"
    ],
    "exist": [
      "string"
    ],
    "copy": [
      {
        "key": "string",
        "value": "string"
      }
    ],
    "compress": {
      "name": "string",
      "paths": [
        "string"
      ]
    }
  },
  "pwd_expiration_config": {
    "threshold": 0
  },
  "user_inactivity_config": {
    "disable_threshold": 0,
    "delete_threshold": 0
  },
  "idp_config": {
    "mode": 0,
    "template_user": "string",
    "template_admin": "string"
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|http_config|[EventActionHTTPConfig](#schemaeventactionhttpconfig)|false|none|none|
|cmd_config|[EventActionCommandConfig](#schemaeventactioncommandconfig)|false|none|none|
|email_config|[EventActionEmailConfig](#schemaeventactionemailconfig)|false|none|none|
|retention_config|[EventActionDataRetentionConfig](#schemaeventactiondataretentionconfig)|false|none|none|
|fs_config|[EventActionFilesystemConfig](#schemaeventactionfilesystemconfig)|false|none|none|
|pwd_expiration_config|[EventActionPasswordExpiration](#schemaeventactionpasswordexpiration)|false|none|none|
|user_inactivity_config|[EventActionUserInactivity](#schemaeventactionuserinactivity)|false|none|none|
|idp_config|[EventActionIDPAccountCheck](#schemaeventactionidpaccountcheck)|false|none|none|

<h2 id="tocS_BaseEventAction">BaseEventAction</h2>
<!-- backwards compatibility -->
<a id="schemabaseeventaction"></a>
<a id="schema_BaseEventAction"></a>
<a id="tocSbaseeventaction"></a>
<a id="tocsbaseeventaction"></a>

```json
{
  "id": 1,
  "name": "string",
  "description": "string",
  "type": 1,
  "options": {
    "http_config": {
      "endpoint": "https://example.com",
      "username": "string",
      "password": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "headers": [
        {
          "key": "string",
          "value": "string"
        }
      ],
      "timeout": 1,
      "skip_tls_verify": true,
      "method": "GET",
      "query_parameters": [
        {
          "key": "string",
          "value": "string"
        }
      ],
      "body": "string",
      "parts": [
        {
          "name": "string",
          "headers": [
            {
              "key": "string",
              "value": "string"
            }
          ],
          "filepath": "string",
          "body": "string"
        }
      ]
    },
    "cmd_config": {
      "cmd": "string",
      "args": [
        "string"
      ],
      "timeout": 1,
      "env_vars": [
        {
          "key": "string",
          "value": "string"
        }
      ]
    },
    "email_config": {
      "recipients": [
        "string"
      ],
      "bcc": [
        "string"
      ],
      "subject": "string",
      "body": "string",
      "content_type": 0,
      "attachments": [
        "string"
      ]
    },
    "retention_config": {
      "folders": [
        {
          "path": "/",
          "retention": 24,
          "delete_empty_dirs": true
        }
      ]
    },
    "fs_config": {
      "type": 1,
      "renames": [
        {
          "key": "string",
          "value": "string",
          "update_modtime": true
        }
      ],
      "mkdirs": [
        "string"
      ],
      "deletes": [
        "string"
      ],
      "exist": [
        "string"
      ],
      "copy": [
        {
          "key": "string",
          "value": "string"
        }
      ],
      "compress": {
        "name": "string",
        "paths": [
          "string"
        ]
      }
    },
    "pwd_expiration_config": {
      "threshold": 0
    },
    "user_inactivity_config": {
      "disable_threshold": 0,
      "delete_threshold": 0
    },
    "idp_config": {
      "mode": 0,
      "template_user": "string",
      "template_admin": "string"
    }
  },
  "rules": [
    "string"
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|integer(int32)|false|none|none|
|name|string|false|none|unique name|
|description|string|false|none|optional description|
|type|[EventActionTypes](#schemaeventactiontypes)|false|none|Supported event action types:<br>  * `1` - HTTP<br>  * `2` - Command<br>  * `3` - Email<br>  * `4` - Backup<br>  * `5` - User quota reset<br>  * `6` - Folder quota reset<br>  * `7` - Transfer quota reset<br>  * `8` - Data retention check<br>  * `9` - Filesystem<br>  * `11` - Password expiration check<br>  * `12` - User expiration check<br>  * `13` - Identity Provider account check<br>  * `14` - User inactivity check<br>  * `15` - Rotate log file<br>|
|options|[BaseEventActionOptions](#schemabaseeventactionoptions)|false|none|none|
|rules|[string]|false|none|list of event rules names associated with this action|

#### Enumerated Values

|Property|Value|
|---|---|
|type|1|
|type|2|
|type|3|
|type|4|
|type|5|
|type|6|
|type|7|
|type|8|
|type|9|
|type|11|
|type|12|
|type|13|
|type|14|
|type|15|

<h2 id="tocS_EventActionOptions">EventActionOptions</h2>
<!-- backwards compatibility -->
<a id="schemaeventactionoptions"></a>
<a id="schema_EventActionOptions"></a>
<a id="tocSeventactionoptions"></a>
<a id="tocseventactionoptions"></a>

```json
{
  "is_failure_action": true,
  "stop_on_failure": true,
  "execute_sync": true
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|is_failure_action|boolean|false|none|none|
|stop_on_failure|boolean|false|none|none|
|execute_sync|boolean|false|none|none|

<h2 id="tocS_EventAction">EventAction</h2>
<!-- backwards compatibility -->
<a id="schemaeventaction"></a>
<a id="schema_EventAction"></a>
<a id="tocSeventaction"></a>
<a id="tocseventaction"></a>

```json
{
  "id": 1,
  "name": "string",
  "description": "string",
  "type": 1,
  "options": {
    "http_config": {
      "endpoint": "https://example.com",
      "username": "string",
      "password": {
        "status": "Plain",
        "payload": "string",
        "key": "string",
        "additional_data": "string",
        "mode": 0
      },
      "headers": [
        {
          "key": "string",
          "value": "string"
        }
      ],
      "timeout": 1,
      "skip_tls_verify": true,
      "method": "GET",
      "query_parameters": [
        {
          "key": "string",
          "value": "string"
        }
      ],
      "body": "string",
      "parts": [
        {
          "name": "string",
          "headers": [
            {
              "key": "string",
              "value": "string"
            }
          ],
          "filepath": "string",
          "body": "string"
        }
      ]
    },
    "cmd_config": {
      "cmd": "string",
      "args": [
        "string"
      ],
      "timeout": 1,
      "env_vars": [
        {
          "key": "string",
          "value": "string"
        }
      ]
    },
    "email_config": {
      "recipients": [
        "string"
      ],
      "bcc": [
        "string"
      ],
      "subject": "string",
      "body": "string",
      "content_type": 0,
      "attachments": [
        "string"
      ]
    },
    "retention_config": {
      "folders": [
        {
          "path": "/",
          "retention": 24,
          "delete_empty_dirs": true
        }
      ]
    },
    "fs_config": {
      "type": 1,
      "renames": [
        {
          "key": "string",
          "value": "string",
          "update_modtime": true
        }
      ],
      "mkdirs": [
        "string"
      ],
      "deletes": [
        "string"
      ],
      "exist": [
        "string"
      ],
      "copy": [
        {
          "key": "string",
          "value": "string"
        }
      ],
      "compress": {
        "name": "string",
        "paths": [
          "string"
        ]
      }
    },
    "pwd_expiration_config": {
      "threshold": 0
    },
    "user_inactivity_config": {
      "disable_threshold": 0,
      "delete_threshold": 0
    },
    "idp_config": {
      "mode": 0,
      "template_user": "string",
      "template_admin": "string"
    }
  },
  "rules": [
    "string"
  ],
  "order": 0,
  "relation_options": {
    "is_failure_action": true,
    "stop_on_failure": true,
    "execute_sync": true
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|integer(int32)|false|none|none|
|name|string|false|none|unique name|
|description|string|false|none|optional description|
|type|[EventActionTypes](#schemaeventactiontypes)|false|none|Supported event action types:<br>  * `1` - HTTP<br>  * `2` - Command<br>  * `3` - Email<br>  * `4` - Backup<br>  * `5` - User quota reset<br>  * `6` - Folder quota reset<br>  * `7` - Transfer quota reset<br>  * `8` - Data retention check<br>  * `9` - Filesystem<br>  * `11` - Password expiration check<br>  * `12` - User expiration check<br>  * `13` - Identity Provider account check<br>  * `14` - User inactivity check<br>  * `15` - Rotate log file<br>|
|options|[BaseEventActionOptions](#schemabaseeventactionoptions)|false|none|none|
|rules|[string]|false|none|list of event rules names associated with this action|
|order|integer|false|none|execution order|
|relation_options|[EventActionOptions](#schemaeventactionoptions)|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|1|
|type|2|
|type|3|
|type|4|
|type|5|
|type|6|
|type|7|
|type|8|
|type|9|
|type|11|
|type|12|
|type|13|
|type|14|
|type|15|

<h2 id="tocS_EventActionMinimal">EventActionMinimal</h2>
<!-- backwards compatibility -->
<a id="schemaeventactionminimal"></a>
<a id="schema_EventActionMinimal"></a>
<a id="tocSeventactionminimal"></a>
<a id="tocseventactionminimal"></a>

```json
{
  "name": "string",
  "order": 0,
  "relation_options": {
    "is_failure_action": true,
    "stop_on_failure": true,
    "execute_sync": true
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|name|string|false|none|none|
|order|integer|false|none|execution order|
|relation_options|[EventActionOptions](#schemaeventactionoptions)|false|none|none|

<h2 id="tocS_ConditionPattern">ConditionPattern</h2>
<!-- backwards compatibility -->
<a id="schemaconditionpattern"></a>
<a id="schema_ConditionPattern"></a>
<a id="tocSconditionpattern"></a>
<a id="tocsconditionpattern"></a>

```json
{
  "pattern": "string",
  "inverse_match": true
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|pattern|string|false|none|none|
|inverse_match|boolean|false|none|none|

<h2 id="tocS_ConditionOptions">ConditionOptions</h2>
<!-- backwards compatibility -->
<a id="schemaconditionoptions"></a>
<a id="schema_ConditionOptions"></a>
<a id="tocSconditionoptions"></a>
<a id="tocsconditionoptions"></a>

```json
{
  "names": [
    {
      "pattern": "string",
      "inverse_match": true
    }
  ],
  "group_names": [
    {
      "pattern": "string",
      "inverse_match": true
    }
  ],
  "role_names": [
    {
      "pattern": "string",
      "inverse_match": true
    }
  ],
  "fs_paths": [
    {
      "pattern": "string",
      "inverse_match": true
    }
  ],
  "protocols": [
    "SFTP"
  ],
  "provider_objects": [
    "user"
  ],
  "min_size": 0,
  "max_size": 0,
  "event_statuses": [
    1
  ],
  "concurrent_execution": true
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|names|[[ConditionPattern](#schemaconditionpattern)]|false|none|none|
|group_names|[[ConditionPattern](#schemaconditionpattern)]|false|none|none|
|role_names|[[ConditionPattern](#schemaconditionpattern)]|false|none|none|
|fs_paths|[[ConditionPattern](#schemaconditionpattern)]|false|none|Virtual path patterns to match. On Windows and macOS local storage, pattern and path are compared in lowercase ASCII: ranges work as expected when written with letters of one case, e.g. "[a-z]" or "[A-Z]"|
|protocols|[string]|false|none|none|
|provider_objects|[string]|false|none|none|
|min_size|integer(int64)|false|none|none|
|max_size|integer(int64)|false|none|none|
|event_statuses|[integer]|false|none|none|
|concurrent_execution|boolean|false|none|allow concurrent execution from multiple nodes|

#### Enumerated Values

|Property|Value|
|---|---|
|protocols|SFTP|
|protocols|SCP|
|protocols|SSH|
|protocols|FTP|
|protocols|DAV|
|protocols|HTTP|
|protocols|HTTPShare|
|protocols|OIDC|
|provider_objects|user|
|provider_objects|group|
|provider_objects|admin|
|provider_objects|api_key|
|provider_objects|share|
|provider_objects|event_action|
|provider_objects|event_rule|
|event_statuses|1|
|event_statuses|2|
|event_statuses|3|

<h2 id="tocS_Schedule">Schedule</h2>
<!-- backwards compatibility -->
<a id="schemaschedule"></a>
<a id="schema_Schedule"></a>
<a id="tocSschedule"></a>
<a id="tocsschedule"></a>

```json
{
  "hour": "string",
  "day_of_week": "string",
  "day_of_month": "string",
  "month": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|hour|string|false|none|none|
|day_of_week|string|false|none|none|
|day_of_month|string|false|none|none|
|month|string|false|none|none|

<h2 id="tocS_EventConditions">EventConditions</h2>
<!-- backwards compatibility -->
<a id="schemaeventconditions"></a>
<a id="schema_EventConditions"></a>
<a id="tocSeventconditions"></a>
<a id="tocseventconditions"></a>

```json
{
  "fs_events": [
    "upload"
  ],
  "provider_events": [
    "add"
  ],
  "schedules": [
    {
      "hour": "string",
      "day_of_week": "string",
      "day_of_month": "string",
      "month": "string"
    }
  ],
  "idp_login_event": 0,
  "options": {
    "names": [
      {
        "pattern": "string",
        "inverse_match": true
      }
    ],
    "group_names": [
      {
        "pattern": "string",
        "inverse_match": true
      }
    ],
    "role_names": [
      {
        "pattern": "string",
        "inverse_match": true
      }
    ],
    "fs_paths": [
      {
        "pattern": "string",
        "inverse_match": true
      }
    ],
    "protocols": [
      "SFTP"
    ],
    "provider_objects": [
      "user"
    ],
    "min_size": 0,
    "max_size": 0,
    "event_statuses": [
      1
    ],
    "concurrent_execution": true
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|fs_events|[string]|false|none|none|
|provider_events|[string]|false|none|none|
|schedules|[[Schedule](#schemaschedule)]|false|none|none|
|idp_login_event|integer|false|none|IDP login events:<br>  - `0` any login event<br>  - `1` user login event<br>  - `2` admin login event<br>|
|options|[ConditionOptions](#schemaconditionoptions)|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|fs_events|upload|
|fs_events|download|
|fs_events|delete|
|fs_events|rename|
|fs_events|mkdir|
|fs_events|rmdir|
|fs_events|copy|
|fs_events|ssh_cmd|
|fs_events|pre-upload|
|fs_events|pre-download|
|fs_events|pre-delete|
|fs_events|first-upload|
|fs_events|first-download|
|provider_events|add|
|provider_events|update|
|provider_events|delete|
|idp_login_event|0|
|idp_login_event|1|
|idp_login_event|2|

<h2 id="tocS_BaseEventRule">BaseEventRule</h2>
<!-- backwards compatibility -->
<a id="schemabaseeventrule"></a>
<a id="schema_BaseEventRule"></a>
<a id="tocSbaseeventrule"></a>
<a id="tocsbaseeventrule"></a>

```json
{
  "id": 1,
  "name": "string",
  "status": 0,
  "description": "string",
  "created_at": 0,
  "updated_at": 0,
  "trigger": 1,
  "conditions": {
    "fs_events": [
      "upload"
    ],
    "provider_events": [
      "add"
    ],
    "schedules": [
      {
        "hour": "string",
        "day_of_week": "string",
        "day_of_month": "string",
        "month": "string"
      }
    ],
    "idp_login_event": 0,
    "options": {
      "names": [
        {
          "pattern": "string",
          "inverse_match": true
        }
      ],
      "group_names": [
        {
          "pattern": "string",
          "inverse_match": true
        }
      ],
      "role_names": [
        {
          "pattern": "string",
          "inverse_match": true
        }
      ],
      "fs_paths": [
        {
          "pattern": "string",
          "inverse_match": true
        }
      ],
      "protocols": [
        "SFTP"
      ],
      "provider_objects": [
        "user"
      ],
      "min_size": 0,
      "max_size": 0,
      "event_statuses": [
        1
      ],
      "concurrent_execution": true
    }
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|integer(int32)|false|none|none|
|name|string|false|none|unique name|
|status|integer|false|none|status:<br>  * `0` disabled<br>  * `1` enabled<br>|
|description|string|false|none|optional description|
|created_at|integer(int64)|false|none|creation time as unix timestamp in milliseconds|
|updated_at|integer(int64)|false|none|last update time as unix timestamp in millisecond|
|trigger|[EventTriggerTypes](#schemaeventtriggertypes)|false|none|Supported event trigger types:<br>  * `1` - Filesystem event<br>  * `2` - Provider event<br>  * `3` - Schedule<br>  * `4` - IP blocked<br>  * `5` - Certificate renewal<br>  * `6` - On demand, like schedule but executed on demand<br>  * `7` - Identity provider login<br>|
|conditions|[EventConditions](#schemaeventconditions)|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|status|0|
|status|1|
|trigger|1|
|trigger|2|
|trigger|3|
|trigger|4|
|trigger|5|
|trigger|6|
|trigger|7|

<h2 id="tocS_EventRule">EventRule</h2>
<!-- backwards compatibility -->
<a id="schemaeventrule"></a>
<a id="schema_EventRule"></a>
<a id="tocSeventrule"></a>
<a id="tocseventrule"></a>

```json
{
  "id": 1,
  "name": "string",
  "status": 0,
  "description": "string",
  "created_at": 0,
  "updated_at": 0,
  "trigger": 1,
  "conditions": {
    "fs_events": [
      "upload"
    ],
    "provider_events": [
      "add"
    ],
    "schedules": [
      {
        "hour": "string",
        "day_of_week": "string",
        "day_of_month": "string",
        "month": "string"
      }
    ],
    "idp_login_event": 0,
    "options": {
      "names": [
        {
          "pattern": "string",
          "inverse_match": true
        }
      ],
      "group_names": [
        {
          "pattern": "string",
          "inverse_match": true
        }
      ],
      "role_names": [
        {
          "pattern": "string",
          "inverse_match": true
        }
      ],
      "fs_paths": [
        {
          "pattern": "string",
          "inverse_match": true
        }
      ],
      "protocols": [
        "SFTP"
      ],
      "provider_objects": [
        "user"
      ],
      "min_size": 0,
      "max_size": 0,
      "event_statuses": [
        1
      ],
      "concurrent_execution": true
    }
  },
  "actions": [
    {
      "id": 1,
      "name": "string",
      "description": "string",
      "type": 1,
      "options": {
        "http_config": {
          "endpoint": "https://example.com",
          "username": "string",
          "password": {
            "status": "Plain",
            "payload": "string",
            "key": "string",
            "additional_data": "string",
            "mode": 0
          },
          "headers": [
            {
              "key": "string",
              "value": "string"
            }
          ],
          "timeout": 1,
          "skip_tls_verify": true,
          "method": "GET",
          "query_parameters": [
            {
              "key": "string",
              "value": "string"
            }
          ],
          "body": "string",
          "parts": [
            {
              "name": "string",
              "headers": [
                {
                  "key": "string",
                  "value": "string"
                }
              ],
              "filepath": "string",
              "body": "string"
            }
          ]
        },
        "cmd_config": {
          "cmd": "string",
          "args": [
            "string"
          ],
          "timeout": 1,
          "env_vars": [
            {
              "key": "string",
              "value": "string"
            }
          ]
        },
        "email_config": {
          "recipients": [
            "string"
          ],
          "bcc": [
            "string"
          ],
          "subject": "string",
          "body": "string",
          "content_type": 0,
          "attachments": [
            "string"
          ]
        },
        "retention_config": {
          "folders": [
            {
              "path": "/",
              "retention": 24,
              "delete_empty_dirs": true
            }
          ]
        },
        "fs_config": {
          "type": 1,
          "renames": [
            {
              "key": "string",
              "value": "string",
              "update_modtime": true
            }
          ],
          "mkdirs": [
            "string"
          ],
          "deletes": [
            "string"
          ],
          "exist": [
            "string"
          ],
          "copy": [
            {
              "key": "string",
              "value": "string"
            }
          ],
          "compress": {
            "name": "string",
            "paths": [
              "string"
            ]
          }
        },
        "pwd_expiration_config": {
          "threshold": 0
        },
        "user_inactivity_config": {
          "disable_threshold": 0,
          "delete_threshold": 0
        },
        "idp_config": {
          "mode": 0,
          "template_user": "string",
          "template_admin": "string"
        }
      },
      "rules": [
        "string"
      ],
      "order": 0,
      "relation_options": {
        "is_failure_action": true,
        "stop_on_failure": true,
        "execute_sync": true
      }
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|integer(int32)|false|none|none|
|name|string|false|none|unique name|
|status|integer|false|none|status:<br>  * `0` disabled<br>  * `1` enabled<br>|
|description|string|false|none|optional description|
|created_at|integer(int64)|false|none|creation time as unix timestamp in milliseconds|
|updated_at|integer(int64)|false|none|last update time as unix timestamp in millisecond|
|trigger|[EventTriggerTypes](#schemaeventtriggertypes)|false|none|Supported event trigger types:<br>  * `1` - Filesystem event<br>  * `2` - Provider event<br>  * `3` - Schedule<br>  * `4` - IP blocked<br>  * `5` - Certificate renewal<br>  * `6` - On demand, like schedule but executed on demand<br>  * `7` - Identity provider login<br>|
|conditions|[EventConditions](#schemaeventconditions)|false|none|none|
|actions|[[EventAction](#schemaeventaction)]|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|status|0|
|status|1|
|trigger|1|
|trigger|2|
|trigger|3|
|trigger|4|
|trigger|5|
|trigger|6|
|trigger|7|

<h2 id="tocS_EventRuleMinimal">EventRuleMinimal</h2>
<!-- backwards compatibility -->
<a id="schemaeventruleminimal"></a>
<a id="schema_EventRuleMinimal"></a>
<a id="tocSeventruleminimal"></a>
<a id="tocseventruleminimal"></a>

```json
{
  "id": 1,
  "name": "string",
  "status": 0,
  "description": "string",
  "created_at": 0,
  "updated_at": 0,
  "trigger": 1,
  "conditions": {
    "fs_events": [
      "upload"
    ],
    "provider_events": [
      "add"
    ],
    "schedules": [
      {
        "hour": "string",
        "day_of_week": "string",
        "day_of_month": "string",
        "month": "string"
      }
    ],
    "idp_login_event": 0,
    "options": {
      "names": [
        {
          "pattern": "string",
          "inverse_match": true
        }
      ],
      "group_names": [
        {
          "pattern": "string",
          "inverse_match": true
        }
      ],
      "role_names": [
        {
          "pattern": "string",
          "inverse_match": true
        }
      ],
      "fs_paths": [
        {
          "pattern": "string",
          "inverse_match": true
        }
      ],
      "protocols": [
        "SFTP"
      ],
      "provider_objects": [
        "user"
      ],
      "min_size": 0,
      "max_size": 0,
      "event_statuses": [
        1
      ],
      "concurrent_execution": true
    }
  },
  "actions": [
    {
      "name": "string",
      "order": 0,
      "relation_options": {
        "is_failure_action": true,
        "stop_on_failure": true,
        "execute_sync": true
      }
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|integer(int32)|false|none|none|
|name|string|false|none|unique name|
|status|integer|false|none|status:<br>  * `0` disabled<br>  * `1` enabled<br>|
|description|string|false|none|optional description|
|created_at|integer(int64)|false|none|creation time as unix timestamp in milliseconds|
|updated_at|integer(int64)|false|none|last update time as unix timestamp in millisecond|
|trigger|[EventTriggerTypes](#schemaeventtriggertypes)|false|none|Supported event trigger types:<br>  * `1` - Filesystem event<br>  * `2` - Provider event<br>  * `3` - Schedule<br>  * `4` - IP blocked<br>  * `5` - Certificate renewal<br>  * `6` - On demand, like schedule but executed on demand<br>  * `7` - Identity provider login<br>|
|conditions|[EventConditions](#schemaeventconditions)|false|none|none|
|actions|[[EventActionMinimal](#schemaeventactionminimal)]|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|status|0|
|status|1|
|trigger|1|
|trigger|2|
|trigger|3|
|trigger|4|
|trigger|5|
|trigger|6|
|trigger|7|

<h2 id="tocS_IPListEntry">IPListEntry</h2>
<!-- backwards compatibility -->
<a id="schemaiplistentry"></a>
<a id="schema_IPListEntry"></a>
<a id="tocSiplistentry"></a>
<a id="tocsiplistentry"></a>

```json
{
  "ipornet": "string",
  "description": "string",
  "type": 1,
  "mode": 1,
  "protocols": 0,
  "created_at": 0,
  "updated_at": 0
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|ipornet|string|false|none|IP address or network in CIDR format, for example `192.168.1.2/32`, `192.168.0.0/24`, `2001:db8::/32`|
|description|string|false|none|optional description|
|type|[IPListType](#schemaiplisttype)|false|none|IP List types:<br>  * `1` - allow list<br>  * `2` - defender<br>  * `3` - rate limiter safe list<br>|
|mode|[IPListMode](#schemaiplistmode)|false|none|IP list modes<br>  * `1` - allow<br>  * `2` - deny, supported for defender list type only<br>|
|protocols|integer|false|none|Defines the protocol the entry applies to. `0` means all the supported protocols, 1 SSH, 2 FTP, 4 WebDAV, 8 HTTP. Protocols can be combined, for example 3 means SSH and FTP|
|created_at|integer(int64)|false|none|creation time as unix timestamp in milliseconds|
|updated_at|integer(int64)|false|none|last update time as unix timestamp in millisecond|

#### Enumerated Values

|Property|Value|
|---|---|
|type|1|
|type|2|
|type|3|
|mode|1|
|mode|2|

<h2 id="tocS_ApiResponse">ApiResponse</h2>
<!-- backwards compatibility -->
<a id="schemaapiresponse"></a>
<a id="schema_ApiResponse"></a>
<a id="tocSapiresponse"></a>
<a id="tocsapiresponse"></a>

```json
{
  "message": "string",
  "error": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|message|string|false|none|message, can be empty|
|error|string|false|none|error description if any|

<h2 id="tocS_VersionInfo">VersionInfo</h2>
<!-- backwards compatibility -->
<a id="schemaversioninfo"></a>
<a id="schema_VersionInfo"></a>
<a id="tocSversioninfo"></a>
<a id="tocsversioninfo"></a>

```json
{
  "version": "string",
  "build_date": "string",
  "commit_hash": "string",
  "features": [
    "string"
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|version|string|false|none|none|
|build_date|string|false|none|none|
|commit_hash|string|false|none|none|
|features|[string]|false|none|Features for the current build. Available features are `portable`, `bolt`, `mysql`, `sqlite`, `pgsql`, `s3`, `gcs`, `azblob`, `metrics`, `unixcrypt`. If a feature is available it has a `+` prefix, otherwise a `-` prefix|

<h2 id="tocS_Token">Token</h2>
<!-- backwards compatibility -->
<a id="schematoken"></a>
<a id="schema_Token"></a>
<a id="tocStoken"></a>
<a id="tocstoken"></a>

```json
{
  "access_token": "string",
  "expires_at": "1970-01-01T00:00:00Z"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|access_token|string|false|none|none|
|expires_at|string(date-time)|false|none|none|
