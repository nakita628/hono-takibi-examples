<h1 id="ceph-rest-api">Ceph REST API v1</h1>

> Scroll down for code samples, example requests and responses. Select a language for code samples from the tabs above or the mobile navigation menu.

This is the official Ceph REST API

Base URLs:

* <a href="https://raw.githubusercontent.com/">https://raw.githubusercontent.com/</a>

# Authentication

- HTTP Authentication, scheme: bearer

<h1 id="ceph-rest-api-auth">Auth</h1>

Initiate a session with Ceph

## Dashboard Authentication

> Code samples

```bash
curl https://localhost:8443/api/auth \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -d '{
    "password": "string",
    "ttl": 0,
    "username": "string"
  }'
```

`POST /api/auth`

> Body parameter

```json
{
  "password": "string",
  "ttl": 0,
  "username": "string"
}
```

<h3 id="dashboard-authentication-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» password|body|string|true|Password|
|» ttl|body|integer|false|Token Time to Live (in hours)|
|» username|body|string|true|Username|

> Example responses

> 201 Response

```json
{
  "permissions": {
    "cephfs": [
      "string"
    ]
  },
  "pwdExpirationDate": "string",
  "pwdUpdateRequired": true,
  "sso": true,
  "token": "string",
  "username": "string"
}
```

> 202 Response

```json
{}
```

<h3 id="dashboard-authentication-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="dashboard-authentication-responseschema">Response Schema</h3>

Status Code **201**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|permissions|object|true|none|List of permissions acquired|
|» cephfs|[string]|true|none|none|
|pwdExpirationDate|string|true|none|Password expiration date|
|pwdUpdateRequired|boolean|true|none|Is password update required?|
|sso|boolean|true|none|Uses single sign on?|
|token|string|true|none|Authentication Token|
|username|string|true|none|Username|

<aside class="success">
This operation does not require authentication
</aside>

## Check token Authentication

> Code samples

```bash
curl 'https://localhost:8443/api/auth/check?token=string' \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -d '{
    "token": "string"
  }'
```

`POST /api/auth/check`

> Body parameter

```json
{
  "token": "string"
}
```

<h3 id="check-token-authentication-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|token|query|string|true|Authentication Token|
|body|body|object|false|none|
|» token|body|string|true|Authentication Token|

> Example responses

> 201 Response

```json
{
  "permissions": {
    "cephfs": [
      "string"
    ]
  },
  "pwdUpdateRequired": true,
  "sso": true,
  "username": "string"
}
```

> 202 Response

```json
{}
```

<h3 id="check-token-authentication-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="check-token-authentication-responseschema">Response Schema</h3>

Status Code **201**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|permissions|object|true|none|List of permissions acquired|
|» cephfs|[string]|true|none|none|
|pwdUpdateRequired|boolean|true|none|Is password update required?|
|sso|boolean|true|none|Uses single sign on?|
|username|string|true|none|Username|

<aside class="success">
This operation does not require authentication
</aside>

## post/api/auth/logout

> Code samples

```bash
curl https://localhost:8443/api/auth/logout \
  -X POST \
  -H 'Accept: application/json'
```

`POST /api/auth/logout`

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapiauthlogout-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="success">
This operation does not require authentication
</aside>

<h1 id="ceph-rest-api-cephfssnapshotschedule">CephFSSnapshotSchedule</h1>

Cephfs Snapshot Scheduling API

## post/api/cephfs/snapshot/schedule

> Code samples

```bash
curl https://localhost:8443/api/cephfs/snapshot/schedule \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "fs": "string",
    "group": "string",
    "path": "string",
    "retention_policy": "string",
    "snap_schedule": "string",
    "start": "string",
    "subvol": "string"
  }'
```

`POST /api/cephfs/snapshot/schedule`

> Body parameter

```json
{
  "fs": "string",
  "group": "string",
  "path": "string",
  "retention_policy": "string",
  "snap_schedule": "string",
  "start": "string",
  "subvol": "string"
}
```

<h3 id="postapicephfssnapshotschedule-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» fs|body|string|true|none|
|» group|body|string|false|none|
|» path|body|string|true|none|
|» retention_policy|body|string|false|none|
|» snap_schedule|body|string|true|none|
|» start|body|string|true|none|
|» subvol|body|string|false|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapicephfssnapshotschedule-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/cephfs/snapshot/schedule/{fs}

> Code samples

```bash
curl https://localhost:8443/api/cephfs/snapshot/schedule/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/cephfs/snapshot/schedule/{fs}`

<h3 id="getapicephfssnapshotschedulefs-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|fs|path|string|true|none|
|path|query|string|false|none|
|recursive|query|boolean|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapicephfssnapshotschedulefs-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/cephfs/snapshot/schedule/{fs}/{path}

> Code samples

```bash
curl https://localhost:8443/api/cephfs/snapshot/schedule/string/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "group": "string",
    "retention_to_add": "string",
    "retention_to_remove": "string",
    "subvol": "string"
  }'
```

`PUT /api/cephfs/snapshot/schedule/{fs}/{path}`

> Body parameter

```json
{
  "group": "string",
  "retention_to_add": "string",
  "retention_to_remove": "string",
  "subvol": "string"
}
```

<h3 id="putapicephfssnapshotschedulefspath-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|fs|path|string|true|none|
|path|path|string|true|none|
|body|body|object|false|none|
|» group|body|string|false|none|
|» retention_to_add|body|string|false|none|
|» retention_to_remove|body|string|false|none|
|» subvol|body|string|false|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapicephfssnapshotschedulefspath-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/cephfs/snapshot/schedule/{fs}/{path}/activate

> Code samples

```bash
curl https://localhost:8443/api/cephfs/snapshot/schedule/string/string/activate \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "group": "string",
    "schedule": "string",
    "start": "string",
    "subvol": "string"
  }'
```

`POST /api/cephfs/snapshot/schedule/{fs}/{path}/activate`

> Body parameter

```json
{
  "group": "string",
  "schedule": "string",
  "start": "string",
  "subvol": "string"
}
```

<h3 id="postapicephfssnapshotschedulefspathactivate-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|fs|path|string|true|none|
|path|path|string|true|none|
|body|body|object|false|none|
|» group|body|string|false|none|
|» schedule|body|string|true|none|
|» start|body|string|true|none|
|» subvol|body|string|false|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapicephfssnapshotschedulefspathactivate-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/cephfs/snapshot/schedule/{fs}/{path}/deactivate

> Code samples

```bash
curl https://localhost:8443/api/cephfs/snapshot/schedule/string/string/deactivate \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "group": "string",
    "schedule": "string",
    "start": "string",
    "subvol": "string"
  }'
```

`POST /api/cephfs/snapshot/schedule/{fs}/{path}/deactivate`

> Body parameter

```json
{
  "group": "string",
  "schedule": "string",
  "start": "string",
  "subvol": "string"
}
```

<h3 id="postapicephfssnapshotschedulefspathdeactivate-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|fs|path|string|true|none|
|path|path|string|true|none|
|body|body|object|false|none|
|» group|body|string|false|none|
|» schedule|body|string|true|none|
|» start|body|string|true|none|
|» subvol|body|string|false|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapicephfssnapshotschedulefspathdeactivate-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/cephfs/snapshot/schedule/{fs}/{path}/delete_snapshot

> Code samples

```bash
curl 'https://localhost:8443/api/cephfs/snapshot/schedule/string/string/delete_snapshot?schedule=string&start=string' \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/cephfs/snapshot/schedule/{fs}/{path}/delete_snapshot`

<h3 id="deleteapicephfssnapshotschedulefspathdeletesnapshot-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|fs|path|string|true|none|
|path|path|string|true|none|
|schedule|query|string|true|none|
|start|query|string|true|none|
|retention_policy|query|string|false|none|
|subvol|query|string|false|none|
|group|query|string|false|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapicephfssnapshotschedulefspathdeletesnapshot-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-cephfssubvolume">CephFSSubvolume</h1>

CephFS Subvolume Management API

## post/api/cephfs/subvolume

> Code samples

```bash
curl https://localhost:8443/api/cephfs/subvolume \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "subvol_name": "string",
    "vol_name": "string"
  }'
```

`POST /api/cephfs/subvolume`

> Body parameter

```json
{
  "subvol_name": "string",
  "vol_name": "string"
}
```

<h3 id="postapicephfssubvolume-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» subvol_name|body|string|true|none|
|» vol_name|body|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapicephfssubvolume-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/cephfs/subvolume/{vol_name}

> Code samples

```bash
curl https://localhost:8443/api/cephfs/subvolume/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/cephfs/subvolume/{vol_name}`

<h3 id="getapicephfssubvolumevolname-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|vol_name|path|string|true|none|
|group_name|query|string|false|none|
|info|query|boolean|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapicephfssubvolumevolname-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/cephfs/subvolume/{vol_name}

> Code samples

```bash
curl https://localhost:8443/api/cephfs/subvolume/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "group_name": "",
    "size": 0,
    "subvol_name": "string"
  }'
```

`PUT /api/cephfs/subvolume/{vol_name}`

> Body parameter

```json
{
  "group_name": "",
  "size": 0,
  "subvol_name": "string"
}
```

<h3 id="putapicephfssubvolumevolname-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|vol_name|path|string|true|none|
|body|body|object|false|none|
|» group_name|body|string|false|none|
|» size|body|integer|true|none|
|» subvol_name|body|string|true|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapicephfssubvolumevolname-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/cephfs/subvolume/{vol_name}

> Code samples

```bash
curl 'https://localhost:8443/api/cephfs/subvolume/string?subvol_name=string' \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/cephfs/subvolume/{vol_name}`

<h3 id="deleteapicephfssubvolumevolname-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|vol_name|path|string|true|none|
|subvol_name|query|string|true|none|
|group_name|query|string|false|none|
|retain_snapshots|query|boolean|false|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapicephfssubvolumevolname-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/cephfs/subvolume/{vol_name}/exists

> Code samples

```bash
curl https://localhost:8443/api/cephfs/subvolume/string/exists \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/cephfs/subvolume/{vol_name}/exists`

<h3 id="getapicephfssubvolumevolnameexists-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|vol_name|path|string|true|none|
|group_name|query|string|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapicephfssubvolumevolnameexists-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/cephfs/subvolume/{vol_name}/info

> Code samples

```bash
curl 'https://localhost:8443/api/cephfs/subvolume/string/info?subvol_name=string' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/cephfs/subvolume/{vol_name}/info`

<h3 id="getapicephfssubvolumevolnameinfo-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|vol_name|path|string|true|none|
|subvol_name|query|string|true|none|
|group_name|query|string|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapicephfssubvolumevolnameinfo-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/cephfs/subvolume/{vol_name}/snapshot-visibility

> Code samples

```bash
curl 'https://localhost:8443/api/cephfs/subvolume/string/snapshot-visibility?subvol_name=string' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/cephfs/subvolume/{vol_name}/snapshot-visibility`

<h3 id="getapicephfssubvolumevolnamesnapshot-visibility-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|vol_name|path|string|true|none|
|subvol_name|query|string|true|none|
|group_name|query|string|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapicephfssubvolumevolnamesnapshot-visibility-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/cephfs/subvolume/{vol_name}/snapshot-visibility

> Code samples

```bash
curl https://localhost:8443/api/cephfs/subvolume/string/snapshot-visibility \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "group_name": "",
    "subvol_name": "string",
    "value": "string"
  }'
```

`PUT /api/cephfs/subvolume/{vol_name}/snapshot-visibility`

> Body parameter

```json
{
  "group_name": "",
  "subvol_name": "string",
  "value": "string"
}
```

<h3 id="putapicephfssubvolumevolnamesnapshot-visibility-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|vol_name|path|string|true|none|
|body|body|object|false|none|
|» group_name|body|string|false|none|
|» subvol_name|body|string|true|none|
|» value|body|string|true|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapicephfssubvolumevolnamesnapshot-visibility-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-cephfs">Cephfs</h1>

Cephfs Management API

## get/api/cephfs

> Code samples

```bash
curl https://localhost:8443/api/cephfs \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/cephfs`

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapicephfs-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/cephfs

> Code samples

```bash
curl https://localhost:8443/api/cephfs \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "data_pool": "string",
    "metadata_pool": "string",
    "name": "string",
    "service_spec": "string"
  }'
```

`POST /api/cephfs`

> Body parameter

```json
{
  "data_pool": "string",
  "metadata_pool": "string",
  "name": "string",
  "service_spec": "string"
}
```

<h3 id="postapicephfs-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» data_pool|body|string|false|none|
|» metadata_pool|body|string|false|none|
|» name|body|string|true|none|
|» service_spec|body|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapicephfs-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Set Ceph authentication capabilities for the specified user ID in the given path

> Code samples

```bash
curl https://localhost:8443/api/cephfs/auth \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "caps": "string",
    "client_id": "string",
    "fs_name": "string",
    "root_squash": "string"
  }'
```

`PUT /api/cephfs/auth`

> Body parameter

```json
{
  "caps": "string",
  "client_id": "string",
  "fs_name": "string",
  "root_squash": "string"
}
```

<h3 id="set-ceph-authentication-capabilities-for-the-specified-user-id-in-the-given-path-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» caps|body|string|true|Path and given capabilities|
|» client_id|body|string|true|Cephx user ID|
|» fs_name|body|string|true|File system name|
|» root_squash|body|string|true|File System Identifier|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="set-ceph-authentication-capabilities-for-the-specified-user-id-in-the-given-path-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Remove CephFS Volume

> Code samples

```bash
curl https://localhost:8443/api/cephfs/remove/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/cephfs/remove/{name}`

<h3 id="remove-cephfs-volume-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|File System Name|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="remove-cephfs-volume-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Rename CephFS Volume

> Code samples

```bash
curl https://localhost:8443/api/cephfs/rename \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "name": "string",
    "new_name": "string"
  }'
```

`PUT /api/cephfs/rename`

> Body parameter

```json
{
  "name": "string",
  "new_name": "string"
}
```

<h3 id="rename-cephfs-volume-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» name|body|string|true|Existing FS Name|
|» new_name|body|string|true|New FS Name|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="rename-cephfs-volume-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/cephfs/{fs_id}

> Code samples

```bash
curl https://localhost:8443/api/cephfs/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/cephfs/{fs_id}`

<h3 id="getapicephfsfsid-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|fs_id|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapicephfsfsid-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/cephfs/{fs_id}/client/{client_id}

> Code samples

```bash
curl https://localhost:8443/api/cephfs/string/client/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/cephfs/{fs_id}/client/{client_id}`

<h3 id="deleteapicephfsfsidclientclientid-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|fs_id|path|string|true|none|
|client_id|path|string|true|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapicephfsfsidclientclientid-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/cephfs/{fs_id}/clients

> Code samples

```bash
curl https://localhost:8443/api/cephfs/string/clients \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/cephfs/{fs_id}/clients`

<h3 id="getapicephfsfsidclients-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|fs_id|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapicephfsfsidclients-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/cephfs/{fs_id}/get_root_directory

> Code samples

```bash
curl https://localhost:8443/api/cephfs/string/get_root_directory \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/cephfs/{fs_id}/get_root_directory`


        The root directory that can't be fetched using ls_dir (api).
        :param fs_id: The filesystem identifier.
        :return: The root directory
        :rtype: dict
        

<h3 id="getapicephfsfsidgetrootdirectory-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|fs_id|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapicephfsfsidgetrootdirectory-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/cephfs/{fs_id}/ls_dir

> Code samples

```bash
curl https://localhost:8443/api/cephfs/string/ls_dir \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/cephfs/{fs_id}/ls_dir`


        List directories of specified path.
        :param fs_id: The filesystem identifier.
        :param path: The path where to start listing the directory content.
        Defaults to '/' if not set.
        :type path: str | bytes
        :param depth: The number of steps to go down the directory tree.
        :type depth: int | str
        :return: The names of the directories below the specified path.
        :rtype: list
        

<h3 id="getapicephfsfsidlsdir-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|fs_id|path|string|true|none|
|path|query|string|false|none|
|depth|query|integer|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapicephfsfsidlsdir-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/cephfs/{fs_id}/mds_counters

> Code samples

```bash
curl https://localhost:8443/api/cephfs/string/mds_counters \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/cephfs/{fs_id}/mds_counters`

<h3 id="getapicephfsfsidmdscounters-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|fs_id|path|string|true|none|
|counters|query|integer|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapicephfsfsidmdscounters-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get Cephfs Quotas of the specified path

> Code samples

```bash
curl 'https://localhost:8443/api/cephfs/string/quota?path=string' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/cephfs/{fs_id}/quota`


        Get the quotas of the specified path.
        :param fs_id: The filesystem identifier.
        :param path: The path of the directory/file.
        :return: Returns a dictionary containing 'max_bytes'
        and 'max_files'.
        :rtype: dict
        

<h3 id="get-cephfs-quotas-of-the-specified-path-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|fs_id|path|string|true|File System Identifier|
|path|query|string|true|File System Path|

> Example responses

> 200 Response

```json
{
  "max_bytes": 0,
  "max_files": 0
}
```

<h3 id="get-cephfs-quotas-of-the-specified-path-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="get-cephfs-quotas-of-the-specified-path-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|max_bytes|integer|true|none|none|
|max_files|integer|true|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/cephfs/{fs_id}/quota

> Code samples

```bash
curl https://localhost:8443/api/cephfs/string/quota \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "max_bytes": "string",
    "max_files": "string",
    "path": "string"
  }'
```

`PUT /api/cephfs/{fs_id}/quota`


        Set the quotas of the specified path.
        :param fs_id: The filesystem identifier.
        :param path: The path of the directory/file.
        :param max_bytes: The byte limit.
        :param max_files: The file limit.
        

> Body parameter

```json
{
  "max_bytes": "string",
  "max_files": "string",
  "path": "string"
}
```

<h3 id="putapicephfsfsidquota-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|fs_id|path|string|true|none|
|body|body|object|false|none|
|» max_bytes|body|string|false|none|
|» max_files|body|string|false|none|
|» path|body|string|true|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapicephfsfsidquota-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/cephfs/{fs_id}/rename-path

> Code samples

```bash
curl https://localhost:8443/api/cephfs/string/rename-path \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "dst_path": "string",
    "src_path": "string"
  }'
```

`PUT /api/cephfs/{fs_id}/rename-path`


        Rename a file or directory.
        :param fs_id: The filesystem identifier.
        :param src_path: The path to the existing file or directory.
        :param dst_path: The new name of the file or directory.
        

> Body parameter

```json
{
  "dst_path": "string",
  "src_path": "string"
}
```

<h3 id="putapicephfsfsidrename-path-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|fs_id|path|string|true|none|
|body|body|object|false|none|
|» dst_path|body|string|true|none|
|» src_path|body|string|true|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapicephfsfsidrename-path-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/cephfs/{fs_id}/snapshot

> Code samples

```bash
curl https://localhost:8443/api/cephfs/string/snapshot \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "name": "string",
    "path": "string"
  }'
```

`POST /api/cephfs/{fs_id}/snapshot`


        Create a snapshot.
        :param fs_id: The filesystem identifier.
        :param path: The path of the directory.
        :param name: The name of the snapshot. If not specified, a name using the
        current time in RFC3339 UTC format will be generated.
        :return: The name of the snapshot.
        :rtype: str
        

> Body parameter

```json
{
  "name": "string",
  "path": "string"
}
```

<h3 id="postapicephfsfsidsnapshot-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|fs_id|path|string|true|none|
|body|body|object|false|none|
|» name|body|string|false|none|
|» path|body|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapicephfsfsidsnapshot-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/cephfs/{fs_id}/snapshot

> Code samples

```bash
curl 'https://localhost:8443/api/cephfs/string/snapshot?path=string&name=string' \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/cephfs/{fs_id}/snapshot`


        Remove a snapshot.
        :param fs_id: The filesystem identifier.
        :param path: The path of the directory.
        :param name: The name of the snapshot.
        

<h3 id="deleteapicephfsfsidsnapshot-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|fs_id|path|string|true|none|
|path|query|string|true|none|
|name|query|string|true|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapicephfsfsidsnapshot-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get Cephfs statfs of the specified path

> Code samples

```bash
curl 'https://localhost:8443/api/cephfs/string/statfs?path=string' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/cephfs/{fs_id}/statfs`


        Get the statfs of the specified path.
        :param fs_id: The filesystem identifier.
        :param path: The path of the directory/file.
        :return: Returns a dictionary containing 'bytes',
        'files' and 'subdirs'.
        :rtype: dict
        

<h3 id="get-cephfs-statfs-of-the-specified-path-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|fs_id|path|string|true|File System Identifier|
|path|query|string|true|File System Path|

> Example responses

> 200 Response

```json
{
  "bytes": 0,
  "files": 0,
  "subdirs": 0
}
```

<h3 id="get-cephfs-statfs-of-the-specified-path-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="get-cephfs-statfs-of-the-specified-path-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|bytes|integer|true|none|none|
|files|integer|true|none|none|
|subdirs|integer|true|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/cephfs/{fs_id}/tree

> Code samples

```bash
curl https://localhost:8443/api/cephfs/string/tree \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "path": "string"
  }'
```

`POST /api/cephfs/{fs_id}/tree`


        Create a directory.
        :param fs_id: The filesystem identifier.
        :param path: The path of the directory.
        

> Body parameter

```json
{
  "path": "string"
}
```

<h3 id="postapicephfsfsidtree-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|fs_id|path|string|true|none|
|body|body|object|false|none|
|» path|body|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapicephfsfsidtree-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/cephfs/{fs_id}/tree

> Code samples

```bash
curl 'https://localhost:8443/api/cephfs/string/tree?path=string' \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/cephfs/{fs_id}/tree`


        Remove a directory.
        :param fs_id: The filesystem identifier.
        :param path: The path of the directory.
        

<h3 id="deleteapicephfsfsidtree-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|fs_id|path|string|true|none|
|path|query|string|true|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapicephfsfsidtree-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/cephfs/{fs_id}/unlink

> Code samples

```bash
curl 'https://localhost:8443/api/cephfs/string/unlink?path=string' \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/cephfs/{fs_id}/unlink`


        Removes a file, link, or symbolic link.
        :param fs_id: The filesystem identifier.
        :param path: The path of the file or link to unlink.
        

<h3 id="deleteapicephfsfsidunlink-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|fs_id|path|string|true|none|
|path|query|string|true|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapicephfsfsidunlink-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/cephfs/{fs_id}/write_to_file

> Code samples

```bash
curl https://localhost:8443/api/cephfs/string/write_to_file \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "buf": "string",
    "path": "string"
  }'
```

`POST /api/cephfs/{fs_id}/write_to_file`


        Write some data to the specified path.
        :param fs_id: The filesystem identifier.
        :param path: The path of the file to write.
        :param buf: The str to write to the buf.
        

> Body parameter

```json
{
  "buf": "string",
  "path": "string"
}
```

<h3 id="postapicephfsfsidwritetofile-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|fs_id|path|string|true|none|
|body|body|object|false|none|
|» buf|body|string|true|none|
|» path|body|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapicephfsfsidwritetofile-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-cephfsmirror">CephfsMirror</h1>

Cephfs Mirror Management API

## Create bootstrap peer

> Code samples

```bash
curl https://localhost:8443/api/cephfs/mirror \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "fs_name": "string",
    "token": "string"
  }'
```

`POST /api/cephfs/mirror`

> Body parameter

```json
{
  "fs_name": "string",
  "token": "string"
}
```

<h3 id="create-bootstrap-peer-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» fs_name|body|string|true|File system name|
|» token|body|string|true|Bootstrap token|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="create-bootstrap-peer-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get mirror daemon and peers information

> Code samples

```bash
curl https://localhost:8443/api/cephfs/mirror/daemon/status \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/cephfs/mirror/daemon/status`

> Example responses

> 200 Response

```json
[
  {
    "daemon_id": 0,
    "filesystems": [
      {
        "directory_count": 0,
        "filesystem_id": 0,
        "name": "string",
        "peers": [
          {
            "remote": {
              "client_name": "string",
              "cluster_name": "string",
              "fs_name": "string"
            },
            "stats": {
              "failure_count": 0,
              "recovery_count": 0
            },
            "uuid": "string"
          }
        ]
      }
    ]
  }
]
```

<h3 id="get-mirror-daemon-and-peers-information-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="get-mirror-daemon-and-peers-information-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[object]|false|none|none|
|» daemon_id|integer|false|none|Daemon ID|
|» filesystems|[object]|false|none|List of filesystems on daemon|
|» » directory_count|integer|true|none|Directory count|
|» » filesystem_id|integer|true|none|Filesystem ID|
|» » name|string|true|none|Filesystem name|
|» » peers|[object]|true|none|List of peer objects|
|» » » remote|object|true|none|Remote peer information|
|» » » » client_name|string|true|none|Ceph client name|
|» » » » cluster_name|string|true|none|Remote site name|
|» » » » fs_name|string|true|none|Remote filesystem name|
|» » » stats|object|true|none|Peer statistics|
|» » » » failure_count|integer|true|none|Number of sync failures|
|» » » » recovery_count|integer|true|none|Number of peer recoveries|
|» » » uuid|string|true|none|Peer UUID|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Add a directory path for snapshot mirroring

> Code samples

```bash
curl https://localhost:8443/api/cephfs/mirror/directory \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "fs_name": "string",
    "path": "string"
  }'
```

`POST /api/cephfs/mirror/directory`

> Body parameter

```json
{
  "fs_name": "string",
  "path": "string"
}
```

<h3 id="add-a-directory-path-for-snapshot-mirroring-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» fs_name|body|string|true|File system name|
|» path|body|string|true|Directory path to mirror|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="add-a-directory-path-for-snapshot-mirroring-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Remove a directory path from snapshot mirroring

> Code samples

```bash
curl 'https://localhost:8443/api/cephfs/mirror/directory?fs_name=string&path=string' \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/cephfs/mirror/directory`

<h3 id="remove-a-directory-path-from-snapshot-mirroring-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|fs_name|query|string|true|File system name|
|path|query|string|true|Directory path to remove from mirroring|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="remove-a-directory-path-from-snapshot-mirroring-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## List snapshot mirrored directories

> Code samples

```bash
curl https://localhost:8443/api/cephfs/mirror/directory/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/cephfs/mirror/directory/{fs_name}`

<h3 id="list-snapshot-mirrored-directories-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|fs_name|path|string|true|File system name|

> Example responses

> 200 Response

```json
{}
```

<h3 id="list-snapshot-mirrored-directories-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Disable mirroring for a filesystem

> Code samples

```bash
curl https://localhost:8443/api/cephfs/mirror/disable \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "fs_name": "string"
  }'
```

`POST /api/cephfs/mirror/disable`

> Body parameter

```json
{
  "fs_name": "string"
}
```

<h3 id="disable-mirroring-for-a-filesystem-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» fs_name|body|string|true|File system name|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="disable-mirroring-for-a-filesystem-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Enable mirroring for a filesystem

> Code samples

```bash
curl https://localhost:8443/api/cephfs/mirror/enable \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "fs_name": "string"
  }'
```

`POST /api/cephfs/mirror/enable`

> Body parameter

```json
{
  "fs_name": "string"
}
```

<h3 id="enable-mirroring-for-a-filesystem-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» fs_name|body|string|true|File system name|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="enable-mirroring-for-a-filesystem-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Create bootstrap token

> Code samples

```bash
curl https://localhost:8443/api/cephfs/mirror/token \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "client_name": "string",
    "fs_name": "string",
    "site_name": "string"
  }'
```

`POST /api/cephfs/mirror/token`

> Body parameter

```json
{
  "client_name": "string",
  "fs_name": "string",
  "site_name": "string"
}
```

<h3 id="create-bootstrap-token-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» client_name|body|string|true|Client entity's name|
|» fs_name|body|string|true|File system name|
|» site_name|body|string|true|Site name|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="create-bootstrap-token-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get peers

> Code samples

```bash
curl https://localhost:8443/api/cephfs/mirror/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/cephfs/mirror/{fs_name}`

<h3 id="get-peers-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|fs_name|path|string|true|File system name|

> Example responses

> 200 Response

```json
[
  {
    "uuid": {
      "client_name": "string",
      "fs_name": "string",
      "site_name": "string"
    }
  }
]
```

<h3 id="get-peers-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="get-peers-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[object]|false|none|none|
|» uuid|object|false|none|Peer ID|
|» » client_name|string|true|none|Ceph client name|
|» » fs_name|string|true|none|File system name|
|» » site_name|string|true|none|Remote site name|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## List checkpoints for a mirrored directory

> Code samples

```bash
curl 'https://localhost:8443/api/cephfs/mirror/string/checkpoint?path=string' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/cephfs/mirror/{fs_name}/checkpoint`

<h3 id="list-checkpoints-for-a-mirrored-directory-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|fs_name|path|string|true|File system name|
|path|query|string|true|Mirrored directory path|

> Example responses

> 200 Response

```json
{
  "checkpoints": [
    {
      "created_at": "string",
      "error_msg": "string",
      "snap_id": 0,
      "snap_name": "string",
      "status": "string",
      "updated_at": "string"
    }
  ],
  "dir_root": "string"
}
```

<h3 id="list-checkpoints-for-a-mirrored-directory-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="list-checkpoints-for-a-mirrored-directory-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|checkpoints|[object]|true|none|Checkpoints for the directory|
|» created_at|string|true|none|Checkpoint creation time|
|» error_msg|string|true|none|Checkpoint error message|
|» snap_id|integer|true|none|Snapshot ID|
|» snap_name|string|true|none|Snapshot name|
|» status|string|true|none|Checkpoint status|
|» updated_at|string|true|none|Checkpoint last update time|
|dir_root|string|true|none|Mirrored directory path|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Add a checkpoint for a snapshot

> Code samples

```bash
curl https://localhost:8443/api/cephfs/mirror/string/checkpoint \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "path": "string",
    "snap_name": "string"
  }'
```

`POST /api/cephfs/mirror/{fs_name}/checkpoint`

> Body parameter

```json
{
  "path": "string",
  "snap_name": "string"
}
```

<h3 id="add-a-checkpoint-for-a-snapshot-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|fs_name|path|string|true|File system name|
|body|body|object|false|none|
|» path|body|string|true|Mirrored directory path|
|» snap_name|body|string|true|Snapshot name|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="add-a-checkpoint-for-a-snapshot-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Remove a checkpoint from a snapshot

> Code samples

```bash
curl 'https://localhost:8443/api/cephfs/mirror/string/checkpoint?path=string&snap_name=string' \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/cephfs/mirror/{fs_name}/checkpoint`

<h3 id="remove-a-checkpoint-from-a-snapshot-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|fs_name|path|string|true|File system name|
|path|query|string|true|Mirrored directory path|
|snap_name|query|string|true|Snapshot name|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="remove-a-checkpoint-from-a-snapshot-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Create a checkpoint on the latest snapshot

> Code samples

```bash
curl https://localhost:8443/api/cephfs/mirror/string/checkpoint/now \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "path": "string"
  }'
```

`POST /api/cephfs/mirror/{fs_name}/checkpoint/now`

> Body parameter

```json
{
  "path": "string"
}
```

<h3 id="create-a-checkpoint-on-the-latest-snapshot-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|fs_name|path|string|true|File system name|
|body|body|object|false|none|
|» path|body|string|true|Mirrored directory path|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="create-a-checkpoint-on-the-latest-snapshot-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get snapshot mirror sync metrics

> Code samples

```bash
curl https://localhost:8443/api/cephfs/mirror/string/status \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/cephfs/mirror/{fs_name}/status`

<h3 id="get-snapshot-mirror-sync-metrics-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|fs_name|path|string|true|File system name|
|path|query|string|false|Mirrored directory path|
|peer_id|query|string|false|Peer UUID|

> Example responses

> 200 Response

```json
{
  "metrics": {
    "/dir_path": {
      "peer": {
        "peer_uuid": {
          "current_syncing_snap": {
            "avg_read_throughput_bytes": "string",
            "avg_write_throughput_bytes": "string",
            "bytes": {
              "sync_bytes": "string",
              "sync_percent": "string",
              "total_bytes": "string"
            },
            "crawl": {
              "duration": "string",
              "state": "string"
            },
            "datasync_queue_wait": {
              "duration": "string",
              "state": "string"
            },
            "eta": "string",
            "files": {
              "sync_files": "string",
              "sync_percent": "string",
              "total_files": "string"
            },
            "id": 0,
            "name": "string",
            "sync-mode": "string"
          },
          "failure_reason": "string",
          "last_synced_snap": {
            "crawl_duration": "string",
            "datasync_queue_wait_duration": "string",
            "id": 0,
            "name": "string",
            "sync_bytes": "string",
            "sync_duration": "string",
            "sync_files": 0,
            "sync_time_stamp": "string"
          },
          "metrics_updated_at": 0,
          "snaps_deleted": 0,
          "snaps_renamed": 0,
          "snaps_synced": 0,
          "state": "string"
        }
      }
    }
  }
}
```

<h3 id="get-snapshot-mirror-sync-metrics-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="get-snapshot-mirror-sync-metrics-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|metrics|object|true|none|Snapshot mirror sync metrics grouped by mirrored directory path|
|» /dir_path|object|true|none|Mirror directory metrics keyed by absolute path|
|» » peer|object|true|none|Peer sync statistics for the mirrored directory|
|» » » peer_uuid|object|true|none|Sync statistics keyed by peer UUID|
|» » » » current_syncing_snap|object|true|none|Snapshot currently being synchronized|
|» » » » » avg_read_throughput_bytes|string|true|none|Average read throughput|
|» » » » » avg_write_throughput_bytes|string|true|none|Average write throughput|
|» » » » » bytes|object|true|none|Byte sync progress|
|» » » » » » sync_bytes|string|true|none|Bytes synced so far|
|» » » » » » sync_percent|string|true|none|Sync completion percentage|
|» » » » » » total_bytes|string|true|none|Total bytes to sync|
|» » » » » crawl|object|true|none|Directory crawl progress|
|» » » » » » duration|string|true|none|Phase duration|
|» » » » » » state|string|true|none|Phase state, e.g. completed, in-progress, or waiting|
|» » » » » datasync_queue_wait|object|true|none|Data sync queue wait progress|
|» » » » » » duration|string|true|none|Phase duration|
|» » » » » » state|string|true|none|Phase state, e.g. completed, in-progress, or waiting|
|» » » » » eta|string|true|none|Estimated time remaining for the current sync|
|» » » » » files|object|true|none|File sync progress|
|» » » » » » sync_files|string|true|none|Files synced so far|
|» » » » » » sync_percent|string|true|none|Sync completion percentage|
|» » » » » » total_files|string|true|none|Total files to sync|
|» » » » » id|integer|true|none|Snapshot ID|
|» » » » » name|string|true|none|Snapshot name|
|» » » » » sync-mode|string|true|none|Snapshot sync mode: full or delta|
|» » » » failure_reason|string|true|none|Last sync failure reason when state is failed|
|» » » » last_synced_snap|object|true|none|Last successfully synchronized snapshot|
|» » » » » crawl_duration|string|true|none|Time taken to scan directory|
|» » » » » datasync_queue_wait_duration|string|true|none|Time in data sync queue|
|» » » » » id|integer|true|none|Snapshot ID|
|» » » » » name|string|true|none|Snapshot name|
|» » » » » sync_bytes|string|true|none|Bytes synced for the snapshot|
|» » » » » sync_duration|string|true|none|Snapshot sync duration|
|» » » » » sync_files|integer|true|none|Number of files synced for the snapshot|
|» » » » » sync_time_stamp|string|true|none|Wall-clock time when the snapshot sync finished|
|» » » » metrics_updated_at|number|true|none|Wall-clock time when metrics were last updated|
|» » » » snaps_deleted|integer|true|none|Total number of snapshots deleted on the peer|
|» » » » snaps_renamed|integer|true|none|Total number of snapshots renamed on the peer|
|» » » » snaps_synced|integer|true|none|Total number of snapshots synchronized|
|» » » » state|string|true|none|Mirror sync state: idle, syncing, stale, or failed|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Delete peer

> Code samples

```bash
curl https://localhost:8443/api/cephfs/mirror/string/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/cephfs/mirror/{fs_name}/{peer_uuid}`

<h3 id="delete-peer-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|fs_name|path|string|true|File system name|
|peer_uuid|path|string|true|Peer UUID|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="delete-peer-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-cephfssnapshotclone">CephfsSnapshotClone</h1>

Cephfs Snapshot Clone Management API

## Create a clone of a subvolume snapshot

> Code samples

```bash
curl https://localhost:8443/api/cephfs/subvolume/snapshot/clone \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "clone_name": "string",
    "group_name": "",
    "snap_name": "string",
    "subvol_name": "string",
    "target_group_name": "",
    "vol_name": "string"
  }'
```

`POST /api/cephfs/subvolume/snapshot/clone`

> Body parameter

```json
{
  "clone_name": "string",
  "group_name": "",
  "snap_name": "string",
  "subvol_name": "string",
  "target_group_name": "",
  "vol_name": "string"
}
```

<h3 id="create-a-clone-of-a-subvolume-snapshot-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» clone_name|body|string|true|none|
|» group_name|body|string|false|none|
|» snap_name|body|string|true|none|
|» subvol_name|body|string|true|none|
|» target_group_name|body|string|false|none|
|» vol_name|body|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="create-a-clone-of-a-subvolume-snapshot-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-cephfssubvolumegroup">CephfsSubvolumeGroup</h1>

Cephfs Subvolume Group Management API

## post/api/cephfs/subvolume/group

> Code samples

```bash
curl https://localhost:8443/api/cephfs/subvolume/group \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "group_name": "string",
    "vol_name": "string"
  }'
```

`POST /api/cephfs/subvolume/group`

> Body parameter

```json
{
  "group_name": "string",
  "vol_name": "string"
}
```

<h3 id="postapicephfssubvolumegroup-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» group_name|body|string|true|none|
|» vol_name|body|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapicephfssubvolumegroup-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/cephfs/subvolume/group/{vol_name}

> Code samples

```bash
curl https://localhost:8443/api/cephfs/subvolume/group/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/cephfs/subvolume/group/{vol_name}`

<h3 id="getapicephfssubvolumegroupvolname-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|vol_name|path|string|true|none|
|info|query|boolean|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapicephfssubvolumegroupvolname-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/cephfs/subvolume/group/{vol_name}

> Code samples

```bash
curl https://localhost:8443/api/cephfs/subvolume/group/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "group_name": "string",
    "size": 0
  }'
```

`PUT /api/cephfs/subvolume/group/{vol_name}`

> Body parameter

```json
{
  "group_name": "string",
  "size": 0
}
```

<h3 id="putapicephfssubvolumegroupvolname-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|vol_name|path|string|true|none|
|body|body|object|false|none|
|» group_name|body|string|true|none|
|» size|body|integer|true|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapicephfssubvolumegroupvolname-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/cephfs/subvolume/group/{vol_name}

> Code samples

```bash
curl 'https://localhost:8443/api/cephfs/subvolume/group/string?group_name=string' \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/cephfs/subvolume/group/{vol_name}`

<h3 id="deleteapicephfssubvolumegroupvolname-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|vol_name|path|string|true|none|
|group_name|query|string|true|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapicephfssubvolumegroupvolname-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/cephfs/subvolume/group/{vol_name}/info

> Code samples

```bash
curl 'https://localhost:8443/api/cephfs/subvolume/group/string/info?group_name=string' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/cephfs/subvolume/group/{vol_name}/info`

<h3 id="getapicephfssubvolumegroupvolnameinfo-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|vol_name|path|string|true|none|
|group_name|query|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapicephfssubvolumegroupvolnameinfo-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-cephfssubvolumesnapshot">CephfsSubvolumeSnapshot</h1>

Cephfs Subvolume Snapshot Management API

## post/api/cephfs/subvolume/snapshot

> Code samples

```bash
curl https://localhost:8443/api/cephfs/subvolume/snapshot \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "group_name": "",
    "snap_name": "string",
    "subvol_name": "string",
    "vol_name": "string"
  }'
```

`POST /api/cephfs/subvolume/snapshot`

> Body parameter

```json
{
  "group_name": "",
  "snap_name": "string",
  "subvol_name": "string",
  "vol_name": "string"
}
```

<h3 id="postapicephfssubvolumesnapshot-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» group_name|body|string|false|none|
|» snap_name|body|string|true|none|
|» subvol_name|body|string|true|none|
|» vol_name|body|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapicephfssubvolumesnapshot-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/cephfs/subvolume/snapshot/{vol_name}/{subvol_name}

> Code samples

```bash
curl https://localhost:8443/api/cephfs/subvolume/snapshot/string/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/cephfs/subvolume/snapshot/{vol_name}/{subvol_name}`

<h3 id="getapicephfssubvolumesnapshotvolnamesubvolname-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|vol_name|path|string|true|none|
|subvol_name|path|string|true|none|
|group_name|query|string|false|none|
|info|query|boolean|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapicephfssubvolumesnapshotvolnamesubvolname-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/cephfs/subvolume/snapshot/{vol_name}/{subvol_name}

> Code samples

```bash
curl 'https://localhost:8443/api/cephfs/subvolume/snapshot/string/string?snap_name=string' \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/cephfs/subvolume/snapshot/{vol_name}/{subvol_name}`

<h3 id="deleteapicephfssubvolumesnapshotvolnamesubvolname-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|vol_name|path|string|true|none|
|subvol_name|path|string|true|none|
|snap_name|query|string|true|none|
|group_name|query|string|false|none|
|force|query|boolean|false|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapicephfssubvolumesnapshotvolnamesubvolname-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/cephfs/subvolume/snapshot/{vol_name}/{subvol_name}/info

> Code samples

```bash
curl 'https://localhost:8443/api/cephfs/subvolume/snapshot/string/string/info?snap_name=string' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/cephfs/subvolume/snapshot/{vol_name}/{subvol_name}/info`

<h3 id="getapicephfssubvolumesnapshotvolnamesubvolnameinfo-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|vol_name|path|string|true|none|
|subvol_name|path|string|true|none|
|snap_name|query|string|true|none|
|group_name|query|string|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapicephfssubvolumesnapshotvolnamesubvolnameinfo-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-cluster">Cluster</h1>

Get Cluster Details

## Get the cluster status

> Code samples

```bash
curl https://localhost:8443/api/cluster \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/cluster`

> Example responses

> 200 Response

```json
{}
```

<h3 id="get-the-cluster-status-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Update the cluster status

> Code samples

```bash
curl https://localhost:8443/api/cluster \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "status": "string"
  }'
```

`PUT /api/cluster`

> Body parameter

```json
{
  "status": "string"
}
```

<h3 id="update-the-cluster-status-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» status|body|string|true|Cluster Status|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="update-the-cluster-status-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get list of ceph users

> Code samples

```bash
curl https://localhost:8443/api/cluster/user \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/cluster/user`


        Get list of ceph users and its associated data
        

> Example responses

> 200 Response

```json
{}
```

<h3 id="get-list-of-ceph-users-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Edit Ceph User Capabilities

> Code samples

```bash
curl https://localhost:8443/api/cluster/user \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "capabilities": [
      {
        "cap": "string",
        "entity": "string"
      }
    ],
    "user_entity": ""
  }'
```

`PUT /api/cluster/user`


        Change the ceph user capabilities.
        Setting new capabilities will overwrite current ones.
        

> Body parameter

```json
{
  "capabilities": [
    {
      "cap": "string",
      "entity": "string"
    }
  ],
  "user_entity": ""
}
```

<h3 id="edit-ceph-user-capabilities-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» capabilities|body|[object]|false|List of updated capabilities to user_entity|
|» » cap|body|string|true|Capability to edit; eg. allow *|
|» » entity|body|string|true|Entity to edit|
|» user_entity|body|string|false|Entity to edit|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="edit-ceph-user-capabilities-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Create Ceph User

> Code samples

```bash
curl https://localhost:8443/api/cluster/user \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "capabilities": [
      {
        "cap": "string",
        "entity": "string"
      }
    ],
    "import_data": "",
    "user_entity": ""
  }'
```

`POST /api/cluster/user`


        Add a Ceph user, with its defined capabilities.
        

> Body parameter

```json
{
  "capabilities": [
    {
      "cap": "string",
      "entity": "string"
    }
  ],
  "import_data": "",
  "user_entity": ""
}
```

<h3 id="create-ceph-user-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» capabilities|body|[object]|false|List of capabilities to add to user_entity|
|» » cap|body|string|true|Capability to add; eg. allow *|
|» » entity|body|string|true|Entity to add|
|» import_data|body|string|false|none|
|» user_entity|body|string|false|Entity to add|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="create-ceph-user-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Export Ceph Users

> Code samples

```bash
curl https://localhost:8443/api/cluster/user/export \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "entities": [
      "string"
    ]
  }'
```

`POST /api/cluster/user/export`

> Body parameter

```json
{
  "entities": [
    "string"
  ]
}
```

<h3 id="export-ceph-users-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» entities|body|[string]|true|List of entities to export|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="export-ceph-users-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Delete one or more Ceph Users

> Code samples

```bash
curl https://localhost:8443/api/cluster/user/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/cluster/user/{user_entities}`


        Delete one or more ceph users and their defined capabilities.
        user_entities: comma-separated string of users to delete
        

<h3 id="delete-one-or-more-ceph-users-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|user_entities|path|string|true|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="delete-one-or-more-ceph-users-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-clusterconfiguration">ClusterConfiguration</h1>

Manage Cluster Configurations

## get/api/cluster_conf

> Code samples

```bash
curl https://localhost:8443/api/cluster_conf \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/cluster_conf`

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiclusterconf-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/cluster_conf

> Code samples

```bash
curl https://localhost:8443/api/cluster_conf \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "options": "string"
  }'
```

`PUT /api/cluster_conf`

> Body parameter

```json
{
  "options": "string"
}
```

<h3 id="putapiclusterconf-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» options|body|string|true|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapiclusterconf-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Create/Update Cluster Configuration

> Code samples

```bash
curl https://localhost:8443/api/cluster_conf \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "force_update": true,
    "name": "string",
    "value": [
      {
        "section": "string",
        "value": "string"
      }
    ]
  }'
```

`POST /api/cluster_conf`

> Body parameter

```json
{
  "force_update": true,
  "name": "string",
  "value": [
    {
      "section": "string",
      "value": "string"
    }
  ]
}
```

<h3 id="createupdate-cluster-configuration-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» force_update|body|boolean|false|Force update the config option|
|» name|body|string|true|Config option name|
|» value|body|[object]|true|Section and Value of the config option|
|» » section|body|string|true|Section/Client where config needs to be updated|
|» » value|body|string|true|Value of the config option|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="createupdate-cluster-configuration-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get Cluster Configuration by name

> Code samples

```bash
curl https://localhost:8443/api/cluster_conf/filter \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/cluster_conf/filter`

<h3 id="get-cluster-configuration-by-name-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|names|query|string|false|Config option names|

> Example responses

> 200 Response

```json
[
  {
    "can_update_at_runtime": true,
    "daemon_default": "string",
    "default": "string",
    "desc": "string",
    "enum_values": [
      "string"
    ],
    "flags": [
      "string"
    ],
    "level": "string",
    "long_desc": "string",
    "max": "string",
    "min": "string",
    "name": "string",
    "see_also": [
      "string"
    ],
    "services": [
      "string"
    ],
    "tags": [
      "string"
    ],
    "type": "string"
  }
]
```

<h3 id="get-cluster-configuration-by-name-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="get-cluster-configuration-by-name-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[object]|false|none|none|
|» can_update_at_runtime|boolean|false|none|Check if can update at runtime|
|» daemon_default|string|false|none|Daemon specific default value|
|» default|string|false|none|Default value for the config option|
|» desc|string|false|none|Description of the configuration|
|» enum_values|[string]|false|none|List of enums allowed|
|» flags|[string]|false|none|List of flags associated|
|» level|string|false|none|Config option level|
|» long_desc|string|false|none|Elaborated description|
|» max|string|false|none|Maximum value|
|» min|string|false|none|Minimum value|
|» name|string|false|none|Name of the config option|
|» see_also|[string]|false|none|Related config options|
|» services|[string]|false|none|Services associated with the config option|
|» tags|[string]|false|none|Tags associated with the cluster|
|» type|string|false|none|Config option type|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/cluster_conf/{name}

> Code samples

```bash
curl https://localhost:8443/api/cluster_conf/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/cluster_conf/{name}`

<h3 id="getapiclusterconfname-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiclusterconfname-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/cluster_conf/{name}

> Code samples

```bash
curl 'https://localhost:8443/api/cluster_conf/string?section=string' \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/cluster_conf/{name}`

<h3 id="deleteapiclusterconfname-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|none|
|section|query|string|true|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapiclusterconfname-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-crushrule">CrushRule</h1>

Crush Rule Management API

## List Crush Rule Configuration

> Code samples

```bash
curl https://localhost:8443/api/crush_rule \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/crush_rule`

> Example responses

> 200 Response

```json
{
  "max_size": 0,
  "min_size": 0,
  "rule_id": 0,
  "rule_name": "string",
  "ruleset": 0,
  "steps": [
    {}
  ],
  "type": 0
}
```

<h3 id="list-crush-rule-configuration-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="list-crush-rule-configuration-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|max_size|integer|true|none|Maximum size of Rule|
|min_size|integer|true|none|Minimum size of Rule|
|rule_id|integer|true|none|Rule ID|
|rule_name|string|true|none|Rule Name|
|ruleset|integer|true|none|RuleSet related to the rule|
|steps|[object]|true|none|Steps included in the rule|
|type|integer|true|none|Type of Rule|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/crush_rule

> Code samples

```bash
curl https://localhost:8443/api/crush_rule \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "device_class": "string",
    "failure_domain": "string",
    "name": "string",
    "pool_type": "replication",
    "profile": "string",
    "root": "string"
  }'
```

`POST /api/crush_rule`

> Body parameter

```json
{
  "device_class": "string",
  "failure_domain": "string",
  "name": "string",
  "pool_type": "replication",
  "profile": "string",
  "root": "string"
}
```

<h3 id="postapicrushrule-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» device_class|body|string|false|none|
|» failure_domain|body|string|true|none|
|» name|body|string|true|none|
|» pool_type|body|string|false|none|
|» profile|body|string|false|none|
|» root|body|string|false|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapicrushrule-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/crush_rule/{name}

> Code samples

```bash
curl https://localhost:8443/api/crush_rule/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/crush_rule/{name}`

<h3 id="getapicrushrulename-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapicrushrulename-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/crush_rule/{name}

> Code samples

```bash
curl https://localhost:8443/api/crush_rule/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/crush_rule/{name}`

<h3 id="deleteapicrushrulename-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapicrushrulename-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-daemon">Daemon</h1>

Perform actions on daemons

## get/api/daemon

> Code samples

```bash
curl https://localhost:8443/api/daemon \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/daemon`

List all daemons in the cluster. Also filter by the daemon types specified

        :param daemon_types: List of daemon types to filter by.
        :return: Returns list of daemons.
        :rtype: list
        

<h3 id="getapidaemon-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|daemon_types|query|string|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapidaemon-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/daemon/{daemon_name}

> Code samples

```bash
curl https://localhost:8443/api/daemon/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "action": "",
    "container_image": "string",
    "force": false
  }'
```

`PUT /api/daemon/{daemon_name}`

> Body parameter

```json
{
  "action": "",
  "container_image": "string",
  "force": false
}
```

<h3 id="putapidaemondaemonname-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|daemon_name|path|string|true|none|
|body|body|object|false|none|
|» action|body|string|false|none|
|» container_image|body|string|false|none|
|» force|body|boolean|false|When true, force stops/restarts (bypasses ok-to-stop warnings; e.g. RGW, NFS, SMB, NVMe-oF, monitoring daemons).|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapidaemondaemonname-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-erasurecodeprofile">ErasureCodeProfile</h1>

Erasure Code Profile Management API

## List Erasure Code Profile Information

> Code samples

```bash
curl https://localhost:8443/api/erasure_code_profile \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/erasure_code_profile`

> Example responses

> 200 Response

```json
[
  {
    "crush-failure-domain": "string",
    "k": 0,
    "m": 0,
    "name": "string",
    "plugin": "string",
    "technique": "string"
  }
]
```

<h3 id="list-erasure-code-profile-information-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="list-erasure-code-profile-information-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[object]|false|none|none|
|» crush-failure-domain|string|false|none|none|
|» k|integer|false|none|Number of data chunks|
|» m|integer|false|none|Number of coding chunks|
|» name|string|false|none|Name of the profile|
|» plugin|string|false|none|Plugin Info|
|» technique|string|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/erasure_code_profile

> Code samples

```bash
curl https://localhost:8443/api/erasure_code_profile \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "name": "string"
  }'
```

`POST /api/erasure_code_profile`

> Body parameter

```json
{
  "name": "string"
}
```

<h3 id="postapierasurecodeprofile-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» name|body|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapierasurecodeprofile-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/erasure_code_profile/{name}

> Code samples

```bash
curl https://localhost:8443/api/erasure_code_profile/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/erasure_code_profile/{name}`

<h3 id="getapierasurecodeprofilename-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapierasurecodeprofilename-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/erasure_code_profile/{name}

> Code samples

```bash
curl https://localhost:8443/api/erasure_code_profile/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/erasure_code_profile/{name}`

<h3 id="deleteapierasurecodeprofilename-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapierasurecodeprofilename-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-featuretogglesendpoint">FeatureTogglesEndpoint</h1>

Manage Features API

## Get List Of Features

> Code samples

```bash
curl https://localhost:8443/api/feature_toggles \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/feature_toggles`

> Example responses

> 200 Response

```json
{
  "cephfs": true,
  "iscsi": true,
  "mirroring": true,
  "nfs": true,
  "rbd": true,
  "rgw": true
}
```

<h3 id="get-list-of-features-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="get-list-of-features-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|cephfs|boolean|true|none|none|
|iscsi|boolean|true|none|none|
|mirroring|boolean|true|none|none|
|nfs|boolean|true|none|none|
|rbd|boolean|true|none|none|
|rgw|boolean|true|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-grafana">Grafana</h1>

Grafana Management API

## post/api/grafana/dashboards

> Code samples

```bash
curl https://localhost:8443/api/grafana/dashboards \
  -X POST \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`POST /api/grafana/dashboards`

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapigrafanadashboards-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## List Grafana URL Instance

> Code samples

```bash
curl https://localhost:8443/api/grafana/url \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/grafana/url`

> Example responses

> 200 Response

```json
{
  "instance": "string"
}
```

<h3 id="list-grafana-url-instance-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="list-grafana-url-instance-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|instance|string|true|none|grafana instance|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/grafana/validation/{params}

> Code samples

```bash
curl https://localhost:8443/api/grafana/validation/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/grafana/validation/{params}`

<h3 id="getapigrafanavalidationparams-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|params|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapigrafanavalidationparams-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-hardware">Hardware</h1>

Hardware management API

## Retrieve cluster-wide FCM hardware compression statistics

> Code samples

```bash
curl https://localhost:8443/api/hardware/compression \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/hardware/compression`

> Example responses

> 200 Response

```json
{}
```

<h3 id="retrieve-cluster-wide-fcm-hardware-compression-statistics-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## List the hardware of all hosts with node-proxy data, paginated.

> Code samples

```bash
curl https://localhost:8443/api/hardware/hosts \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/hardware/hosts`

<h3 id="list-the-hardware-of-all-hosts-with-node-proxy-data-paginated-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|offset|query|integer|false|Offset into the list (0-based)|
|limit|query|integer|false|Number of items to return (-1 for all)|
|sort|query|string|false|Sort field, prefix with - for descending|
|search|query|string|false|Search string to filter the list by|

> Example responses

> 200 Response

```json
[
  {
    "compression": {
      "compression_ratio": 0,
      "efficiency_percent": 0,
      "fcm_drive_count": 0,
      "log_util_percent": 0,
      "phy_util_percent": 0,
      "savings_bytes": 0
    },
    "firmware": [
      {}
    ],
    "health": "string",
    "hostname": "string",
    "sn": "string",
    "status": {
      "fans": {
        "components": [
          {
            "chassis_id": "string",
            "health": "string",
            "id": "string",
            "state": "string"
          }
        ],
        "critical": 0,
        "health": "string",
        "ok": 0,
        "total": 0,
        "unknown": 0,
        "warning": 0
      },
      "memory": {
        "components": [
          {
            "chassis_id": "string",
            "health": "string",
            "id": "string",
            "state": "string"
          }
        ],
        "critical": 0,
        "health": "string",
        "ok": 0,
        "total": 0,
        "unknown": 0,
        "warning": 0
      },
      "network": {
        "components": [
          {
            "chassis_id": "string",
            "health": "string",
            "id": "string",
            "state": "string"
          }
        ],
        "critical": 0,
        "health": "string",
        "ok": 0,
        "total": 0,
        "unknown": 0,
        "warning": 0
      },
      "power": {
        "components": [
          {
            "chassis_id": "string",
            "health": "string",
            "id": "string",
            "state": "string"
          }
        ],
        "critical": 0,
        "health": "string",
        "ok": 0,
        "total": 0,
        "unknown": 0,
        "warning": 0
      },
      "processors": {
        "components": [
          {
            "chassis_id": "string",
            "health": "string",
            "id": "string",
            "state": "string"
          }
        ],
        "critical": 0,
        "health": "string",
        "ok": 0,
        "total": 0,
        "unknown": 0,
        "warning": 0
      },
      "storage": {
        "components": [
          {
            "chassis_id": "string",
            "health": "string",
            "id": "string",
            "state": "string"
          }
        ],
        "critical": 0,
        "health": "string",
        "ok": 0,
        "total": 0,
        "unknown": 0,
        "warning": 0
      },
      "temperatures": {
        "components": [
          {
            "chassis_id": "string",
            "health": "string",
            "id": "string",
            "state": "string"
          }
        ],
        "critical": 0,
        "health": "string",
        "ok": 0,
        "total": 0,
        "unknown": 0,
        "warning": 0
      }
    }
  }
]
```

<h3 id="list-the-hardware-of-all-hosts-with-node-proxy-data-paginated-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="list-the-hardware-of-all-hosts-with-node-proxy-data-paginated-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[object]|false|none|none|
|» compression|object|false|none|FCM compression of the host; null when it has no FCM drives. Ratio, savings, efficiency and logical use are null below 100 GiB of physical use|
|» » compression_ratio|number|true|none|Logical / physical bytes used|
|» » efficiency_percent|number|true|none|Space saved, in percent|
|» » fcm_drive_count|integer|true|none|Number of FCM drives|
|» » log_util_percent|number|true|none|Logical space used, in percent|
|» » phy_util_percent|number|true|none|Physical space used, in percent|
|» » savings_bytes|integer|true|none|Logical minus physical bytes used|
|» firmware|[object]|false|none|Installed firmware: name -> version|
|» health|string|false|none|Worst health of the categories that have components|
|» hostname|string|false|none|Host name|
|» sn|string|false|none|Serial number|
|» status|object|false|none|Hardware per category|
|» » fans|object|true|none|fans components|
|» » » components|[object]|true|none|Components; each also carries the fields its category reports|
|» » » » chassis_id|string|true|none|Chassis id|
|» » » » health|string|true|none|OK, Unknown, Warning or Critical|
|» » » » id|string|true|none|Component id|
|» » » » state|string|true|none|Redfish state, e.g. Enabled|
|» » » critical|integer|true|none|Components with health Critical|
|» » » health|string|true|none|Worst health of the components: OK, Unknown, Warning or Critical|
|» » » ok|integer|true|none|Components with health OK|
|» » » total|integer|true|none|Number of components|
|» » » unknown|integer|true|none|Components whose health is not reported|
|» » » warning|integer|true|none|Components with health Warning|
|» » memory|object|true|none|memory components|
|» » » components|[object]|true|none|Components; each also carries the fields its category reports|
|» » » » chassis_id|string|true|none|Chassis id|
|» » » » health|string|true|none|OK, Unknown, Warning or Critical|
|» » » » id|string|true|none|Component id|
|» » » » state|string|true|none|Redfish state, e.g. Enabled|
|» » » critical|integer|true|none|Components with health Critical|
|» » » health|string|true|none|Worst health of the components: OK, Unknown, Warning or Critical|
|» » » ok|integer|true|none|Components with health OK|
|» » » total|integer|true|none|Number of components|
|» » » unknown|integer|true|none|Components whose health is not reported|
|» » » warning|integer|true|none|Components with health Warning|
|» » network|object|true|none|network components|
|» » » components|[object]|true|none|Components; each also carries the fields its category reports|
|» » » » chassis_id|string|true|none|Chassis id|
|» » » » health|string|true|none|OK, Unknown, Warning or Critical|
|» » » » id|string|true|none|Component id|
|» » » » state|string|true|none|Redfish state, e.g. Enabled|
|» » » critical|integer|true|none|Components with health Critical|
|» » » health|string|true|none|Worst health of the components: OK, Unknown, Warning or Critical|
|» » » ok|integer|true|none|Components with health OK|
|» » » total|integer|true|none|Number of components|
|» » » unknown|integer|true|none|Components whose health is not reported|
|» » » warning|integer|true|none|Components with health Warning|
|» » power|object|true|none|power components|
|» » » components|[object]|true|none|Components; each also carries the fields its category reports|
|» » » » chassis_id|string|true|none|Chassis id|
|» » » » health|string|true|none|OK, Unknown, Warning or Critical|
|» » » » id|string|true|none|Component id|
|» » » » state|string|true|none|Redfish state, e.g. Enabled|
|» » » critical|integer|true|none|Components with health Critical|
|» » » health|string|true|none|Worst health of the components: OK, Unknown, Warning or Critical|
|» » » ok|integer|true|none|Components with health OK|
|» » » total|integer|true|none|Number of components|
|» » » unknown|integer|true|none|Components whose health is not reported|
|» » » warning|integer|true|none|Components with health Warning|
|» » processors|object|true|none|processors components|
|» » » components|[object]|true|none|Components; each also carries the fields its category reports|
|» » » » chassis_id|string|true|none|Chassis id|
|» » » » health|string|true|none|OK, Unknown, Warning or Critical|
|» » » » id|string|true|none|Component id|
|» » » » state|string|true|none|Redfish state, e.g. Enabled|
|» » » critical|integer|true|none|Components with health Critical|
|» » » health|string|true|none|Worst health of the components: OK, Unknown, Warning or Critical|
|» » » ok|integer|true|none|Components with health OK|
|» » » total|integer|true|none|Number of components|
|» » » unknown|integer|true|none|Components whose health is not reported|
|» » » warning|integer|true|none|Components with health Warning|
|» » storage|object|true|none|storage components|
|» » » components|[object]|true|none|Components; each also carries the fields its category reports|
|» » » » chassis_id|string|true|none|Chassis id|
|» » » » health|string|true|none|OK, Unknown, Warning or Critical|
|» » » » id|string|true|none|Component id|
|» » » » state|string|true|none|Redfish state, e.g. Enabled|
|» » » critical|integer|true|none|Components with health Critical|
|» » » health|string|true|none|Worst health of the components: OK, Unknown, Warning or Critical|
|» » » ok|integer|true|none|Components with health OK|
|» » » total|integer|true|none|Number of components|
|» » » unknown|integer|true|none|Components whose health is not reported|
|» » » warning|integer|true|none|Components with health Warning|
|» » temperatures|object|true|none|temperatures components|
|» » » components|[object]|true|none|Components; each also carries the fields its category reports|
|» » » » chassis_id|string|true|none|Chassis id|
|» » » » health|string|true|none|OK, Unknown, Warning or Critical|
|» » » » id|string|true|none|Component id|
|» » » » state|string|true|none|Redfish state, e.g. Enabled|
|» » » critical|integer|true|none|Components with health Critical|
|» » » health|string|true|none|Worst health of the components: OK, Unknown, Warning or Critical|
|» » » ok|integer|true|none|Components with health OK|
|» » » total|integer|true|none|Number of components|
|» » » unknown|integer|true|none|Components whose health is not reported|
|» » » warning|integer|true|none|Components with health Warning|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get the hardware of a single host, with per-component data for all categories.

> Code samples

```bash
curl https://localhost:8443/api/hardware/hosts/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/hardware/hosts/{hostname}`

<h3 id="get-the-hardware-of-a-single-host-with-per-component-data-for-all-categories-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|hostname|path|string|true|The name of the host to retrieve hardware detail for|

> Example responses

> 200 Response

```json
{
  "compression": {
    "compression_ratio": 0,
    "efficiency_percent": 0,
    "fcm_drive_count": 0,
    "log_util_percent": 0,
    "phy_util_percent": 0,
    "savings_bytes": 0
  },
  "firmware": [
    {}
  ],
  "health": "string",
  "hostname": "string",
  "sn": "string",
  "status": {
    "fans": {
      "components": [
        {
          "chassis_id": "string",
          "health": "string",
          "id": "string",
          "state": "string"
        }
      ],
      "critical": 0,
      "health": "string",
      "ok": 0,
      "total": 0,
      "unknown": 0,
      "warning": 0
    },
    "memory": {
      "components": [
        {
          "chassis_id": "string",
          "health": "string",
          "id": "string",
          "state": "string"
        }
      ],
      "critical": 0,
      "health": "string",
      "ok": 0,
      "total": 0,
      "unknown": 0,
      "warning": 0
    },
    "network": {
      "components": [
        {
          "chassis_id": "string",
          "health": "string",
          "id": "string",
          "state": "string"
        }
      ],
      "critical": 0,
      "health": "string",
      "ok": 0,
      "total": 0,
      "unknown": 0,
      "warning": 0
    },
    "power": {
      "components": [
        {
          "chassis_id": "string",
          "health": "string",
          "id": "string",
          "state": "string"
        }
      ],
      "critical": 0,
      "health": "string",
      "ok": 0,
      "total": 0,
      "unknown": 0,
      "warning": 0
    },
    "processors": {
      "components": [
        {
          "chassis_id": "string",
          "health": "string",
          "id": "string",
          "state": "string"
        }
      ],
      "critical": 0,
      "health": "string",
      "ok": 0,
      "total": 0,
      "unknown": 0,
      "warning": 0
    },
    "storage": {
      "components": [
        {
          "chassis_id": "string",
          "health": "string",
          "id": "string",
          "state": "string"
        }
      ],
      "critical": 0,
      "health": "string",
      "ok": 0,
      "total": 0,
      "unknown": 0,
      "warning": 0
    },
    "temperatures": {
      "components": [
        {
          "chassis_id": "string",
          "health": "string",
          "id": "string",
          "state": "string"
        }
      ],
      "critical": 0,
      "health": "string",
      "ok": 0,
      "total": 0,
      "unknown": 0,
      "warning": 0
    }
  }
}
```

<h3 id="get-the-hardware-of-a-single-host-with-per-component-data-for-all-categories-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="get-the-hardware-of-a-single-host-with-per-component-data-for-all-categories-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|compression|object|true|none|FCM compression of the host; null when it has no FCM drives. Ratio, savings, efficiency and logical use are null below 100 GiB of physical use|
|» compression_ratio|number|true|none|Logical / physical bytes used|
|» efficiency_percent|number|true|none|Space saved, in percent|
|» fcm_drive_count|integer|true|none|Number of FCM drives|
|» log_util_percent|number|true|none|Logical space used, in percent|
|» phy_util_percent|number|true|none|Physical space used, in percent|
|» savings_bytes|integer|true|none|Logical minus physical bytes used|
|firmware|[object]|true|none|Installed firmware: name -> version|
|health|string|true|none|Worst health of the categories that have components|
|hostname|string|true|none|Host name|
|sn|string|true|none|Serial number|
|status|object|true|none|Hardware per category|
|» fans|object|true|none|fans components|
|» » components|[object]|true|none|Components; each also carries the fields its category reports|
|» » » chassis_id|string|true|none|Chassis id|
|» » » health|string|true|none|OK, Unknown, Warning or Critical|
|» » » id|string|true|none|Component id|
|» » » state|string|true|none|Redfish state, e.g. Enabled|
|» » critical|integer|true|none|Components with health Critical|
|» » health|string|true|none|Worst health of the components: OK, Unknown, Warning or Critical|
|» » ok|integer|true|none|Components with health OK|
|» » total|integer|true|none|Number of components|
|» » unknown|integer|true|none|Components whose health is not reported|
|» » warning|integer|true|none|Components with health Warning|
|» memory|object|true|none|memory components|
|» » components|[object]|true|none|Components; each also carries the fields its category reports|
|» » » chassis_id|string|true|none|Chassis id|
|» » » health|string|true|none|OK, Unknown, Warning or Critical|
|» » » id|string|true|none|Component id|
|» » » state|string|true|none|Redfish state, e.g. Enabled|
|» » critical|integer|true|none|Components with health Critical|
|» » health|string|true|none|Worst health of the components: OK, Unknown, Warning or Critical|
|» » ok|integer|true|none|Components with health OK|
|» » total|integer|true|none|Number of components|
|» » unknown|integer|true|none|Components whose health is not reported|
|» » warning|integer|true|none|Components with health Warning|
|» network|object|true|none|network components|
|» » components|[object]|true|none|Components; each also carries the fields its category reports|
|» » » chassis_id|string|true|none|Chassis id|
|» » » health|string|true|none|OK, Unknown, Warning or Critical|
|» » » id|string|true|none|Component id|
|» » » state|string|true|none|Redfish state, e.g. Enabled|
|» » critical|integer|true|none|Components with health Critical|
|» » health|string|true|none|Worst health of the components: OK, Unknown, Warning or Critical|
|» » ok|integer|true|none|Components with health OK|
|» » total|integer|true|none|Number of components|
|» » unknown|integer|true|none|Components whose health is not reported|
|» » warning|integer|true|none|Components with health Warning|
|» power|object|true|none|power components|
|» » components|[object]|true|none|Components; each also carries the fields its category reports|
|» » » chassis_id|string|true|none|Chassis id|
|» » » health|string|true|none|OK, Unknown, Warning or Critical|
|» » » id|string|true|none|Component id|
|» » » state|string|true|none|Redfish state, e.g. Enabled|
|» » critical|integer|true|none|Components with health Critical|
|» » health|string|true|none|Worst health of the components: OK, Unknown, Warning or Critical|
|» » ok|integer|true|none|Components with health OK|
|» » total|integer|true|none|Number of components|
|» » unknown|integer|true|none|Components whose health is not reported|
|» » warning|integer|true|none|Components with health Warning|
|» processors|object|true|none|processors components|
|» » components|[object]|true|none|Components; each also carries the fields its category reports|
|» » » chassis_id|string|true|none|Chassis id|
|» » » health|string|true|none|OK, Unknown, Warning or Critical|
|» » » id|string|true|none|Component id|
|» » » state|string|true|none|Redfish state, e.g. Enabled|
|» » critical|integer|true|none|Components with health Critical|
|» » health|string|true|none|Worst health of the components: OK, Unknown, Warning or Critical|
|» » ok|integer|true|none|Components with health OK|
|» » total|integer|true|none|Number of components|
|» » unknown|integer|true|none|Components whose health is not reported|
|» » warning|integer|true|none|Components with health Warning|
|» storage|object|true|none|storage components|
|» » components|[object]|true|none|Components; each also carries the fields its category reports|
|» » » chassis_id|string|true|none|Chassis id|
|» » » health|string|true|none|OK, Unknown, Warning or Critical|
|» » » id|string|true|none|Component id|
|» » » state|string|true|none|Redfish state, e.g. Enabled|
|» » critical|integer|true|none|Components with health Critical|
|» » health|string|true|none|Worst health of the components: OK, Unknown, Warning or Critical|
|» » ok|integer|true|none|Components with health OK|
|» » total|integer|true|none|Number of components|
|» » unknown|integer|true|none|Components whose health is not reported|
|» » warning|integer|true|none|Components with health Warning|
|» temperatures|object|true|none|temperatures components|
|» » components|[object]|true|none|Components; each also carries the fields its category reports|
|» » » chassis_id|string|true|none|Chassis id|
|» » » health|string|true|none|OK, Unknown, Warning or Critical|
|» » » id|string|true|none|Component id|
|» » » state|string|true|none|Redfish state, e.g. Enabled|
|» » critical|integer|true|none|Components with health Critical|
|» » health|string|true|none|Worst health of the components: OK, Unknown, Warning or Critical|
|» » ok|integer|true|none|Components with health OK|
|» » total|integer|true|none|Number of components|
|» » unknown|integer|true|none|Components whose health is not reported|
|» » warning|integer|true|none|Components with health Warning|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Retrieve a summary of the hardware health status

> Code samples

```bash
curl https://localhost:8443/api/hardware/summary \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/hardware/summary`


        Get the health status of as many hardware categories, or all of them if none is given
        :param categories: The hardware type, all of them by default
        :param hostname: The host to retrieve from, all of them by default
        

<h3 id="retrieve-a-summary-of-the-hardware-health-status-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|categories|query|string|false|none|
|hostname|query|string|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="retrieve-a-summary-of-the-hardware-health-status-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-health">Health</h1>

Display Detailed Cluster health Status

## Get Cluster's detailed health report

> Code samples

```bash
curl https://localhost:8443/api/health/full \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/health/full`

> Example responses

> 200 Response

```json
{}
```

<h3 id="get-clusters-detailed-health-report-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/health/get_cluster_capacity

> Code samples

```bash
curl https://localhost:8443/api/health/get_cluster_capacity \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/health/get_cluster_capacity`

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapihealthgetclustercapacity-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/health/get_cluster_fsid

> Code samples

```bash
curl https://localhost:8443/api/health/get_cluster_fsid \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/health/get_cluster_fsid`

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapihealthgetclusterfsid-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/health/get_telemetry_status

> Code samples

```bash
curl https://localhost:8443/api/health/get_telemetry_status \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/health/get_telemetry_status`

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapihealthgettelemetrystatus-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get Cluster's health report with lesser details

> Code samples

```bash
curl https://localhost:8443/api/health/minimal \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/health/minimal`

> Example responses

> 200 Response

```json
{
  "client_perf": {
    "read_bytes_sec": 0,
    "read_op_per_sec": 0,
    "recovering_bytes_per_sec": 0,
    "write_bytes_sec": 0,
    "write_op_per_sec": 0
  },
  "df": {
    "stats": {
      "total_avail_bytes": 0,
      "total_bytes": 0,
      "total_used_raw_bytes": 0
    }
  },
  "fs_map": {
    "filesystems": [
      {
        "mdsmap": {
          "balancer": "string",
          "btime": "string",
          "compat": {
            "compat": "string",
            "incompat": "string",
            "ro_compat": "string"
          },
          "created": "string",
          "damaged": [
            0
          ],
          "data_pools": [
            0
          ],
          "enabled": true,
          "epoch": 0,
          "ever_allowed_features": 0,
          "explicitly_allowed_features": 0,
          "failed": [
            0
          ],
          "flags": 0,
          "fs_name": "string",
          "in": [
            0
          ],
          "info": "string",
          "last_failure": 0,
          "last_failure_osd_epoch": 0,
          "max_file_size": 0,
          "max_mds": 0,
          "metadata_pool": 0,
          "modified": "string",
          "required_client_features": "string",
          "root": 0,
          "session_autoclose": 0,
          "session_timeout": 0,
          "standby_count_wanted": 0,
          "stopped": [
            0
          ],
          "tableserver": 0,
          "up": "string"
        },
        "standbys": "string"
      }
    ]
  },
  "health": {
    "checks": "string",
    "mutes": "string",
    "status": "string"
  },
  "hosts": 0,
  "iscsi_daemons": {
    "down": 0,
    "up": 0
  },
  "mgr_map": {
    "active_name": "string",
    "standbys": "string"
  },
  "mon_status": {
    "monmap": {
      "mons": "string"
    },
    "quorum": [
      0
    ]
  },
  "osd_map": {
    "osds": [
      {
        "in": 0,
        "up": 0
      }
    ]
  },
  "pg_info": {
    "object_stats": {
      "num_object_copies": 0,
      "num_objects": 0,
      "num_objects_degraded": 0,
      "num_objects_misplaced": 0,
      "num_objects_unfound": 0
    },
    "pgs_per_osd": 0,
    "statuses": "string"
  },
  "pools": "string",
  "rgw": 0,
  "scrub_status": "string"
}
```

<h3 id="get-clusters-health-report-with-lesser-details-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="get-clusters-health-report-with-lesser-details-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|client_perf|object|true|none|none|
|» read_bytes_sec|integer|true|none|none|
|» read_op_per_sec|integer|true|none|none|
|» recovering_bytes_per_sec|integer|true|none|none|
|» write_bytes_sec|integer|true|none|none|
|» write_op_per_sec|integer|true|none|none|
|df|object|true|none|none|
|» stats|object|true|none|none|
|» » total_avail_bytes|integer|true|none|none|
|» » total_bytes|integer|true|none|none|
|» » total_used_raw_bytes|integer|true|none|none|
|fs_map|object|true|none|none|
|» filesystems|[object]|true|none|none|
|» » mdsmap|object|true|none|none|
|» » » balancer|string|true|none|none|
|» » » btime|string|true|none|none|
|» » » compat|object|true|none|none|
|» » » » compat|string|true|none|none|
|» » » » incompat|string|true|none|none|
|» » » » ro_compat|string|true|none|none|
|» » » created|string|true|none|none|
|» » » damaged|[integer]|true|none|none|
|» » » data_pools|[integer]|true|none|none|
|» » » enabled|boolean|true|none|none|
|» » » epoch|integer|true|none|none|
|» » » ever_allowed_features|integer|true|none|none|
|» » » explicitly_allowed_features|integer|true|none|none|
|» » » failed|[integer]|true|none|none|
|» » » flags|integer|true|none|none|
|» » » fs_name|string|true|none|none|
|» » » in|[integer]|true|none|none|
|» » » info|string|true|none|none|
|» » » last_failure|integer|true|none|none|
|» » » last_failure_osd_epoch|integer|true|none|none|
|» » » max_file_size|integer|true|none|none|
|» » » max_mds|integer|true|none|none|
|» » » metadata_pool|integer|true|none|none|
|» » » modified|string|true|none|none|
|» » » required_client_features|string|true|none|none|
|» » » root|integer|true|none|none|
|» » » session_autoclose|integer|true|none|none|
|» » » session_timeout|integer|true|none|none|
|» » » standby_count_wanted|integer|true|none|none|
|» » » stopped|[integer]|true|none|none|
|» » » tableserver|integer|true|none|none|
|» » » up|string|true|none|none|
|» » standbys|string|true|none|none|
|health|object|true|none|none|
|» checks|string|true|none|none|
|» mutes|string|true|none|none|
|» status|string|true|none|none|
|hosts|integer|true|none|none|
|iscsi_daemons|object|true|none|none|
|» down|integer|true|none|none|
|» up|integer|true|none|none|
|mgr_map|object|true|none|none|
|» active_name|string|true|none|none|
|» standbys|string|true|none|none|
|mon_status|object|true|none|none|
|» monmap|object|true|none|none|
|» » mons|string|true|none|none|
|» quorum|[integer]|true|none|none|
|osd_map|object|true|none|none|
|» osds|[object]|true|none|none|
|» » in|integer|true|none|none|
|» » up|integer|true|none|none|
|pg_info|object|true|none|none|
|» object_stats|object|true|none|none|
|» » num_object_copies|integer|true|none|none|
|» » num_objects|integer|true|none|none|
|» » num_objects_degraded|integer|true|none|none|
|» » num_objects_misplaced|integer|true|none|none|
|» » num_objects_unfound|integer|true|none|none|
|» pgs_per_osd|integer|true|none|none|
|» statuses|string|true|none|none|
|pools|string|true|none|none|
|rgw|integer|true|none|none|
|scrub_status|string|true|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get a quick overview of cluster health at a moment, analogous to the ceph status command in CLI.

> Code samples

```bash
curl https://localhost:8443/api/health/snapshot \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/health/snapshot`

> Example responses

> 200 Response

```json
{
  "fsid": "string",
  "fsmap": {
    "num_active": 0,
    "num_standbys": 0
  },
  "health": {
    "checks": {
      "<check_name>": {
        "muted": true,
        "severity": "string",
        "summary": {
          "count": 0,
          "message": "string"
        }
      }
    },
    "mutes": [
      "string"
    ],
    "status": "string"
  },
  "mgrmap": {
    "num_active": 0,
    "num_standbys": 0
  },
  "monmap": {
    "num_mons": 0,
    "quorum": [
      0
    ]
  },
  "num_hosts": 0,
  "num_hosts_available": 0,
  "num_iscsi_gateways": {
    "down": 0,
    "up": 0
  },
  "num_rgw_gateways": 0,
  "osdmap": {
    "in": 0,
    "num_osds": 0,
    "up": 0
  },
  "pgmap": {
    "bytes_total": 0,
    "bytes_used": 0,
    "num_pgs": 0,
    "num_pools": 0,
    "pgs_by_state": [
      {
        "count": 0,
        "state_name": "string"
      }
    ],
    "recovering_bytes_per_sec": 0
  }
}
```

<h3 id="get-a-quick-overview-of-cluster-health-at-a-moment-analogous-to-the-ceph-status-command-in-cli-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="get-a-quick-overview-of-cluster-health-at-a-moment-analogous-to-the-ceph-status-command-in-cli-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|fsid|string|true|none|Cluster filesystem ID|
|fsmap|object|true|none|Filesystem map details|
|» num_active|integer|true|none|Number of active mds|
|» num_standbys|integer|true|none|Standby MDS count|
|health|object|true|none|Cluster health overview|
|» checks|object|true|none|Health checks keyed by name|
|» » <check_name>|object|true|none|Individual health check object|
|» » » muted|boolean|true|none|Whether the check is muted|
|» » » severity|string|true|none|Health severity level|
|» » » summary|object|true|none|Summary details|
|» » » » count|integer|true|none|Occurrence count|
|» » » » message|string|true|none|Human-readable summary|
|» mutes|[string]|true|none|List of muted check names|
|» status|string|true|none|Overall health status|
|mgrmap|object|true|none|Manager map details|
|» num_active|integer|true|none|Number of active managers|
|» num_standbys|integer|true|none|Standby manager count|
|monmap|object|true|none|Monitor map details|
|» num_mons|integer|true|none|Number of monitors|
|» quorum|[integer]|true|none|List of monitors in quorum|
|num_hosts|integer|true|none|Count of hosts|
|num_hosts_available|integer|true|none|Count of available hosts|
|num_iscsi_gateways|object|true|none|Iscsi gateways status|
|» down|integer|true|none|Count of iSCSI gateways not running|
|» up|integer|true|none|Count of iSCSI gateways running|
|num_rgw_gateways|integer|true|none|Count of RGW gateway daemons running|
|osdmap|object|true|none|OSD map details|
|» in|integer|true|none|Number of OSDs in|
|» num_osds|integer|true|none|Total OSD count|
|» up|integer|true|none|Number of OSDs up|
|pgmap|object|true|none|Placement group map details|
|» bytes_total|integer|true|none|Total capacity in bytes|
|» bytes_used|integer|true|none|Used capacity in bytes|
|» num_pgs|integer|true|none|Total PG count|
|» num_pools|integer|true|none|Number of pools|
|» pgs_by_state|[object]|true|none|List of PG counts by state|
|» » count|integer|true|none|Count of PGs in this state|
|» » state_name|string|true|none|Placement group state|
|» recovering_bytes_per_sec|integer|true|none|Total recovery in bytes|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-host">Host</h1>

Get Host Details

## List Host Specifications

> Code samples

```bash
curl https://localhost:8443/api/host \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/host`

<h3 id="list-host-specifications-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|sources|query|string|false|Host Sources|
|facts|query|boolean|false|Host Facts|
|offset|query|integer|false|none|
|limit|query|integer|false|none|
|search|query|string|false|none|
|sort|query|string|false|none|
|include_service_instances|query|boolean|false|Include Service Instances|

> Example responses

> 200 Response

```json
{
  "addr": "string",
  "ceph_version": "string",
  "hostname": "string",
  "labels": [
    "string"
  ],
  "service_instances": [
    {
      "count": 0,
      "type": "string"
    }
  ],
  "service_type": "string",
  "services": [
    {
      "id": "string",
      "type": "string"
    }
  ],
  "sources": {
    "ceph": true,
    "orchestrator": true
  },
  "status": "string"
}
```

<h3 id="list-host-specifications-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="list-host-specifications-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|addr|string|true|none|Host address|
|ceph_version|string|true|none|Ceph version|
|hostname|string|true|none|Hostname|
|labels|[string]|true|none|Labels related to the host|
|service_instances|[object]|true|none|Service instances related to the host|
|» count|integer|true|none|Number of instances of the service|
|» type|string|true|none|type of service|
|service_type|string|true|none|none|
|services|[object]|true|none|Services related to the host|
|» id|string|true|none|Service Id|
|» type|string|true|none|type of service|
|sources|object|true|none|Host Sources|
|» ceph|boolean|true|none|none|
|» orchestrator|boolean|true|none|none|
|status|string|true|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/host

> Code samples

```bash
curl https://localhost:8443/api/host \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "addr": "string",
    "hostname": "string",
    "labels": [
      "string"
    ],
    "status": "string"
  }'
```

`POST /api/host`

> Body parameter

```json
{
  "addr": "string",
  "hostname": "string",
  "labels": [
    "string"
  ],
  "status": "string"
}
```

<h3 id="postapihost-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» addr|body|string|false|Network Address|
|» hostname|body|string|true|Hostname|
|» labels|body|[string]|false|Host Labels|
|» status|body|string|false|Host Status|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapihost-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/host/{hostname}

> Code samples

```bash
curl https://localhost:8443/api/host/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/host/{hostname}`


        Get the specified host.
        :raises: cherrypy.HTTPError: If host not found.
        

<h3 id="getapihosthostname-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|hostname|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapihosthostname-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/host/{hostname}

> Code samples

```bash
curl https://localhost:8443/api/host/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "drain": false,
    "force": false,
    "labels": [
      "string"
    ],
    "maintenance": false,
    "update_labels": false
  }'
```

`PUT /api/host/{hostname}`


        Update the specified host.
        Note, this is only supported when Ceph Orchestrator is enabled.
        :param hostname: The name of the host to be processed.
        :param update_labels: To update the labels.
        :param labels: List of labels.
        :param maintenance: Enter/Exit maintenance mode.
        :param force: Force enter maintenance mode.
        :param drain: Drain host
        

> Body parameter

```json
{
  "drain": false,
  "force": false,
  "labels": [
    "string"
  ],
  "maintenance": false,
  "update_labels": false
}
```

<h3 id="putapihosthostname-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|hostname|path|string|true|Hostname|
|body|body|object|false|none|
|» drain|body|boolean|false|Drain Host|
|» force|body|boolean|false|Force Enter Maintenance|
|» labels|body|[string]|false|Host Labels|
|» maintenance|body|boolean|false|Enter/Exit Maintenance|
|» update_labels|body|boolean|false|Update Labels|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapihosthostname-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/host/{hostname}

> Code samples

```bash
curl https://localhost:8443/api/host/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/host/{hostname}`

<h3 id="deleteapihosthostname-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|hostname|path|string|true|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapihosthostname-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/host/{hostname}/daemons

> Code samples

```bash
curl https://localhost:8443/api/host/string/daemons \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/host/{hostname}/daemons`

<h3 id="getapihosthostnamedaemons-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|hostname|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapihosthostnamedaemons-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/host/{hostname}/devices

> Code samples

```bash
curl https://localhost:8443/api/host/string/devices \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/host/{hostname}/devices`

<h3 id="getapihosthostnamedevices-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|hostname|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapihosthostnamedevices-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/host/{hostname}/identify_device

> Code samples

```bash
curl https://localhost:8443/api/host/string/identify_device \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "device": "string",
    "duration": "string"
  }'
```

`POST /api/host/{hostname}/identify_device`


        Identify a device by switching on the device light for N seconds.
        :param hostname: The hostname of the device to process.
        :param device: The device identifier to process, e.g. ``/dev/dm-0`` or
        ``ABC1234DEF567-1R1234_ABC8DE0Q``.
        :param duration: The duration in seconds how long the LED should flash.
        

> Body parameter

```json
{
  "device": "string",
  "duration": "string"
}
```

<h3 id="postapihosthostnameidentifydevice-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|hostname|path|string|true|none|
|body|body|object|false|none|
|» device|body|string|true|none|
|» duration|body|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapihosthostnameidentifydevice-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get inventory of a host

> Code samples

```bash
curl https://localhost:8443/api/host/string/inventory \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/host/{hostname}/inventory`

<h3 id="get-inventory-of-a-host-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|hostname|path|string|true|Hostname|
|refresh|query|string|false|Trigger asynchronous refresh|

> Example responses

> 200 Response

```json
{
  "addr": "string",
  "devices": [
    {
      "available": true,
      "device_id": "string",
      "human_readable_type": "string",
      "lsm_data": {
        "errors": [
          "string"
        ],
        "health": "string",
        "ledSupport": {
          "FAILstatus": "string",
          "FAILsupport": "string",
          "IDENTstatus": "string",
          "IDENTsupport": "string"
        },
        "linkSpeed": "string",
        "mediaType": "string",
        "rpm": "string",
        "serialNum": "string",
        "transport": "string"
      },
      "lvs": [
        {
          "block_uuid": "string",
          "cluster_fsid": "string",
          "cluster_name": "string",
          "name": "string",
          "osd_fsid": "string",
          "osd_id": "string",
          "osdspec_affinity": "string",
          "type": "string"
        }
      ],
      "osd_ids": [
        0
      ],
      "path": "string",
      "rejected_reasons": [
        "string"
      ],
      "sys_api": {
        "human_readable_size": "string",
        "locked": 0,
        "model": "string",
        "nr_requests": "string",
        "partitions": {
          "partition_name": {
            "holders": [
              "string"
            ],
            "human_readable_size": "string",
            "sectors": "string",
            "sectorsize": 0,
            "size": 0,
            "start": "string"
          }
        },
        "path": "string",
        "removable": "string",
        "rev": "string",
        "ro": "string",
        "rotational": "string",
        "sas_address": "string",
        "sas_device_handle": "string",
        "scheduler_mode": "string",
        "sectors": 0,
        "sectorsize": "string",
        "size": 0,
        "support_discard": "string",
        "vendor": "string"
      }
    }
  ],
  "labels": [
    "string"
  ],
  "name": "string"
}
```

<h3 id="get-inventory-of-a-host-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="get-inventory-of-a-host-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|addr|string|true|none|Host address|
|devices|[object]|true|none|Host devices|
|» available|boolean|true|none|If the device can be provisioned to an OSD|
|» device_id|string|true|none|Device's udev ID|
|» human_readable_type|string|true|none|Device type. ssd or hdd|
|» lsm_data|object|true|none|none|
|» » errors|[string]|true|none|none|
|» » health|string|true|none|none|
|» » ledSupport|object|true|none|none|
|» » » FAILstatus|string|true|none|none|
|» » » FAILsupport|string|true|none|none|
|» » » IDENTstatus|string|true|none|none|
|» » » IDENTsupport|string|true|none|none|
|» » linkSpeed|string|true|none|none|
|» » mediaType|string|true|none|none|
|» » rpm|string|true|none|none|
|» » serialNum|string|true|none|none|
|» » transport|string|true|none|none|
|» lvs|[object]|true|none|none|
|» » block_uuid|string|true|none|none|
|» » cluster_fsid|string|true|none|none|
|» » cluster_name|string|true|none|none|
|» » name|string|true|none|none|
|» » osd_fsid|string|true|none|none|
|» » osd_id|string|true|none|none|
|» » osdspec_affinity|string|true|none|none|
|» » type|string|true|none|none|
|» osd_ids|[integer]|true|none|Device OSD IDs|
|» path|string|true|none|Device path|
|» rejected_reasons|[string]|true|none|none|
|» sys_api|object|true|none|none|
|» » human_readable_size|string|true|none|none|
|» » locked|integer|true|none|none|
|» » model|string|true|none|none|
|» » nr_requests|string|true|none|none|
|» » partitions|object|true|none|none|
|» » » partition_name|object|true|none|none|
|» » » » holders|[string]|true|none|none|
|» » » » human_readable_size|string|true|none|none|
|» » » » sectors|string|true|none|none|
|» » » » sectorsize|integer|true|none|none|
|» » » » size|integer|true|none|none|
|» » » » start|string|true|none|none|
|» » path|string|true|none|none|
|» » removable|string|true|none|none|
|» » rev|string|true|none|none|
|» » ro|string|true|none|none|
|» » rotational|string|true|none|none|
|» » sas_address|string|true|none|none|
|» » sas_device_handle|string|true|none|none|
|» » scheduler_mode|string|true|none|none|
|» » sectors|integer|true|none|none|
|» » sectorsize|string|true|none|none|
|» » size|integer|true|none|none|
|» » support_discard|string|true|none|none|
|» » vendor|string|true|none|none|
|labels|[string]|true|none|Host labels|
|name|string|true|none|Hostname|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/host/{hostname}/smart

> Code samples

```bash
curl https://localhost:8443/api/host/string/smart \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/host/{hostname}/smart`

<h3 id="getapihosthostnamesmart-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|hostname|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapihosthostnamesmart-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-iscsi">Iscsi</h1>

Iscsi Management API

## Get Iscsi discoveryauth Details

> Code samples

```bash
curl https://localhost:8443/api/iscsi/discoveryauth \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/iscsi/discoveryauth`

> Example responses

> 200 Response

```json
[
  {
    "mutual_password": "string",
    "mutual_user": "string",
    "password": "string",
    "user": "string"
  }
]
```

<h3 id="get-iscsi-discoveryauth-details-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="get-iscsi-discoveryauth-details-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[object]|false|none|none|
|» mutual_password|string|false|none|none|
|» mutual_user|string|false|none|none|
|» password|string|false|none|password|
|» user|string|false|none|username|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Set Iscsi discoveryauth

> Code samples

```bash
curl 'https://localhost:8443/api/iscsi/discoveryauth?user=string&password=string&mutual_user=string&mutual_password=string' \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "mutual_password": "string",
    "mutual_user": "string",
    "password": "string",
    "user": "string"
  }'
```

`PUT /api/iscsi/discoveryauth`

> Body parameter

```json
{
  "mutual_password": "string",
  "mutual_user": "string",
  "password": "string",
  "user": "string"
}
```

<h3 id="set-iscsi-discoveryauth-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|user|query|string|true|Username|
|password|query|string|true|Password|
|mutual_user|query|string|true|Mutual UserName|
|mutual_password|query|string|true|Mutual Password|
|body|body|object|false|none|
|» mutual_password|body|string|true|Mutual Password|
|» mutual_user|body|string|true|Mutual UserName|
|» password|body|string|true|Password|
|» user|body|string|true|Username|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="set-iscsi-discoveryauth-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-iscsitarget">IscsiTarget</h1>

Get Iscsi Target Details

## get/api/iscsi/target

> Code samples

```bash
curl https://localhost:8443/api/iscsi/target \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/iscsi/target`

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiiscsitarget-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/iscsi/target

> Code samples

```bash
curl https://localhost:8443/api/iscsi/target \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "acl_enabled": "string",
    "auth": "string",
    "clients": "string",
    "disks": "string",
    "groups": "string",
    "portals": "string",
    "target_controls": "string",
    "target_iqn": "string"
  }'
```

`POST /api/iscsi/target`

> Body parameter

```json
{
  "acl_enabled": "string",
  "auth": "string",
  "clients": "string",
  "disks": "string",
  "groups": "string",
  "portals": "string",
  "target_controls": "string",
  "target_iqn": "string"
}
```

<h3 id="postapiiscsitarget-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» acl_enabled|body|string|false|none|
|» auth|body|string|false|none|
|» clients|body|string|false|none|
|» disks|body|string|false|none|
|» groups|body|string|false|none|
|» portals|body|string|false|none|
|» target_controls|body|string|false|none|
|» target_iqn|body|string|false|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapiiscsitarget-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/iscsi/target/{target_iqn}

> Code samples

```bash
curl https://localhost:8443/api/iscsi/target/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/iscsi/target/{target_iqn}`

<h3 id="getapiiscsitargettargetiqn-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|target_iqn|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiiscsitargettargetiqn-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/iscsi/target/{target_iqn}

> Code samples

```bash
curl https://localhost:8443/api/iscsi/target/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "acl_enabled": "string",
    "auth": "string",
    "clients": "string",
    "disks": "string",
    "groups": "string",
    "new_target_iqn": "string",
    "portals": "string",
    "target_controls": "string"
  }'
```

`PUT /api/iscsi/target/{target_iqn}`

> Body parameter

```json
{
  "acl_enabled": "string",
  "auth": "string",
  "clients": "string",
  "disks": "string",
  "groups": "string",
  "new_target_iqn": "string",
  "portals": "string",
  "target_controls": "string"
}
```

<h3 id="putapiiscsitargettargetiqn-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|target_iqn|path|string|true|none|
|body|body|object|false|none|
|» acl_enabled|body|string|false|none|
|» auth|body|string|false|none|
|» clients|body|string|false|none|
|» disks|body|string|false|none|
|» groups|body|string|false|none|
|» new_target_iqn|body|string|false|none|
|» portals|body|string|false|none|
|» target_controls|body|string|false|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapiiscsitargettargetiqn-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/iscsi/target/{target_iqn}

> Code samples

```bash
curl https://localhost:8443/api/iscsi/target/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/iscsi/target/{target_iqn}`

<h3 id="deleteapiiscsitargettargetiqn-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|target_iqn|path|string|true|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapiiscsitargettargetiqn-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-logs">Logs</h1>

Logs Management API

## Display Logs Configuration

> Code samples

```bash
curl https://localhost:8443/api/logs/all \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/logs/all`

> Example responses

> 200 Response

```json
{
  "audit_log": [
    {
      "addrs": {
        "addrvec": [
          {
            "addr": "string",
            "nonce": 0,
            "type": "string"
          }
        ]
      },
      "channel": "string",
      "message": "string",
      "name": "string",
      "priority": "string",
      "rank": "string",
      "seq": 0,
      "stamp": "string"
    }
  ],
  "clog": [
    "string"
  ]
}
```

<h3 id="display-logs-configuration-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="display-logs-configuration-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|audit_log|[object]|true|none|Audit log|
|» addrs|object|true|none|none|
|» » addrvec|[object]|true|none|none|
|» » » addr|string|true|none|IP Address|
|» » » nonce|integer|true|none|none|
|» » » type|string|true|none|none|
|» channel|string|true|none|none|
|» message|string|true|none|none|
|» name|string|true|none|none|
|» priority|string|true|none|none|
|» rank|string|true|none|none|
|» seq|integer|true|none|none|
|» stamp|string|true|none|none|
|clog|[string]|true|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-loki">Loki</h1>

Loki Management API

## get/api/loki/label/{name}/values

> Code samples

```bash
curl https://localhost:8443/api/loki/label/string/values \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/loki/label/{name}/values`


        List known values for a label within a time span.

        Accepts Loki query params: start, end, since, query.
        

<h3 id="getapilokilabelnamevalues-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapilokilabelnamevalues-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/loki/labels

> Code samples

```bash
curl https://localhost:8443/api/loki/labels \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/loki/labels`


        List known label names within a time span.

        Accepts Loki query params: start, end, since, query.
        

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapilokilabels-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/loki/query

> Code samples

```bash
curl https://localhost:8443/api/loki/query \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/loki/query`


        Instant query against Loki.

        Evaluates a LogQL query at a single point in time. Intended for metric
        queries such as rate() or count_over_time(). Accepts Loki query params:
        query, limit, time, direction.
        

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapilokiquery-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/loki/query_range

> Code samples

```bash
curl https://localhost:8443/api/loki/query_range \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/loki/query_range`


        Range query against Loki.

        Queries logs or metrics over a time range. Accepts Loki query params:
        query, limit, start, end, since, step, interval, direction.
        

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapilokiqueryrange-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-mdsperfcounter">MdsPerfCounter</h1>

Mds Perf Counters Management API

## get/api/perf_counters/mds/{service_id}

> Code samples

```bash
curl https://localhost:8443/api/perf_counters/mds/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/perf_counters/mds/{service_id}`

<h3 id="getapiperfcountersmdsserviceid-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|service_id|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiperfcountersmdsserviceid-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-mgrmodule">MgrModule</h1>

Get details of MGR Module

## List Mgr modules

> Code samples

```bash
curl https://localhost:8443/api/mgr/module \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/mgr/module`


        Get the list of managed modules.
        :return: A list of objects with the fields 'enabled', 'name' and 'options'.
        :rtype: list
        

> Example responses

> 200 Response

```json
[
  {
    "always_on": true,
    "enabled": true,
    "name": "string",
    "options": {
      "Option_name": {
        "default_value": 0,
        "desc": "string",
        "enum_allowed": [
          "string"
        ],
        "flags": 0,
        "level": "string",
        "long_desc": "string",
        "max": "string",
        "min": "string",
        "name": "string",
        "see_also": [
          "string"
        ],
        "tags": [
          "string"
        ],
        "type": "string"
      }
    }
  }
]
```

<h3 id="list-mgr-modules-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="list-mgr-modules-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[object]|false|none|none|
|» always_on|boolean|false|none|Is it an always on module?|
|» enabled|boolean|false|none|Is Module Enabled|
|» name|string|false|none|Module Name|
|» options|object|false|none|Module Options|
|» » Option_name|object|true|none|Options|
|» » » default_value|integer|true|none|Default value for the option|
|» » » desc|string|true|none|Description of the option|
|» » » enum_allowed|[string]|true|none|none|
|» » » flags|integer|true|none|List of flags associated|
|» » » level|string|true|none|Option level|
|» » » long_desc|string|true|none|Elaborated description|
|» » » max|string|true|none|Maximum value|
|» » » min|string|true|none|Minimum value|
|» » » name|string|true|none|Name of the option|
|» » » see_also|[string]|true|none|Related options|
|» » » tags|[string]|true|none|Tags associated with the option|
|» » » type|string|true|none|Type of the option|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/mgr/module/{module_name}

> Code samples

```bash
curl https://localhost:8443/api/mgr/module/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/mgr/module/{module_name}`


        Retrieve the values of the persistent configuration settings.
        :param module_name: The name of the Ceph Mgr module.
        :type module_name: str
        :return: The values of the module options.
        :rtype: dict
        

<h3 id="getapimgrmodulemodulename-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|module_name|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapimgrmodulemodulename-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/mgr/module/{module_name}

> Code samples

```bash
curl https://localhost:8443/api/mgr/module/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "config": "string"
  }'
```

`PUT /api/mgr/module/{module_name}`


        Set the values of the persistent configuration settings.
        :param module_name: The name of the Ceph Mgr module.
        :type module_name: str
        :param config: The values of the module options to be stored.
        :type config: dict
        

> Body parameter

```json
{
  "config": "string"
}
```

<h3 id="putapimgrmodulemodulename-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|module_name|path|string|true|none|
|body|body|object|false|none|
|» config|body|string|true|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapimgrmodulemodulename-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/mgr/module/{module_name}/disable

> Code samples

```bash
curl https://localhost:8443/api/mgr/module/string/disable \
  -X POST \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`POST /api/mgr/module/{module_name}/disable`


        Disable the specified Ceph Mgr module.
        :param module_name: The name of the Ceph Mgr module.
        :type module_name: str
        

<h3 id="postapimgrmodulemodulenamedisable-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|module_name|path|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapimgrmodulemodulenamedisable-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Enable Mgr module

> Code samples

```bash
curl https://localhost:8443/api/mgr/module/string/enable \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "force": false
  }'
```

`POST /api/mgr/module/{module_name}/enable`


        Enable the specified Ceph Mgr module.
        :param module_name: The name of the Ceph Mgr module.
        :type module_name: str
        :param force: Force enablement when not all mgr daemons support the module.
        :type force: bool
        

> Body parameter

```json
{
  "force": false
}
```

<h3 id="enable-mgr-module-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|module_name|path|string|true|none|
|body|body|object|false|none|
|» force|body|boolean|false|Force enablement when not all mgr daemons support the module|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="enable-mgr-module-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/mgr/module/{module_name}/options

> Code samples

```bash
curl https://localhost:8443/api/mgr/module/string/options \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/mgr/module/{module_name}/options`


        Get the module options of the specified Ceph Mgr module.
        :param module_name: The name of the Ceph Mgr module.
        :type module_name: str
        :return: The module options as list of dicts.
        :rtype: list
        

<h3 id="getapimgrmodulemodulenameoptions-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|module_name|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapimgrmodulemodulenameoptions-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-mgrperfcounter">MgrPerfCounter</h1>

Mgr Perf Counters Management API

## get/api/perf_counters/mgr/{service_id}

> Code samples

```bash
curl https://localhost:8443/api/perf_counters/mgr/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/perf_counters/mgr/{service_id}`

<h3 id="getapiperfcountersmgrserviceid-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|service_id|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiperfcountersmgrserviceid-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-monperfcounter">MonPerfCounter</h1>

Mon Perf Counters Management API

## get/api/perf_counters/mon/{service_id}

> Code samples

```bash
curl https://localhost:8443/api/perf_counters/mon/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/perf_counters/mon/{service_id}`

<h3 id="getapiperfcountersmonserviceid-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|service_id|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiperfcountersmonserviceid-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-monitor">Monitor</h1>

Get Monitor Details

## Get Monitor Details

> Code samples

```bash
curl https://localhost:8443/api/monitor \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/monitor`

> Example responses

> 200 Response

```json
{
  "in_quorum": [
    {
      "addr": "string",
      "name": "string",
      "priority": 0,
      "public_addr": "string",
      "public_addrs": {
        "addrvec": [
          {
            "addr": "string",
            "nonce": 0,
            "type": "string"
          }
        ]
      },
      "rank": 0,
      "stats": {
        "num_sessions": [
          0
        ]
      },
      "weight": 0
    }
  ],
  "mon_status": {
    "election_epoch": 0,
    "extra_probe_peers": [
      "string"
    ],
    "feature_map": {
      "client": [
        {
          "features": "string",
          "num": 0,
          "release": "string"
        }
      ],
      "mds": [
        {
          "features": "string",
          "num": 0,
          "release": "string"
        }
      ],
      "mgr": [
        {
          "features": "string",
          "num": 0,
          "release": "string"
        }
      ],
      "mon": [
        {
          "features": "string",
          "num": 0,
          "release": "string"
        }
      ]
    },
    "features": {
      "quorum_con": "string",
      "quorum_mon": [
        "string"
      ],
      "required_con": "string",
      "required_mon": [
        0
      ]
    },
    "monmap": {
      "created": "string",
      "epoch": 0,
      "features": {
        "optional": [
          "string"
        ],
        "persistent": [
          "string"
        ]
      },
      "fsid": "string",
      "min_mon_release": 0,
      "min_mon_release_name": "string",
      "modified": "string",
      "mons": [
        {
          "addr": "string",
          "name": "string",
          "priority": 0,
          "public_addr": "string",
          "public_addrs": {
            "addrvec": [
              {
                "addr": "string",
                "nonce": 0,
                "type": "string"
              }
            ]
          },
          "rank": 0,
          "stats": {
            "num_sessions": [
              0
            ]
          },
          "weight": 0
        }
      ]
    },
    "name": "string",
    "outside_quorum": [
      "string"
    ],
    "quorum": [
      0
    ],
    "quorum_age": 0,
    "rank": 0,
    "state": "string",
    "sync_provider": [
      "string"
    ]
  },
  "out_quorum": [
    0
  ]
}
```

<h3 id="get-monitor-details-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="get-monitor-details-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|in_quorum|[object]|true|none|none|
|» addr|string|true|none|none|
|» name|string|true|none|none|
|» priority|integer|true|none|none|
|» public_addr|string|true|none|none|
|» public_addrs|object|true|none|none|
|» » addrvec|[object]|true|none|none|
|» » » addr|string|true|none|none|
|» » » nonce|integer|true|none|none|
|» » » type|string|true|none|none|
|» rank|integer|true|none|none|
|» stats|object|true|none|none|
|» » num_sessions|[integer]|true|none|none|
|» weight|integer|true|none|none|
|mon_status|object|true|none|none|
|» election_epoch|integer|true|none|none|
|» extra_probe_peers|[string]|true|none|none|
|» feature_map|object|true|none|none|
|» » client|[object]|true|none|none|
|» » » features|string|true|none|none|
|» » » num|integer|true|none|none|
|» » » release|string|true|none|none|
|» » mds|[object]|true|none|none|
|» » » features|string|true|none|none|
|» » » num|integer|true|none|none|
|» » » release|string|true|none|none|
|» » mgr|[object]|true|none|none|
|» » » features|string|true|none|none|
|» » » num|integer|true|none|none|
|» » » release|string|true|none|none|
|» » mon|[object]|true|none|none|
|» » » features|string|true|none|none|
|» » » num|integer|true|none|none|
|» » » release|string|true|none|none|
|» features|object|true|none|none|
|» » quorum_con|string|true|none|none|
|» » quorum_mon|[string]|true|none|none|
|» » required_con|string|true|none|none|
|» » required_mon|[integer]|true|none|none|
|» monmap|object|true|none|none|
|» » created|string|true|none|none|
|» » epoch|integer|true|none|none|
|» » features|object|true|none|none|
|» » » optional|[string]|true|none|none|
|» » » persistent|[string]|true|none|none|
|» » fsid|string|true|none|none|
|» » min_mon_release|integer|true|none|none|
|» » min_mon_release_name|string|true|none|none|
|» » modified|string|true|none|none|
|» » mons|[object]|true|none|none|
|» » » addr|string|true|none|none|
|» » » name|string|true|none|none|
|» » » priority|integer|true|none|none|
|» » » public_addr|string|true|none|none|
|» » » public_addrs|object|true|none|none|
|» » » » addrvec|[object]|true|none|none|
|» » » » » addr|string|true|none|none|
|» » » » » nonce|integer|true|none|none|
|» » » » » type|string|true|none|none|
|» » » rank|integer|true|none|none|
|» » » stats|object|true|none|none|
|» » » » num_sessions|[integer]|true|none|none|
|» » » weight|integer|true|none|none|
|» name|string|true|none|none|
|» outside_quorum|[string]|true|none|none|
|» quorum|[integer]|true|none|none|
|» quorum_age|integer|true|none|none|
|» rank|integer|true|none|none|
|» state|string|true|none|none|
|» sync_provider|[string]|true|none|none|
|out_quorum|[integer]|true|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-motd">Motd</h1>

Message of the day API

## post/api/motd

> Code samples

```bash
curl https://localhost:8443/api/motd \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "expires": "string",
    "message": "string",
    "severity": "string"
  }'
```

`POST /api/motd`

> Body parameter

```json
{
  "expires": "string",
  "message": "string",
  "severity": "string"
}
```

<h3 id="postapimotd-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» expires|body|string|true|none|
|» message|body|string|true|none|
|» severity|body|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapimotd-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/motd/clear

> Code samples

```bash
curl https://localhost:8443/api/motd/clear \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/motd/clear`

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapimotdclear-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-multi-cluster">Multi-cluster</h1>

Multi-cluster Management API

## Authenticate to a remote cluster

> Code samples

```bash
curl https://localhost:8443/api/multi-cluster/auth \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "cluster_alias": "string",
    "hub_url": "string",
    "password": "string",
    "ssl_certificate": "string",
    "ssl_verify": false,
    "ttl": "string",
    "url": "string",
    "username": "string"
  }'
```

`POST /api/multi-cluster/auth`

> Body parameter

```json
{
  "cluster_alias": "string",
  "hub_url": "string",
  "password": "string",
  "ssl_certificate": "string",
  "ssl_verify": false,
  "ttl": "string",
  "url": "string",
  "username": "string"
}
```

<h3 id="authenticate-to-a-remote-cluster-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» cluster_alias|body|string|true|none|
|» hub_url|body|string|false|none|
|» password|body|string|false|none|
|» ssl_certificate|body|string|false|none|
|» ssl_verify|body|boolean|false|none|
|» ttl|body|string|false|none|
|» url|body|string|true|none|
|» username|body|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="authenticate-to-a-remote-cluster-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/multi-cluster/check_token_status

> Code samples

```bash
curl https://localhost:8443/api/multi-cluster/check_token_status \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/multi-cluster/check_token_status`

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapimulti-clusterchecktokenstatus-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/multi-cluster/delete_cluster/{cluster_name}/{cluster_user}

> Code samples

```bash
curl https://localhost:8443/api/multi-cluster/delete_cluster/string/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/multi-cluster/delete_cluster/{cluster_name}/{cluster_user}`

<h3 id="deleteapimulti-clusterdeleteclusterclusternameclusteruser-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|cluster_name|path|string|true|none|
|cluster_user|path|string|true|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapimulti-clusterdeleteclusterclusternameclusteruser-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/multi-cluster/edit_cluster

> Code samples

```bash
curl https://localhost:8443/api/multi-cluster/edit_cluster \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "cluster_alias": "string",
    "name": "string",
    "ssl_certificate": "string",
    "url": "string",
    "username": "string",
    "verify": false
  }'
```

`PUT /api/multi-cluster/edit_cluster`

> Body parameter

```json
{
  "cluster_alias": "string",
  "name": "string",
  "ssl_certificate": "string",
  "url": "string",
  "username": "string",
  "verify": false
}
```

<h3 id="putapimulti-clustereditcluster-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» cluster_alias|body|string|true|none|
|» name|body|string|true|none|
|» ssl_certificate|body|string|false|none|
|» url|body|string|true|none|
|» username|body|string|true|none|
|» verify|body|boolean|false|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapimulti-clustereditcluster-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/multi-cluster/get_config

> Code samples

```bash
curl https://localhost:8443/api/multi-cluster/get_config \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/multi-cluster/get_config`

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapimulti-clustergetconfig-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/multi-cluster/get_prometheus_api_url

> Code samples

```bash
curl https://localhost:8443/api/multi-cluster/get_prometheus_api_url \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/multi-cluster/get_prometheus_api_url`

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapimulti-clustergetprometheusapiurl-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/multi-cluster/reconnect_cluster

> Code samples

```bash
curl https://localhost:8443/api/multi-cluster/reconnect_cluster \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "cluster_token": "string",
    "password": "string",
    "ssl_certificate": "string",
    "ssl_verify": false,
    "ttl": "string",
    "url": "string",
    "username": "string"
  }'
```

`PUT /api/multi-cluster/reconnect_cluster`

> Body parameter

```json
{
  "cluster_token": "string",
  "password": "string",
  "ssl_certificate": "string",
  "ssl_verify": false,
  "ttl": "string",
  "url": "string",
  "username": "string"
}
```

<h3 id="putapimulti-clusterreconnectcluster-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» cluster_token|body|string|false|none|
|» password|body|string|false|none|
|» ssl_certificate|body|string|false|none|
|» ssl_verify|body|boolean|false|none|
|» ttl|body|string|false|none|
|» url|body|string|true|none|
|» username|body|string|false|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapimulti-clusterreconnectcluster-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/multi-cluster/security_config

> Code samples

```bash
curl https://localhost:8443/api/multi-cluster/security_config \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/multi-cluster/security_config`

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapimulti-clustersecurityconfig-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/multi-cluster/set_config

> Code samples

```bash
curl https://localhost:8443/api/multi-cluster/set_config \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "config": "string"
  }'
```

`PUT /api/multi-cluster/set_config`

> Body parameter

```json
{
  "config": "string"
}
```

<h3 id="putapimulti-clustersetconfig-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» config|body|string|true|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapimulti-clustersetconfig-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-nfs-ganesha">NFS-Ganesha</h1>

NFS-Ganesha Cluster Management API

## List NFS-Ganesha clusters

> Code samples

```bash
curl https://localhost:8443/api/nfs-ganesha/cluster \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/nfs-ganesha/cluster`

<h3 id="list-nfs-ganesha-clusters-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|info|query|boolean|false|If true, return detailed cluster info including backends, placement, enable_nfsv3, and enable_rdma|

> Example responses

> 200 Response

```json
[
  {
    "backend": [
      {
        "hostname": "string",
        "ip": "string",
        "port": 0,
        "status": "string"
      }
    ],
    "deployment_type": "string",
    "enable_nfsv3": true,
    "enable_rdma": true,
    "error": "string",
    "ingress_mode": "string",
    "monitor_port": 0,
    "name": "string",
    "placement": {
      "count": 0,
      "hosts": [
        "string"
      ],
      "label": "string"
    },
    "port": 0,
    "virtual_ip": "string"
  }
]
```

<h3 id="list-nfs-ganesha-clusters-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="list-nfs-ganesha-clusters-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[object]|false|none|none|
|» backend|[object]|false|none|List of NFS backend daemons|
|» » hostname|string|true|none|Backend hostname|
|» » ip|string|true|none|Backend IP address|
|» » port|integer|false|none|Backend port|
|» » status|string|false|none|Backend daemon status|
|» deployment_type|string|false|none|Deployment type (standalone, active-active, or active-passive)|
|» enable_nfsv3|boolean|false|none|Whether NFSv3 is enabled for the cluster|
|» enable_rdma|boolean|false|none|Whether RDMA transport is enabled for the cluster|
|» error|string|false|none|Error encountered while fetching the cluster info|
|» ingress_mode|string|false|none|Ingress mode|
|» monitor_port|integer|false|none|Monitor port|
|» name|string|false|none|Cluster identifier|
|» placement|object|false|none|Orchestrator placement specification|
|» » count|integer|false|none|Number of daemons|
|» » hosts|[string]|false|none|List of hosts|
|» » label|string|false|none|Host label|
|» port|integer|false|none|Ingress port|
|» virtual_ip|string|false|none|Virtual IP address|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Create an NFS cluster

> Code samples

```bash
curl https://localhost:8443/api/nfs-ganesha/cluster \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "bind_addrs": [
      {}
    ],
    "cluster_id": "string",
    "enable_nfsv3": true,
    "enable_rdma": true,
    "ingress": true,
    "ingress_mode": "string",
    "ingress_placement": "string",
    "monitoring_addrs": [
      {}
    ],
    "monitoring_port": 0,
    "networks": [
      "string"
    ],
    "placement": "string",
    "port": 0,
    "rdma_port": 0,
    "virtual_ip": "string"
  }'
```

`POST /api/nfs-ganesha/cluster`

Create an NFS-Ganesha cluster.

> Body parameter

```json
{
  "bind_addrs": [
    {}
  ],
  "cluster_id": "string",
  "enable_nfsv3": true,
  "enable_rdma": true,
  "ingress": true,
  "ingress_mode": "string",
  "ingress_placement": "string",
  "monitoring_addrs": [
    {}
  ],
  "monitoring_port": 0,
  "networks": [
    "string"
  ],
  "placement": "string",
  "port": 0,
  "rdma_port": 0,
  "virtual_ip": "string"
}
```

<h3 id="create-an-nfs-cluster-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» bind_addrs|body|[object]|false|Host to IP bind address mappings|
|» cluster_id|body|string|true|Cluster identifier|
|» enable_nfsv3|body|boolean|false|Enable NFSv3 protocol|
|» enable_rdma|body|boolean|false|Enable NFS over RDMA|
|» ingress|body|boolean|false|Enable ingress|
|» ingress_mode|body|string|false|Ingress mode (one of: keepalive-only, haproxy-standard, haproxy-protocol)|
|» ingress_placement|body|string|false|Ingress placement spec|
|» monitoring_addrs|body|[object]|false|Host to IP monitoring address mappings|
|» monitoring_port|body|integer|false|Monitoring port|
|» networks|body|[string]|false|Public networks|
|» placement|body|string|false|Placement spec as string (e.g. "2 host1 host2") or object with hosts/label/count properties|
|» port|body|integer|false|Port to use|
|» rdma_port|body|integer|false|RDMA port|
|» virtual_ip|body|string|false|Virtual IP for ingress|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="create-an-nfs-cluster-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get a single NFS-Ganesha cluster

> Code samples

```bash
curl https://localhost:8443/api/nfs-ganesha/cluster/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/nfs-ganesha/cluster/{cluster_id}`

<h3 id="get-a-single-nfs-ganesha-cluster-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|cluster_id|path|string|true|Cluster identifier|

> Example responses

> 200 Response

```json
{
  "backend": [
    {
      "hostname": "string",
      "ip": "string",
      "port": 0,
      "status": "string"
    }
  ],
  "deployment_type": "string",
  "enable_nfsv3": true,
  "enable_rdma": true,
  "error": "string",
  "ingress_mode": "string",
  "monitor_port": 0,
  "name": "string",
  "placement": {
    "count": 0,
    "hosts": [
      "string"
    ],
    "label": "string"
  },
  "port": 0,
  "virtual_ip": "string"
}
```

<h3 id="get-a-single-nfs-ganesha-cluster-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="get-a-single-nfs-ganesha-cluster-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|backend|[object]|true|none|List of NFS backend daemons|
|» hostname|string|true|none|Backend hostname|
|» ip|string|true|none|Backend IP address|
|» port|integer|false|none|Backend port|
|» status|string|false|none|Backend daemon status|
|deployment_type|string|false|none|Deployment type (standalone, active-active, or active-passive)|
|enable_nfsv3|boolean|false|none|Whether NFSv3 is enabled for the cluster|
|enable_rdma|boolean|false|none|Whether RDMA transport is enabled for the cluster|
|error|string|false|none|Error encountered while fetching the cluster info|
|ingress_mode|string|false|none|Ingress mode|
|monitor_port|integer|false|none|Monitor port|
|name|string|true|none|Cluster identifier|
|placement|object|true|none|Orchestrator placement specification|
|» count|integer|false|none|Number of daemons|
|» hosts|[string]|false|none|List of hosts|
|» label|string|false|none|Host label|
|port|integer|false|none|Ingress port|
|virtual_ip|string|false|none|Virtual IP address|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Delete an NFS cluster

> Code samples

```bash
curl https://localhost:8443/api/nfs-ganesha/cluster/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/nfs-ganesha/cluster/{cluster_id}`

Delete an NFS-Ganesha cluster.

<h3 id="delete-an-nfs-cluster-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|cluster_id|path|string|true|Cluster identifier|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="delete-an-nfs-cluster-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## List all or cluster specific NFS-Ganesha exports

> Code samples

```bash
curl https://localhost:8443/api/nfs-ganesha/export \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/nfs-ganesha/export`

<h3 id="list-all-or-cluster-specific-nfs-ganesha-exports-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|cluster_id|query|string|false|none|

> Example responses

> 200 Response

```json
[
  {
    "access_type": "string",
    "clients": [
      {
        "access_type": "string",
        "addresses": [
          "string"
        ],
        "squash": "string"
      }
    ],
    "cluster_id": "string",
    "export_id": 0,
    "fsal": {
      "fs_name": "string",
      "name": "string",
      "sec_label_xattr": "string",
      "user_id": "string"
    },
    "path": "string",
    "protocols": [
      0
    ],
    "pseudo": "string",
    "security_label": "string",
    "squash": "string",
    "transports": [
      "string"
    ]
  }
]
```

<h3 id="list-all-or-cluster-specific-nfs-ganesha-exports-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="list-all-or-cluster-specific-nfs-ganesha-exports-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[object]|false|none|none|
|» access_type|string|false|none|Export access type|
|» clients|[object]|false|none|List of client configurations|
|» » access_type|string|true|none|Client access type|
|» » addresses|[string]|true|none|list of IP addresses|
|» » squash|string|true|none|Client squash policy|
|» cluster_id|string|false|none|Cluster identifier|
|» export_id|integer|false|none|Export ID|
|» fsal|object|false|none|FSAL configuration|
|» » fs_name|string|false|none|CephFS filesystem name|
|» » name|string|true|none|name of FSAL|
|» » sec_label_xattr|string|false|none|Name of xattr for security label|
|» » user_id|string|false|none|User id|
|» path|string|false|none|Export path|
|» protocols|[integer]|false|none|List of protocol types|
|» pseudo|string|false|none|Pseudo FS path|
|» security_label|string|false|none|Security label|
|» squash|string|false|none|Export squash policy|
|» transports|[string]|false|none|List of transport types|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Creates a new NFS-Ganesha export

> Code samples

```bash
curl https://localhost:8443/api/nfs-ganesha/export \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "access_type": "string",
    "clients": [
      {
        "access_type": "string",
        "addresses": [
          "string"
        ],
        "squash": "string"
      }
    ],
    "cluster_id": "string",
    "fsal": {
      "fs_name": "string",
      "name": "string",
      "sec_label_xattr": "string"
    },
    "path": "string",
    "protocols": [
      0
    ],
    "pseudo": "string",
    "security_label": "string",
    "squash": "string",
    "transports": [
      "string"
    ]
  }'
```

`POST /api/nfs-ganesha/export`

> Body parameter

```json
{
  "access_type": "string",
  "clients": [
    {
      "access_type": "string",
      "addresses": [
        "string"
      ],
      "squash": "string"
    }
  ],
  "cluster_id": "string",
  "fsal": {
    "fs_name": "string",
    "name": "string",
    "sec_label_xattr": "string"
  },
  "path": "string",
  "protocols": [
    0
  ],
  "pseudo": "string",
  "security_label": "string",
  "squash": "string",
  "transports": [
    "string"
  ]
}
```

<h3 id="creates-a-new-nfs-ganesha-export-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» access_type|body|string|true|Export access type|
|» clients|body|[object]|true|List of client configurations|
|» » access_type|body|string|true|Client access type|
|» » addresses|body|[string]|true|list of IP addresses|
|» » squash|body|string|true|Client squash policy|
|» cluster_id|body|string|true|Cluster identifier|
|» fsal|body|object|true|FSAL configuration|
|» » fs_name|body|string|false|CephFS filesystem name|
|» » name|body|string|true|name of FSAL|
|» » sec_label_xattr|body|string|false|Name of xattr for security label|
|» path|body|string|true|Export path|
|» protocols|body|[integer]|true|List of protocol types|
|» pseudo|body|string|true|Pseudo FS path|
|» security_label|body|string|true|Security label|
|» squash|body|string|true|Export squash policy|
|» transports|body|[string]|true|List of transport types|

> Example responses

> 201 Response

```json
{
  "access_type": "string",
  "clients": [
    {
      "access_type": "string",
      "addresses": [
        "string"
      ],
      "squash": "string"
    }
  ],
  "cluster_id": "string",
  "export_id": 0,
  "fsal": {
    "fs_name": "string",
    "name": "string",
    "sec_label_xattr": "string",
    "user_id": "string"
  },
  "path": "string",
  "protocols": [
    0
  ],
  "pseudo": "string",
  "security_label": "string",
  "squash": "string",
  "transports": [
    "string"
  ]
}
```

> 202 Response

```json
{}
```

<h3 id="creates-a-new-nfs-ganesha-export-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="creates-a-new-nfs-ganesha-export-responseschema">Response Schema</h3>

Status Code **201**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|access_type|string|true|none|Export access type|
|clients|[object]|true|none|List of client configurations|
|» access_type|string|true|none|Client access type|
|» addresses|[string]|true|none|list of IP addresses|
|» squash|string|true|none|Client squash policy|
|cluster_id|string|true|none|Cluster identifier|
|export_id|integer|true|none|Export ID|
|fsal|object|true|none|FSAL configuration|
|» fs_name|string|false|none|CephFS filesystem name|
|» name|string|true|none|name of FSAL|
|» sec_label_xattr|string|false|none|Name of xattr for security label|
|» user_id|string|false|none|User id|
|path|string|true|none|Export path|
|protocols|[integer]|true|none|List of protocol types|
|pseudo|string|true|none|Pseudo FS path|
|security_label|string|true|none|Security label|
|squash|string|true|none|Export squash policy|
|transports|[string]|true|none|List of transport types|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get an NFS-Ganesha export

> Code samples

```bash
curl https://localhost:8443/api/nfs-ganesha/export/string/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/nfs-ganesha/export/{cluster_id}/{export_id}`

<h3 id="get-an-nfs-ganesha-export-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|cluster_id|path|string|true|Cluster identifier|
|export_id|path|string|true|Export ID|

> Example responses

> 200 Response

```json
{
  "access_type": "string",
  "clients": [
    {
      "access_type": "string",
      "addresses": [
        "string"
      ],
      "squash": "string"
    }
  ],
  "cluster_id": "string",
  "export_id": 0,
  "fsal": {
    "fs_name": "string",
    "name": "string",
    "sec_label_xattr": "string",
    "user_id": "string"
  },
  "path": "string",
  "protocols": [
    0
  ],
  "pseudo": "string",
  "security_label": "string",
  "squash": "string",
  "transports": [
    "string"
  ]
}
```

<h3 id="get-an-nfs-ganesha-export-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="get-an-nfs-ganesha-export-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|access_type|string|true|none|Export access type|
|clients|[object]|true|none|List of client configurations|
|» access_type|string|true|none|Client access type|
|» addresses|[string]|true|none|list of IP addresses|
|» squash|string|true|none|Client squash policy|
|cluster_id|string|true|none|Cluster identifier|
|export_id|integer|true|none|Export ID|
|fsal|object|true|none|FSAL configuration|
|» fs_name|string|false|none|CephFS filesystem name|
|» name|string|true|none|name of FSAL|
|» sec_label_xattr|string|false|none|Name of xattr for security label|
|» user_id|string|false|none|User id|
|path|string|true|none|Export path|
|protocols|[integer]|true|none|List of protocol types|
|pseudo|string|true|none|Pseudo FS path|
|security_label|string|true|none|Security label|
|squash|string|true|none|Export squash policy|
|transports|[string]|true|none|List of transport types|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Updates an NFS-Ganesha export

> Code samples

```bash
curl https://localhost:8443/api/nfs-ganesha/export/string/0 \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "access_type": "string",
    "clients": [
      {
        "access_type": "string",
        "addresses": [
          "string"
        ],
        "squash": "string"
      }
    ],
    "fsal": {
      "fs_name": "string",
      "name": "string",
      "sec_label_xattr": "string"
    },
    "path": "string",
    "protocols": [
      0
    ],
    "pseudo": "string",
    "security_label": "string",
    "squash": "string",
    "transports": [
      "string"
    ]
  }'
```

`PUT /api/nfs-ganesha/export/{cluster_id}/{export_id}`

> Body parameter

```json
{
  "access_type": "string",
  "clients": [
    {
      "access_type": "string",
      "addresses": [
        "string"
      ],
      "squash": "string"
    }
  ],
  "fsal": {
    "fs_name": "string",
    "name": "string",
    "sec_label_xattr": "string"
  },
  "path": "string",
  "protocols": [
    0
  ],
  "pseudo": "string",
  "security_label": "string",
  "squash": "string",
  "transports": [
    "string"
  ]
}
```

<h3 id="updates-an-nfs-ganesha-export-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|cluster_id|path|string|true|Cluster identifier|
|export_id|path|integer|true|Export ID|
|body|body|object|false|none|
|» access_type|body|string|true|Export access type|
|» clients|body|[object]|true|List of client configurations|
|» » access_type|body|string|true|Client access type|
|» » addresses|body|[string]|true|list of IP addresses|
|» » squash|body|string|true|Client squash policy|
|» fsal|body|object|true|FSAL configuration|
|» » fs_name|body|string|false|CephFS filesystem name|
|» » name|body|string|true|name of FSAL|
|» » sec_label_xattr|body|string|false|Name of xattr for security label|
|» path|body|string|true|Export path|
|» protocols|body|[integer]|true|List of protocol types|
|» pseudo|body|string|true|Pseudo FS path|
|» security_label|body|string|true|Security label|
|» squash|body|string|true|Export squash policy|
|» transports|body|[string]|true|List of transport types|

> Example responses

> 200 Response

```json
{
  "access_type": "string",
  "clients": [
    {
      "access_type": "string",
      "addresses": [
        "string"
      ],
      "squash": "string"
    }
  ],
  "cluster_id": "string",
  "export_id": 0,
  "fsal": {
    "fs_name": "string",
    "name": "string",
    "sec_label_xattr": "string",
    "user_id": "string"
  },
  "path": "string",
  "protocols": [
    0
  ],
  "pseudo": "string",
  "security_label": "string",
  "squash": "string",
  "transports": [
    "string"
  ]
}
```

> 202 Response

```json
{}
```

<h3 id="updates-an-nfs-ganesha-export-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="updates-an-nfs-ganesha-export-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|access_type|string|true|none|Export access type|
|clients|[object]|true|none|List of client configurations|
|» access_type|string|true|none|Client access type|
|» addresses|[string]|true|none|list of IP addresses|
|» squash|string|true|none|Client squash policy|
|cluster_id|string|true|none|Cluster identifier|
|export_id|integer|true|none|Export ID|
|fsal|object|true|none|FSAL configuration|
|» fs_name|string|false|none|CephFS filesystem name|
|» name|string|true|none|name of FSAL|
|» sec_label_xattr|string|false|none|Name of xattr for security label|
|» user_id|string|false|none|User id|
|path|string|true|none|Export path|
|protocols|[integer]|true|none|List of protocol types|
|pseudo|string|true|none|Pseudo FS path|
|security_label|string|true|none|Security label|
|squash|string|true|none|Export squash policy|
|transports|[string]|true|none|List of transport types|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Deletes an NFS-Ganesha export

> Code samples

```bash
curl https://localhost:8443/api/nfs-ganesha/export/string/0 \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/nfs-ganesha/export/{cluster_id}/{export_id}`

<h3 id="deletes-an-nfs-ganesha-export-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|cluster_id|path|string|true|Cluster identifier|
|export_id|path|integer|true|Export ID|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deletes-an-nfs-ganesha-export-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-nvme-of-gateway">NVMe-oF Gateway</h1>

NVMe-oF Gateway Management API

## Get information about the NVMeoF gateway

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/gateway \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/nvmeof/gateway`

<h3 id="get-information-about-the-nvmeof-gateway-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|gw_group|query|string|false|NVMeoF gateway group|
|server_address|query|string|false|NVMeoF gateway address|
|traddr|query|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

<h3 id="get-information-about-the-nvmeof-gateway-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/nvmeof/gateway/group

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/gateway/group \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/nvmeof/gateway/group`

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapinvmeofgatewaygroup-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Enable or disable IO statistics collection

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/gateway/io_stats \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "enabled": true,
    "gw_group": "string",
    "server_address": "string",
    "traddr": "string"
  }'
```

`PUT /api/nvmeof/gateway/io_stats`

> Body parameter

```json
{
  "enabled": true,
  "gw_group": "string",
  "server_address": "string",
  "traddr": "string"
}
```

<h3 id="enable-or-disable-io-statistics-collection-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» enabled|body|boolean|true|Enable IO statistics collection|
|» gw_group|body|string|false|NVMeoF gateway group|
|» server_address|body|string|false|NVMeoF gateway address|
|» traddr|body|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="enable-or-disable-io-statistics-collection-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get NVMeoF gateway's listeners info

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/gateway/listener_info/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/nvmeof/gateway/listener_info/{nqn}`

<h3 id="get-nvmeof-gateways-listeners-info-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|path|string|true|NVMeoF subsystem NQN|
|gw_group|query|string|false|NVMeoF gateway group|
|server_address|query|string|false|NVMeoF gateway address|
|traddr|query|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

<h3 id="get-nvmeof-gateways-listeners-info-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get NVMeoF gateway log level information

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/gateway/log_level \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/nvmeof/gateway/log_level`

<h3 id="get-nvmeof-gateway-log-level-information-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|gw_group|query|string|false|NVMeoF gateway group|
|server_address|query|string|false|NVMeoF gateway address|
|traddr|query|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

<h3 id="get-nvmeof-gateway-log-level-information-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Set NVMeoF gateway log levels

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/gateway/log_level \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "gw_group": "string",
    "log_level": "string",
    "server_address": "string",
    "traddr": "string"
  }'
```

`PUT /api/nvmeof/gateway/log_level`

> Body parameter

```json
{
  "gw_group": "string",
  "log_level": "string",
  "server_address": "string",
  "traddr": "string"
}
```

<h3 id="set-nvmeof-gateway-log-levels-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» gw_group|body|string|false|NVMeoF gateway group|
|» log_level|body|string|true|Log level|
|» server_address|body|string|false|NVMeoF gateway address|
|» traddr|body|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="set-nvmeof-gateway-log-levels-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Re-evaluate subsystem network masks and update auto-listeners for this gateway

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/gateway/refresh_network \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "gw_group": "string",
    "nqn": "",
    "server_address": "string",
    "traddr": "string"
  }'
```

`PUT /api/nvmeof/gateway/refresh_network`

> Body parameter

```json
{
  "gw_group": "string",
  "nqn": "",
  "server_address": "string",
  "traddr": "string"
}
```

<h3 id="re-evaluate-subsystem-network-masks-and-update-auto-listeners-for-this-gateway-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» gw_group|body|string|false|NVMeoF gateway group|
|» nqn|body|string|false|NVMeoF subsystem NQN|
|» server_address|body|string|false|NVMeoF gateway address|
|» traddr|body|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="re-evaluate-subsystem-network-masks-and-update-auto-listeners-for-this-gateway-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get NVMeoF statistics for the gateway

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/gateway/stats \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/nvmeof/gateway/stats`

<h3 id="get-nvmeof-statistics-for-the-gateway-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|gw_group|query|string|false|NVMeoF gateway group|
|server_address|query|string|false|NVMeoF gateway address|
|traddr|query|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

<h3 id="get-nvmeof-statistics-for-the-gateway-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get NVMeoF thread statistics for the gateway

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/gateway/thread_stats \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/nvmeof/gateway/thread_stats`

<h3 id="get-nvmeof-thread-statistics-for-the-gateway-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|gw_group|query|string|false|NVMeoF gateway group|
|server_address|query|string|false|NVMeoF gateway address|
|traddr|query|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

<h3 id="get-nvmeof-thread-statistics-for-the-gateway-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get the version of the NVMeoF gateway

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/gateway/version \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/nvmeof/gateway/version`

<h3 id="get-the-version-of-the-nvmeof-gateway-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|gw_group|query|string|false|NVMeoF gateway group|
|server_address|query|string|false|NVMeoF gateway address|
|traddr|query|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

<h3 id="get-the-version-of-the-nvmeof-gateway-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-nvme-of-spdk">NVMe-oF SPDK</h1>

NVMe-oF SPDK Management API

## Get NVMeoF gateway spdk log levels

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/spdk/log_level \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/nvmeof/spdk/log_level`

<h3 id="get-nvmeof-gateway-spdk-log-levels-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|all_log_flags|query|boolean|false|Get all log flags|
|gw_group|query|string|false|NVMeoF gateway group|
|server_address|query|string|false|NVMeoF gateway address|
|traddr|query|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

<h3 id="get-nvmeof-gateway-spdk-log-levels-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Set NVMeoF gateway spdk log levels

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/spdk/log_level \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "extra_log_flags": [
      "string"
    ],
    "gw_group": "string",
    "log_level": "string",
    "print_level": "string",
    "server_address": "string",
    "traddr": "string"
  }'
```

`PUT /api/nvmeof/spdk/log_level`

> Body parameter

```json
{
  "extra_log_flags": [
    "string"
  ],
  "gw_group": "string",
  "log_level": "string",
  "print_level": "string",
  "server_address": "string",
  "traddr": "string"
}
```

<h3 id="set-nvmeof-gateway-spdk-log-levels-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» extra_log_flags|body|[string]|false|Extra log flags|
|» gw_group|body|string|false|NVMeoF gateway group|
|» log_level|body|string|false|SPDK log level|
|» print_level|body|string|false|SPDK print level|
|» server_address|body|string|false|NVMeoF gateway address|
|» traddr|body|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="set-nvmeof-gateway-spdk-log-levels-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Disable NVMeoF gateway spdk log

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/spdk/log_level/disable \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "extra_log_flags": [
      "string"
    ],
    "gw_group": "string",
    "server_address": "string",
    "traddr": "string"
  }'
```

`PUT /api/nvmeof/spdk/log_level/disable`

> Body parameter

```json
{
  "extra_log_flags": [
    "string"
  ],
  "gw_group": "string",
  "server_address": "string",
  "traddr": "string"
}
```

<h3 id="disable-nvmeof-gateway-spdk-log-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» extra_log_flags|body|[string]|false|Extra log flags|
|» gw_group|body|string|false|NVMeoF gateway group|
|» server_address|body|string|false|NVMeoF gateway address|
|» traddr|body|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="disable-nvmeof-gateway-spdk-log-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-nvme-of-subsystem">NVMe-oF Subsystem</h1>

NVMe-oF Subsystem Management API

## List all NVMeoF subsystems

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/nvmeof/subsystem`

<h3 id="list-all-nvmeof-subsystems-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|query|string|false|NVMeoF subsystem NQN to filter by|
|serial_number|query|string|false|Serial number to filter by|
|gw_group|query|string|false|NVMeoF gateway group|
|server_address|query|string|false|NVMeoF gateway address|
|traddr|query|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

<h3 id="list-all-nvmeof-subsystems-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Create a new NVMeoF subsystem

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "dhchap_key": "string",
    "gw_group": "string",
    "max_namespaces": 0,
    "model_name": "string",
    "network_mask": [
      "string"
    ],
    "no_group_append": false,
    "nqn": "string",
    "port": 0,
    "secure_listeners": false,
    "serial_number": "string",
    "server_address": "string",
    "traddr": "string",
    "use_group_config_network_masks": false
  }'
```

`POST /api/nvmeof/subsystem`

> Body parameter

```json
{
  "dhchap_key": "string",
  "gw_group": "string",
  "max_namespaces": 0,
  "model_name": "string",
  "network_mask": [
    "string"
  ],
  "no_group_append": false,
  "nqn": "string",
  "port": 0,
  "secure_listeners": false,
  "serial_number": "string",
  "server_address": "string",
  "traddr": "string",
  "use_group_config_network_masks": false
}
```

<h3 id="create-a-new-nvmeof-subsystem-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» dhchap_key|body|string|false|Subsystem DH-HMAC-CHAP key|
|» gw_group|body|string|false|NVMeoF gateway group|
|» max_namespaces|body|integer|false|Maximum number of namespaces|
|» model_name|body|string|false|Subsystem model name|
|» network_mask|body|[string]|false|Network mask to automatically create listeners|
|» no_group_append|body|boolean|false|Do not append gateway group name to the NQN|
|» nqn|body|string|true|NVMeoF subsystem NQN|
|» port|body|integer|false|Port to use for the created listeners|
|» secure_listeners|body|boolean|false|Make all the auto-listeners for this subsystem secure|
|» serial_number|body|string|false|Subsystem serial number|
|» server_address|body|string|false|NVMeoF gateway address|
|» traddr|body|string|false|NVMeoF gateway address (deprecated)|
|» use_group_config_network_masks|body|boolean|false|Automatically create listeners for this subsystem using the gateway group config's listener network masks|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="create-a-new-nvmeof-subsystem-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get information from a specific NVMeoF subsystem

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/nvmeof/subsystem/{nqn}`

<h3 id="get-information-from-a-specific-nvmeof-subsystem-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|path|string|true|NVMeoF subsystem NQN|
|gw_group|query|string|false|NVMeoF gateway group|
|server_address|query|string|false|NVMeoF gateway address|
|traddr|query|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

<h3 id="get-information-from-a-specific-nvmeof-subsystem-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Delete an existing NVMeoF subsystem

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/nvmeof/subsystem/{nqn}`

<h3 id="delete-an-existing-nvmeof-subsystem-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|path|string|true|NVMeoF subsystem NQN|
|force|query|boolean|false|Force delete|
|gw_group|query|string|false|NVMeoF gateway group|
|server_address|query|string|false|NVMeoF gateway address|
|traddr|query|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="delete-an-existing-nvmeof-subsystem-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Change subsystem inband authentication key

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem/string/change_key \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "dhchap_key": "string",
    "gw_group": "string",
    "server_address": "string",
    "traddr": "string"
  }'
```

`PUT /api/nvmeof/subsystem/{nqn}/change_key`

> Body parameter

```json
{
  "dhchap_key": "string",
  "gw_group": "string",
  "server_address": "string",
  "traddr": "string"
}
```

<h3 id="change-subsystem-inband-authentication-key-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|path|string|true|NVMeoF subsystem NQN|
|body|body|object|false|none|
|» dhchap_key|body|string|true|Subsystem DH-HMAC-CHAP key|
|» gw_group|body|string|false|NVMeoF gateway group|
|» server_address|body|string|false|NVMeoF gateway address|
|» traddr|body|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="change-subsystem-inband-authentication-key-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Enable or disable the group config network mask for the subsystem

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem/string/use_group_config_network_masks \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "gw_group": "string",
    "server_address": "string",
    "traddr": "string",
    "use_group_config_network_masks": true
  }'
```

`PUT /api/nvmeof/subsystem/{nqn}/use_group_config_network_masks`

> Body parameter

```json
{
  "gw_group": "string",
  "server_address": "string",
  "traddr": "string",
  "use_group_config_network_masks": true
}
```

<h3 id="enable-or-disable-the-group-config-network-mask-for-the-subsystem-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|path|string|true|NVMeoF subsystem NQN|
|body|body|object|false|none|
|» gw_group|body|string|false|NVMeoF gateway group|
|» server_address|body|string|false|NVMeoF gateway address|
|» traddr|body|string|false|NVMeoF gateway address (deprecated)|
|» use_group_config_network_masks|body|boolean|true|Enable or disable the group config network mask|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="enable-or-disable-the-group-config-network-mask-for-the-subsystem-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-nvme-of-subsystem-connection">NVMe-oF Subsystem Connection</h1>

NVMe-oF Subsystem Connection Management API

## List all NVMeoF Subsystem Connections

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem/string/connection \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/nvmeof/subsystem/{nqn}/connection`

<h3 id="list-all-nvmeof-subsystem-connections-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|path|string|false|NVMeoF subsystem NQN|
|gw_group|query|string|false|NVMeoF gateway group|
|server_address|query|string|false|NVMeoF gateway address|
|traddr|query|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

<h3 id="list-all-nvmeof-subsystem-connections-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-nvme-of-subsystem-host-allowlist">NVMe-oF Subsystem Host Allowlist</h1>

NVMe-oF Subsystem Host Allowlist Management API

## List all allowed hosts for an NVMeoF subsystem

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem/string/host \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/nvmeof/subsystem/{nqn}/host`

<h3 id="list-all-allowed-hosts-for-an-nvmeof-subsystem-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|path|string|true|NVMeoF subsystem NQN|
|gw_group|query|string|false|NVMeoF gateway group|
|server_address|query|string|false|NVMeoF gateway address|
|traddr|query|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

<h3 id="list-all-allowed-hosts-for-an-nvmeof-subsystem-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Allow hosts to access an NVMeoF subsystem

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem/string/host \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "dhchap_controller_key": "string",
    "dhchap_key": "string",
    "gw_group": "string",
    "host_nqn": "string",
    "psk": "string",
    "server_address": "string",
    "traddr": "string"
  }'
```

`POST /api/nvmeof/subsystem/{nqn}/host`

> Body parameter

```json
{
  "dhchap_controller_key": "string",
  "dhchap_key": "string",
  "gw_group": "string",
  "host_nqn": "string",
  "psk": "string",
  "server_address": "string",
  "traddr": "string"
}
```

<h3 id="allow-hosts-to-access-an-nvmeof-subsystem-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|path|string|true|NVMeoF subsystem NQN|
|body|body|object|false|none|
|» dhchap_controller_key|body|string|false|none|
|» dhchap_key|body|string|false|none|
|» gw_group|body|string|false|NVMeoF gateway group|
|» host_nqn|body|string|true|NVMeoF host NQN. Use "*" to allow any host.|
|» psk|body|string|false|none|
|» server_address|body|string|false|NVMeoF gateway address|
|» traddr|body|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="allow-hosts-to-access-an-nvmeof-subsystem-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Disallow hosts from accessing an NVMeoF subsystem

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem/string/host/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/nvmeof/subsystem/{nqn}/host/{host_nqn}`

<h3 id="disallow-hosts-from-accessing-an-nvmeof-subsystem-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|path|string|true|NVMeoF subsystem NQN|
|host_nqn|path|string|true|NVMeoF host NQN. Use "*" to disallow any host.|
|force|query|boolean|false|Delete the host even if it used in a namespace netmask|
|gw_group|query|string|false|NVMeoF gateway group|
|server_address|query|string|false|NVMeoF gateway address|
|traddr|query|string|false|NVMeoF gateway address (deprecated)|
|keep_connections|query|boolean|false|Do not disconnect existing connections from that host|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="disallow-hosts-from-accessing-an-nvmeof-subsystem-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Change host DH-HMAC-CHAP controller key

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem/string/host/string/change_controller_key \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "dhchap_controller_key": "string",
    "gw_group": "string",
    "server_address": "string",
    "traddr": "string"
  }'
```

`PUT /api/nvmeof/subsystem/{nqn}/host/{host_nqn}/change_controller_key`

> Body parameter

```json
{
  "dhchap_controller_key": "string",
  "gw_group": "string",
  "server_address": "string",
  "traddr": "string"
}
```

<h3 id="change-host-dh-hmac-chap-controller-key-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|path|string|true|NVMeoF subsystem NQN|
|host_nqn|path|string|true|NVMeoF host NQN|
|body|body|object|false|none|
|» dhchap_controller_key|body|string|true|Host DH-HMAC-CHAP controller key|
|» gw_group|body|string|false|NVMeoF gateway group|
|» server_address|body|string|false|NVMeoF gateway address|
|» traddr|body|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="change-host-dh-hmac-chap-controller-key-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Change host DH-HMAC-CHAP key

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem/string/host/string/change_key \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "dhchap_key": "string",
    "gw_group": "string",
    "server_address": "string",
    "traddr": "string"
  }'
```

`PUT /api/nvmeof/subsystem/{nqn}/host/{host_nqn}/change_key`

> Body parameter

```json
{
  "dhchap_key": "string",
  "gw_group": "string",
  "server_address": "string",
  "traddr": "string"
}
```

<h3 id="change-host-dh-hmac-chap-key-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|path|string|true|NVMeoF subsystem NQN|
|host_nqn|path|string|true|NVMeoF host NQN|
|body|body|object|false|none|
|» dhchap_key|body|string|true|Host DH-HMAC-CHAP key|
|» gw_group|body|string|false|NVMeoF gateway group|
|» server_address|body|string|false|NVMeoF gateway address|
|» traddr|body|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="change-host-dh-hmac-chap-key-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Delete host DH-HMAC-CHAP controller key

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem/string/host/string/del_controller_key \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "gw_group": "string",
    "server_address": "string",
    "traddr": "string"
  }'
```

`PUT /api/nvmeof/subsystem/{nqn}/host/{host_nqn}/del_controller_key`

> Body parameter

```json
{
  "gw_group": "string",
  "server_address": "string",
  "traddr": "string"
}
```

<h3 id="delete-host-dh-hmac-chap-controller-key-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|path|string|true|NVMeoF subsystem NQN|
|host_nqn|path|string|true|NVMeoF host NQN.|
|body|body|object|false|none|
|» gw_group|body|string|false|NVMeoF gateway group|
|» server_address|body|string|false|NVMeoF gateway address|
|» traddr|body|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="delete-host-dh-hmac-chap-controller-key-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Delete host DH-HMAC-CHAP key

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem/string/host/string/del_key \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "gw_group": "string",
    "server_address": "string",
    "traddr": "string"
  }'
```

`PUT /api/nvmeof/subsystem/{nqn}/host/{host_nqn}/del_key`

> Body parameter

```json
{
  "gw_group": "string",
  "server_address": "string",
  "traddr": "string"
}
```

<h3 id="delete-host-dh-hmac-chap-key-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|path|string|true|NVMeoF subsystem NQN|
|host_nqn|path|string|true|NVMeoF host NQN.|
|body|body|object|false|none|
|» gw_group|body|string|false|NVMeoF gateway group|
|» server_address|body|string|false|NVMeoF gateway address|
|» traddr|body|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="delete-host-dh-hmac-chap-key-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-nvme-of-subsystem-listener">NVMe-oF Subsystem Listener</h1>

NVMe-oF Subsystem Listener Management API

## List all NVMeoF listeners

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem/string/listener \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/nvmeof/subsystem/{nqn}/listener`

<h3 id="list-all-nvmeof-listeners-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|path|string|true|NVMeoF subsystem NQN|
|gw_group|query|string|false|NVMeoF gateway group|
|server_address|query|string|false|NVMeoF gateway address|
|traddr|query|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

<h3 id="list-all-nvmeof-listeners-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Create a new NVMeoF listener

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem/string/listener \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "adrfam": 0,
    "force": false,
    "gw_group": "string",
    "host_name": "string",
    "secure": false,
    "server_address": "string",
    "traddr": "string",
    "trsvcid": 0,
    "verify_host_name": false
  }'
```

`POST /api/nvmeof/subsystem/{nqn}/listener`

> Body parameter

```json
{
  "adrfam": 0,
  "force": false,
  "gw_group": "string",
  "host_name": "string",
  "secure": false,
  "server_address": "string",
  "traddr": "string",
  "trsvcid": 0,
  "verify_host_name": false
}
```

<h3 id="create-a-new-nvmeof-listener-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|path|string|true|NVMeoF subsystem NQN|
|body|body|object|false|none|
|» adrfam|body|integer|false|NVMeoF address family (0 - IPv4, 1 - IPv6)|
|» force|body|boolean|false|Allow contradiction in security with existing listeners|
|» gw_group|body|string|false|NVMeoF gateway group|
|» host_name|body|string|true|NVMeoF hostname|
|» secure|body|boolean|false|Use a secure channel|
|» server_address|body|string|false|NVMeoF gateway address|
|» traddr|body|string|true|NVMeoF transport address|
|» trsvcid|body|integer|false|NVMeoF transport service port|
|» verify_host_name|body|boolean|false|Fail if the host name doesn't match the gateway's host name|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="create-a-new-nvmeof-listener-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Delete an existing NVMeoF listener

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem/string/listener/string/string/0 \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/nvmeof/subsystem/{nqn}/listener/{host_name}/{traddr}/{trsvcid}`

<h3 id="delete-an-existing-nvmeof-listener-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|path|string|true|NVMeoF subsystem NQN|
|host_name|path|string|true|NVMeoF hostname|
|traddr|path|string|true|NVMeoF transport address|
|trsvcid|path|integer|true|NVMeoF transport service port|
|adrfam|query|integer|false|NVMeoF address family (0 - IPv4, 1 - IPv6)|
|force|query|boolean|false|Delete listener even if there are active connections or host name doesn't match|
|gw_group|query|string|false|NVMeoF gateway group|
|server_address|query|string|false|NVMeoF gateway address|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="delete-an-existing-nvmeof-listener-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-nvme-of-subsystem-namespace">NVMe-oF Subsystem Namespace</h1>

NVMe-oF Subsystem Namespace Management API

## List all NVMeoF namespaces in a subsystem

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem/string/namespace \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/nvmeof/subsystem/{nqn}/namespace`

<h3 id="list-all-nvmeof-namespaces-in-a-subsystem-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|path|string|false|NVMeoF subsystem NQN|
|nsid|query|string|false|NVMeoF Namespace ID to filter by|
|uuid|query|string|false|NVMeoF Namespace UUID to filter by|
|gw_group|query|string|false|NVMeoF gateway group|
|server_address|query|string|false|NVMeoF gateway address|
|traddr|query|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

<h3 id="list-all-nvmeof-namespaces-in-a-subsystem-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Create a new NVMeoF namespace.

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem/string/namespace \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "block_size": 512,
    "create_image": false,
    "disable_auto_resize": false,
    "encryption_algorithm": "string",
    "encryption_format": [
      "string"
    ],
    "force": false,
    "gw_group": "string",
    "key_id": [
      "string"
    ],
    "load_balancing_group": 0,
    "location": "string",
    "no_auto_visible": false,
    "nsid": "string",
    "rados_namespace": "string",
    "rbd_data_pool": "string",
    "rbd_image_name": "string",
    "rbd_image_size": 0,
    "rbd_pool": "rbd",
    "read_only": false,
    "server_address": "string",
    "size": 0,
    "traddr": "string",
    "trash_image": false,
    "uuid": "string"
  }'
```

`POST /api/nvmeof/subsystem/{nqn}/namespace`

> Body parameter

```json
{
  "block_size": 512,
  "create_image": false,
  "disable_auto_resize": false,
  "encryption_algorithm": "string",
  "encryption_format": [
    "string"
  ],
  "force": false,
  "gw_group": "string",
  "key_id": [
    "string"
  ],
  "load_balancing_group": 0,
  "location": "string",
  "no_auto_visible": false,
  "nsid": "string",
  "rados_namespace": "string",
  "rbd_data_pool": "string",
  "rbd_image_name": "string",
  "rbd_image_size": 0,
  "rbd_pool": "rbd",
  "read_only": false,
  "server_address": "string",
  "size": 0,
  "traddr": "string",
  "trash_image": false,
  "uuid": "string"
}
```

<h3 id="create-a-new-nvmeof-namespace-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|path|string|true|NVMeoF subsystem NQN|
|body|body|object|false|none|
|» block_size|body|integer|false|NVMeoF namespace block size|
|» create_image|body|boolean|false|Create RBD image|
|» disable_auto_resize|body|string|false|Disable auto resize|
|» encryption_algorithm|body|string|false|Algorithm to use for encryption|
|» encryption_format|body|[string]|false|Encryption format(s) to use, LUKS1 or LUKS2, separated by commas|
|» force|body|boolean|false|Force create namespace even it image is used by other namespace|
|» gw_group|body|string|false|NVMeoF gateway group|
|» key_id|body|[string]|false|Key ID(s) to use for encryption pass phrases, separated by commas|
|» load_balancing_group|body|integer|false|Load balancing group|
|» location|body|string|false|Gateway location for namespace|
|» no_auto_visible|body|boolean|false|Namespace will be visible only for the allowed hosts|
|» nsid|body|string|false|Namespace ID|
|» rados_namespace|body|string|false|RADOS namespace name|
|» rbd_data_pool|body|string|false|RBD data pool name|
|» rbd_image_name|body|string|true|RBD image name|
|» rbd_image_size|body|integer|false|RBD image size|
|» rbd_pool|body|string|false|RBD pool name|
|» read_only|body|string|false|Read only namespace|
|» server_address|body|string|false|NVMeoF gateway address|
|» size|body|integer|false|Deprecated. Use `rbd_image_size` instead|
|» traddr|body|string|false|NVMeoF gateway address (deprecated)|
|» trash_image|body|boolean|false|Trash the RBD image when namespace is removed|
|» uuid|body|string|false|UUID|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="create-a-new-nvmeof-namespace-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## List all NVMeoF namespaces with their allowed hosts

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem/string/namespace/list_hosts \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/nvmeof/subsystem/{nqn}/namespace/list_hosts`

<h3 id="list-all-nvmeof-namespaces-with-their-allowed-hosts-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|path|string|false|NVMeoF subsystem NQN|
|nsid|query|string|false|NVMeoF Namespace ID to filter by|
|uuid|query|string|false|NVMeoF Namespace UUID to filter by|
|gw_group|query|string|false|NVMeoF gateway group|
|server_address|query|string|false|NVMeoF gateway address|
|traddr|query|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

<h3 id="list-all-nvmeof-namespaces-with-their-allowed-hosts-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## List namespace distribution per site locations

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem/string/namespace/list_locations \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/nvmeof/subsystem/{nqn}/namespace/list_locations`

<h3 id="list-namespace-distribution-per-site-locations-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|path|string|false|NVMeoF subsystem NQN|
|nsid|query|string|false|NVMeoF Namespace ID to filter by|
|uuid|query|string|false|NVMeoF Namespace UUID to filter by|
|gw_group|query|string|false|NVMeoF gateway group|
|server_address|query|string|false|NVMeoF gateway address|
|traddr|query|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

<h3 id="list-namespace-distribution-per-site-locations-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get info from specified NVMeoF namespace

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem/string/namespace/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/nvmeof/subsystem/{nqn}/namespace/{nsid}`

<h3 id="get-info-from-specified-nvmeof-namespace-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|path|string|true|NVMeoF subsystem NQN|
|nsid|path|string|true|NVMeoF Namespace ID|
|gw_group|query|string|false|NVMeoF gateway group|
|server_address|query|string|false|NVMeoF gateway address|
|traddr|query|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

<h3 id="get-info-from-specified-nvmeof-namespace-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Delete an existing NVMeoF namespace

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem/string/namespace/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/nvmeof/subsystem/{nqn}/namespace/{nsid}`

<h3 id="delete-an-existing-nvmeof-namespace-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|path|string|true|NVMeoF subsystem NQN|
|nsid|path|string|true|NVMeoF Namespace ID|
|force|query|boolean|false|Force remove the RBD image|
|gw_group|query|string|false|NVMeoF gateway group|
|server_address|query|string|false|NVMeoF gateway address|
|traddr|query|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="delete-an-existing-nvmeof-namespace-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Update an existing NVMeoF namespace

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem/string/namespace/string \
  -X PATCH \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "gw_group": "string",
    "load_balancing_group": 0,
    "location": "string",
    "r_mbytes_per_second": 0,
    "rbd_image_size": 0,
    "rw_ios_per_second": 0,
    "rw_mbytes_per_second": 0,
    "server_address": "string",
    "traddr": "string",
    "trash_image": true,
    "w_mbytes_per_second": 0
  }'
```

`PATCH /api/nvmeof/subsystem/{nqn}/namespace/{nsid}`

> Body parameter

```json
{
  "gw_group": "string",
  "load_balancing_group": 0,
  "location": "string",
  "r_mbytes_per_second": 0,
  "rbd_image_size": 0,
  "rw_ios_per_second": 0,
  "rw_mbytes_per_second": 0,
  "server_address": "string",
  "traddr": "string",
  "trash_image": true,
  "w_mbytes_per_second": 0
}
```

<h3 id="update-an-existing-nvmeof-namespace-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|path|string|true|NVMeoF subsystem NQN|
|nsid|path|string|true|NVMeoF Namespace ID|
|body|body|object|false|none|
|» gw_group|body|string|false|NVMeoF gateway group|
|» load_balancing_group|body|integer|false|Load balancing group|
|» location|body|string|false|Namespace location|
|» r_mbytes_per_second|body|integer|false|Read MB/s|
|» rbd_image_size|body|integer|false|RBD image size|
|» rw_ios_per_second|body|integer|false|Read/Write IOPS|
|» rw_mbytes_per_second|body|integer|false|Read/Write MB/s|
|» server_address|body|string|false|NVMeoF gateway address|
|» traddr|body|string|false|NVMeoF gateway address (deprecated)|
|» trash_image|body|boolean|false|Trash RBD image after removing namespace|
|» w_mbytes_per_second|body|integer|false|Write MB/s|

> Example responses

> 200 Response

```json
{}
```

<h3 id="update-an-existing-nvmeof-namespace-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Adds a host to the specified NVMeoF namespace

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem/string/namespace/string/add_host \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "force": true,
    "gw_group": "string",
    "host_nqn": "string",
    "server_address": "string",
    "traddr": "string"
  }'
```

`PUT /api/nvmeof/subsystem/{nqn}/namespace/{nsid}/add_host`

> Body parameter

```json
{
  "force": true,
  "gw_group": "string",
  "host_nqn": "string",
  "server_address": "string",
  "traddr": "string"
}
```

<h3 id="adds-a-host-to-the-specified-nvmeof-namespace-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|path|string|true|NVMeoF subsystem NQN|
|nsid|path|string|true|NVMeoF Namespace ID|
|body|body|object|false|none|
|» force|body|boolean|false|Allow adding the host to the namespace even if the host has no access to the subsystem|
|» gw_group|body|string|false|NVMeoF gateway group|
|» host_nqn|body|string|true|NVMeoF host NQN. Use "*" to allow any host.|
|» server_address|body|string|false|NVMeoF gateway address|
|» traddr|body|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="adds-a-host-to-the-specified-nvmeof-namespace-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## set the load balancing group for specified NVMeoF namespace

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem/string/namespace/string/change_load_balancing_group \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "gw_group": "string",
    "load_balancing_group": 0,
    "server_address": "string",
    "traddr": "string"
  }'
```

`PUT /api/nvmeof/subsystem/{nqn}/namespace/{nsid}/change_load_balancing_group`

> Body parameter

```json
{
  "gw_group": "string",
  "load_balancing_group": 0,
  "server_address": "string",
  "traddr": "string"
}
```

<h3 id="set-the-load-balancing-group-for-specified-nvmeof-namespace-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|path|string|true|NVMeoF subsystem NQN|
|nsid|path|string|true|NVMeoF Namespace ID|
|body|body|object|false|none|
|» gw_group|body|string|false|NVMeoF gateway group|
|» load_balancing_group|body|integer|false|Load balancing group|
|» server_address|body|string|false|NVMeoF gateway address|
|» traddr|body|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="set-the-load-balancing-group-for-specified-nvmeof-namespace-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Change the location of the specified NVMeoF namespace

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem/string/namespace/string/change_location \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "gw_group": "string",
    "location": "string",
    "server_address": "string",
    "traddr": "string"
  }'
```

`PUT /api/nvmeof/subsystem/{nqn}/namespace/{nsid}/change_location`

> Body parameter

```json
{
  "gw_group": "string",
  "location": "string",
  "server_address": "string",
  "traddr": "string"
}
```

<h3 id="change-the-location-of-the-specified-nvmeof-namespace-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|path|string|true|NVMeoF subsystem NQN|
|nsid|path|string|true|NVMeoF Namespace ID|
|body|body|object|false|none|
|» gw_group|body|string|false|NVMeoF gateway group|
|» location|body|string|true|Gateway location for namespace|
|» server_address|body|string|false|NVMeoF gateway address|
|» traddr|body|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="change-the-location-of-the-specified-nvmeof-namespace-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## changes the visibility of the specified NVMeoF namespace to all or selected hosts

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem/string/namespace/string/change_visibility \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "auto_visible": true,
    "force": false,
    "gw_group": "string",
    "server_address": "string",
    "traddr": "string"
  }'
```

`PUT /api/nvmeof/subsystem/{nqn}/namespace/{nsid}/change_visibility`

> Body parameter

```json
{
  "auto_visible": true,
  "force": false,
  "gw_group": "string",
  "server_address": "string",
  "traddr": "string"
}
```

<h3 id="changes-the-visibility-of-the-specified-nvmeof-namespace-to-all-or-selected-hosts-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|path|string|true|NVMeoF subsystem NQN|
|nsid|path|string|true|NVMeoF Namespace ID|
|body|body|object|false|none|
|» auto_visible|body|boolean|true|True if visible to all hosts|
|» force|body|boolean|false|True if visible to all hosts|
|» gw_group|body|string|false|NVMeoF gateway group|
|» server_address|body|string|false|NVMeoF gateway address|
|» traddr|body|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="changes-the-visibility-of-the-specified-nvmeof-namespace-to-all-or-selected-hosts-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Removes a host from the specified NVMeoF namespace

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem/string/namespace/string/del_host \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "gw_group": "string",
    "host_nqn": "string",
    "server_address": "string",
    "traddr": "string"
  }'
```

`PUT /api/nvmeof/subsystem/{nqn}/namespace/{nsid}/del_host`

> Body parameter

```json
{
  "gw_group": "string",
  "host_nqn": "string",
  "server_address": "string",
  "traddr": "string"
}
```

<h3 id="removes-a-host-from-the-specified-nvmeof-namespace-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|path|string|true|NVMeoF subsystem NQN|
|nsid|path|string|true|NVMeoF Namespace ID|
|body|body|object|false|none|
|» gw_group|body|string|false|NVMeoF gateway group|
|» host_nqn|body|string|true|NVMeoF host NQN. Use "*" to allow any host.|
|» server_address|body|string|false|NVMeoF gateway address|
|» traddr|body|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="removes-a-host-from-the-specified-nvmeof-namespace-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get IO stats from specified NVMeoF namespace

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem/string/namespace/string/io_stats \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/nvmeof/subsystem/{nqn}/namespace/{nsid}/io_stats`

<h3 id="get-io-stats-from-specified-nvmeof-namespace-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|path|string|true|NVMeoF subsystem NQN|
|nsid|path|string|true|NVMeoF Namespace ID|
|gw_group|query|string|false|NVMeoF gateway group|
|server_address|query|string|false|NVMeoF gateway address|
|traddr|query|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

<h3 id="get-io-stats-from-specified-nvmeof-namespace-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## refresh the specified NVMeoF namespace to current RBD image size

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem/string/namespace/string/refresh_size \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "gw_group": "string",
    "server_address": "string",
    "traddr": "string"
  }'
```

`PUT /api/nvmeof/subsystem/{nqn}/namespace/{nsid}/refresh_size`

> Body parameter

```json
{
  "gw_group": "string",
  "server_address": "string",
  "traddr": "string"
}
```

<h3 id="refresh-the-specified-nvmeof-namespace-to-current-rbd-image-size-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|path|string|true|NVMeoF subsystem NQN|
|nsid|path|string|true|NVMeoF Namespace ID|
|body|body|object|false|none|
|» gw_group|body|string|false|NVMeoF gateway group|
|» server_address|body|string|false|NVMeoF gateway address|
|» traddr|body|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="refresh-the-specified-nvmeof-namespace-to-current-rbd-image-size-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## resize the specified NVMeoF namespace

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem/string/namespace/string/resize \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "gw_group": "string",
    "rbd_image_size": 0,
    "server_address": "string",
    "traddr": "string"
  }'
```

`PUT /api/nvmeof/subsystem/{nqn}/namespace/{nsid}/resize`

> Body parameter

```json
{
  "gw_group": "string",
  "rbd_image_size": 0,
  "server_address": "string",
  "traddr": "string"
}
```

<h3 id="resize-the-specified-nvmeof-namespace-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|path|string|true|NVMeoF subsystem NQN|
|nsid|path|string|true|NVMeoF Namespace ID|
|body|body|object|false|none|
|» gw_group|body|string|false|NVMeoF gateway group|
|» rbd_image_size|body|integer|true|RBD image size|
|» server_address|body|string|false|NVMeoF gateway address|
|» traddr|body|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="resize-the-specified-nvmeof-namespace-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Enable or disable namespace auto resize when RBD image is resized

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem/string/namespace/string/set_auto_resize \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "auto_resize_enabled": true,
    "gw_group": "string",
    "server_address": "string",
    "traddr": "string"
  }'
```

`PUT /api/nvmeof/subsystem/{nqn}/namespace/{nsid}/set_auto_resize`

> Body parameter

```json
{
  "auto_resize_enabled": true,
  "gw_group": "string",
  "server_address": "string",
  "traddr": "string"
}
```

<h3 id="enable-or-disable-namespace-auto-resize-when-rbd-image-is-resized-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|path|string|true|NVMeoF subsystem NQN|
|nsid|path|string|true|NVMeoF Namespace ID|
|body|body|object|false|none|
|» auto_resize_enabled|body|boolean|true|Enable or disable auto resize of namespace when RBD image is resized|
|» gw_group|body|string|false|NVMeoF gateway group|
|» server_address|body|string|false|NVMeoF gateway address|
|» traddr|body|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="enable-or-disable-namespace-auto-resize-when-rbd-image-is-resized-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## set QOS for specified NVMeoF namespace

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem/string/namespace/string/set_qos \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "force": false,
    "gw_group": "string",
    "r_mbytes_per_second": 0,
    "rw_ios_per_second": 0,
    "rw_mbytes_per_second": 0,
    "server_address": "string",
    "traddr": "string",
    "w_mbytes_per_second": 0
  }'
```

`PUT /api/nvmeof/subsystem/{nqn}/namespace/{nsid}/set_qos`

> Body parameter

```json
{
  "force": false,
  "gw_group": "string",
  "r_mbytes_per_second": 0,
  "rw_ios_per_second": 0,
  "rw_mbytes_per_second": 0,
  "server_address": "string",
  "traddr": "string",
  "w_mbytes_per_second": 0
}
```

<h3 id="set-qos-for-specified-nvmeof-namespace-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|path|string|true|NVMeoF subsystem NQN|
|nsid|path|string|true|NVMeoF Namespace ID|
|body|body|object|false|none|
|» force|body|boolean|false|Set QOS limits even if they were changed by RBD|
|» gw_group|body|string|false|NVMeoF gateway group|
|» r_mbytes_per_second|body|integer|false|Read MB/s|
|» rw_ios_per_second|body|integer|false|Read/Write IOPS|
|» rw_mbytes_per_second|body|integer|false|Read/Write MB/s|
|» server_address|body|string|false|NVMeoF gateway address|
|» traddr|body|string|false|NVMeoF gateway address (deprecated)|
|» w_mbytes_per_second|body|integer|false|Write MB/s|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="set-qos-for-specified-nvmeof-namespace-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## changes the trash image on delete of the specified NVMeoF namespace to all or selected hosts

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem/string/namespace/string/set_rbd_trash_image \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "gw_group": "string",
    "rbd_trash_image_on_delete": true,
    "server_address": "string",
    "traddr": "string"
  }'
```

`PUT /api/nvmeof/subsystem/{nqn}/namespace/{nsid}/set_rbd_trash_image`

> Body parameter

```json
{
  "gw_group": "string",
  "rbd_trash_image_on_delete": true,
  "server_address": "string",
  "traddr": "string"
}
```

<h3 id="changes-the-trash-image-on-delete-of-the-specified-nvmeof-namespace-to-all-or-selected-hosts-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|path|string|true|NVMeoF subsystem NQN|
|nsid|path|string|true|NVMeoF Namespace ID|
|body|body|object|false|none|
|» gw_group|body|string|false|NVMeoF gateway group|
|» rbd_trash_image_on_delete|body|boolean|true|True if active|
|» server_address|body|string|false|NVMeoF gateway address|
|» traddr|body|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="changes-the-trash-image-on-delete-of-the-specified-nvmeof-namespace-to-all-or-selected-hosts-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Unpin namespace load balancing group

> Code samples

```bash
curl https://localhost:8443/api/nvmeof/subsystem/string/namespace/string/unpin \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "gw_group": "string",
    "server_address": "string",
    "traddr": "string"
  }'
```

`PUT /api/nvmeof/subsystem/{nqn}/namespace/{nsid}/unpin`

> Body parameter

```json
{
  "gw_group": "string",
  "server_address": "string",
  "traddr": "string"
}
```

<h3 id="unpin-namespace-load-balancing-group-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|nqn|path|string|true|NVMeoF subsystem NQN|
|nsid|path|string|true|NVMeoF Namespace ID|
|body|body|object|false|none|
|» gw_group|body|string|false|NVMeoF gateway group|
|» server_address|body|string|false|NVMeoF gateway address|
|» traddr|body|string|false|NVMeoF gateway address (deprecated)|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="unpin-namespace-load-balancing-group-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-osd">OSD</h1>

OSD management API

## get/api/osd

> Code samples

```bash
curl https://localhost:8443/api/osd \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/osd`

<h3 id="getapiosd-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|offset|query|integer|false|none|
|limit|query|integer|false|none|
|search|query|string|false|none|
|sort|query|string|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiosd-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/osd

> Code samples

```bash
curl https://localhost:8443/api/osd \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "data": "string",
    "method": "string",
    "tracking_id": "string"
  }'
```

`POST /api/osd`

> Body parameter

```json
{
  "data": "string",
  "method": "string",
  "tracking_id": "string"
}
```

<h3 id="postapiosd-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» data|body|string|true|none|
|» method|body|string|true|none|
|» tracking_id|body|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapiosd-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Display OSD Flags

> Code samples

```bash
curl https://localhost:8443/api/osd/flags \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/osd/flags`

> Example responses

> 200 Response

```json
{
  "list_of_flags": [
    "string"
  ]
}
```

<h3 id="display-osd-flags-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="display-osd-flags-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|list_of_flags|[string]|true|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Sets OSD flags for the entire cluster.

> Code samples

```bash
curl https://localhost:8443/api/osd/flags \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "flags": [
      "string"
    ]
  }'
```

`PUT /api/osd/flags`


        The `recovery_deletes`, `sortbitwise` and `pglog_hardlimit` flags cannot be unset.
        `purged_snapshots` cannot even be set. It is therefore required to at
        least include those four flags for a successful operation.
        

> Body parameter

```json
{
  "flags": [
    "string"
  ]
}
```

<h3 id="sets-osd-flags-for-the-entire-cluster-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» flags|body|[string]|true|List of flags to set. The flags `recovery_deletes`, `sortbitwise` and `pglog_hardlimit` cannot be unset. Additionally `purged_snapshots` cannot even be set.|

> Example responses

> 200 Response

```json
{
  "list_of_flags": [
    "string"
  ]
}
```

> 202 Response

```json
{}
```

<h3 id="sets-osd-flags-for-the-entire-cluster-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="sets-osd-flags-for-the-entire-cluster-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|list_of_flags|[string]|true|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Displays individual OSD flags

> Code samples

```bash
curl https://localhost:8443/api/osd/flags/individual \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/osd/flags/individual`

> Example responses

> 200 Response

```json
{
  "flags": [
    "string"
  ],
  "osd": 0
}
```

<h3 id="displays-individual-osd-flags-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="displays-individual-osd-flags-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|flags|[string]|true|none|List of active flags|
|osd|integer|true|none|OSD ID|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Sets OSD flags for a subset of individual OSDs.

> Code samples

```bash
curl https://localhost:8443/api/osd/flags/individual \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "flags": {
      "nodown": true,
      "noin": true,
      "noout": true,
      "noup": true
    },
    "ids": [
      0
    ]
  }'
```

`PUT /api/osd/flags/individual`


        Updates flags (`noout`, `noin`, `nodown`, `noup`) for an individual
        subset of OSDs.
        

> Body parameter

```json
{
  "flags": {
    "nodown": true,
    "noin": true,
    "noout": true,
    "noup": true
  },
  "ids": [
    0
  ]
}
```

<h3 id="sets-osd-flags-for-a-subset-of-individual-osds-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» flags|body|object|true|Directory of flags to set or unset. The flags `noin`, `noout`, `noup` and `nodown` are going to be considered only.|
|» » nodown|body|boolean|false|Sets/unsets `nodown`|
|» » noin|body|boolean|false|Sets/unsets `noin`|
|» » noout|body|boolean|false|Sets/unsets `noout`|
|» » noup|body|boolean|false|Sets/unsets `noup`|
|» ids|body|[integer]|true|List of OSD ids the flags should be applied to.|

> Example responses

> 200 Response

```json
{
  "added": [
    "string"
  ],
  "ids": [
    0
  ],
  "removed": [
    "string"
  ]
}
```

> 202 Response

```json
{}
```

<h3 id="sets-osd-flags-for-a-subset-of-individual-osds-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="sets-osd-flags-for-a-subset-of-individual-osds-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|added|[string]|true|none|List of added flags|
|ids|[integer]|true|none|List of updated OSDs|
|removed|[string]|true|none|List of removed flags|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/osd/safe_to_delete

> Code samples

```bash
curl 'https://localhost:8443/api/osd/safe_to_delete?svc_ids=string' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/osd/safe_to_delete`


        :type ids: int|[int]
        

<h3 id="getapiosdsafetodelete-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|svc_ids|query|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiosdsafetodelete-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Check If OSD is Safe to Destroy

> Code samples

```bash
curl 'https://localhost:8443/api/osd/safe_to_destroy?ids=string' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/osd/safe_to_destroy`


        :type ids: int|[int]
        

<h3 id="check-if-osd-is-safe-to-destroy-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|ids|query|string|true|OSD Service Identifier|

> Example responses

> 200 Response

```json
{
  "active": [
    0
  ],
  "is_safe_to_destroy": true,
  "missing_stats": [
    "string"
  ],
  "safe_to_destroy": [
    "string"
  ],
  "stored_pgs": [
    "string"
  ]
}
```

<h3 id="check-if-osd-is-safe-to-destroy-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="check-if-osd-is-safe-to-destroy-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|active|[integer]|true|none|none|
|is_safe_to_destroy|boolean|true|none|Is OSD safe to destroy?|
|missing_stats|[string]|true|none|none|
|safe_to_destroy|[string]|true|none|Is OSD safe to destroy?|
|stored_pgs|[string]|true|none|Stored Pool groups in Osd|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/osd/settings

> Code samples

```bash
curl https://localhost:8443/api/osd/settings \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/osd/settings`

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiosdsettings-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/osd/{svc_id}

> Code samples

```bash
curl https://localhost:8443/api/osd/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/osd/{svc_id}`


        Returns collected data about an OSD.

        :return: Returns the requested data.
        

<h3 id="getapiosdsvcid-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|svc_id|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiosdsvcid-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/osd/{svc_id}

> Code samples

```bash
curl https://localhost:8443/api/osd/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "device_class": "string"
  }'
```

`PUT /api/osd/{svc_id}`

> Body parameter

```json
{
  "device_class": "string"
}
```

<h3 id="putapiosdsvcid-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|svc_id|path|string|true|none|
|body|body|object|false|none|
|» device_class|body|string|true|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapiosdsvcid-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/osd/{svc_id}

> Code samples

```bash
curl https://localhost:8443/api/osd/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/osd/{svc_id}`

<h3 id="deleteapiosdsvcid-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|svc_id|path|string|true|none|
|preserve_id|query|string|false|none|
|force|query|string|false|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapiosdsvcid-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/osd/{svc_id}/destroy

> Code samples

```bash
curl https://localhost:8443/api/osd/string/destroy \
  -X POST \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`POST /api/osd/{svc_id}/destroy`


        Mark osd as being destroyed. Keeps the ID intact (allowing reuse), but
        removes cephx keys, config-key data and lockbox keys, rendering data
        permanently unreadable.

        The osd must be marked down before being destroyed.
        

<h3 id="postapiosdsvciddestroy-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|svc_id|path|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapiosdsvciddestroy-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/osd/{svc_id}/devices

> Code samples

```bash
curl https://localhost:8443/api/osd/string/devices \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/osd/{svc_id}/devices`

<h3 id="getapiosdsvciddevices-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|svc_id|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiosdsvciddevices-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/osd/{svc_id}/histogram

> Code samples

```bash
curl https://localhost:8443/api/osd/string/histogram \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/osd/{svc_id}/histogram`


        :return: Returns the histogram data.
        

<h3 id="getapiosdsvcidhistogram-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|svc_id|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiosdsvcidhistogram-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Mark OSD flags (out, in, down, lost, ...)

> Code samples

```bash
curl https://localhost:8443/api/osd/string/mark \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "action": "string"
  }'
```

`PUT /api/osd/{svc_id}/mark`


        Note: osd must be marked `down` before marking lost.
        

> Body parameter

```json
{
  "action": "string"
}
```

<h3 id="mark-osd-flags-out-in-down-lost--parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|svc_id|path|string|true|SVC ID|
|body|body|object|false|none|
|» action|body|string|true|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="mark-osd-flags-out-in-down-lost--responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/osd/{svc_id}/purge

> Code samples

```bash
curl https://localhost:8443/api/osd/string/purge \
  -X POST \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`POST /api/osd/{svc_id}/purge`


        Note: osd must be marked `down` before removal.
        

<h3 id="postapiosdsvcidpurge-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|svc_id|path|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapiosdsvcidpurge-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/osd/{svc_id}/reweight

> Code samples

```bash
curl https://localhost:8443/api/osd/string/reweight \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "weight": "string"
  }'
```

`POST /api/osd/{svc_id}/reweight`


        Reweights the OSD temporarily.

        Note that ‘ceph osd reweight’ is not a persistent setting. When an OSD
        gets marked out, the osd weight will be set to 0. When it gets marked
        in again, the weight will be changed to 1.

        Because of this ‘ceph osd reweight’ is a temporary solution. You should
        only use it to keep your cluster running while you’re ordering more
        hardware.

        - Craig Lewis (https://www.mail-archive.com/ceph-users@lists.ceph.com/msg10964.html)
        

> Body parameter

```json
{
  "weight": "string"
}
```

<h3 id="postapiosdsvcidreweight-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|svc_id|path|string|true|none|
|body|body|object|false|none|
|» weight|body|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapiosdsvcidreweight-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/osd/{svc_id}/scrub

> Code samples

```bash
curl https://localhost:8443/api/osd/string/scrub \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "deep": false
  }'
```

`POST /api/osd/{svc_id}/scrub`

> Body parameter

```json
{
  "deep": false
}
```

<h3 id="postapiosdsvcidscrub-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|svc_id|path|string|true|none|
|deep|query|boolean|false|none|
|body|body|object|false|none|
|» deep|body|boolean|false|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapiosdsvcidscrub-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/osd/{svc_id}/smart

> Code samples

```bash
curl https://localhost:8443/api/osd/string/smart \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/osd/{svc_id}/smart`

<h3 id="getapiosdsvcidsmart-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|svc_id|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiosdsvcidsmart-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-osdperfcounter">OsdPerfCounter</h1>

OSD Perf Counters Management API

## get/api/perf_counters/osd/{service_id}

> Code samples

```bash
curl https://localhost:8443/api/perf_counters/osd/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/perf_counters/osd/{service_id}`

<h3 id="getapiperfcountersosdserviceid-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|service_id|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiperfcountersosdserviceid-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-perfcounters">PerfCounters</h1>

Perf Counters Management API

## Display Perf Counters

> Code samples

```bash
curl https://localhost:8443/api/perf_counters \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/perf_counters`

> Example responses

> 200 Response

```json
{
  "mon.a": {
    ".cache_bytes": {
      "description": "string",
      "nick": "string",
      "priority": 0,
      "type": 0,
      "units": 0,
      "value": 0
    }
  }
}
```

<h3 id="display-perf-counters-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="display-perf-counters-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|mon.a|object|true|none|Service ID|
|» .cache_bytes|object|true|none|none|
|» » description|string|true|none|none|
|» » nick|string|true|none|none|
|» » priority|integer|true|none|none|
|» » type|integer|true|none|none|
|» » units|integer|true|none|none|
|» » value|integer|true|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-pool">Pool</h1>

Get pool details by pool name

## Display Pool List

> Code samples

```bash
curl https://localhost:8443/api/pool \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/pool`

<h3 id="display-pool-list-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|attrs|query|string|false|Pool Attributes|
|stats|query|boolean|false|Pool Stats|

> Example responses

> 200 Response

```json
[
  {
    "application_metadata": [
      "string"
    ],
    "auid": 0,
    "cache_min_evict_age": 0,
    "cache_min_flush_age": 0,
    "cache_mode": "string",
    "cache_target_dirty_high_ratio_micro": 0,
    "cache_target_dirty_ratio_micro": 0,
    "cache_target_full_ratio_micro": 0,
    "create_time": "string",
    "crush_rule": "string",
    "erasure_code_profile": "string",
    "expected_num_objects": 0,
    "fast_read": true,
    "flags": 0,
    "flags_names": "string",
    "grade_table": [
      "string"
    ],
    "hit_set_count": 0,
    "hit_set_grade_decay_rate": 0,
    "hit_set_params": {
      "type": "string"
    },
    "hit_set_period": 0,
    "hit_set_search_last_n": 0,
    "last_change": "string",
    "last_force_op_resend": "string",
    "last_force_op_resend_preluminous": "string",
    "last_force_op_resend_prenautilus": "string",
    "last_pg_merge_meta": {
      "last_epoch_clean": 0,
      "last_epoch_started": 0,
      "ready_epoch": 0,
      "source_pgid": "string",
      "source_version": "string",
      "target_version": "string"
    },
    "min_read_recency_for_promote": 0,
    "min_size": 0,
    "min_write_recency_for_promote": 0,
    "object_hash": 0,
    "options": {
      "pg_num_max": 0,
      "pg_num_min": 0
    },
    "pg_autoscale_mode": "string",
    "pg_num": 0,
    "pg_num_pending": 0,
    "pg_num_target": 0,
    "pg_placement_num": 0,
    "pg_placement_num_target": 0,
    "pool": 0,
    "pool_name": "string",
    "pool_snaps": [
      "string"
    ],
    "quota_max_bytes": 0,
    "quota_max_objects": 0,
    "read_tier": 0,
    "removed_snaps": [
      "string"
    ],
    "size": 0,
    "snap_epoch": 0,
    "snap_mode": "string",
    "snap_seq": 0,
    "stripe_width": 0,
    "target_max_bytes": 0,
    "target_max_objects": 0,
    "tier_of": 0,
    "tiers": [
      "string"
    ],
    "type": "string",
    "use_gmt_hitset": true,
    "write_tier": 0
  }
]
```

<h3 id="display-pool-list-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="display-pool-list-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[object]|false|none|none|
|» application_metadata|[string]|false|none|none|
|» auid|integer|false|none|none|
|» cache_min_evict_age|integer|false|none|none|
|» cache_min_flush_age|integer|false|none|none|
|» cache_mode|string|false|none|none|
|» cache_target_dirty_high_ratio_micro|integer|false|none|none|
|» cache_target_dirty_ratio_micro|integer|false|none|none|
|» cache_target_full_ratio_micro|integer|false|none|none|
|» create_time|string|false|none|none|
|» crush_rule|string|false|none|none|
|» erasure_code_profile|string|false|none|none|
|» expected_num_objects|integer|false|none|none|
|» fast_read|boolean|false|none|none|
|» flags|integer|false|none|none|
|» flags_names|string|false|none|flags name|
|» grade_table|[string]|false|none|none|
|» hit_set_count|integer|false|none|none|
|» hit_set_grade_decay_rate|integer|false|none|none|
|» hit_set_params|object|false|none|none|
|» » type|string|true|none|none|
|» hit_set_period|integer|false|none|none|
|» hit_set_search_last_n|integer|false|none|none|
|» last_change|string|false|none|none|
|» last_force_op_resend|string|false|none|none|
|» last_force_op_resend_preluminous|string|false|none|none|
|» last_force_op_resend_prenautilus|string|false|none|none|
|» last_pg_merge_meta|object|false|none|none|
|» » last_epoch_clean|integer|true|none|none|
|» » last_epoch_started|integer|true|none|none|
|» » ready_epoch|integer|true|none|none|
|» » source_pgid|string|true|none|none|
|» » source_version|string|true|none|none|
|» » target_version|string|true|none|none|
|» min_read_recency_for_promote|integer|false|none|none|
|» min_size|integer|false|none|none|
|» min_write_recency_for_promote|integer|false|none|none|
|» object_hash|integer|false|none|none|
|» options|object|false|none|none|
|» » pg_num_max|integer|true|none|none|
|» » pg_num_min|integer|true|none|none|
|» pg_autoscale_mode|string|false|none|none|
|» pg_num|integer|false|none|none|
|» pg_num_pending|integer|false|none|none|
|» pg_num_target|integer|false|none|none|
|» pg_placement_num|integer|false|none|none|
|» pg_placement_num_target|integer|false|none|none|
|» pool|integer|false|none|pool id|
|» pool_name|string|false|none|pool name|
|» pool_snaps|[string]|false|none|none|
|» quota_max_bytes|integer|false|none|none|
|» quota_max_objects|integer|false|none|none|
|» read_tier|integer|false|none|none|
|» removed_snaps|[string]|false|none|none|
|» size|integer|false|none|pool size|
|» snap_epoch|integer|false|none|none|
|» snap_mode|string|false|none|none|
|» snap_seq|integer|false|none|none|
|» stripe_width|integer|false|none|none|
|» target_max_bytes|integer|false|none|none|
|» target_max_objects|integer|false|none|none|
|» tier_of|integer|false|none|none|
|» tiers|[string]|false|none|none|
|» type|string|false|none|type of pool|
|» use_gmt_hitset|boolean|false|none|none|
|» write_tier|integer|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/pool

> Code samples

```bash
curl https://localhost:8443/api/pool \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "pool": "rbd-mirror"
  }'
```

`POST /api/pool`

> Body parameter

```json
{
  "pool": "rbd-mirror"
}
```

<h3 id="postapipool-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» pool|body|string|false|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapipool-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/pool/{pool_name}

> Code samples

```bash
curl https://localhost:8443/api/pool/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/pool/{pool_name}`

<h3 id="getapipoolpoolname-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pool_name|path|string|true|none|
|attrs|query|string|false|none|
|stats|query|boolean|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapipoolpoolname-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/pool/{pool_name}

> Code samples

```bash
curl https://localhost:8443/api/pool/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "application_metadata": "string",
    "configuration": "string",
    "flags": "string",
    "rbd_mirroring": "string"
  }'
```

`PUT /api/pool/{pool_name}`

> Body parameter

```json
{
  "application_metadata": "string",
  "configuration": "string",
  "flags": "string",
  "rbd_mirroring": "string"
}
```

<h3 id="putapipoolpoolname-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pool_name|path|string|true|none|
|body|body|object|false|none|
|» application_metadata|body|string|false|none|
|» configuration|body|string|false|none|
|» flags|body|string|false|none|
|» rbd_mirroring|body|string|false|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapipoolpoolname-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/pool/{pool_name}

> Code samples

```bash
curl https://localhost:8443/api/pool/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/pool/{pool_name}`

<h3 id="deleteapipoolpoolname-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pool_name|path|string|true|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapipoolpoolname-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/pool/{pool_name}/configuration

> Code samples

```bash
curl https://localhost:8443/api/pool/string/configuration \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/pool/{pool_name}/configuration`

<h3 id="getapipoolpoolnameconfiguration-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pool_name|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapipoolpoolnameconfiguration-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/pool/{pool_name}/migrate

> Code samples

```bash
curl https://localhost:8443/api/pool/string/migrate \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "autoscale_mode": "string",
    "bulk": "string",
    "crimson": "string",
    "enable_ec_optimizations": "string",
    "erasure_code_profile": "string",
    "expected_num_objects": 0,
    "force_pg_limit": "string",
    "pg_num": 0,
    "pg_num_max": 0,
    "pg_num_min": 0,
    "pgp_num": 0,
    "pool_type": "string",
    "rule": "string",
    "size": 0,
    "target_size_bytes": 0,
    "target_size_ratio": 0,
    "yes_i_really_mean_it": "string"
  }'
```

`POST /api/pool/{pool_name}/migrate`


        Migrate a pool to a new pool with the given parameters while keeping the
        same name. Accepts the same parameters as pool creation; any parameter
        left unset keeps its default. See the 'osd pool migrate' mon command.
        

> Body parameter

```json
{
  "autoscale_mode": "string",
  "bulk": "string",
  "crimson": "string",
  "enable_ec_optimizations": "string",
  "erasure_code_profile": "string",
  "expected_num_objects": 0,
  "force_pg_limit": "string",
  "pg_num": 0,
  "pg_num_max": 0,
  "pg_num_min": 0,
  "pgp_num": 0,
  "pool_type": "string",
  "rule": "string",
  "size": 0,
  "target_size_bytes": 0,
  "target_size_ratio": 0,
  "yes_i_really_mean_it": "string"
}
```

<h3 id="postapipoolpoolnamemigrate-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pool_name|path|string|true|none|
|body|body|object|false|none|
|» autoscale_mode|body|string|false|none|
|» bulk|body|string|false|none|
|» crimson|body|string|false|none|
|» enable_ec_optimizations|body|string|false|none|
|» erasure_code_profile|body|string|false|none|
|» expected_num_objects|body|integer|false|none|
|» force_pg_limit|body|string|false|none|
|» pg_num|body|integer|false|none|
|» pg_num_max|body|integer|false|none|
|» pg_num_min|body|integer|false|none|
|» pgp_num|body|integer|false|none|
|» pool_type|body|string|false|none|
|» rule|body|string|false|none|
|» size|body|integer|false|none|
|» target_size_bytes|body|integer|false|none|
|» target_size_ratio|body|integer|false|none|
|» yes_i_really_mean_it|body|string|false|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapipoolpoolnamemigrate-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-prometheus">Prometheus</h1>

Prometheus Management API

## get/api/prometheus

> Code samples

```bash
curl https://localhost:8443/api/prometheus \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/prometheus`

<h3 id="getapiprometheus-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|cluster_filter|query|boolean|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiprometheus-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/prometheus/alertgroup

> Code samples

```bash
curl https://localhost:8443/api/prometheus/alertgroup \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/prometheus/alertgroup`

<h3 id="getapiprometheusalertgroup-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|cluster_filter|query|boolean|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiprometheusalertgroup-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/prometheus/data

> Code samples

```bash
curl https://localhost:8443/api/prometheus/data \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/prometheus/data`

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiprometheusdata-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/prometheus/prometheus_query_data

> Code samples

```bash
curl https://localhost:8443/api/prometheus/prometheus_query_data \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/prometheus/prometheus_query_data`

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiprometheusprometheusquerydata-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/prometheus/remove_remote_write

> Code samples

```bash
curl https://localhost:8443/api/prometheus/remove_remote_write \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "url": "string"
  }'
```

`PUT /api/prometheus/remove_remote_write`

> Body parameter

```json
{
  "url": "string"
}
```

<h3 id="putapiprometheusremoveremotewrite-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» url|body|string|true|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapiprometheusremoveremotewrite-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/prometheus/rules

> Code samples

```bash
curl https://localhost:8443/api/prometheus/rules \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/prometheus/rules`

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiprometheusrules-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/prometheus/set_remote_write

> Code samples

```bash
curl https://localhost:8443/api/prometheus/set_remote_write \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "remote_write_allowed_metrics": "string",
    "remote_write_url": "string"
  }'
```

`PUT /api/prometheus/set_remote_write`

> Body parameter

```json
{
  "remote_write_allowed_metrics": "string",
  "remote_write_url": "string"
}
```

<h3 id="putapiprometheussetremotewrite-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» remote_write_allowed_metrics|body|string|true|none|
|» remote_write_url|body|string|true|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapiprometheussetremotewrite-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/prometheus/silence

> Code samples

```bash
curl https://localhost:8443/api/prometheus/silence \
  -X POST \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`POST /api/prometheus/silence`

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapiprometheussilence-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/prometheus/silence/{s_id}

> Code samples

```bash
curl https://localhost:8443/api/prometheus/silence/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/prometheus/silence/{s_id}`

<h3 id="deleteapiprometheussilencesid-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|s_id|path|string|true|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapiprometheussilencesid-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/prometheus/silences

> Code samples

```bash
curl https://localhost:8443/api/prometheus/silences \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/prometheus/silences`

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiprometheussilences-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-prometheusnotifications">PrometheusNotifications</h1>

Prometheus Notifications Management API

## get/api/prometheus/notifications

> Code samples

```bash
curl https://localhost:8443/api/prometheus/notifications \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/prometheus/notifications`

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiprometheusnotifications-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-rgw">RGW</h1>

List of RGW roles

## List RGW roles

> Code samples

```bash
curl https://localhost:8443/api/rgw/accounts/0/roles \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/accounts/{account_id}/roles`

<h3 id="list-rgw-roles-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|account_id|path|integer|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="list-rgw-roles-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Edit RGW role

> Code samples

```bash
curl https://localhost:8443/api/rgw/accounts/0/roles \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "max_session_duration": "string",
    "role_name": "string"
  }'
```

`PUT /api/rgw/accounts/{account_id}/roles`

> Body parameter

```json
{
  "max_session_duration": "string",
  "role_name": "string"
}
```

<h3 id="edit-rgw-role-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|account_id|path|integer|false|none|
|body|body|object|false|none|
|» max_session_duration|body|string|true|none|
|» role_name|body|string|true|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="edit-rgw-role-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Create RGW role

> Code samples

```bash
curl https://localhost:8443/api/rgw/accounts/0/roles \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "role_assume_policy_doc": "",
    "role_name": "",
    "role_path": ""
  }'
```

`POST /api/rgw/accounts/{account_id}/roles`

> Body parameter

```json
{
  "role_assume_policy_doc": "",
  "role_name": "",
  "role_path": ""
}
```

<h3 id="create-rgw-role-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|account_id|path|integer|false|none|
|body|body|object|false|none|
|» role_assume_policy_doc|body|string|false|none|
|» role_name|body|string|false|none|
|» role_path|body|string|false|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="create-rgw-role-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get RGW role

> Code samples

```bash
curl https://localhost:8443/api/rgw/accounts/0/roles/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/accounts/{account_id}/roles/{role_name}`

<h3 id="get-rgw-role-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|role_name|path|string|true|none|
|account_id|path|integer|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="get-rgw-role-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Delete RGW role

> Code samples

```bash
curl https://localhost:8443/api/rgw/accounts/0/roles/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/rgw/accounts/{account_id}/roles/{role_name}`

<h3 id="delete-rgw-role-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|role_name|path|string|true|none|
|account_id|path|integer|false|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="delete-rgw-role-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-rgw-topic-management">RGW Topic Management</h1>

RGW Topic Management API

## Get RGW Topic List

> Code samples

```bash
curl https://localhost:8443/api/rgw/topic \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/topic`

> Example responses

> 200 Response

```json
{}
```

<h3 id="get-rgw-topic-list-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Create a new RGW Topic

> Code samples

```bash
curl https://localhost:8443/api/rgw/topic \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "ack_level": "string",
    "amqp_exchange": "string",
    "ca_location": "string",
    "cloud_events": false,
    "daemon_name": "string",
    "kafka_brokers": "string",
    "max_retries": "string",
    "mechanism": "string",
    "name": "string",
    "opaque_data": "string",
    "owner": "string",
    "persistent": false,
    "policy": "string",
    "push_endpoint": "string",
    "retry_sleep_duration": "string",
    "time_to_live": "string",
    "use_ssl": false,
    "verify_ssl": false
  }'
```

`POST /api/rgw/topic`

> Body parameter

```json
{
  "ack_level": "string",
  "amqp_exchange": "string",
  "ca_location": "string",
  "cloud_events": false,
  "daemon_name": "string",
  "kafka_brokers": "string",
  "max_retries": "string",
  "mechanism": "string",
  "name": "string",
  "opaque_data": "string",
  "owner": "string",
  "persistent": false,
  "policy": "string",
  "push_endpoint": "string",
  "retry_sleep_duration": "string",
  "time_to_live": "string",
  "use_ssl": false,
  "verify_ssl": false
}
```

<h3 id="create-a-new-rgw-topic-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» ack_level|body|string|false|Amqp ack level|
|» amqp_exchange|body|string|false|Amqp exchange|
|» ca_location|body|string|false|Ca location|
|» cloud_events|body|string|false|Cloud events|
|» daemon_name|body|string|false|Name of the daemon|
|» kafka_brokers|body|string|false|Kafka brokers|
|» max_retries|body|string|false|Max retries|
|» mechanism|body|string|false|Mechanism|
|» name|body|string|true|Name of the topic|
|» opaque_data|body|string|false|OpaqueData|
|» owner|body|string|false|Name of the owner|
|» persistent|body|boolean|false|Persistent|
|» policy|body|string|false|Policy|
|» push_endpoint|body|string|false|Push Endpoint|
|» retry_sleep_duration|body|string|false|Retry sleep duration|
|» time_to_live|body|string|false|Time to live|
|» use_ssl|body|boolean|false|Use ssl|
|» verify_ssl|body|boolean|false|Verify ssl|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="create-a-new-rgw-topic-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get RGW Topic

> Code samples

```bash
curl https://localhost:8443/api/rgw/topic/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/topic/{key}`

<h3 id="get-rgw-topic-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|key|path|string|true|The metadata object key to retrieve the topic e.g owner:topic_name|

> Example responses

> 200 Response

```json
{}
```

<h3 id="get-rgw-topic-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Delete RGW Topic

> Code samples

```bash
curl https://localhost:8443/api/rgw/topic/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/rgw/topic/{key}`

<h3 id="delete-rgw-topic-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|key|path|string|true|The metadata object key to retrieve the topic e.g topic:topic_name|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="delete-rgw-topic-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-rbd">Rbd</h1>

RBD Management API

## Display Rbd Images

> Code samples

```bash
curl https://localhost:8443/api/block/image \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/block/image`

<h3 id="display-rbd-images-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pool_name|query|string|false|Pool Name|
|namespace|query|string|false|Optional RBD namespace. If provided, list images only from this namespace within the selected pool(s).|
|offset|query|integer|false|offset|
|limit|query|integer|false|limit|
|search|query|string|false|none|
|sort|query|string|false|none|

> Example responses

> 200 Response

```json
[
  {
    "pool_name": "string",
    "value": [
      "string"
    ]
  }
]
```

<h3 id="display-rbd-images-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="display-rbd-images-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[object]|false|none|none|
|» pool_name|string|false|none|pool name|
|» value|[string]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/block/image

> Code samples

```bash
curl https://localhost:8443/api/block/image \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "configuration": "string",
    "data_pool": "string",
    "features": "string",
    "metadata": "string",
    "mirror_mode": "string",
    "name": "string",
    "namespace": "string",
    "obj_size": 0,
    "pool_name": "string",
    "schedule_interval": "",
    "size": 0,
    "stripe_count": 0,
    "stripe_unit": "string"
  }'
```

`POST /api/block/image`

> Body parameter

```json
{
  "configuration": "string",
  "data_pool": "string",
  "features": "string",
  "metadata": "string",
  "mirror_mode": "string",
  "name": "string",
  "namespace": "string",
  "obj_size": 0,
  "pool_name": "string",
  "schedule_interval": "",
  "size": 0,
  "stripe_count": 0,
  "stripe_unit": "string"
}
```

<h3 id="postapiblockimage-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» configuration|body|string|false|none|
|» data_pool|body|string|false|none|
|» features|body|string|false|none|
|» metadata|body|string|false|none|
|» mirror_mode|body|string|false|none|
|» name|body|string|true|none|
|» namespace|body|string|false|none|
|» obj_size|body|integer|false|none|
|» pool_name|body|string|true|none|
|» schedule_interval|body|string|false|none|
|» size|body|integer|true|none|
|» stripe_count|body|integer|false|none|
|» stripe_unit|body|string|false|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapiblockimage-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/block/image/clone_format_version

> Code samples

```bash
curl https://localhost:8443/api/block/image/clone_format_version \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/block/image/clone_format_version`

Return the RBD clone format version.
        

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiblockimagecloneformatversion-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/block/image/default_features

> Code samples

```bash
curl https://localhost:8443/api/block/image/default_features \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/block/image/default_features`

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiblockimagedefaultfeatures-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get Rbd Image Info

> Code samples

```bash
curl https://localhost:8443/api/block/image/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/block/image/{image_spec}`

<h3 id="get-rbd-image-info-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|image_spec|path|string|true|URL-encoded "pool/rbd_name". e.g. "rbd%2Ffoo"|
|omit_usage|query|boolean|false|When true, usage information is not returned|

> Example responses

> 200 Response

```json
[
  {
    "pool_name": "string",
    "value": [
      "string"
    ]
  }
]
```

<h3 id="get-rbd-image-info-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="get-rbd-image-info-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[object]|false|none|none|
|» pool_name|string|false|none|pool name|
|» value|[string]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/block/image/{image_spec}

> Code samples

```bash
curl https://localhost:8443/api/block/image/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "configuration": "string",
    "enable_mirror": "string",
    "features": "string",
    "force": false,
    "image_mirror_mode": "string",
    "metadata": "string",
    "mirror_mode": "string",
    "name": "string",
    "primary": "string",
    "remove_scheduling": false,
    "resync": false,
    "schedule_interval": "",
    "schedule_level": "string",
    "size": 0
  }'
```

`PUT /api/block/image/{image_spec}`

> Body parameter

```json
{
  "configuration": "string",
  "enable_mirror": "string",
  "features": "string",
  "force": false,
  "image_mirror_mode": "string",
  "metadata": "string",
  "mirror_mode": "string",
  "name": "string",
  "primary": "string",
  "remove_scheduling": false,
  "resync": false,
  "schedule_interval": "",
  "schedule_level": "string",
  "size": 0
}
```

<h3 id="putapiblockimageimagespec-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|image_spec|path|string|true|none|
|body|body|object|false|none|
|» configuration|body|string|false|none|
|» enable_mirror|body|string|false|none|
|» features|body|string|false|none|
|» force|body|boolean|false|none|
|» image_mirror_mode|body|string|false|none|
|» metadata|body|string|false|none|
|» mirror_mode|body|string|false|none|
|» name|body|string|false|none|
|» primary|body|string|false|none|
|» remove_scheduling|body|boolean|false|none|
|» resync|body|boolean|false|none|
|» schedule_interval|body|string|false|none|
|» schedule_level|body|string|false|none|
|» size|body|integer|false|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapiblockimageimagespec-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/block/image/{image_spec}

> Code samples

```bash
curl https://localhost:8443/api/block/image/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/block/image/{image_spec}`

<h3 id="deleteapiblockimageimagespec-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|image_spec|path|string|true|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapiblockimageimagespec-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/block/image/{image_spec}/copy

> Code samples

```bash
curl https://localhost:8443/api/block/image/string/copy \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "configuration": "string",
    "data_pool": "string",
    "dest_image_name": "string",
    "dest_namespace": "string",
    "dest_pool_name": "string",
    "features": "string",
    "metadata": "string",
    "obj_size": 0,
    "snapshot_name": "string",
    "stripe_count": 0,
    "stripe_unit": "string"
  }'
```

`POST /api/block/image/{image_spec}/copy`

> Body parameter

```json
{
  "configuration": "string",
  "data_pool": "string",
  "dest_image_name": "string",
  "dest_namespace": "string",
  "dest_pool_name": "string",
  "features": "string",
  "metadata": "string",
  "obj_size": 0,
  "snapshot_name": "string",
  "stripe_count": 0,
  "stripe_unit": "string"
}
```

<h3 id="postapiblockimageimagespeccopy-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|image_spec|path|string|true|none|
|body|body|object|false|none|
|» configuration|body|string|false|none|
|» data_pool|body|string|false|none|
|» dest_image_name|body|string|true|none|
|» dest_namespace|body|string|true|none|
|» dest_pool_name|body|string|true|none|
|» features|body|string|false|none|
|» metadata|body|string|false|none|
|» obj_size|body|integer|false|none|
|» snapshot_name|body|string|false|none|
|» stripe_count|body|integer|false|none|
|» stripe_unit|body|string|false|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapiblockimageimagespeccopy-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/block/image/{image_spec}/flatten

> Code samples

```bash
curl https://localhost:8443/api/block/image/string/flatten \
  -X POST \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`POST /api/block/image/{image_spec}/flatten`

<h3 id="postapiblockimageimagespecflatten-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|image_spec|path|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapiblockimageimagespecflatten-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/block/image/{image_spec}/move_trash

> Code samples

```bash
curl https://localhost:8443/api/block/image/string/move_trash \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "delay": 0
  }'
```

`POST /api/block/image/{image_spec}/move_trash`

Move an image to the trash.
        Images, even ones actively in-use by clones,
        can be moved to the trash and deleted at a later time.
        

> Body parameter

```json
{
  "delay": 0
}
```

<h3 id="postapiblockimageimagespecmovetrash-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|image_spec|path|string|true|none|
|body|body|object|false|none|
|» delay|body|integer|false|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapiblockimageimagespecmovetrash-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-rbdgroup">RbdGroup</h1>

RBD Group Management API

## List all RBD groups in a pool

> Code samples

```bash
curl https://localhost:8443/api/block/pool/string/group \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/block/pool/{pool_name}/group`

<h3 id="list-all-rbd-groups-in-a-pool-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pool_name|path|string|true|Name of the pool to list groups from|
|namespace|query|string|false|Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.|

> Example responses

> 200 Response

```json
[
  {
    "group": "string",
    "num_images": 0
  }
]
```

<h3 id="list-all-rbd-groups-in-a-pool-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="list-all-rbd-groups-in-a-pool-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[object]|false|none|none|
|» group|string|false|none|group name|
|» num_images|integer|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Create a new RBD group in the specified pool

> Code samples

```bash
curl https://localhost:8443/api/block/pool/string/group \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "name": "string",
    "namespace": "string"
  }'
```

`POST /api/block/pool/{pool_name}/group`

> Body parameter

```json
{
  "name": "string",
  "namespace": "string"
}
```

<h3 id="create-a-new-rbd-group-in-the-specified-pool-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pool_name|path|string|true|Name of the pool where the group will be created|
|body|body|object|false|none|
|» name|body|string|true|Name for the new group|
|» namespace|body|string|false|Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="create-a-new-rbd-group-in-the-specified-pool-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get details of a specific RBD group including its member images

> Code samples

```bash
curl https://localhost:8443/api/block/pool/string/group/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/block/pool/{pool_name}/group/{group_name}`

<h3 id="get-details-of-a-specific-rbd-group-including-its-member-images-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pool_name|path|string|true|Name of the pool containing the group|
|group_name|path|string|true|Name of the group to retrieve|
|namespace|query|string|false|Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.|

> Example responses

> 200 Response

```json
{
  "images": [
    {}
  ]
}
```

<h3 id="get-details-of-a-specific-rbd-group-including-its-member-images-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="get-details-of-a-specific-rbd-group-including-its-member-images-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|images|[object]|true|none|List of images in the group with their pool, namespace, and name|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Rename an existing RBD group

> Code samples

```bash
curl https://localhost:8443/api/block/pool/string/group/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "namespace": "string",
    "new_name": "string"
  }'
```

`PUT /api/block/pool/{pool_name}/group/{group_name}`

> Body parameter

```json
{
  "namespace": "string",
  "new_name": "string"
}
```

<h3 id="rename-an-existing-rbd-group-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pool_name|path|string|true|Name of the pool containing the group|
|group_name|path|string|true|Current name of the group|
|body|body|object|false|none|
|» namespace|body|string|false|Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.|
|» new_name|body|string|true|New name for the group|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="rename-an-existing-rbd-group-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Delete an RBD group. All images must be removed from the group first.

> Code samples

```bash
curl https://localhost:8443/api/block/pool/string/group/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/block/pool/{pool_name}/group/{group_name}`

<h3 id="delete-an-rbd-group-all-images-must-be-removed-from-the-group-first-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pool_name|path|string|true|Name of the pool containing the group|
|group_name|path|string|true|Name of the group to delete|
|namespace|query|string|false|Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="delete-an-rbd-group-all-images-must-be-removed-from-the-group-first-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Add an RBD image to a group. The image must be in the same pool and namespace.

> Code samples

```bash
curl https://localhost:8443/api/block/pool/string/group/string/image \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "image_name": "string",
    "namespace": "string"
  }'
```

`POST /api/block/pool/{pool_name}/group/{group_name}/image`

> Body parameter

```json
{
  "image_name": "string",
  "namespace": "string"
}
```

<h3 id="add-an-rbd-image-to-a-group-the-image-must-be-in-the-same-pool-and-namespace-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pool_name|path|string|true|Name of the pool containing both the group and image|
|group_name|path|string|true|Name of the group to add the image to|
|body|body|object|false|none|
|» image_name|body|string|true|Name of the image to add to the group|
|» namespace|body|string|false|Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="add-an-rbd-image-to-a-group-the-image-must-be-in-the-same-pool-and-namespace-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Remove an RBD image from a group. The image itself is not deleted.

> Code samples

```bash
curl 'https://localhost:8443/api/block/pool/string/group/string/image?image_name=string' \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/block/pool/{pool_name}/group/{group_name}/image`

<h3 id="remove-an-rbd-image-from-a-group-the-image-itself-is-not-deleted-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pool_name|path|string|true|Name of the pool containing the group|
|group_name|path|string|true|Name of the group to remove the image from|
|image_name|query|string|true|Name of the image to remove from the group|
|namespace|query|string|false|Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="remove-an-rbd-image-from-a-group-the-image-itself-is-not-deleted-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-rbdgroupsnapshot">RbdGroupSnapshot</h1>

RBD Group Snapshot Management API

## List all snapshots of an RBD group

> Code samples

```bash
curl https://localhost:8443/api/block/pool/string/group/string/snap \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/block/pool/{pool_name}/group/{group_name}/snap`

<h3 id="list-all-snapshots-of-an-rbd-group-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pool_name|path|string|true|Name of the pool containing the group|
|group_name|path|string|true|Name of the group to list snapshots for|
|namespace|query|string|false|Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.|

> Example responses

> 200 Response

```json
[
  {
    "id": "string",
    "name": "string",
    "namespace_type": 0,
    "state": 0
  }
]
```

<h3 id="list-all-snapshots-of-an-rbd-group-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="list-all-snapshots-of-an-rbd-group-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[object]|false|none|none|
|» id|string|false|none|snapshot id|
|» name|string|false|none|snapshot name|
|» namespace_type|integer|false|none|namespace type|
|» state|integer|false|none|snapshot state|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Create a crash-consistent snapshot of all images in the group

> Code samples

```bash
curl https://localhost:8443/api/block/pool/string/group/string/snap \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "flags": 0,
    "namespace": "string",
    "snapshot_name": "string"
  }'
```

`POST /api/block/pool/{pool_name}/group/{group_name}/snap`

> Body parameter

```json
{
  "flags": 0,
  "namespace": "string",
  "snapshot_name": "string"
}
```

<h3 id="create-a-crash-consistent-snapshot-of-all-images-in-the-group-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pool_name|path|string|true|Name of the pool containing the group|
|group_name|path|string|true|Name of the group to snapshot|
|body|body|object|false|none|
|» flags|body|integer|false|Snapshot creation flags (optional)|
|» namespace|body|string|false|Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.|
|» snapshot_name|body|string|true|Name for the new snapshot|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="create-a-crash-consistent-snapshot-of-all-images-in-the-group-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get detailed information about a specific group snapshot

> Code samples

```bash
curl https://localhost:8443/api/block/pool/string/group/string/snap/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/block/pool/{pool_name}/group/{group_name}/snap/{snapshot_name}`

<h3 id="get-detailed-information-about-a-specific-group-snapshot-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pool_name|path|string|true|Name of the pool containing the group|
|group_name|path|string|true|Name of the group|
|snapshot_name|path|string|true|Name of the snapshot to retrieve|
|namespace|query|string|false|Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.|

> Example responses

> 200 Response

```json
{
  "id": "string",
  "image_snap_name": "string",
  "image_snaps": [
    {}
  ],
  "name": "string",
  "namespace_type": 0,
  "state": 0
}
```

<h3 id="get-detailed-information-about-a-specific-group-snapshot-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="get-detailed-information-about-a-specific-group-snapshot-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string|true|none|snapshot id|
|image_snap_name|string|true|none|image snapshot name|
|image_snaps|[object]|true|none|image snapshots|
|name|string|true|none|snapshot name|
|namespace_type|integer|true|none|namespace type|
|state|integer|true|none|snapshot state|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Rename a group snapshot

> Code samples

```bash
curl https://localhost:8443/api/block/pool/string/group/string/snap/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "namespace": "string",
    "new_snap_name": "string"
  }'
```

`PUT /api/block/pool/{pool_name}/group/{group_name}/snap/{snapshot_name}`

> Body parameter

```json
{
  "namespace": "string",
  "new_snap_name": "string"
}
```

<h3 id="rename-a-group-snapshot-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pool_name|path|string|true|Name of the pool containing the group|
|group_name|path|string|true|Name of the group|
|snapshot_name|path|string|true|Current name of the snapshot|
|body|body|object|false|none|
|» namespace|body|string|false|Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.|
|» new_snap_name|body|string|false|New name for the snapshot|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="rename-a-group-snapshot-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Delete a group snapshot. This removes the snapshot for all images in the group.

> Code samples

```bash
curl https://localhost:8443/api/block/pool/string/group/string/snap/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/block/pool/{pool_name}/group/{group_name}/snap/{snapshot_name}`

<h3 id="delete-a-group-snapshot-this-removes-the-snapshot-for-all-images-in-the-group-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pool_name|path|string|true|Name of the pool containing the group|
|group_name|path|string|true|Name of the group|
|snapshot_name|path|string|true|Name of the snapshot to delete|
|namespace|query|string|false|Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="delete-a-group-snapshot-this-removes-the-snapshot-for-all-images-in-the-group-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Rollback all images in the group to their state at the time of the snapshot

> Code samples

```bash
curl https://localhost:8443/api/block/pool/string/group/string/snap/string/rollback \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "namespace": "string"
  }'
```

`POST /api/block/pool/{pool_name}/group/{group_name}/snap/{snapshot_name}/rollback`

> Body parameter

```json
{
  "namespace": "string"
}
```

<h3 id="rollback-all-images-in-the-group-to-their-state-at-the-time-of-the-snapshot-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pool_name|path|string|true|Name of the pool containing the group|
|group_name|path|string|true|Name of the group to rollback|
|snapshot_name|path|string|true|Name of the snapshot to rollback to|
|body|body|object|false|none|
|» namespace|body|string|false|Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="rollback-all-images-in-the-group-to-their-state-at-the-time-of-the-snapshot-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-rbdmirroring">RbdMirroring</h1>

RBD Mirroring Management API

## Display Rbd Mirroring sitename

> Code samples

```bash
curl https://localhost:8443/api/block/mirroring/site_name \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/block/mirroring/site_name`

> Example responses

> 200 Response

```json
{
  "site_name": "string"
}
```

<h3 id="display-rbd-mirroring-sitename-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="display-rbd-mirroring-sitename-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|site_name|string|true|none|Site Name|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/block/mirroring/site_name

> Code samples

```bash
curl https://localhost:8443/api/block/mirroring/site_name \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "site_name": "string"
  }'
```

`PUT /api/block/mirroring/site_name`

> Body parameter

```json
{
  "site_name": "string"
}
```

<h3 id="putapiblockmirroringsitename-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» site_name|body|string|true|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapiblockmirroringsitename-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-rbdmirroringpoolbootstrap">RbdMirroringPoolBootstrap</h1>

RBD Mirroring Pool Bootstrap Management API

## post/api/block/mirroring/pool/{pool_name}/bootstrap/peer

> Code samples

```bash
curl https://localhost:8443/api/block/mirroring/pool/string/bootstrap/peer \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "direction": "string",
    "token": "string"
  }'
```

`POST /api/block/mirroring/pool/{pool_name}/bootstrap/peer`

> Body parameter

```json
{
  "direction": "string",
  "token": "string"
}
```

<h3 id="postapiblockmirroringpoolpoolnamebootstrappeer-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pool_name|path|string|true|none|
|body|body|object|false|none|
|» direction|body|string|true|none|
|» token|body|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapiblockmirroringpoolpoolnamebootstrappeer-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/block/mirroring/pool/{pool_name}/bootstrap/token

> Code samples

```bash
curl https://localhost:8443/api/block/mirroring/pool/string/bootstrap/token \
  -X POST \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`POST /api/block/mirroring/pool/{pool_name}/bootstrap/token`

<h3 id="postapiblockmirroringpoolpoolnamebootstraptoken-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pool_name|path|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapiblockmirroringpoolpoolnamebootstraptoken-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-rbdmirroringpoolmode">RbdMirroringPoolMode</h1>

RBD Mirroring Pool Mode Management API

## Display Rbd Mirroring Summary

> Code samples

```bash
curl https://localhost:8443/api/block/mirroring/pool/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/block/mirroring/pool/{pool_name}`

<h3 id="display-rbd-mirroring-summary-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pool_name|path|string|true|Pool Name|

> Example responses

> 200 Response

```json
{
  "mirror_mode": "string"
}
```

<h3 id="display-rbd-mirroring-summary-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="display-rbd-mirroring-summary-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|mirror_mode|string|true|none|Mirror Mode|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/block/mirroring/pool/{pool_name}

> Code samples

```bash
curl https://localhost:8443/api/block/mirroring/pool/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "mirror_mode": "string"
  }'
```

`PUT /api/block/mirroring/pool/{pool_name}`

> Body parameter

```json
{
  "mirror_mode": "string"
}
```

<h3 id="putapiblockmirroringpoolpoolname-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pool_name|path|string|true|none|
|body|body|object|false|none|
|» mirror_mode|body|string|false|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapiblockmirroringpoolpoolname-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-rbdmirroringpoolpeer">RbdMirroringPoolPeer</h1>

RBD Mirroring Pool Peer Management API

## get/api/block/mirroring/pool/{pool_name}/peer

> Code samples

```bash
curl https://localhost:8443/api/block/mirroring/pool/string/peer \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/block/mirroring/pool/{pool_name}/peer`

<h3 id="getapiblockmirroringpoolpoolnamepeer-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pool_name|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiblockmirroringpoolpoolnamepeer-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/block/mirroring/pool/{pool_name}/peer

> Code samples

```bash
curl https://localhost:8443/api/block/mirroring/pool/string/peer \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "client_id": "string",
    "cluster_name": "string",
    "key": "string",
    "mon_host": "string"
  }'
```

`POST /api/block/mirroring/pool/{pool_name}/peer`

> Body parameter

```json
{
  "client_id": "string",
  "cluster_name": "string",
  "key": "string",
  "mon_host": "string"
}
```

<h3 id="postapiblockmirroringpoolpoolnamepeer-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pool_name|path|string|true|none|
|body|body|object|false|none|
|» client_id|body|string|true|none|
|» cluster_name|body|string|true|none|
|» key|body|string|false|none|
|» mon_host|body|string|false|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapiblockmirroringpoolpoolnamepeer-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/block/mirroring/pool/{pool_name}/peer/{peer_uuid}

> Code samples

```bash
curl https://localhost:8443/api/block/mirroring/pool/string/peer/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/block/mirroring/pool/{pool_name}/peer/{peer_uuid}`

<h3 id="getapiblockmirroringpoolpoolnamepeerpeeruuid-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pool_name|path|string|true|none|
|peer_uuid|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiblockmirroringpoolpoolnamepeerpeeruuid-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/block/mirroring/pool/{pool_name}/peer/{peer_uuid}

> Code samples

```bash
curl https://localhost:8443/api/block/mirroring/pool/string/peer/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "client_id": "string",
    "cluster_name": "string",
    "key": "string",
    "mon_host": "string"
  }'
```

`PUT /api/block/mirroring/pool/{pool_name}/peer/{peer_uuid}`

> Body parameter

```json
{
  "client_id": "string",
  "cluster_name": "string",
  "key": "string",
  "mon_host": "string"
}
```

<h3 id="putapiblockmirroringpoolpoolnamepeerpeeruuid-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pool_name|path|string|true|none|
|peer_uuid|path|string|true|none|
|body|body|object|false|none|
|» client_id|body|string|false|none|
|» cluster_name|body|string|false|none|
|» key|body|string|false|none|
|» mon_host|body|string|false|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapiblockmirroringpoolpoolnamepeerpeeruuid-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/block/mirroring/pool/{pool_name}/peer/{peer_uuid}

> Code samples

```bash
curl https://localhost:8443/api/block/mirroring/pool/string/peer/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/block/mirroring/pool/{pool_name}/peer/{peer_uuid}`

<h3 id="deleteapiblockmirroringpoolpoolnamepeerpeeruuid-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pool_name|path|string|true|none|
|peer_uuid|path|string|true|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapiblockmirroringpoolpoolnamepeerpeeruuid-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-rbdmirroringsummary">RbdMirroringSummary</h1>

RBD Mirroring Summary Management API

## Display Rbd Mirroring Summary

> Code samples

```bash
curl https://localhost:8443/api/block/mirroring/summary \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/block/mirroring/summary`

> Example responses

> 200 Response

```json
{
  "content_data": {
    "daemons": [
      "string"
    ],
    "image_error": [
      "string"
    ],
    "image_ready": [
      "string"
    ],
    "image_syncing": [
      "string"
    ],
    "pools": [
      {
        "health": "string",
        "health_color": "string",
        "mirror_mode": "string",
        "name": "string",
        "peer_uuids": [
          "string"
        ]
      }
    ]
  },
  "site_name": "string",
  "status": 0
}
```

<h3 id="display-rbd-mirroring-summary-1-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="display-rbd-mirroring-summary-1-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|content_data|object|true|none|none|
|» daemons|[string]|true|none|none|
|» image_error|[string]|true|none|none|
|» image_ready|[string]|true|none|none|
|» image_syncing|[string]|true|none|none|
|» pools|[object]|true|none|Pools|
|» » health|string|true|none|pool health|
|» » health_color|string|true|none|none|
|» » mirror_mode|string|true|none|status|
|» » name|string|true|none|Pool name|
|» » peer_uuids|[string]|true|none|none|
|site_name|string|true|none|site name|
|status|integer|true|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/block/mirroring/{pool_name}/{image_name}/summary

> Code samples

```bash
curl https://localhost:8443/api/block/mirroring/string/string/summary \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/block/mirroring/{pool_name}/{image_name}/summary`

<h3 id="getapiblockmirroringpoolnameimagenamesummary-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pool_name|path|string|true|none|
|image_name|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiblockmirroringpoolnameimagenamesummary-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-rbdnamespace">RbdNamespace</h1>

RBD Namespace Management API

## get/api/block/pool/{pool_name}/namespace

> Code samples

```bash
curl https://localhost:8443/api/block/pool/string/namespace \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/block/pool/{pool_name}/namespace`

<h3 id="getapiblockpoolpoolnamenamespace-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pool_name|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiblockpoolpoolnamenamespace-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/block/pool/{pool_name}/namespace

> Code samples

```bash
curl https://localhost:8443/api/block/pool/string/namespace \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "namespace": "string"
  }'
```

`POST /api/block/pool/{pool_name}/namespace`

> Body parameter

```json
{
  "namespace": "string"
}
```

<h3 id="postapiblockpoolpoolnamenamespace-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pool_name|path|string|true|none|
|body|body|object|false|none|
|» namespace|body|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapiblockpoolpoolnamenamespace-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/block/pool/{pool_name}/namespace/{namespace}

> Code samples

```bash
curl https://localhost:8443/api/block/pool/string/namespace/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/block/pool/{pool_name}/namespace/{namespace}`

<h3 id="deleteapiblockpoolpoolnamenamespacenamespace-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pool_name|path|string|true|none|
|namespace|path|string|true|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapiblockpoolpoolnamenamespacenamespace-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-rbdsnapshot">RbdSnapshot</h1>

RBD Snapshot Management API

## post/api/block/image/{image_spec}/snap

> Code samples

```bash
curl https://localhost:8443/api/block/image/string/snap \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "mirrorImageSnapshot": "string",
    "snapshot_name": "string"
  }'
```

`POST /api/block/image/{image_spec}/snap`

> Body parameter

```json
{
  "mirrorImageSnapshot": "string",
  "snapshot_name": "string"
}
```

<h3 id="postapiblockimageimagespecsnap-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|image_spec|path|string|true|none|
|body|body|object|false|none|
|» mirrorImageSnapshot|body|string|true|none|
|» snapshot_name|body|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapiblockimageimagespecsnap-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/block/image/{image_spec}/snap/{snapshot_name}

> Code samples

```bash
curl https://localhost:8443/api/block/image/string/snap/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "is_protected": true,
    "new_snap_name": "string"
  }'
```

`PUT /api/block/image/{image_spec}/snap/{snapshot_name}`

> Body parameter

```json
{
  "is_protected": true,
  "new_snap_name": "string"
}
```

<h3 id="putapiblockimageimagespecsnapsnapshotname-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|image_spec|path|string|true|none|
|snapshot_name|path|string|true|none|
|body|body|object|false|none|
|» is_protected|body|boolean|false|none|
|» new_snap_name|body|string|false|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapiblockimageimagespecsnapsnapshotname-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/block/image/{image_spec}/snap/{snapshot_name}

> Code samples

```bash
curl https://localhost:8443/api/block/image/string/snap/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/block/image/{image_spec}/snap/{snapshot_name}`

<h3 id="deleteapiblockimageimagespecsnapsnapshotname-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|image_spec|path|string|true|none|
|snapshot_name|path|string|true|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapiblockimageimagespecsnapsnapshotname-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/block/image/{image_spec}/snap/{snapshot_name}/clone

> Code samples

```bash
curl https://localhost:8443/api/block/image/string/snap/string/clone \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "child_image_name": "string",
    "child_namespace": "string",
    "child_pool_name": "string",
    "clone_by_snap_id": false,
    "configuration": "string",
    "data_pool": "string",
    "features": "string",
    "metadata": "string",
    "obj_size": 0,
    "stripe_count": 0,
    "stripe_unit": "string"
  }'
```

`POST /api/block/image/{image_spec}/snap/{snapshot_name}/clone`


        Clones a snapshot to an image
        

> Body parameter

```json
{
  "child_image_name": "string",
  "child_namespace": "string",
  "child_pool_name": "string",
  "clone_by_snap_id": false,
  "configuration": "string",
  "data_pool": "string",
  "features": "string",
  "metadata": "string",
  "obj_size": 0,
  "stripe_count": 0,
  "stripe_unit": "string"
}
```

<h3 id="postapiblockimageimagespecsnapsnapshotnameclone-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|image_spec|path|string|true|none|
|snapshot_name|path|string|true|none|
|body|body|object|false|none|
|» child_image_name|body|string|true|none|
|» child_namespace|body|string|false|none|
|» child_pool_name|body|string|true|none|
|» clone_by_snap_id|body|boolean|false|none|
|» configuration|body|string|false|none|
|» data_pool|body|string|false|none|
|» features|body|string|false|none|
|» metadata|body|string|false|none|
|» obj_size|body|integer|false|none|
|» stripe_count|body|integer|false|none|
|» stripe_unit|body|string|false|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapiblockimageimagespecsnapsnapshotnameclone-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/block/image/{image_spec}/snap/{snapshot_name}/rollback

> Code samples

```bash
curl https://localhost:8443/api/block/image/string/snap/string/rollback \
  -X POST \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`POST /api/block/image/{image_spec}/snap/{snapshot_name}/rollback`

<h3 id="postapiblockimageimagespecsnapsnapshotnamerollback-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|image_spec|path|string|true|none|
|snapshot_name|path|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapiblockimageimagespecsnapsnapshotnamerollback-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-rbdtrash">RbdTrash</h1>

RBD Trash Management API

## Get RBD Trash Details by pool name

> Code samples

```bash
curl https://localhost:8443/api/block/image/trash \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/block/image/trash`

List all entries from trash.

<h3 id="get-rbd-trash-details-by-pool-name-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pool_name|query|string|false|Name of the pool|

> Example responses

> 200 Response

```json
[
  {
    "pool_name": "string",
    "status": 0,
    "value": [
      "string"
    ]
  }
]
```

<h3 id="get-rbd-trash-details-by-pool-name-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="get-rbd-trash-details-by-pool-name-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[object]|false|none|none|
|» pool_name|string|false|none|pool name|
|» status|integer|false|none|none|
|» value|[string]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/block/image/trash/purge

> Code samples

```bash
curl https://localhost:8443/api/block/image/trash/purge \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "pool_name": "string"
  }'
```

`POST /api/block/image/trash/purge`

Remove all expired images from trash.

> Body parameter

```json
{
  "pool_name": "string"
}
```

<h3 id="postapiblockimagetrashpurge-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|pool_name|query|string|false|none|
|body|body|object|false|none|
|» pool_name|body|string|false|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapiblockimagetrashpurge-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/block/image/trash/{image_id_spec}

> Code samples

```bash
curl https://localhost:8443/api/block/image/trash/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/block/image/trash/{image_id_spec}`

Delete an image from trash.
        If image deferment time has not expired you can not removed it unless use force.
        But an actively in-use by clones or has snapshots can not be removed.
        

<h3 id="deleteapiblockimagetrashimageidspec-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|image_id_spec|path|string|true|none|
|force|query|boolean|false|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapiblockimagetrashimageidspec-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/block/image/trash/{image_id_spec}/restore

> Code samples

```bash
curl https://localhost:8443/api/block/image/trash/string/restore \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "new_image_name": "string"
  }'
```

`POST /api/block/image/trash/{image_id_spec}/restore`

Restore an image from trash.

> Body parameter

```json
{
  "new_image_name": "string"
}
```

<h3 id="postapiblockimagetrashimageidspecrestore-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|image_id_spec|path|string|true|none|
|body|body|object|false|none|
|» new_image_name|body|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapiblockimagetrashimageidspecrestore-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-report">Report</h1>

Feedback API

## get/api/feedback

> Code samples

```bash
curl https://localhost:8443/api/feedback \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/feedback`


        List all issues details.
        

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapifeedback-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/feedback

> Code samples

```bash
curl https://localhost:8443/api/feedback \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "api_key": "string",
    "description": "string",
    "project": "string",
    "subject": "string",
    "tracker": "string"
  }'
```

`POST /api/feedback`


        Create an issue.
        :param project: The affected ceph component.
        :param tracker: The tracker type.
        :param subject: The title of the issue.
        :param description: The description of the issue.
        :param api_key: Ceph tracker api key.
        

> Body parameter

```json
{
  "api_key": "string",
  "description": "string",
  "project": "string",
  "subject": "string",
  "tracker": "string"
}
```

<h3 id="postapifeedback-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» api_key|body|string|false|none|
|» description|body|string|true|none|
|» project|body|string|true|none|
|» subject|body|string|true|none|
|» tracker|body|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapifeedback-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/feedback/api_key

> Code samples

```bash
curl https://localhost:8443/api/feedback/api_key \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/feedback/api_key`


        Returns Ceph tracker API key.
        

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapifeedbackapikey-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/feedback/api_key

> Code samples

```bash
curl https://localhost:8443/api/feedback/api_key \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "api_key": "string"
  }'
```

`POST /api/feedback/api_key`


        Sets Ceph tracker API key.
        :param api_key: The Ceph tracker API key.
        

> Body parameter

```json
{
  "api_key": "string"
}
```

<h3 id="postapifeedbackapikey-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» api_key|body|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapifeedbackapikey-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/feedback/api_key

> Code samples

```bash
curl https://localhost:8443/api/feedback/api_key \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/feedback/api_key`


        Deletes Ceph tracker API key.
        

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapifeedbackapikey-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-rgwbucket">RgwBucket</h1>

RGW Bucket Management API

## get/api/rgw/bucket

> Code samples

```bash
curl https://localhost:8443/api/rgw/bucket \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/bucket`

<h3 id="getapirgwbucket-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|stats|query|boolean|false|none|
|daemon_name|query|string|false|none|
|uid|query|string|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapirgwbucket-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/rgw/bucket

> Code samples

```bash
curl https://localhost:8443/api/rgw/bucket \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "bucket": "string",
    "bucket_policy": "string",
    "canned_acl": "string",
    "daemon_name": "string",
    "encryption_state": "false",
    "encryption_type": "string",
    "key_id": "string",
    "lock_enabled": "false",
    "lock_mode": "string",
    "lock_retention_period_days": "string",
    "lock_retention_period_years": "string",
    "placement_target": "string",
    "replication": "false",
    "tags": "string",
    "uid": "string",
    "zonegroup": "string"
  }'
```

`POST /api/rgw/bucket`

> Body parameter

```json
{
  "bucket": "string",
  "bucket_policy": "string",
  "canned_acl": "string",
  "daemon_name": "string",
  "encryption_state": "false",
  "encryption_type": "string",
  "key_id": "string",
  "lock_enabled": "false",
  "lock_mode": "string",
  "lock_retention_period_days": "string",
  "lock_retention_period_years": "string",
  "placement_target": "string",
  "replication": "false",
  "tags": "string",
  "uid": "string",
  "zonegroup": "string"
}
```

<h3 id="postapirgwbucket-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» bucket|body|string|true|none|
|» bucket_policy|body|string|false|none|
|» canned_acl|body|string|false|none|
|» daemon_name|body|string|false|none|
|» encryption_state|body|string|false|none|
|» encryption_type|body|string|false|none|
|» key_id|body|string|false|none|
|» lock_enabled|body|string|false|none|
|» lock_mode|body|string|false|none|
|» lock_retention_period_days|body|string|false|none|
|» lock_retention_period_years|body|string|false|none|
|» placement_target|body|string|false|none|
|» replication|body|string|false|none|
|» tags|body|string|false|none|
|» uid|body|string|true|none|
|» zonegroup|body|string|false|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapirgwbucket-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/rgw/bucket/deleteEncryption

> Code samples

```bash
curl 'https://localhost:8443/api/rgw/bucket/deleteEncryption?bucket_name=string' \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/rgw/bucket/deleteEncryption`

<h3 id="deleteapirgwbucketdeleteencryption-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|bucket_name|query|string|true|none|
|daemon_name|query|string|false|none|
|owner|query|string|false|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapirgwbucketdeleteencryption-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/rgw/bucket/getEncryption

> Code samples

```bash
curl 'https://localhost:8443/api/rgw/bucket/getEncryption?bucket_name=string' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/bucket/getEncryption`

<h3 id="getapirgwbucketgetencryption-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|bucket_name|query|string|true|none|
|daemon_name|query|string|false|none|
|owner|query|string|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapirgwbucketgetencryption-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/rgw/bucket/getEncryptionConfig

> Code samples

```bash
curl https://localhost:8443/api/rgw/bucket/getEncryptionConfig \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/bucket/getEncryptionConfig`

<h3 id="getapirgwbucketgetencryptionconfig-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|daemon_name|query|string|false|none|
|owner|query|string|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapirgwbucketgetencryptionconfig-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/rgw/bucket/lifecycle

> Code samples

```bash
curl https://localhost:8443/api/rgw/bucket/lifecycle \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/bucket/lifecycle`

<h3 id="getapirgwbucketlifecycle-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|bucket_name|query|string|false|none|
|daemon_name|query|string|false|none|
|owner|query|string|false|none|
|tenant|query|string|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapirgwbucketlifecycle-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/rgw/bucket/lifecycle

> Code samples

```bash
curl https://localhost:8443/api/rgw/bucket/lifecycle \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "bucket_name": "",
    "daemon_name": "string",
    "lifecycle": "",
    "owner": "string",
    "tenant": "string"
  }'
```

`PUT /api/rgw/bucket/lifecycle`

> Body parameter

```json
{
  "bucket_name": "",
  "daemon_name": "string",
  "lifecycle": "",
  "owner": "string",
  "tenant": "string"
}
```

<h3 id="putapirgwbucketlifecycle-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» bucket_name|body|string|false|none|
|» daemon_name|body|string|false|none|
|» lifecycle|body|string|false|none|
|» owner|body|string|false|none|
|» tenant|body|string|false|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapirgwbucketlifecycle-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get the bucket notification

> Code samples

```bash
curl 'https://localhost:8443/api/rgw/bucket/notification?bucket_name=string' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/bucket/notification`

<h3 id="get-the-bucket-notification-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|bucket_name|query|string|true|none|
|daemon_name|query|string|false|none|
|owner|query|string|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="get-the-bucket-notification-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Create or update the bucket notification

> Code samples

```bash
curl https://localhost:8443/api/rgw/bucket/notification \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "bucket_name": "string",
    "daemon_name": "string",
    "notification": "",
    "owner": "string"
  }'
```

`PUT /api/rgw/bucket/notification`

> Body parameter

```json
{
  "bucket_name": "string",
  "daemon_name": "string",
  "notification": "",
  "owner": "string"
}
```

<h3 id="create-or-update-the-bucket-notification-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» bucket_name|body|string|true|none|
|» daemon_name|body|string|false|none|
|» notification|body|string|false|none|
|» owner|body|string|false|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="create-or-update-the-bucket-notification-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Delete the bucket notification

> Code samples

```bash
curl 'https://localhost:8443/api/rgw/bucket/notification?bucket_name=string&notification_id=string' \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/rgw/bucket/notification`

<h3 id="delete-the-bucket-notification-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|bucket_name|query|string|true|none|
|notification_id|query|string|true|none|
|daemon_name|query|string|false|none|
|owner|query|string|false|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="delete-the-bucket-notification-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get the bucket global rate limit

> Code samples

```bash
curl https://localhost:8443/api/rgw/bucket/ratelimit \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/bucket/ratelimit`

<h3 id="get-the-bucket-global-rate-limit-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|daemon_name|query|string|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="get-the-bucket-global-rate-limit-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/rgw/bucket/setEncryptionConfig

> Code samples

```bash
curl https://localhost:8443/api/rgw/bucket/setEncryptionConfig \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "config": "string",
    "daemon_name": "string",
    "encryption_type": "string",
    "kms_provider": "string"
  }'
```

`PUT /api/rgw/bucket/setEncryptionConfig`

> Body parameter

```json
{
  "config": "string",
  "daemon_name": "string",
  "encryption_type": "string",
  "kms_provider": "string"
}
```

<h3 id="putapirgwbucketsetencryptionconfig-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» config|body|string|false|none|
|» daemon_name|body|string|false|none|
|» encryption_type|body|string|false|none|
|» kms_provider|body|string|false|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapirgwbucketsetencryptionconfig-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/rgw/bucket/{bucket}

> Code samples

```bash
curl https://localhost:8443/api/rgw/bucket/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/bucket/{bucket}`

<h3 id="getapirgwbucketbucket-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|bucket|path|string|true|none|
|daemon_name|query|string|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapirgwbucketbucket-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/rgw/bucket/{bucket}

> Code samples

```bash
curl https://localhost:8443/api/rgw/bucket/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "bucket_id": "string",
    "bucket_policy": "string",
    "canned_acl": "string",
    "daemon_name": "string",
    "encryption_state": "false",
    "encryption_type": "string",
    "key_id": "string",
    "lifecycle": "string",
    "lock_mode": "string",
    "lock_retention_period_days": "string",
    "lock_retention_period_years": "string",
    "mfa_delete": "string",
    "mfa_token_pin": "string",
    "mfa_token_serial": "string",
    "replication": "string",
    "tags": "string",
    "uid": "string",
    "versioning_state": "string"
  }'
```

`PUT /api/rgw/bucket/{bucket}`

> Body parameter

```json
{
  "bucket_id": "string",
  "bucket_policy": "string",
  "canned_acl": "string",
  "daemon_name": "string",
  "encryption_state": "false",
  "encryption_type": "string",
  "key_id": "string",
  "lifecycle": "string",
  "lock_mode": "string",
  "lock_retention_period_days": "string",
  "lock_retention_period_years": "string",
  "mfa_delete": "string",
  "mfa_token_pin": "string",
  "mfa_token_serial": "string",
  "replication": "string",
  "tags": "string",
  "uid": "string",
  "versioning_state": "string"
}
```

<h3 id="putapirgwbucketbucket-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|bucket|path|string|true|none|
|body|body|object|false|none|
|» bucket_id|body|string|true|none|
|» bucket_policy|body|string|false|none|
|» canned_acl|body|string|false|none|
|» daemon_name|body|string|false|none|
|» encryption_state|body|string|false|none|
|» encryption_type|body|string|false|none|
|» key_id|body|string|false|none|
|» lifecycle|body|string|false|none|
|» lock_mode|body|string|false|none|
|» lock_retention_period_days|body|string|false|none|
|» lock_retention_period_years|body|string|false|none|
|» mfa_delete|body|string|false|none|
|» mfa_token_pin|body|string|false|none|
|» mfa_token_serial|body|string|false|none|
|» replication|body|string|false|none|
|» tags|body|string|false|none|
|» uid|body|string|false|none|
|» versioning_state|body|string|false|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapirgwbucketbucket-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/rgw/bucket/{bucket}

> Code samples

```bash
curl https://localhost:8443/api/rgw/bucket/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/rgw/bucket/{bucket}`

<h3 id="deleteapirgwbucketbucket-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|bucket|path|string|true|none|
|daemon_name|query|string|false|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapirgwbucketbucket-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get the bucket rate limit

> Code samples

```bash
curl https://localhost:8443/api/rgw/bucket/string/ratelimit \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/bucket/{uid}/ratelimit`

<h3 id="get-the-bucket-rate-limit-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|uid|path|string|true|none|
|daemon_name|query|string|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="get-the-bucket-rate-limit-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Update the bucket rate limit

> Code samples

```bash
curl https://localhost:8443/api/rgw/bucket/string/ratelimit \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "daemon_name": "string",
    "enabled": "string",
    "max_read_bytes": "string",
    "max_read_ops": "string",
    "max_write_bytes": "string",
    "max_write_ops": "string"
  }'
```

`PUT /api/rgw/bucket/{uid}/ratelimit`

> Body parameter

```json
{
  "daemon_name": "string",
  "enabled": "string",
  "max_read_bytes": "string",
  "max_read_ops": "string",
  "max_write_bytes": "string",
  "max_write_ops": "string"
}
```

<h3 id="update-the-bucket-rate-limit-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|uid|path|string|true|none|
|body|body|object|false|none|
|» daemon_name|body|string|false|none|
|» enabled|body|string|true|none|
|» max_read_bytes|body|string|true|none|
|» max_read_ops|body|string|true|none|
|» max_write_bytes|body|string|true|none|
|» max_write_ops|body|string|true|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="update-the-bucket-rate-limit-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-rgwdaemon">RgwDaemon</h1>

RGW Daemon Management API

## Display RGW Daemons

> Code samples

```bash
curl https://localhost:8443/api/rgw/daemon \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/daemon`

> Example responses

> 200 Response

```json
[
  {
    "http_port": 0,
    "id": "string",
    "port": 0,
    "server_hostname": "string",
    "version": "string",
    "zone_name": "string",
    "zonegroup_name": "string"
  }
]
```

<h3 id="display-rgw-daemons-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="display-rgw-daemons-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[object]|false|none|none|
|» http_port|integer|false|none|HTTP Port|
|» id|string|false|none|Daemon ID|
|» port|integer|false|none|Port|
|» server_hostname|string|false|none|none|
|» version|string|false|none|Ceph Version|
|» zone_name|string|false|none|Zone|
|» zonegroup_name|string|false|none|Zone Group|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/rgw/daemon/set_multisite_config

> Code samples

```bash
curl https://localhost:8443/api/rgw/daemon/set_multisite_config \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "daemon_name": "string",
    "realm_name": "string",
    "zone_name": "string",
    "zonegroup_name": "string"
  }'
```

`PUT /api/rgw/daemon/set_multisite_config`

> Body parameter

```json
{
  "daemon_name": "string",
  "realm_name": "string",
  "zone_name": "string",
  "zonegroup_name": "string"
}
```

<h3 id="putapirgwdaemonsetmultisiteconfig-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» daemon_name|body|string|false|none|
|» realm_name|body|string|false|none|
|» zone_name|body|string|false|none|
|» zonegroup_name|body|string|false|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapirgwdaemonsetmultisiteconfig-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/rgw/daemon/{svc_id}

> Code samples

```bash
curl https://localhost:8443/api/rgw/daemon/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/daemon/{svc_id}`

<h3 id="getapirgwdaemonsvcid-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|svc_id|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapirgwdaemonsvcid-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-rgwmirrorperfcounter">RgwMirrorPerfCounter</h1>

Rgw Mirroring Perf Counters Management API

## get/api/perf_counters/rbd-mirror/{service_id}

> Code samples

```bash
curl https://localhost:8443/api/perf_counters/rbd-mirror/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/perf_counters/rbd-mirror/{service_id}`

<h3 id="getapiperfcountersrbd-mirrorserviceid-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|service_id|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiperfcountersrbd-mirrorserviceid-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-rgwmultisite">RgwMultisite</h1>

RGW Multisite Management API

## Create or update the sync flow

> Code samples

```bash
curl https://localhost:8443/api/rgw/multisite/sync-flow \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "bucket_name": "",
    "daemon_name": "",
    "destination_zone": "string",
    "flow_id": "string",
    "flow_type": "string",
    "group_id": "string",
    "source_zone": "string",
    "zones": "string"
  }'
```

`PUT /api/rgw/multisite/sync-flow`

> Body parameter

```json
{
  "bucket_name": "",
  "daemon_name": "",
  "destination_zone": "string",
  "flow_id": "string",
  "flow_type": "string",
  "group_id": "string",
  "source_zone": "string",
  "zones": "string"
}
```

<h3 id="create-or-update-the-sync-flow-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» bucket_name|body|string|false|none|
|» daemon_name|body|string|false|none|
|» destination_zone|body|string|false|none|
|» flow_id|body|string|true|none|
|» flow_type|body|string|true|none|
|» group_id|body|string|true|none|
|» source_zone|body|string|false|none|
|» zones|body|string|false|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="create-or-update-the-sync-flow-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Remove the sync flow

> Code samples

```bash
curl https://localhost:8443/api/rgw/multisite/sync-flow/string/string/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/rgw/multisite/sync-flow/{flow_id}/{flow_type}/{group_id}`

<h3 id="remove-the-sync-flow-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|flow_id|path|string|true|none|
|flow_type|path|string|true|none|
|group_id|path|string|true|none|
|source_zone|query|string|false|none|
|destination_zone|query|string|false|none|
|zones|query|string|false|none|
|bucket_name|query|string|false|none|
|daemon_name|query|string|false|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="remove-the-sync-flow-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Create or update the sync pipe

> Code samples

```bash
curl https://localhost:8443/api/rgw/multisite/sync-pipe \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "bucket_name": "",
    "daemon_name": "",
    "destination_bucket": "",
    "destination_zones": "string",
    "group_id": "string",
    "mode": "",
    "pipe_id": "string",
    "source_bucket": "",
    "source_zones": "string",
    "user": ""
  }'
```

`PUT /api/rgw/multisite/sync-pipe`

> Body parameter

```json
{
  "bucket_name": "",
  "daemon_name": "",
  "destination_bucket": "",
  "destination_zones": "string",
  "group_id": "string",
  "mode": "",
  "pipe_id": "string",
  "source_bucket": "",
  "source_zones": "string",
  "user": ""
}
```

<h3 id="create-or-update-the-sync-pipe-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» bucket_name|body|string|false|none|
|» daemon_name|body|string|false|none|
|» destination_bucket|body|string|false|none|
|» destination_zones|body|string|true|none|
|» group_id|body|string|true|none|
|» mode|body|string|false|none|
|» pipe_id|body|string|true|none|
|» source_bucket|body|string|false|none|
|» source_zones|body|string|true|none|
|» user|body|string|false|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="create-or-update-the-sync-pipe-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Remove the sync pipe

> Code samples

```bash
curl https://localhost:8443/api/rgw/multisite/sync-pipe/string/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/rgw/multisite/sync-pipe/{group_id}/{pipe_id}`

<h3 id="remove-the-sync-pipe-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|group_id|path|string|true|none|
|pipe_id|path|string|true|none|
|source_zones|query|string|false|none|
|destination_zones|query|string|false|none|
|bucket_name|query|string|false|none|
|daemon_name|query|string|false|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="remove-the-sync-pipe-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get the sync policy

> Code samples

```bash
curl https://localhost:8443/api/rgw/multisite/sync-policy \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/multisite/sync-policy`

<h3 id="get-the-sync-policy-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|bucket_name|query|string|false|none|
|zonegroup_name|query|string|false|none|
|all_policy|query|string|false|none|
|daemon_name|query|string|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="get-the-sync-policy-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Update the sync policy group

> Code samples

```bash
curl https://localhost:8443/api/rgw/multisite/sync-policy-group \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "bucket_name": "",
    "daemon_name": "",
    "group_id": "string",
    "status": "string"
  }'
```

`PUT /api/rgw/multisite/sync-policy-group`

> Body parameter

```json
{
  "bucket_name": "",
  "daemon_name": "",
  "group_id": "string",
  "status": "string"
}
```

<h3 id="update-the-sync-policy-group-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» bucket_name|body|string|false|none|
|» daemon_name|body|string|false|none|
|» group_id|body|string|true|none|
|» status|body|string|true|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="update-the-sync-policy-group-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Create the sync policy group

> Code samples

```bash
curl https://localhost:8443/api/rgw/multisite/sync-policy-group \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "bucket_name": "",
    "daemon_name": "",
    "group_id": "string",
    "status": "string"
  }'
```

`POST /api/rgw/multisite/sync-policy-group`

> Body parameter

```json
{
  "bucket_name": "",
  "daemon_name": "",
  "group_id": "string",
  "status": "string"
}
```

<h3 id="create-the-sync-policy-group-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» bucket_name|body|string|false|none|
|» daemon_name|body|string|false|none|
|» group_id|body|string|true|none|
|» status|body|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="create-the-sync-policy-group-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get the sync policy group

> Code samples

```bash
curl https://localhost:8443/api/rgw/multisite/sync-policy-group/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/multisite/sync-policy-group/{group_id}`

<h3 id="get-the-sync-policy-group-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|group_id|path|string|true|none|
|bucket_name|query|string|false|none|
|daemon_name|query|string|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="get-the-sync-policy-group-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Remove the sync policy group

> Code samples

```bash
curl https://localhost:8443/api/rgw/multisite/sync-policy-group/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/rgw/multisite/sync-policy-group/{group_id}`

<h3 id="remove-the-sync-policy-group-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|group_id|path|string|true|none|
|bucket_name|query|string|false|none|
|daemon_name|query|string|false|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="remove-the-sync-policy-group-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get the sync status

> Code samples

```bash
curl https://localhost:8443/api/rgw/multisite/sync_status \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/multisite/sync_status`

<h3 id="get-the-sync-status-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|daemon_name|query|string|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="get-the-sync-status-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-rgwperfcounter">RgwPerfCounter</h1>

Rgw Perf Counters Management API

## get/api/perf_counters/rgw/{service_id}

> Code samples

```bash
curl https://localhost:8443/api/perf_counters/rgw/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/perf_counters/rgw/{service_id}`

<h3 id="getapiperfcountersrgwserviceid-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|service_id|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiperfcountersrgwserviceid-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-rgwrealm">RgwRealm</h1>

*No description available*

## get/api/rgw/realm

> Code samples

```bash
curl https://localhost:8443/api/rgw/realm \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/realm`

<h3 id="getapirgwrealm-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|replicable|query|string|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapirgwrealm-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/rgw/realm

> Code samples

```bash
curl https://localhost:8443/api/rgw/realm \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "default": "string",
    "realm_name": "string"
  }'
```

`POST /api/rgw/realm`

> Body parameter

```json
{
  "default": "string",
  "realm_name": "string"
}
```

<h3 id="postapirgwrealm-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» default|body|string|true|none|
|» realm_name|body|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapirgwrealm-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/rgw/realm/get_all_realms_info

> Code samples

```bash
curl https://localhost:8443/api/rgw/realm/get_all_realms_info \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/realm/get_all_realms_info`

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapirgwrealmgetallrealmsinfo-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/rgw/realm/get_realm_tokens

> Code samples

```bash
curl https://localhost:8443/api/rgw/realm/get_realm_tokens \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/realm/get_realm_tokens`

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapirgwrealmgetrealmtokens-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/rgw/realm/import_realm_token

> Code samples

```bash
curl https://localhost:8443/api/rgw/realm/import_realm_token \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "placement_spec": "string",
    "port": "string",
    "realm_token": "string",
    "tier_type": "string",
    "zone_name": "string"
  }'
```

`POST /api/rgw/realm/import_realm_token`

> Body parameter

```json
{
  "placement_spec": "string",
  "port": "string",
  "realm_token": "string",
  "tier_type": "string",
  "zone_name": "string"
}
```

<h3 id="postapirgwrealmimportrealmtoken-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» placement_spec|body|string|false|none|
|» port|body|string|true|none|
|» realm_token|body|string|true|none|
|» tier_type|body|string|false|none|
|» zone_name|body|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapirgwrealmimportrealmtoken-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/rgw/realm/{realm_name}

> Code samples

```bash
curl https://localhost:8443/api/rgw/realm/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/realm/{realm_name}`

<h3 id="getapirgwrealmrealmname-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|realm_name|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapirgwrealmrealmname-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/rgw/realm/{realm_name}

> Code samples

```bash
curl https://localhost:8443/api/rgw/realm/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "default": "",
    "new_realm_name": "string"
  }'
```

`PUT /api/rgw/realm/{realm_name}`

> Body parameter

```json
{
  "default": "",
  "new_realm_name": "string"
}
```

<h3 id="putapirgwrealmrealmname-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|realm_name|path|string|true|none|
|body|body|object|false|none|
|» default|body|string|false|none|
|» new_realm_name|body|string|true|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapirgwrealmrealmname-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/rgw/realm/{realm_name}

> Code samples

```bash
curl https://localhost:8443/api/rgw/realm/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/rgw/realm/{realm_name}`

<h3 id="deleteapirgwrealmrealmname-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|realm_name|path|string|true|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapirgwrealmrealmname-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-rgwrolepolicy">RgwRolePolicy</h1>

RGW Role Policy API

## List RGW role policies

> Code samples

```bash
curl https://localhost:8443/api/rgw/accounts/string/roles/string/policy \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/accounts/{account_id}/roles/{role_name}/policy`


        List all permission policy names attached to the specified role.
        

<h3 id="list-rgw-role-policies-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|role_name|path|string|true|Role name|
|account_id|path|string|true|Account id|

> Example responses

> 200 Response

```json
{}
```

<h3 id="list-rgw-role-policies-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Attach RGW role policy

> Code samples

```bash
curl https://localhost:8443/api/rgw/accounts/string/roles/string/policy \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "policy_doc": "string",
    "policy_name": "string"
  }'
```

`POST /api/rgw/accounts/{account_id}/roles/{role_name}/policy`


        Attach a permission policy document to the specified role.
        

> Body parameter

```json
{
  "policy_doc": "string",
  "policy_name": "string"
}
```

<h3 id="attach-rgw-role-policy-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|role_name|path|string|true|Role name|
|account_id|path|string|true|Account id|
|body|body|object|false|none|
|» policy_doc|body|string|true|Policy document JSON|
|» policy_name|body|string|true|Policy name|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="attach-rgw-role-policy-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get RGW role policy document

> Code samples

```bash
curl https://localhost:8443/api/rgw/accounts/string/roles/string/policy/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/accounts/{account_id}/roles/{role_name}/policy/{policy_name}`


        Get policy document for the specified role policy.
        

<h3 id="get-rgw-role-policy-document-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|role_name|path|string|true|Role name|
|policy_name|path|string|true|Policy name|
|account_id|path|string|true|Account id|

> Example responses

> 200 Response

```json
{}
```

<h3 id="get-rgw-role-policy-document-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Delete RGW role policy

> Code samples

```bash
curl https://localhost:8443/api/rgw/accounts/string/roles/string/policy/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/rgw/accounts/{account_id}/roles/{role_name}/policy/{policy_name}`


        Delete/Detach a permission policy from the specified role.
        

<h3 id="delete-rgw-role-policy-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|role_name|path|string|true|Role name|
|policy_name|path|string|true|Policy name|
|account_id|path|string|true|Account id|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="delete-rgw-role-policy-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-rgwsite">RgwSite</h1>

RGW Site Management API

## get/api/rgw/site

> Code samples

```bash
curl https://localhost:8443/api/rgw/site \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/site`

<h3 id="getapirgwsite-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|query|query|string|false|none|
|daemon_name|query|string|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapirgwsite-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-rgwuser">RgwUser</h1>

RGW User Management API

## Display RGW Users

> Code samples

```bash
curl https://localhost:8443/api/rgw/user \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/user`

<h3 id="display-rgw-users-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|daemon_name|query|string|false|none|
|detailed|query|boolean|false|If true, returns complete user details for each user. If false, returns only the list of usernames.|

> Example responses

> 200 Response

```json
{
  "list_of_users": [
    "string"
  ]
}
```

<h3 id="display-rgw-users-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="display-rgw-users-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|list_of_users|[string]|true|none|list of rgw users|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/rgw/user

> Code samples

```bash
curl https://localhost:8443/api/rgw/user \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "access_key": "string",
    "account_id": 0,
    "account_policies": 0,
    "account_root_user": false,
    "daemon_name": "string",
    "display_name": "string",
    "email": "string",
    "generate_key": "string",
    "max_buckets": "string",
    "secret_key": "string",
    "suspended": "string",
    "system": "string",
    "uid": "string"
  }'
```

`POST /api/rgw/user`

Create a new RGW user.

> Body parameter

```json
{
  "access_key": "string",
  "account_id": 0,
  "account_policies": 0,
  "account_root_user": false,
  "daemon_name": "string",
  "display_name": "string",
  "email": "string",
  "generate_key": "string",
  "max_buckets": "string",
  "secret_key": "string",
  "suspended": "string",
  "system": "string",
  "uid": "string"
}
```

<h3 id="postapirgwuser-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» access_key|body|string|false|none|
|» account_id|body|integer|false|none|
|» account_policies|body|integer|false|none|
|» account_root_user|body|integer|false|none|
|» daemon_name|body|string|false|none|
|» display_name|body|string|true|none|
|» email|body|string|false|none|
|» generate_key|body|string|false|none|
|» max_buckets|body|string|false|none|
|» secret_key|body|string|false|none|
|» suspended|body|string|false|none|
|» system|body|string|false|none|
|» uid|body|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapirgwuser-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/rgw/user/get_emails

> Code samples

```bash
curl https://localhost:8443/api/rgw/user/get_emails \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/user/get_emails`

<h3 id="getapirgwusergetemails-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|daemon_name|query|string|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapirgwusergetemails-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get the user global rate limit

> Code samples

```bash
curl https://localhost:8443/api/rgw/user/ratelimit \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/user/ratelimit`

<h3 id="get-the-user-global-rate-limit-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|daemon_name|query|string|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="get-the-user-global-rate-limit-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/rgw/user/{uid}

> Code samples

```bash
curl https://localhost:8443/api/rgw/user/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/user/{uid}`

<h3 id="getapirgwuseruid-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|uid|path|string|true|none|
|daemon_name|query|string|false|none|
|stats|query|boolean|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapirgwuseruid-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/rgw/user/{uid}

> Code samples

```bash
curl https://localhost:8443/api/rgw/user/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "account_id": 0,
    "account_policies": 0,
    "account_root_user": false,
    "daemon_name": "string",
    "display_name": "string",
    "email": "string",
    "max_buckets": "string",
    "suspended": "string",
    "system": "string"
  }'
```

`PUT /api/rgw/user/{uid}`

Update an existing RGW user.

> Body parameter

```json
{
  "account_id": 0,
  "account_policies": 0,
  "account_root_user": false,
  "daemon_name": "string",
  "display_name": "string",
  "email": "string",
  "max_buckets": "string",
  "suspended": "string",
  "system": "string"
}
```

<h3 id="putapirgwuseruid-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|uid|path|string|true|none|
|body|body|object|false|none|
|» account_id|body|integer|false|none|
|» account_policies|body|integer|false|none|
|» account_root_user|body|integer|false|none|
|» daemon_name|body|string|false|none|
|» display_name|body|string|false|none|
|» email|body|string|false|none|
|» max_buckets|body|string|false|none|
|» suspended|body|string|false|none|
|» system|body|string|false|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapirgwuseruid-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/rgw/user/{uid}

> Code samples

```bash
curl https://localhost:8443/api/rgw/user/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/rgw/user/{uid}`

<h3 id="deleteapirgwuseruid-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|uid|path|string|true|none|
|daemon_name|query|string|false|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapirgwuseruid-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/rgw/user/{uid}/capability

> Code samples

```bash
curl https://localhost:8443/api/rgw/user/string/capability \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "daemon_name": "string",
    "perm": "string",
    "type": "string"
  }'
```

`POST /api/rgw/user/{uid}/capability`

> Body parameter

```json
{
  "daemon_name": "string",
  "perm": "string",
  "type": "string"
}
```

<h3 id="postapirgwuseruidcapability-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|uid|path|string|true|none|
|body|body|object|false|none|
|» daemon_name|body|string|false|none|
|» perm|body|string|true|none|
|» type|body|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapirgwuseruidcapability-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/rgw/user/{uid}/capability

> Code samples

```bash
curl 'https://localhost:8443/api/rgw/user/string/capability?type=string&perm=string' \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/rgw/user/{uid}/capability`

<h3 id="deleteapirgwuseruidcapability-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|uid|path|string|true|none|
|type|query|string|true|none|
|perm|query|string|true|none|
|daemon_name|query|string|false|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapirgwuseruidcapability-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/rgw/user/{uid}/key

> Code samples

```bash
curl https://localhost:8443/api/rgw/user/string/key \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "access_key": "string",
    "daemon_name": "string",
    "generate_key": "true",
    "key_type": "s3",
    "secret_key": "string",
    "subuser": "string"
  }'
```

`POST /api/rgw/user/{uid}/key`

> Body parameter

```json
{
  "access_key": "string",
  "daemon_name": "string",
  "generate_key": "true",
  "key_type": "s3",
  "secret_key": "string",
  "subuser": "string"
}
```

<h3 id="postapirgwuseruidkey-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|uid|path|string|true|none|
|body|body|object|false|none|
|» access_key|body|string|false|none|
|» daemon_name|body|string|false|none|
|» generate_key|body|string|false|none|
|» key_type|body|string|false|none|
|» secret_key|body|string|false|none|
|» subuser|body|string|false|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapirgwuseruidkey-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/rgw/user/{uid}/key

> Code samples

```bash
curl https://localhost:8443/api/rgw/user/string/key \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/rgw/user/{uid}/key`

<h3 id="deleteapirgwuseruidkey-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|uid|path|string|true|none|
|key_type|query|string|false|none|
|subuser|query|string|false|none|
|access_key|query|string|false|none|
|daemon_name|query|string|false|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapirgwuseruidkey-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/rgw/user/{uid}/quota

> Code samples

```bash
curl https://localhost:8443/api/rgw/user/string/quota \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/user/{uid}/quota`

<h3 id="getapirgwuseruidquota-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|uid|path|string|true|none|
|daemon_name|query|string|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapirgwuseruidquota-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/rgw/user/{uid}/quota

> Code samples

```bash
curl https://localhost:8443/api/rgw/user/string/quota \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "daemon_name": "string",
    "enabled": "string",
    "max_objects": "string",
    "max_size_kb": 0,
    "quota_type": "string"
  }'
```

`PUT /api/rgw/user/{uid}/quota`

> Body parameter

```json
{
  "daemon_name": "string",
  "enabled": "string",
  "max_objects": "string",
  "max_size_kb": 0,
  "quota_type": "string"
}
```

<h3 id="putapirgwuseruidquota-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|uid|path|string|true|none|
|body|body|object|false|none|
|» daemon_name|body|string|false|none|
|» enabled|body|string|true|none|
|» max_objects|body|string|true|none|
|» max_size_kb|body|integer|true|none|
|» quota_type|body|string|true|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapirgwuseruidquota-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get the user rate limit

> Code samples

```bash
curl https://localhost:8443/api/rgw/user/string/ratelimit \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/user/{uid}/ratelimit`

<h3 id="get-the-user-rate-limit-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|uid|path|string|true|none|
|daemon_name|query|string|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="get-the-user-rate-limit-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Update the user rate limit

> Code samples

```bash
curl https://localhost:8443/api/rgw/user/string/ratelimit \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "daemon_name": "string",
    "enabled": false,
    "max_read_bytes": 0,
    "max_read_ops": 0,
    "max_write_bytes": 0,
    "max_write_ops": 0
  }'
```

`PUT /api/rgw/user/{uid}/ratelimit`

> Body parameter

```json
{
  "daemon_name": "string",
  "enabled": false,
  "max_read_bytes": 0,
  "max_read_ops": 0,
  "max_write_bytes": 0,
  "max_write_ops": 0
}
```

<h3 id="update-the-user-rate-limit-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|uid|path|string|true|none|
|body|body|object|false|none|
|» daemon_name|body|string|false|none|
|» enabled|body|boolean|false|none|
|» max_read_bytes|body|integer|false|none|
|» max_read_ops|body|integer|false|none|
|» max_write_bytes|body|integer|false|none|
|» max_write_ops|body|integer|false|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="update-the-user-rate-limit-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/rgw/user/{uid}/subuser

> Code samples

```bash
curl https://localhost:8443/api/rgw/user/string/subuser \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "access": "string",
    "access_key": "string",
    "daemon_name": "string",
    "generate_secret": "true",
    "key_type": "s3",
    "secret_key": "string",
    "subuser": "string"
  }'
```

`POST /api/rgw/user/{uid}/subuser`

> Body parameter

```json
{
  "access": "string",
  "access_key": "string",
  "daemon_name": "string",
  "generate_secret": "true",
  "key_type": "s3",
  "secret_key": "string",
  "subuser": "string"
}
```

<h3 id="postapirgwuseruidsubuser-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|uid|path|string|true|none|
|body|body|object|false|none|
|» access|body|string|true|none|
|» access_key|body|string|false|none|
|» daemon_name|body|string|false|none|
|» generate_secret|body|string|false|none|
|» key_type|body|string|false|none|
|» secret_key|body|string|false|none|
|» subuser|body|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapirgwuseruidsubuser-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/rgw/user/{uid}/subuser/{subuser}

> Code samples

```bash
curl https://localhost:8443/api/rgw/user/string/subuser/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/rgw/user/{uid}/subuser/{subuser}`


        :param purge_keys: Set to False to do not purge the keys.
                           Note, this only works for s3 subusers.
        

<h3 id="deleteapirgwuseruidsubusersubuser-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|uid|path|string|true|none|
|subuser|path|string|true|none|
|purge_keys|query|string|false|none|
|daemon_name|query|string|false|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapirgwuseruidsubusersubuser-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-rgwuseraccounts">RgwUserAccounts</h1>

RGW User Accounts API

## get/api/rgw/accounts

> Code samples

```bash
curl https://localhost:8443/api/rgw/accounts \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/accounts`


        List all account ids or all detailed account info based on the 'detailed' query parameter.

        - If detailed=True, returns detailed account info.
        - If detailed=False, returns only account ids.
        

<h3 id="getapirgwaccounts-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|daemon_name|query|string|false|none|
|detailed|query|boolean|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapirgwaccounts-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Update RGW account info

> Code samples

```bash
curl https://localhost:8443/api/rgw/accounts \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "account_name": "string",
    "daemon_name": "string",
    "email": "string",
    "max_access_keys": 0,
    "max_buckets": 0,
    "max_group": 0,
    "max_roles": 0,
    "max_users": 0,
    "tenant": "string"
  }'
```

`POST /api/rgw/accounts`


        Create an account

        :param account_name: Account name
        :return: Returns account resource.
        :rtype: Dict[str, Any]
        

> Body parameter

```json
{
  "account_name": "string",
  "daemon_name": "string",
  "email": "string",
  "max_access_keys": 0,
  "max_buckets": 0,
  "max_group": 0,
  "max_roles": 0,
  "max_users": 0,
  "tenant": "string"
}
```

<h3 id="update-rgw-account-info-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» account_name|body|string|true|Account name|
|» daemon_name|body|string|false|Name of the daemon|
|» email|body|string|false|Email|
|» max_access_keys|body|integer|false|Max access keys|
|» max_buckets|body|integer|false|Max buckets|
|» max_group|body|integer|false|Max groups|
|» max_roles|body|integer|false|Max roles|
|» max_users|body|integer|false|Max users|
|» tenant|body|string|false|Tenant|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="update-rgw-account-info-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Check if account name exists

> Code samples

```bash
curl 'https://localhost:8443/api/rgw/accounts/exists?account_name=string' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/accounts/exists`


        Check if an account with the given name exists
        Returns True if account exists, False otherwise
        

<h3 id="check-if-account-name-exists-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|account_name|query|string|true|Account name|
|daemon_name|query|string|false|Name of the daemon|

> Example responses

> 200 Response

```json
{}
```

<h3 id="check-if-account-name-exists-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get RGW Account by id

> Code samples

```bash
curl https://localhost:8443/api/rgw/accounts/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/accounts/{account_id}`


        Get an account by account id
        

<h3 id="get-rgw-account-by-id-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|account_id|path|string|true|Account id|
|daemon_name|query|string|false|Name of the daemon|

> Example responses

> 200 Response

```json
{}
```

<h3 id="get-rgw-account-by-id-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Update RGW account info

> Code samples

```bash
curl https://localhost:8443/api/rgw/accounts/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "account_name": "string",
    "daemon_name": "string",
    "email": "string",
    "max_access_keys": 0,
    "max_buckets": 0,
    "max_group": 0,
    "max_roles": 0,
    "max_users": 0,
    "tenant": "string"
  }'
```

`PUT /api/rgw/accounts/{account_id}`


        Modifies an account

        :param account_id: Account identifier
        :return: Returns modified account resource.
        :rtype: Dict[str, Any]
        

> Body parameter

```json
{
  "account_name": "string",
  "daemon_name": "string",
  "email": "string",
  "max_access_keys": 0,
  "max_buckets": 0,
  "max_group": 0,
  "max_roles": 0,
  "max_users": 0,
  "tenant": "string"
}
```

<h3 id="update-rgw-account-info-1-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|account_id|path|string|true|Account id|
|body|body|object|false|none|
|» account_name|body|string|true|Account name|
|» daemon_name|body|string|false|Name of the daemon|
|» email|body|string|false|Email|
|» max_access_keys|body|integer|false|Max access keys|
|» max_buckets|body|integer|false|Max buckets|
|» max_group|body|integer|false|Max groups|
|» max_roles|body|integer|false|Max roles|
|» max_users|body|integer|false|Max users|
|» tenant|body|string|false|Tenant|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="update-rgw-account-info-1-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Delete RGW Account

> Code samples

```bash
curl https://localhost:8443/api/rgw/accounts/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/rgw/accounts/{account_id}`


        Removes an account

        :param account_id: account identifier
        :return: None.
        

<h3 id="delete-rgw-account-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|account_id|path|string|true|Account id|
|daemon_name|query|string|false|Name of the daemon|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="delete-rgw-account-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Set RGW Account/Bucket quota

> Code samples

```bash
curl https://localhost:8443/api/rgw/accounts/string/quota \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "enabled": "string",
    "max_objects": "string",
    "max_size": "string",
    "quota_type": "string"
  }'
```

`PUT /api/rgw/accounts/{account_id}/quota`


        Modifies quota

        :param account_id: Account identifier
        :param quota_type: 'account' or 'bucket'
        :return: Returns modified quota.
        :rtype: Dict[str, Any]
        

> Body parameter

```json
{
  "enabled": "string",
  "max_objects": "string",
  "max_size": "string",
  "quota_type": "string"
}
```

<h3 id="set-rgw-accountbucket-quota-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|account_id|path|string|true|Account id|
|body|body|object|false|none|
|» enabled|body|string|true|none|
|» max_objects|body|string|true|Max objects|
|» max_size|body|string|true|Max size|
|» quota_type|body|string|true|Quota type|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="set-rgw-accountbucket-quota-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Enable/Disable RGW Account/Bucket quota

> Code samples

```bash
curl https://localhost:8443/api/rgw/accounts/string/quota/status \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "quota_status": "string",
    "quota_type": "string"
  }'
```

`PUT /api/rgw/accounts/{account_id}/quota/status`


        Enable/Disable quota

        :param account_id: Account identifier
        :param quota_type: 'account' or 'bucket'
        :param quota_status: 'enable' or 'disable'
        :return: Returns modified quota.
        :rtype: Dict[str, Any]
        

> Body parameter

```json
{
  "quota_status": "string",
  "quota_type": "string"
}
```

<h3 id="enabledisable-rgw-accountbucket-quota-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|account_id|path|string|true|Account id|
|body|body|object|false|none|
|» quota_status|body|string|true|Quota status|
|» quota_type|body|string|true|Quota type|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="enabledisable-rgw-accountbucket-quota-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-rgwzone">RgwZone</h1>

*No description available*

## get/api/rgw/zone

> Code samples

```bash
curl https://localhost:8443/api/rgw/zone \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/zone`

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapirgwzone-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/rgw/zone

> Code samples

```bash
curl https://localhost:8443/api/rgw/zone \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "access_key": "string",
    "default": false,
    "master": false,
    "realm_name": "string",
    "secret_key": "string",
    "sync_from": "",
    "sync_from_all": "",
    "tier_type": "",
    "zone_endpoints": "string",
    "zone_name": "string",
    "zonegroup_name": "string"
  }'
```

`POST /api/rgw/zone`

> Body parameter

```json
{
  "access_key": "string",
  "default": false,
  "master": false,
  "realm_name": "string",
  "secret_key": "string",
  "sync_from": "",
  "sync_from_all": "",
  "tier_type": "",
  "zone_endpoints": "string",
  "zone_name": "string",
  "zonegroup_name": "string"
}
```

<h3 id="postapirgwzone-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» access_key|body|string|false|none|
|» default|body|boolean|false|none|
|» master|body|boolean|false|none|
|» realm_name|body|string|false|none|
|» secret_key|body|string|false|none|
|» sync_from|body|string|false|none|
|» sync_from_all|body|string|false|none|
|» tier_type|body|string|false|none|
|» zone_endpoints|body|string|false|none|
|» zone_name|body|string|true|none|
|» zonegroup_name|body|string|false|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapirgwzone-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/rgw/zone/create_system_user

> Code samples

```bash
curl https://localhost:8443/api/rgw/zone/create_system_user \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "userName": "string",
    "zoneName": "string"
  }'
```

`PUT /api/rgw/zone/create_system_user`

> Body parameter

```json
{
  "userName": "string",
  "zoneName": "string"
}
```

<h3 id="putapirgwzonecreatesystemuser-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» userName|body|string|true|none|
|» zoneName|body|string|true|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapirgwzonecreatesystemuser-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/rgw/zone/get_all_zones_info

> Code samples

```bash
curl https://localhost:8443/api/rgw/zone/get_all_zones_info \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/zone/get_all_zones_info`

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapirgwzonegetallzonesinfo-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/rgw/zone/get_pool_names

> Code samples

```bash
curl https://localhost:8443/api/rgw/zone/get_pool_names \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/zone/get_pool_names`

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapirgwzonegetpoolnames-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/rgw/zone/get_user_list

> Code samples

```bash
curl https://localhost:8443/api/rgw/zone/get_user_list \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/zone/get_user_list`

<h3 id="getapirgwzonegetuserlist-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|zoneName|query|string|false|none|
|realmName|query|string|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapirgwzonegetuserlist-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/rgw/zone/storage-class

> Code samples

```bash
curl https://localhost:8443/api/rgw/zone/storage-class \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "compression": "",
    "data_pool": "string",
    "placement_target": "string",
    "storage_class": "string",
    "zone_name": "string",
    "zonegroup_name": ""
  }'
```

`PUT /api/rgw/zone/storage-class`

> Body parameter

```json
{
  "compression": "",
  "data_pool": "string",
  "placement_target": "string",
  "storage_class": "string",
  "zone_name": "string",
  "zonegroup_name": ""
}
```

<h3 id="putapirgwzonestorage-class-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» compression|body|string|false|none|
|» data_pool|body|string|true|none|
|» placement_target|body|string|true|none|
|» storage_class|body|string|true|none|
|» zone_name|body|string|true|none|
|» zonegroup_name|body|string|false|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapirgwzonestorage-class-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/rgw/zone/storage-class

> Code samples

```bash
curl https://localhost:8443/api/rgw/zone/storage-class \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "compression": "",
    "data_pool": "string",
    "placement_target": "string",
    "storage_class": "string",
    "zone_name": "string",
    "zonegroup_name": ""
  }'
```

`POST /api/rgw/zone/storage-class`

> Body parameter

```json
{
  "compression": "",
  "data_pool": "string",
  "placement_target": "string",
  "storage_class": "string",
  "zone_name": "string",
  "zonegroup_name": ""
}
```

<h3 id="postapirgwzonestorage-class-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» compression|body|string|false|none|
|» data_pool|body|string|true|none|
|» placement_target|body|string|true|none|
|» storage_class|body|string|true|none|
|» zone_name|body|string|true|none|
|» zonegroup_name|body|string|false|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapirgwzonestorage-class-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/rgw/zone/{zone_name}

> Code samples

```bash
curl https://localhost:8443/api/rgw/zone/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/zone/{zone_name}`

<h3 id="getapirgwzonezonename-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|zone_name|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapirgwzonezonename-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/rgw/zone/{zone_name}

> Code samples

```bash
curl https://localhost:8443/api/rgw/zone/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "access_key": "",
    "compression": "",
    "data_extra_pool": "",
    "data_pool": "",
    "data_pool_class": "",
    "default": "",
    "index_pool": "",
    "master": "",
    "new_zone_name": "string",
    "placement_target": "",
    "realm_name": "string",
    "secret_key": "",
    "storage_class": "",
    "sync_from": "",
    "sync_from_all": "",
    "sync_from_rm": "",
    "tier_type": "",
    "zone_endpoints": "",
    "zonegroup_name": "string"
  }'
```

`PUT /api/rgw/zone/{zone_name}`

> Body parameter

```json
{
  "access_key": "",
  "compression": "",
  "data_extra_pool": "",
  "data_pool": "",
  "data_pool_class": "",
  "default": "",
  "index_pool": "",
  "master": "",
  "new_zone_name": "string",
  "placement_target": "",
  "realm_name": "string",
  "secret_key": "",
  "storage_class": "",
  "sync_from": "",
  "sync_from_all": "",
  "sync_from_rm": "",
  "tier_type": "",
  "zone_endpoints": "",
  "zonegroup_name": "string"
}
```

<h3 id="putapirgwzonezonename-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|zone_name|path|string|true|none|
|body|body|object|false|none|
|» access_key|body|string|false|none|
|» compression|body|string|false|none|
|» data_extra_pool|body|string|false|none|
|» data_pool|body|string|false|none|
|» data_pool_class|body|string|false|none|
|» default|body|string|false|none|
|» index_pool|body|string|false|none|
|» master|body|string|false|none|
|» new_zone_name|body|string|true|none|
|» placement_target|body|string|false|none|
|» realm_name|body|string|false|none|
|» secret_key|body|string|false|none|
|» storage_class|body|string|false|none|
|» sync_from|body|string|false|none|
|» sync_from_all|body|string|false|none|
|» sync_from_rm|body|string|false|none|
|» tier_type|body|string|false|none|
|» zone_endpoints|body|string|false|none|
|» zonegroup_name|body|string|true|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapirgwzonezonename-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/rgw/zone/{zone_name}

> Code samples

```bash
curl 'https://localhost:8443/api/rgw/zone/string?delete_pools=string' \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/rgw/zone/{zone_name}`

<h3 id="deleteapirgwzonezonename-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|zone_name|path|string|true|none|
|delete_pools|query|string|true|none|
|pools|query|string|false|none|
|zonegroup_name|query|string|false|none|
|realm_name|query|string|false|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapirgwzonezonename-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-rgwzonegroup">RgwZonegroup</h1>

*No description available*

## get/api/rgw/zonegroup

> Code samples

```bash
curl https://localhost:8443/api/rgw/zonegroup \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/zonegroup`

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapirgwzonegroup-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/rgw/zonegroup

> Code samples

```bash
curl https://localhost:8443/api/rgw/zonegroup \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "default": "string",
    "master": "string",
    "realm_name": "string",
    "zonegroup_endpoints": "string",
    "zonegroup_name": "string"
  }'
```

`POST /api/rgw/zonegroup`

> Body parameter

```json
{
  "default": "string",
  "master": "string",
  "realm_name": "string",
  "zonegroup_endpoints": "string",
  "zonegroup_name": "string"
}
```

<h3 id="postapirgwzonegroup-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» default|body|string|false|none|
|» master|body|string|false|none|
|» realm_name|body|string|true|none|
|» zonegroup_endpoints|body|string|false|none|
|» zonegroup_name|body|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapirgwzonegroup-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/rgw/zonegroup/get_all_zonegroups_info

> Code samples

```bash
curl https://localhost:8443/api/rgw/zonegroup/get_all_zonegroups_info \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/zonegroup/get_all_zonegroups_info`

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapirgwzonegroupgetallzonegroupsinfo-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/rgw/zonegroup/get_placement_target_by_placement_id/{placement_id}

> Code samples

```bash
curl https://localhost:8443/api/rgw/zonegroup/get_placement_target_by_placement_id/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/zonegroup/get_placement_target_by_placement_id/{placement_id}`

<h3 id="getapirgwzonegroupgetplacementtargetbyplacementidplacementid-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|placement_id|path|string|true|none|
|zonegroup_name|query|string|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapirgwzonegroupgetplacementtargetbyplacementidplacementid-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/rgw/zonegroup/storage-class

> Code samples

```bash
curl https://localhost:8443/api/rgw/zonegroup/storage-class \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "placement_targets": [],
    "realm_name": "string",
    "zone_group": "string"
  }'
```

`PUT /api/rgw/zonegroup/storage-class`

> Body parameter

```json
{
  "placement_targets": [],
  "realm_name": "string",
  "zone_group": "string"
}
```

<h3 id="putapirgwzonegroupstorage-class-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» placement_targets|body|string|false|none|
|» realm_name|body|string|false|none|
|» zone_group|body|string|true|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapirgwzonegroupstorage-class-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/rgw/zonegroup/storage-class

> Code samples

```bash
curl https://localhost:8443/api/rgw/zonegroup/storage-class \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "placement_targets": [],
    "realm_name": "string",
    "zone_group": "string"
  }'
```

`POST /api/rgw/zonegroup/storage-class`

> Body parameter

```json
{
  "placement_targets": [],
  "realm_name": "string",
  "zone_group": "string"
}
```

<h3 id="postapirgwzonegroupstorage-class-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» placement_targets|body|string|false|none|
|» realm_name|body|string|false|none|
|» zone_group|body|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapirgwzonegroupstorage-class-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/rgw/zonegroup/storage-class/{placement_id}/{storage_class}

> Code samples

```bash
curl https://localhost:8443/api/rgw/zonegroup/storage-class/string/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/rgw/zonegroup/storage-class/{placement_id}/{storage_class}`

<h3 id="deleteapirgwzonegroupstorage-classplacementidstorageclass-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|placement_id|path|string|true|none|
|storage_class|path|string|true|none|
|zone_name|query|string|false|none|
|zonegroup_name|query|string|false|none|
|realm_name|query|string|false|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapirgwzonegroupstorage-classplacementidstorageclass-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/rgw/zonegroup/{zonegroup_name}

> Code samples

```bash
curl https://localhost:8443/api/rgw/zonegroup/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/rgw/zonegroup/{zonegroup_name}`

<h3 id="getapirgwzonegroupzonegroupname-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|zonegroup_name|path|string|true|none|
|realm_name|query|string|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapirgwzonegroupzonegroupname-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/rgw/zonegroup/{zonegroup_name}

> Code samples

```bash
curl https://localhost:8443/api/rgw/zonegroup/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "add_zones": [],
    "default": "",
    "master": "",
    "new_zonegroup_name": "string",
    "placement_targets": [],
    "realm_name": "string",
    "remove_zones": [],
    "zonegroup_endpoints": ""
  }'
```

`PUT /api/rgw/zonegroup/{zonegroup_name}`

> Body parameter

```json
{
  "add_zones": [],
  "default": "",
  "master": "",
  "new_zonegroup_name": "string",
  "placement_targets": [],
  "realm_name": "string",
  "remove_zones": [],
  "zonegroup_endpoints": ""
}
```

<h3 id="putapirgwzonegroupzonegroupname-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|zonegroup_name|path|string|true|none|
|body|body|object|false|none|
|» add_zones|body|string|false|none|
|» default|body|string|false|none|
|» master|body|string|false|none|
|» new_zonegroup_name|body|string|true|none|
|» placement_targets|body|string|false|none|
|» realm_name|body|string|false|none|
|» remove_zones|body|string|false|none|
|» zonegroup_endpoints|body|string|false|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapirgwzonegroupzonegroupname-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/rgw/zonegroup/{zonegroup_name}

> Code samples

```bash
curl 'https://localhost:8443/api/rgw/zonegroup/string?delete_pools=string' \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/rgw/zonegroup/{zonegroup_name}`

<h3 id="deleteapirgwzonegroupzonegroupname-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|zonegroup_name|path|string|true|none|
|delete_pools|query|string|true|none|
|pools|query|string|false|none|
|realm_name|query|string|false|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapirgwzonegroupzonegroupname-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-role">Role</h1>

Role Management API

## Display Role list

> Code samples

```bash
curl https://localhost:8443/api/role \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/role`

> Example responses

> 200 Response

```json
[
  {
    "description": "string",
    "name": "string",
    "scopes_permissions": {
      "cephfs": [
        "string"
      ]
    },
    "system": true
  }
]
```

<h3 id="display-role-list-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="display-role-list-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[object]|false|none|none|
|» description|string|false|none|Role Descriptions|
|» name|string|false|none|Role Name|
|» scopes_permissions|object|false|none|none|
|» » cephfs|[string]|true|none|none|
|» system|boolean|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/role

> Code samples

```bash
curl https://localhost:8443/api/role \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "description": "string",
    "name": "string",
    "scopes_permissions": "string"
  }'
```

`POST /api/role`

> Body parameter

```json
{
  "description": "string",
  "name": "string",
  "scopes_permissions": "string"
}
```

<h3 id="postapirole-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» description|body|string|false|none|
|» name|body|string|false|none|
|» scopes_permissions|body|string|false|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapirole-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/role/{name}

> Code samples

```bash
curl https://localhost:8443/api/role/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/role/{name}`

<h3 id="getapirolename-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapirolename-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/role/{name}

> Code samples

```bash
curl https://localhost:8443/api/role/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "description": "string",
    "scopes_permissions": "string"
  }'
```

`PUT /api/role/{name}`

> Body parameter

```json
{
  "description": "string",
  "scopes_permissions": "string"
}
```

<h3 id="putapirolename-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|none|
|body|body|object|false|none|
|» description|body|string|false|none|
|» scopes_permissions|body|string|false|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapirolename-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/role/{name}

> Code samples

```bash
curl https://localhost:8443/api/role/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/role/{name}`

<h3 id="deleteapirolename-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapirolename-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/role/{name}/clone

> Code samples

```bash
curl https://localhost:8443/api/role/string/clone \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "new_name": "string"
  }'
```

`POST /api/role/{name}/clone`

> Body parameter

```json
{
  "new_name": "string"
}
```

<h3 id="postapirolenameclone-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|none|
|body|body|object|false|none|
|» new_name|body|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapirolenameclone-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-smb">SMB</h1>

SMB Cluster Management API

## List smb clusters

> Code samples

```bash
curl https://localhost:8443/api/smb/cluster \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/smb/cluster`


        List smb clusters
        

> Example responses

> 200 Response

```json
[
  {
    "auth_mode": "string",
    "cluster_id": "string",
    "custom_dns": [
      "string"
    ],
    "domain_settings": {
      "join_sources": [
        {
          "ref": "string",
          "source_type": "string"
        }
      ],
      "realm": "string"
    },
    "intent": "string",
    "placement": {
      "count": 0
    },
    "public_addrs": [
      {
        "address": "string",
        "destination": "string"
      }
    ],
    "resource_type": "string",
    "user_group_settings": [
      {
        "ref": "string",
        "source_type": "string"
      }
    ]
  }
]
```

<h3 id="list-smb-clusters-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="list-smb-clusters-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[object]|false|none|none|
|» auth_mode|string|false|none|Either 'active-directory' or 'user'|
|» cluster_id|string|false|none|Unique identifier for the cluster|
|» custom_dns|[string]|false|none|List of custom DNS server addresses|
|» domain_settings|object|false|none|Domain-specific settings for active-directory auth mode|
|» » join_sources|[object]|true|none|List of join auth sources for domain settings|
|» » » ref|string|true|none|Reference identifier for the join auth resource|
|» » » source_type|string|true|none|resource|
|» » realm|string|true|none|Domain realm, e.g., 'DOMAIN1.SINK.TEST'|
|» intent|string|false|none|Desired state of the resource, e.g., 'present' or 'removed'|
|» placement|object|false|none|Placement configuration for the resource|
|» » count|integer|true|none|Number of instances to place|
|» public_addrs|[object]|false|none|Public Address|
|» » address|string|true|none|This address will be assigned to one of the host's network devices|
|» » destination|string|true|none|Defines where the system will assign the managed IPs.|
|» resource_type|string|false|none|ceph.smb.cluster|
|» user_group_settings|[object]|false|none|User group settings for user auth mode|
|» » ref|string|true|none|Reference identifier for the user group resource|
|» » source_type|string|true|none|resource|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Create smb cluster

> Code samples

```bash
curl https://localhost:8443/api/smb/cluster \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "cluster_resource": "string"
  }'
```

`POST /api/smb/cluster`


        Create an smb cluster

        :param cluster_resource: Dict cluster data
        :return: Returns cluster resource.
        :rtype: Dict[str, Any]
        

> Body parameter

```json
{
  "cluster_resource": "string"
}
```

<h3 id="create-smb-cluster-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» cluster_resource|body|string|true|cluster_resource|

> Example responses

> 201 Response

```json
{
  "results": [
    {
      "resource": {
        "auth_mode": "string",
        "cluster_id": "string",
        "custom_dns": [
          "string"
        ],
        "domain_settings": {
          "join_sources": [
            {
              "ref": "string",
              "source_type": "string"
            }
          ],
          "realm": "string"
        },
        "intent": "string",
        "placement": {
          "count": 0
        },
        "public_addrs": [
          {
            "address": "string",
            "destination": "string"
          }
        ],
        "resource_type": "string",
        "user_group_settings": [
          {
            "ref": "string",
            "source_type": "string"
          }
        ]
      },
      "state": "string",
      "success": true
    }
  ],
  "success": true
}
```

> 202 Response

```json
{}
```

<h3 id="create-smb-cluster-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="create-smb-cluster-responseschema">Response Schema</h3>

Status Code **201**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|results|[object]|true|none|List of operation results|
|» resource|object|true|none|Resource|
|» » auth_mode|string|true|none|Either 'active-directory' or 'user'|
|» » cluster_id|string|true|none|Unique identifier for the cluster|
|» » custom_dns|[string]|true|none|List of custom DNS server addresses|
|» » domain_settings|object|true|none|Domain-specific settings for active-directory auth mode|
|» » » join_sources|[object]|true|none|List of join auth sources for domain settings|
|» » » » ref|string|true|none|Reference identifier for the join auth resource|
|» » » » source_type|string|true|none|resource|
|» » » realm|string|true|none|Domain realm, e.g., 'DOMAIN1.SINK.TEST'|
|» » intent|string|true|none|Desired state of the resource, e.g., 'present' or 'removed'|
|» » placement|object|true|none|Placement configuration for the resource|
|» » » count|integer|true|none|Number of instances to place|
|» » public_addrs|[object]|true|none|Public Address|
|» » » address|string|true|none|This address will be assigned to one of the host's network devices|
|» » » destination|string|true|none|Defines where the system will assign the managed IPs.|
|» » resource_type|string|true|none|ceph.smb.cluster|
|» » user_group_settings|[object]|true|none|User group settings for user auth mode|
|» » » ref|string|true|none|Reference identifier for the user group resource|
|» » » source_type|string|true|none|resource|
|» state|string|true|none|The current state of the resource,                        e.g., 'created', 'updated', 'deleted'|
|» success|boolean|true|none|Indicates if the operation was successful|
|success|boolean|true|none|Indicates if the overall operation was successful|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get an smb cluster

> Code samples

```bash
curl https://localhost:8443/api/smb/cluster/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/smb/cluster/{cluster_id}`


        Get an smb cluster by cluster id
        

<h3 id="get-an-smb-cluster-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|cluster_id|path|string|true|Unique identifier for the cluster|

> Example responses

> 200 Response

```json
{
  "auth_mode": "string",
  "cluster_id": "string",
  "custom_dns": [
    "string"
  ],
  "domain_settings": {
    "join_sources": [
      {
        "ref": "string",
        "source_type": "string"
      }
    ],
    "realm": "string"
  },
  "intent": "string",
  "placement": {
    "count": 0
  },
  "public_addrs": [
    {
      "address": "string",
      "destination": "string"
    }
  ],
  "resource_type": "string",
  "user_group_settings": [
    {
      "ref": "string",
      "source_type": "string"
    }
  ]
}
```

<h3 id="get-an-smb-cluster-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="get-an-smb-cluster-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|auth_mode|string|true|none|Either 'active-directory' or 'user'|
|cluster_id|string|true|none|Unique identifier for the cluster|
|custom_dns|[string]|true|none|List of custom DNS server addresses|
|domain_settings|object|true|none|Domain-specific settings for active-directory auth mode|
|» join_sources|[object]|true|none|List of join auth sources for domain settings|
|» » ref|string|true|none|Reference identifier for the join auth resource|
|» » source_type|string|true|none|resource|
|» realm|string|true|none|Domain realm, e.g., 'DOMAIN1.SINK.TEST'|
|intent|string|true|none|Desired state of the resource, e.g., 'present' or 'removed'|
|placement|object|true|none|Placement configuration for the resource|
|» count|integer|true|none|Number of instances to place|
|public_addrs|[object]|true|none|Public Address|
|» address|string|true|none|This address will be assigned to one of the host's network devices|
|» destination|string|true|none|Defines where the system will assign the managed IPs.|
|resource_type|string|true|none|ceph.smb.cluster|
|user_group_settings|[object]|true|none|User group settings for user auth mode|
|» ref|string|true|none|Reference identifier for the user group resource|
|» source_type|string|true|none|resource|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Remove an smb cluster

> Code samples

```bash
curl https://localhost:8443/api/smb/cluster/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/smb/cluster/{cluster_id}`


        Remove an smb cluster

        :param cluster_id: Cluster identifier
        :return: None.
        

<h3 id="remove-an-smb-cluster-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|cluster_id|path|string|true|Unique identifier for the cluster|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="remove-an-smb-cluster-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## List smb join authorization resources

> Code samples

```bash
curl https://localhost:8443/api/smb/joinauth \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/smb/joinauth`


        List all smb join auth resources

        :return: Returns list of join auth.
        :rtype: List[Dict]
        

> Example responses

> 200 Response

```json
[
  {
    "auth": {
      "password": "string",
      "username": "string"
    },
    "auth_id": "string",
    "intent": "string",
    "linked_to_cluster": "string",
    "resource_type": "string"
  }
]
```

<h3 id="list-smb-join-authorization-resources-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="list-smb-join-authorization-resources-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[object]|false|none|none|
|» auth|object|false|none|Authentication credentials|
|» » password|string|true|none|Password for authentication|
|» » username|string|true|none|Username for authentication|
|» auth_id|string|false|none|Unique identifier for the join auth resource|
|» intent|string|false|none|Desired state of the resource, e.g., 'present' or 'removed'|
|» linked_to_cluster|string|false|none|Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed|
|» resource_type|string|false|none|ceph.smb.join.auth|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Create smb join auth

> Code samples

```bash
curl https://localhost:8443/api/smb/joinauth \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "join_auth": "string"
  }'
```

`POST /api/smb/joinauth`


        Create smb join auth resource

        :return: Returns join auth resource.
        :rtype: Dict
        

> Body parameter

```json
{
  "join_auth": "string"
}
```

<h3 id="create-smb-join-auth-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» join_auth|body|string|true|none|

> Example responses

> 201 Response

```json
{
  "results": [
    {
      "resource": {
        "auth": {
          "password": "string",
          "username": "string"
        },
        "auth_id": "string",
        "intent": "string",
        "linked_to_cluster": "string",
        "resource_type": "string"
      },
      "state": "string",
      "success": true
    }
  ],
  "success": true
}
```

> 202 Response

```json
{}
```

<h3 id="create-smb-join-auth-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="create-smb-join-auth-responseschema">Response Schema</h3>

Status Code **201**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|results|[object]|true|none|List of operation results|
|» resource|object|true|none|Resource|
|» » auth|object|true|none|Authentication credentials|
|» » » password|string|true|none|Password for authentication|
|» » » username|string|true|none|Username for authentication|
|» » auth_id|string|true|none|Unique identifier for the join auth resource|
|» » intent|string|true|none|Desired state of the resource, e.g., 'present' or 'removed'|
|» » linked_to_cluster|string|true|none|Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed|
|» » resource_type|string|true|none|ceph.smb.join.auth|
|» state|string|true|none|The current state of the resource,                        e.g., 'created', 'updated', 'deleted'|
|» success|boolean|true|none|Indicates if the operation was successful|
|success|boolean|true|none|Indicates if the overall operation was successful|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get smb join authorization resource

> Code samples

```bash
curl https://localhost:8443/api/smb/joinauth/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/smb/joinauth/{auth_id}`


        Get Join auth resource

        :return: Returns join auth.
        :rtype: Dict
        

<h3 id="get-smb-join-authorization-resource-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|auth_id|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "auth": {
    "password": "string",
    "username": "string"
  },
  "auth_id": "string",
  "intent": "string",
  "linked_to_cluster": "string",
  "resource_type": "string"
}
```

<h3 id="get-smb-join-authorization-resource-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="get-smb-join-authorization-resource-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|auth|object|true|none|Authentication credentials|
|» password|string|true|none|Password for authentication|
|» username|string|true|none|Username for authentication|
|auth_id|string|true|none|Unique identifier for the join auth resource|
|intent|string|true|none|Desired state of the resource, e.g., 'present' or 'removed'|
|linked_to_cluster|string|true|none|Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed|
|resource_type|string|true|none|ceph.smb.join.auth|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Delete smb join auth

> Code samples

```bash
curl https://localhost:8443/api/smb/joinauth/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/smb/joinauth/{auth_id}`


        Delete smb join auth resource

        :param auth_id: Join Auth identifier
        :return: None.
        

<h3 id="delete-smb-join-auth-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|auth_id|path|string|true|auth_id|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="delete-smb-join-auth-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## List smb shares

> Code samples

```bash
curl https://localhost:8443/api/smb/share \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/smb/share`


        List all smb shares or all shares for a given cluster

        :param cluster_id: Dict containing cluster information
        :return: Returns list of shares.
        :rtype: List[Dict]
        

<h3 id="list-smb-shares-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|cluster_id|query|string|false|Unique identifier for the cluster|

> Example responses

> 200 Response

```json
{
  "browseable": true,
  "cephfs": {
    "path": "string",
    "provider": "string",
    "subvolume": "string",
    "subvolumegroup": "string",
    "volume": "string"
  },
  "cluster_id": "string",
  "intent": "string",
  "name": "string",
  "read_bw_limit": 0,
  "read_delay_max": 0,
  "read_iops_limit": 0,
  "readonly": true,
  "resource_type": "string",
  "share_id": "string",
  "write_bw_limit": 0,
  "write_delay_max": 0,
  "write_iops_limit": 0
}
```

<h3 id="list-smb-shares-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="list-smb-shares-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|browseable|boolean|true|none|Indicates if the share is browseable|
|cephfs|object|true|none|Configuration for the CephFS share|
|» path|string|true|none|Path within the CephFS file system|
|» provider|string|true|none|Provider of the CephFS share, e.g., 'samba-vfs'|
|» subvolume|string|true|none|Subvolume within the CephFS file system|
|» subvolumegroup|string|true|none|Subvolume Group in CephFS file system|
|» volume|string|true|none|Name of the CephFS file system|
|cluster_id|string|true|none|Unique identifier for the cluster|
|intent|string|true|none|Desired state of the resource, e.g., 'present' or 'removed'|
|name|string|true|none|Name of the share|
|read_bw_limit|integer|true|none|QoS: max read bandwidth B/s (0=disabled)|
|read_delay_max|integer|true|none|QoS: max read delay in seconds (0-300)|
|read_iops_limit|integer|true|none|QoS: max read IOPS (0=disabled)|
|readonly|boolean|true|none|Indicates if the share is read-only|
|resource_type|string|true|none|ceph.smb.share|
|share_id|string|true|none|Unique identifier for the share|
|write_bw_limit|integer|true|none|QoS: max write bandwidth B/s (0=disabled)|
|write_delay_max|integer|true|none|QoS: max write delay in seconds (0-300)|
|write_iops_limit|integer|true|none|QoS: max write IOPS (0=disabled)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Create smb share

> Code samples

```bash
curl https://localhost:8443/api/smb/share \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "share_resource": "string"
  }'
```

`POST /api/smb/share`


        Create an smb share

        :param share_resource: Dict share data
        :return: Returns share resource.
        :rtype: Dict[str, Any]
        

> Body parameter

```json
{
  "share_resource": "string"
}
```

<h3 id="create-smb-share-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» share_resource|body|string|true|share_resource|

> Example responses

> 201 Response

```json
{
  "results": [
    {
      "resource": {
        "browseable": true,
        "cephfs": {
          "path": "string",
          "provider": "string",
          "subvolume": "string",
          "subvolumegroup": "string",
          "volume": "string"
        },
        "cluster_id": "string",
        "intent": "string",
        "name": "string",
        "read_bw_limit": 0,
        "read_delay_max": 0,
        "read_iops_limit": 0,
        "readonly": true,
        "resource_type": "string",
        "share_id": "string",
        "write_bw_limit": 0,
        "write_delay_max": 0,
        "write_iops_limit": 0
      },
      "state": "string",
      "success": true
    }
  ],
  "success": true
}
```

> 202 Response

```json
{}
```

<h3 id="create-smb-share-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="create-smb-share-responseschema">Response Schema</h3>

Status Code **201**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|results|[object]|true|none|List of operation results|
|» resource|object|true|none|Resource|
|» » browseable|boolean|true|none|Indicates if the share is browseable|
|» » cephfs|object|true|none|Configuration for the CephFS share|
|» » » path|string|true|none|Path within the CephFS file system|
|» » » provider|string|true|none|Provider of the CephFS share, e.g., 'samba-vfs'|
|» » » subvolume|string|true|none|Subvolume within the CephFS file system|
|» » » subvolumegroup|string|true|none|Subvolume Group in CephFS file system|
|» » » volume|string|true|none|Name of the CephFS file system|
|» » cluster_id|string|true|none|Unique identifier for the cluster|
|» » intent|string|true|none|Desired state of the resource, e.g., 'present' or 'removed'|
|» » name|string|true|none|Name of the share|
|» » read_bw_limit|integer|true|none|QoS: max read bandwidth B/s (0=disabled)|
|» » read_delay_max|integer|true|none|QoS: max read delay in seconds (0-300)|
|» » read_iops_limit|integer|true|none|QoS: max read IOPS (0=disabled)|
|» » readonly|boolean|true|none|Indicates if the share is read-only|
|» » resource_type|string|true|none|ceph.smb.share|
|» » share_id|string|true|none|Unique identifier for the share|
|» » write_bw_limit|integer|true|none|QoS: max write bandwidth B/s (0=disabled)|
|» » write_delay_max|integer|true|none|QoS: max write delay in seconds (0-300)|
|» » write_iops_limit|integer|true|none|QoS: max write IOPS (0=disabled)|
|» state|string|true|none|The current state of the resource,                        e.g., 'created', 'updated', 'deleted'|
|» success|boolean|true|none|Indicates if the operation was successful|
|success|boolean|true|none|Indicates if the overall operation was successful|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Update SMB share QoS rate limiting

> Code samples

```bash
curl https://localhost:8443/api/smb/share/qos \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "cluster_id": "string",
    "read_bw_limit": 0,
    "read_delay_max": 0,
    "read_iops_limit": 0,
    "share_id": "string",
    "write_bw_limit": 0,
    "write_delay_max": 0,
    "write_iops_limit": 0
  }'
```

`PUT /api/smb/share/qos`


        Update QoS rate limit parameters for an SMB share.
        Omitted parameters are left unchanged. Use 0 to disable a limit.
        

> Body parameter

```json
{
  "cluster_id": "string",
  "read_bw_limit": 0,
  "read_delay_max": 0,
  "read_iops_limit": 0,
  "share_id": "string",
  "write_bw_limit": 0,
  "write_delay_max": 0,
  "write_iops_limit": 0
}
```

<h3 id="update-smb-share-qos-rate-limiting-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» cluster_id|body|string|true|Unique identifier for the cluster|
|» read_bw_limit|body|integer|false|Max read bandwidth B/s (0=disabled)|
|» read_delay_max|body|integer|false|Max read delay in seconds (0-300)|
|» read_iops_limit|body|integer|false|Max read IOPS (0=disabled, 0-1000000)|
|» share_id|body|string|true|Unique identifier for the share|
|» write_bw_limit|body|integer|false|Max write bandwidth B/s (0=disabled)|
|» write_delay_max|body|integer|false|Max write delay in seconds (0-300)|
|» write_iops_limit|body|integer|false|Max write IOPS (0=disabled, 0-1000000)|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="update-smb-share-qos-rate-limiting-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get an smb share

> Code samples

```bash
curl https://localhost:8443/api/smb/share/string/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/smb/share/{cluster_id}/{share_id}`


        Get an smb share by cluster and share id
        

<h3 id="get-an-smb-share-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|cluster_id|path|string|true|Unique identifier for the cluster|
|share_id|path|string|true|Unique identifier for the share|

> Example responses

> 200 Response

```json
{
  "browseable": true,
  "cephfs": {
    "path": "string",
    "provider": "string",
    "subvolume": "string",
    "subvolumegroup": "string",
    "volume": "string"
  },
  "cluster_id": "string",
  "intent": "string",
  "name": "string",
  "read_bw_limit": 0,
  "read_delay_max": 0,
  "read_iops_limit": 0,
  "readonly": true,
  "resource_type": "string",
  "share_id": "string",
  "write_bw_limit": 0,
  "write_delay_max": 0,
  "write_iops_limit": 0
}
```

<h3 id="get-an-smb-share-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="get-an-smb-share-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|browseable|boolean|true|none|Indicates if the share is browseable|
|cephfs|object|true|none|Configuration for the CephFS share|
|» path|string|true|none|Path within the CephFS file system|
|» provider|string|true|none|Provider of the CephFS share, e.g., 'samba-vfs'|
|» subvolume|string|true|none|Subvolume within the CephFS file system|
|» subvolumegroup|string|true|none|Subvolume Group in CephFS file system|
|» volume|string|true|none|Name of the CephFS file system|
|cluster_id|string|true|none|Unique identifier for the cluster|
|intent|string|true|none|Desired state of the resource, e.g., 'present' or 'removed'|
|name|string|true|none|Name of the share|
|read_bw_limit|integer|true|none|QoS: max read bandwidth B/s (0=disabled)|
|read_delay_max|integer|true|none|QoS: max read delay in seconds (0-300)|
|read_iops_limit|integer|true|none|QoS: max read IOPS (0=disabled)|
|readonly|boolean|true|none|Indicates if the share is read-only|
|resource_type|string|true|none|ceph.smb.share|
|share_id|string|true|none|Unique identifier for the share|
|write_bw_limit|integer|true|none|QoS: max write bandwidth B/s (0=disabled)|
|write_delay_max|integer|true|none|QoS: max write delay in seconds (0-300)|
|write_iops_limit|integer|true|none|QoS: max write IOPS (0=disabled)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Remove an smb share

> Code samples

```bash
curl https://localhost:8443/api/smb/share/string/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/smb/share/{cluster_id}/{share_id}`


        Remove an smb share from a given cluster

        :param cluster_id: Cluster identifier
        :param share_id: Share identifier
        :return: None.
        

<h3 id="remove-an-smb-share-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|cluster_id|path|string|true|Unique identifier for the cluster|
|share_id|path|string|true|Unique identifier for the share|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="remove-an-smb-share-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## List smb user resources

> Code samples

```bash
curl https://localhost:8443/api/smb/usersgroups \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/smb/usersgroups`


        List all smb usersgroups resources

        :return: Returns list of usersgroups
        :rtype: List[Dict]
        

> Example responses

> 200 Response

```json
[
  {
    "intent": "string",
    "linked_to_cluster": "string",
    "resource_type": "string",
    "users_groups_id": "string",
    "values": {
      "groups": [
        {
          "name": "string"
        }
      ],
      "users": [
        {
          "name": "string",
          "password": "string"
        }
      ]
    }
  }
]
```

<h3 id="list-smb-user-resources-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="list-smb-user-resources-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[object]|false|none|none|
|» intent|string|false|none|Desired state of the resource, e.g., 'present' or 'removed'|
|» linked_to_cluster|string|false|none|Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed|
|» resource_type|string|false|none|ceph.smb.usersgroups|
|» users_groups_id|string|false|none|A short string identifying the usersgroups resource|
|» values|object|false|none|Required object containing users and groups information|
|» » groups|[object]|true|none|List of group objects, each containing a name|
|» » » name|string|true|none|The name of the group|
|» » users|[object]|true|none|List of user objects, each containing a name and password|
|» » » name|string|true|none|The user name|
|» » » password|string|true|none|The password for the user|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Create smb usersgroups

> Code samples

```bash
curl https://localhost:8443/api/smb/usersgroups \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "usersgroups": "string"
  }'
```

`POST /api/smb/usersgroups`


        Create smb usersgroups resource

        :return: Returns usersgroups resource.
        :rtype: Dict
        

> Body parameter

```json
{
  "usersgroups": "string"
}
```

<h3 id="create-smb-usersgroups-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» usersgroups|body|string|true|none|

> Example responses

> 201 Response

```json
{
  "results": [
    {
      "resource": {
        "results": [
          {
            "resource": {
              "auth": {
                "password": "string",
                "username": "string"
              },
              "auth_id": "string",
              "intent": "string",
              "linked_to_cluster": "string",
              "resource_type": "string"
            },
            "state": "string",
            "success": true
          }
        ],
        "success": true
      },
      "state": "string",
      "success": true
    }
  ],
  "success": true
}
```

> 202 Response

```json
{}
```

<h3 id="create-smb-usersgroups-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="create-smb-usersgroups-responseschema">Response Schema</h3>

Status Code **201**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|results|[object]|true|none|List of operation results|
|» resource|object|true|none|Resource|
|» » results|[object]|true|none|List of operation results|
|» » » resource|object|true|none|Resource|
|» » » » auth|object|true|none|Authentication credentials|
|» » » » » password|string|true|none|Password for authentication|
|» » » » » username|string|true|none|Username for authentication|
|» » » » auth_id|string|true|none|Unique identifier for the join auth resource|
|» » » » intent|string|true|none|Desired state of the resource, e.g., 'present' or 'removed'|
|» » » » linked_to_cluster|string|true|none|Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed|
|» » » » resource_type|string|true|none|ceph.smb.join.auth|
|» » » state|string|true|none|The current state of the resource,                        e.g., 'created', 'updated', 'deleted'|
|» » » success|boolean|true|none|Indicates if the operation was successful|
|» » success|boolean|true|none|Indicates if the overall operation was successful|
|» state|string|true|none|The current state of the resource,                        e.g., 'created', 'updated', 'deleted'|
|» success|boolean|true|none|Indicates if the operation was successful|
|success|boolean|true|none|Indicates if the overall operation was successful|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get smb usersgroups authorization resource

> Code samples

```bash
curl https://localhost:8443/api/smb/usersgroups/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/smb/usersgroups/{users_groups_id}`


        Get Users and groups resource

        :return: Returns join auth.
        :rtype: Dict
        

<h3 id="get-smb-usersgroups-authorization-resource-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|users_groups_id|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "intent": "string",
  "linked_to_cluster": "string",
  "resource_type": "string",
  "users_groups_id": "string",
  "values": {
    "groups": [
      {
        "name": "string"
      }
    ],
    "users": [
      {
        "name": "string",
        "password": "string"
      }
    ]
  }
}
```

<h3 id="get-smb-usersgroups-authorization-resource-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="get-smb-usersgroups-authorization-resource-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|intent|string|true|none|Desired state of the resource, e.g., 'present' or 'removed'|
|linked_to_cluster|string|true|none|Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed|
|resource_type|string|true|none|ceph.smb.usersgroups|
|users_groups_id|string|true|none|A short string identifying the usersgroups resource|
|values|object|true|none|Required object containing users and groups information|
|» groups|[object]|true|none|List of group objects, each containing a name|
|» » name|string|true|none|The name of the group|
|» users|[object]|true|none|List of user objects, each containing a name and password|
|» » name|string|true|none|The user name|
|» » password|string|true|none|The password for the user|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Delete smb join auth

> Code samples

```bash
curl https://localhost:8443/api/smb/usersgroups/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/smb/usersgroups/{users_groups_id}`


        Delete smb usersgroups resource

        :param users_group_id: Users  identifier
        :return: None.
        

<h3 id="delete-smb-join-auth-1-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|users_groups_id|path|string|true|users_groups_id|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="delete-smb-join-auth-1-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-service">Service</h1>

Service Management API

## get/api/service

> Code samples

```bash
curl https://localhost:8443/api/service \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/service`

<h3 id="getapiservice-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|service_name|query|string|false|none|
|offset|query|integer|false|none|
|limit|query|integer|false|none|
|search|query|string|false|none|
|sort|query|string|false|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiservice-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/service

> Code samples

```bash
curl https://localhost:8443/api/service \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "service_name": "string",
    "service_spec": "string"
  }'
```

`POST /api/service`


        :param service_spec: The service specification as JSON.
        :param service_name: The service name, e.g. 'alertmanager'.
        :return: None
        

> Body parameter

```json
{
  "service_name": "string",
  "service_spec": "string"
}
```

<h3 id="postapiservice-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» service_name|body|string|true|none|
|» service_spec|body|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapiservice-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## List All Certificates

> Code samples

```bash
curl https://localhost:8443/api/service/certificate \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/service/certificate`


        List all certificates configured in the cluster.

        This endpoint returns a list of all certificates managed by certmgr,
        including both user-provided and cephadm-signed certificates.

        :param status: Filter by certificate status. Valid values: 'expired',
            'expiring', 'valid', 'invalid'
        :param scope: Filter by certificate scope. Valid values: 'SERVICE',
            'HOST', 'GLOBAL'
        :param service_type: Filter by service type. Supports wildcards
            (e.g., 'rgw*')
        :param include_cephadm_signed: If True, include cephadm-signed certificates.
            If False (default), only user-provided certificates are returned.
        :return: List of certificate objects with their details
        

<h3 id="list-all-certificates-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|status|query|string|false|Filter by certificate status (e.g., "expired", "expiring", "valid", "invalid")|
|scope|query|string|false|Filter by certificate scope (e.g., "service", "host", "global")|
|service_type|query|string|false|Filter by certificate type (e.g., "rgw*")|
|include_cephadm_signed|query|boolean|false|Include cephadm-signed certificates in the list (default: False)|

> Example responses

> 200 Response

```json
[
  {
    "cert_name": "string",
    "common_name": "string",
    "days_to_expiration": 0,
    "expiry_date": "string",
    "issuer": "string",
    "scope": "string",
    "signed_by": "string",
    "status": "string",
    "target": "string"
  }
]
```

<h3 id="list-all-certificates-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="list-all-certificates-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[object]|false|none|none|
|» cert_name|string|false|none|Certificate name|
|» common_name|string|false|none|Certificate common name (CN)|
|» days_to_expiration|integer|false|none|Days remaining until expiration|
|» expiry_date|string|false|none|Certificate expiration date|
|» issuer|string|false|none|Certificate issuer distinguished name|
|» scope|string|false|none|Certificate scope (SERVICE, HOST, or GLOBAL)|
|» signed_by|string|false|none|Certificate issuer (user or cephadm)|
|» status|string|false|none|Certificate status (valid, expiring, expired, invalid)|
|» target|string|false|none|Certificate target (service name or hostname)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get Root CA Certificate

> Code samples

```bash
curl https://localhost:8443/api/service/certificate/root-ca \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/service/certificate/root-ca`


        Get the cephadm root CA certificate.

        This endpoint returns the root Certificate Authority (CA) certificate
        used by cephadm to sign other certificates in the cluster.

        :return: Dictionary with certificate field containing root CA certificate in PEM format
        

> Example responses

> 200 Response

```json
{
  "certificate": "string"
}
```

<h3 id="get-root-ca-certificate-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="get-root-ca-certificate-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|certificate|string|true|none|Root CA certificate in PEM format|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/service/certificate/{service_name}

> Code samples

```bash
curl https://localhost:8443/api/service/certificate/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/service/certificate/{service_name}`


        Get detailed certificate information for a service.

        :param service_name: The service name, e.g. 'rgw.myzone'.
        :return: Detailed certificate information including full certificate details
        

<h3 id="getapiservicecertificateservicename-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|service_name|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiservicecertificateservicename-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/service/known_types

> Code samples

```bash
curl https://localhost:8443/api/service/known_types \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/service/known_types`


        Get a list of known service types, e.g. 'alertmanager',
        'node-exporter', 'osd' or 'rgw'.
        

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiserviceknowntypes-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/service/{service_name}

> Code samples

```bash
curl https://localhost:8443/api/service/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/service/{service_name}`

<h3 id="getapiserviceservicename-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|service_name|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiserviceservicename-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/service/{service_name}

> Code samples

```bash
curl https://localhost:8443/api/service/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "service_spec": "string"
  }'
```

`PUT /api/service/{service_name}`


        :param service_spec: The service specification as JSON.
        :param service_name: The service name, e.g. 'alertmanager'.
        :return: None
        

> Body parameter

```json
{
  "service_spec": "string"
}
```

<h3 id="putapiserviceservicename-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|service_name|path|string|true|none|
|body|body|object|false|none|
|» service_spec|body|string|true|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapiserviceservicename-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/service/{service_name}

> Code samples

```bash
curl https://localhost:8443/api/service/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/service/{service_name}`


        :param service_name: The service name, e.g. 'mds' or 'crash.foo'.
        :return: None
        

<h3 id="deleteapiserviceservicename-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|service_name|path|string|true|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapiserviceservicename-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/service/{service_name}/daemons

> Code samples

```bash
curl https://localhost:8443/api/service/string/daemons \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/service/{service_name}/daemons`

<h3 id="getapiserviceservicenamedaemons-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|service_name|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiserviceservicenamedaemons-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-settings">Settings</h1>

Settings Management API

## Display Settings Information

> Code samples

```bash
curl https://localhost:8443/api/settings \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/settings`


        Get the list of available options.
        :param names: A comma separated list of option names that should
        be processed. Defaults to ``None``.
        :type names: None|str
        :return: A list of available options.
        :rtype: list[dict]
        

<h3 id="display-settings-information-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|names|query|string|false|Name of Settings|

> Example responses

> 200 Response

```json
[
  {
    "default": true,
    "name": "string",
    "type": "string",
    "value": true
  }
]
```

<h3 id="display-settings-information-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="display-settings-information-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[object]|false|none|none|
|» default|boolean|false|none|Default Settings|
|» name|string|false|none|Settings Name|
|» type|string|false|none|Type of Settings|
|» value|boolean|false|none|Settings Value|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/settings

> Code samples

```bash
curl https://localhost:8443/api/settings \
  -X PUT \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`PUT /api/settings`

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapisettings-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/settings/{name}

> Code samples

```bash
curl https://localhost:8443/api/settings/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/settings/{name}`


        Get the given option.
        :param name: The name of the option.
        :return: Returns a dict containing the name, type,
        default value and current value of the given option.
        :rtype: dict
        

<h3 id="getapisettingsname-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapisettingsname-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/settings/{name}

> Code samples

```bash
curl https://localhost:8443/api/settings/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "value": "string"
  }'
```

`PUT /api/settings/{name}`

> Body parameter

```json
{
  "value": "string"
}
```

<h3 id="putapisettingsname-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|none|
|body|body|object|false|none|
|» value|body|string|true|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapisettingsname-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/settings/{name}

> Code samples

```bash
curl https://localhost:8443/api/settings/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/settings/{name}`

<h3 id="deleteapisettingsname-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|path|string|true|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapisettingsname-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-summary">Summary</h1>

Get Ceph Summary Details

## Display Summary

> Code samples

```bash
curl https://localhost:8443/api/summary \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/summary`

> Example responses

> 200 Response

```json
{
  "executing_tasks": [
    "string"
  ],
  "finished_tasks": [
    {
      "begin_time": "string",
      "duration": 0,
      "end_time": "string",
      "exception": "string",
      "metadata": {
        "pool": 0
      },
      "name": "string",
      "progress": 0,
      "ret_value": "string",
      "success": true
    }
  ],
  "have_mon_connection": "string",
  "health_status": "string",
  "mgr_host": "string",
  "mgr_id": "string",
  "rbd_mirroring": {
    "errors": 0,
    "warnings": 0
  },
  "version": "string"
}
```

<h3 id="display-summary-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="display-summary-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|executing_tasks|[string]|true|none|none|
|finished_tasks|[object]|true|none|none|
|» begin_time|string|true|none|none|
|» duration|integer|true|none|none|
|» end_time|string|true|none|none|
|» exception|string|true|none|none|
|» metadata|object|true|none|none|
|» » pool|integer|true|none|none|
|» name|string|true|none|none|
|» progress|integer|true|none|none|
|» ret_value|string|true|none|none|
|» success|boolean|true|none|none|
|have_mon_connection|string|true|none|none|
|health_status|string|true|none|none|
|mgr_host|string|true|none|none|
|mgr_id|string|true|none|none|
|rbd_mirroring|object|true|none|none|
|» errors|integer|true|none|none|
|» warnings|integer|true|none|none|
|version|string|true|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-task">Task</h1>

Task Management API

## Display Tasks

> Code samples

```bash
curl https://localhost:8443/api/task \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/task`

<h3 id="display-tasks-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|query|string|false|Task Name|

> Example responses

> 200 Response

```json
{
  "executing_tasks": "string",
  "finished_tasks": [
    {
      "begin_time": "string",
      "duration": 0,
      "end_time": "string",
      "exception": true,
      "metadata": {
        "pool": 0
      },
      "name": "string",
      "progress": 0,
      "ret_value": true,
      "success": true
    }
  ]
}
```

<h3 id="display-tasks-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="display-tasks-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|executing_tasks|string|true|none|ongoing executing tasks|
|finished_tasks|[object]|true|none|none|
|» begin_time|string|true|none|Task begin time|
|» duration|integer|true|none|none|
|» end_time|string|true|none|Task end time|
|» exception|boolean|true|none|none|
|» metadata|object|true|none|none|
|» » pool|integer|true|none|none|
|» name|string|true|none|finished tasks name|
|» progress|integer|true|none|Progress of tasks|
|» ret_value|boolean|true|none|none|
|» success|boolean|true|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-tcmurunnerperfcounter">TcmuRunnerPerfCounter</h1>

Tcmu Runner Perf Counters Management API

## get/api/perf_counters/tcmu-runner/{service_id}

> Code samples

```bash
curl https://localhost:8443/api/perf_counters/tcmu-runner/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/perf_counters/tcmu-runner/{service_id}`

<h3 id="getapiperfcounterstcmu-runnerserviceid-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|service_id|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiperfcounterstcmu-runnerserviceid-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-telemetry">Telemetry</h1>

Display Telemetry Report

## put/api/telemetry

> Code samples

```bash
curl https://localhost:8443/api/telemetry \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "enable": true,
    "license_name": "string"
  }'
```

`PUT /api/telemetry`


        Enables or disables sending data collected by the Telemetry
        module.
        :param enable: Enable or disable sending data
        :type enable: bool
        :param license_name: License string e.g. 'sharing-1-0' to
        make sure the user is aware of and accepts the license
        for sharing Telemetry data.
        :type license_name: string
        

> Body parameter

```json
{
  "enable": true,
  "license_name": "string"
}
```

<h3 id="putapitelemetry-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» enable|body|boolean|false|none|
|» license_name|body|string|false|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapitelemetry-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get Detailed Telemetry report

> Code samples

```bash
curl https://localhost:8443/api/telemetry/report \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/telemetry/report`


        Get Ceph and device report data
        :return: Ceph and device report data
        :rtype: dict
        

<h3 id="get-detailed-telemetry-report-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|channels|query|[string]|false|Channels to report, an empty value selects none. Defaults to the enabled ones.|

> Example responses

> 200 Response

```json
{
  "device_report": "string",
  "report": {
    "balancer": {
      "active": true,
      "mode": "string"
    },
    "channels": [
      "string"
    ],
    "channels_available": [
      "string"
    ],
    "config": {
      "active_changed": [
        "string"
      ],
      "cluster_changed": [
        "string"
      ]
    },
    "crashes": [
      0
    ],
    "created": "string",
    "crush": {
      "bucket_algs": {
        "straw2": 0
      },
      "bucket_sizes": {
        "1": 0,
        "3": 0
      },
      "bucket_types": {
        "1": 0,
        "11": 0
      },
      "compat_weight_set": true,
      "device_classes": [
        0
      ],
      "num_buckets": 0,
      "num_devices": 0,
      "num_rules": 0,
      "num_types": 0,
      "num_weight_sets": 0,
      "tunables": {
        "allowed_bucket_algs": 0,
        "choose_local_fallback_tries": 0,
        "choose_local_tries": 0,
        "choose_total_tries": 0,
        "chooseleaf_descend_once": 0,
        "chooseleaf_stable": 0,
        "chooseleaf_vary_r": 0,
        "has_v2_rules": 0,
        "has_v3_rules": 0,
        "has_v4_buckets": 0,
        "has_v5_rules": 0,
        "legacy_tunables": 0,
        "minimum_required_version": "string",
        "optimal_tunables": 0,
        "profile": "string",
        "require_feature_tunables": 0,
        "require_feature_tunables2": 0,
        "require_feature_tunables3": 0,
        "require_feature_tunables5": 0,
        "straw_calc_version": 0
      }
    },
    "fs": {
      "count": 0,
      "feature_flags": {
        "enable_multiple": true,
        "ever_enabled_multiple": true
      },
      "filesystems": [
        0
      ],
      "num_standby_mds": 0,
      "total_num_mds": 0
    },
    "hosts": {
      "num": 0,
      "num_with_mds": 0,
      "num_with_mgr": 0,
      "num_with_mon": 0,
      "num_with_osd": 0
    },
    "leaderboard": true,
    "license": "string",
    "metadata": {
      "mon": {
        "arch": {
          "x86_64": 0
        },
        "ceph_version": {
          "ceph version 16.0.0-3151-gf202994fcf": 0
        },
        "cpu": {
          "Intel(R) Core(TM) i7-8665U CPU @ 1.90GHz": 0
        },
        "distro": {
          "centos": 0
        },
        "distro_description": {
          "CentOS Linux 8 (Core)": 0
        },
        "kernel_description": {
          "#1 SMP Wed Jul 1 19:53:01 UTC 2020": 0
        },
        "kernel_version": {
          "5.7.7-200.fc32.x86_64": 0
        },
        "os": {
          "Linux": 0
        }
      },
      "osd": {
        "arch": {
          "x86_64": 0
        },
        "ceph_version": {
          "ceph version 16.0.0-3151-gf202994fcf": 0
        },
        "cpu": {
          "Intel(R) Core(TM) i7-8665U CPU @ 1.90GHz": 0
        },
        "distro": {
          "centos": 0
        },
        "distro_description": {
          "CentOS Linux 8 (Core)": 0
        },
        "kernel_description": {
          "#1 SMP Wed Jul 1 19:53:01 UTC 2020": 0
        },
        "kernel_version": {
          "5.7.7-200.fc32.x86_64": 0
        },
        "os": {
          "Linux": 0
        },
        "osd_objectstore": {
          "bluestore": 0
        },
        "rotational": {
          "1": 0
        }
      }
    },
    "mon": {
      "count": 0,
      "features": {
        "optional": [
          0
        ],
        "persistent": [
          "string"
        ]
      },
      "ipv4_addr_mons": 0,
      "ipv6_addr_mons": 0,
      "min_mon_release": 0,
      "v1_addr_mons": 0,
      "v2_addr_mons": 0
    },
    "osd": {
      "cluster_network": true,
      "count": 0,
      "require_min_compat_client": "string",
      "require_osd_release": "string"
    },
    "pools": [
      {
        "cache_mode": "string",
        "erasure_code_profile": "string",
        "min_size": 0,
        "pg_autoscale_mode": "string",
        "pg_num": 0,
        "pgp_num": 0,
        "pool": 0,
        "size": 0,
        "target_max_bytes": 0,
        "target_max_objects": 0,
        "type": "string"
      }
    ],
    "rbd": {
      "mirroring_by_pool": [
        true
      ],
      "num_images_by_pool": [
        0
      ],
      "num_pools": 0
    },
    "report_id": "string",
    "report_timestamp": "string",
    "report_version": 0,
    "rgw": {
      "count": 0,
      "frontends": [
        "string"
      ],
      "zonegroups": 0,
      "zones": 0
    },
    "services": {
      "rgw": 0
    },
    "usage": {
      "pg_num": 0,
      "pools": 0,
      "total_avail_bytes": 0,
      "total_bytes": 0,
      "total_used_bytes": 0
    }
  }
}
```

<h3 id="get-detailed-telemetry-report-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="get-detailed-telemetry-report-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|device_report|string|true|none|none|
|report|object|true|none|none|
|» balancer|object|true|none|none|
|» » active|boolean|true|none|none|
|» » mode|string|true|none|none|
|» channels|[string]|true|none|none|
|» channels_available|[string]|true|none|none|
|» config|object|true|none|none|
|» » active_changed|[string]|true|none|none|
|» » cluster_changed|[string]|true|none|none|
|» crashes|[integer]|true|none|none|
|» created|string|true|none|none|
|» crush|object|true|none|none|
|» » bucket_algs|object|true|none|none|
|» » » straw2|integer|true|none|none|
|» » bucket_sizes|object|true|none|none|
|» » » 1|integer|true|none|none|
|» » » 3|integer|true|none|none|
|» » bucket_types|object|true|none|none|
|» » » 1|integer|true|none|none|
|» » » 11|integer|true|none|none|
|» » compat_weight_set|boolean|true|none|none|
|» » device_classes|[integer]|true|none|none|
|» » num_buckets|integer|true|none|none|
|» » num_devices|integer|true|none|none|
|» » num_rules|integer|true|none|none|
|» » num_types|integer|true|none|none|
|» » num_weight_sets|integer|true|none|none|
|» » tunables|object|true|none|none|
|» » » allowed_bucket_algs|integer|true|none|none|
|» » » choose_local_fallback_tries|integer|true|none|none|
|» » » choose_local_tries|integer|true|none|none|
|» » » choose_total_tries|integer|true|none|none|
|» » » chooseleaf_descend_once|integer|true|none|none|
|» » » chooseleaf_stable|integer|true|none|none|
|» » » chooseleaf_vary_r|integer|true|none|none|
|» » » has_v2_rules|integer|true|none|none|
|» » » has_v3_rules|integer|true|none|none|
|» » » has_v4_buckets|integer|true|none|none|
|» » » has_v5_rules|integer|true|none|none|
|» » » legacy_tunables|integer|true|none|none|
|» » » minimum_required_version|string|true|none|none|
|» » » optimal_tunables|integer|true|none|none|
|» » » profile|string|true|none|none|
|» » » require_feature_tunables|integer|true|none|none|
|» » » require_feature_tunables2|integer|true|none|none|
|» » » require_feature_tunables3|integer|true|none|none|
|» » » require_feature_tunables5|integer|true|none|none|
|» » » straw_calc_version|integer|true|none|none|
|» fs|object|true|none|none|
|» » count|integer|true|none|none|
|» » feature_flags|object|true|none|none|
|» » » enable_multiple|boolean|true|none|none|
|» » » ever_enabled_multiple|boolean|true|none|none|
|» » filesystems|[integer]|true|none|none|
|» » num_standby_mds|integer|true|none|none|
|» » total_num_mds|integer|true|none|none|
|» hosts|object|true|none|none|
|» » num|integer|true|none|none|
|» » num_with_mds|integer|true|none|none|
|» » num_with_mgr|integer|true|none|none|
|» » num_with_mon|integer|true|none|none|
|» » num_with_osd|integer|true|none|none|
|» leaderboard|boolean|true|none|none|
|» license|string|true|none|none|
|» metadata|object|true|none|none|
|» » mon|object|true|none|none|
|» » » arch|object|true|none|none|
|» » » » x86_64|integer|true|none|none|
|» » » ceph_version|object|true|none|none|
|» » » » ceph version 16.0.0-3151-gf202994fcf|integer|true|none|none|
|» » » cpu|object|true|none|none|
|» » » » Intel(R) Core(TM) i7-8665U CPU @ 1.90GHz|integer|true|none|none|
|» » » distro|object|true|none|none|
|» » » » centos|integer|true|none|none|
|» » » distro_description|object|true|none|none|
|» » » » CentOS Linux 8 (Core)|integer|true|none|none|
|» » » kernel_description|object|true|none|none|
|» » » » #1 SMP Wed Jul 1 19:53:01 UTC 2020|integer|true|none|none|
|» » » kernel_version|object|true|none|none|
|» » » » 5.7.7-200.fc32.x86_64|integer|true|none|none|
|» » » os|object|true|none|none|
|» » » » Linux|integer|true|none|none|
|» » osd|object|true|none|none|
|» » » arch|object|true|none|none|
|» » » » x86_64|integer|true|none|none|
|» » » ceph_version|object|true|none|none|
|» » » » ceph version 16.0.0-3151-gf202994fcf|integer|true|none|none|
|» » » cpu|object|true|none|none|
|» » » » Intel(R) Core(TM) i7-8665U CPU @ 1.90GHz|integer|true|none|none|
|» » » distro|object|true|none|none|
|» » » » centos|integer|true|none|none|
|» » » distro_description|object|true|none|none|
|» » » » CentOS Linux 8 (Core)|integer|true|none|none|
|» » » kernel_description|object|true|none|none|
|» » » » #1 SMP Wed Jul 1 19:53:01 UTC 2020|integer|true|none|none|
|» » » kernel_version|object|true|none|none|
|» » » » 5.7.7-200.fc32.x86_64|integer|true|none|none|
|» » » os|object|true|none|none|
|» » » » Linux|integer|true|none|none|
|» » » osd_objectstore|object|true|none|none|
|» » » » bluestore|integer|true|none|none|
|» » » rotational|object|true|none|none|
|» » » » 1|integer|true|none|none|
|» mon|object|true|none|none|
|» » count|integer|true|none|none|
|» » features|object|true|none|none|
|» » » optional|[integer]|true|none|none|
|» » » persistent|[string]|true|none|none|
|» » ipv4_addr_mons|integer|true|none|none|
|» » ipv6_addr_mons|integer|true|none|none|
|» » min_mon_release|integer|true|none|none|
|» » v1_addr_mons|integer|true|none|none|
|» » v2_addr_mons|integer|true|none|none|
|» osd|object|true|none|none|
|» » cluster_network|boolean|true|none|none|
|» » count|integer|true|none|none|
|» » require_min_compat_client|string|true|none|none|
|» » require_osd_release|string|true|none|none|
|» pools|[object]|true|none|none|
|» » cache_mode|string|true|none|none|
|» » erasure_code_profile|string|true|none|none|
|» » min_size|integer|true|none|none|
|» » pg_autoscale_mode|string|true|none|none|
|» » pg_num|integer|true|none|none|
|» » pgp_num|integer|true|none|none|
|» » pool|integer|true|none|none|
|» » size|integer|true|none|none|
|» » target_max_bytes|integer|true|none|none|
|» » target_max_objects|integer|true|none|none|
|» » type|string|true|none|none|
|» rbd|object|true|none|none|
|» » mirroring_by_pool|[boolean]|true|none|none|
|» » num_images_by_pool|[integer]|true|none|none|
|» » num_pools|integer|true|none|none|
|» report_id|string|true|none|none|
|» report_timestamp|string|true|none|none|
|» report_version|integer|true|none|none|
|» rgw|object|true|none|none|
|» » count|integer|true|none|none|
|» » frontends|[string]|true|none|none|
|» » zonegroups|integer|true|none|none|
|» » zones|integer|true|none|none|
|» services|object|true|none|none|
|» » rgw|integer|true|none|none|
|» usage|object|true|none|none|
|» » pg_num|integer|true|none|none|
|» » pools|integer|true|none|none|
|» » total_avail_bytes|integer|true|none|none|
|» » total_bytes|integer|true|none|none|
|» » total_used_bytes|integer|true|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-upgrade">Upgrade</h1>

Upgrade Management API

## Get the available versions to upgrade

> Code samples

```bash
curl https://localhost:8443/api/cluster/upgrade \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/cluster/upgrade`

<h3 id="get-the-available-versions-to-upgrade-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|tags|query|boolean|false|Show all image tags|
|image|query|string|false|Ceph Image|
|show_all_versions|query|boolean|false|Show all available versions|

> Example responses

> 200 Response

```json
{}
```

<h3 id="get-the-available-versions-to-upgrade-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Pause the cluster upgrade

> Code samples

```bash
curl https://localhost:8443/api/cluster/upgrade/pause \
  -X PUT \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`PUT /api/cluster/upgrade/pause`

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="pause-the-cluster-upgrade-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Resume the cluster upgrade

> Code samples

```bash
curl https://localhost:8443/api/cluster/upgrade/resume \
  -X PUT \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`PUT /api/cluster/upgrade/resume`

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="resume-the-cluster-upgrade-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Start the cluster upgrade

> Code samples

```bash
curl https://localhost:8443/api/cluster/upgrade/start \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "daemon_types": "string",
    "host_placement": "string",
    "image": "string",
    "limit": "string",
    "services": "string",
    "version": "string"
  }'
```

`POST /api/cluster/upgrade/start`

> Body parameter

```json
{
  "daemon_types": "string",
  "host_placement": "string",
  "image": "string",
  "limit": "string",
  "services": "string",
  "version": "string"
}
```

<h3 id="start-the-cluster-upgrade-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» daemon_types|body|string|false|none|
|» host_placement|body|string|false|none|
|» image|body|string|false|none|
|» limit|body|string|false|none|
|» services|body|string|false|none|
|» version|body|string|false|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="start-the-cluster-upgrade-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Get the cluster upgrade status

> Code samples

```bash
curl https://localhost:8443/api/cluster/upgrade/status \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/cluster/upgrade/status`

> Example responses

> 200 Response

```json
{}
```

<h3 id="get-the-cluster-upgrade-status-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## Stop the cluster upgrade

> Code samples

```bash
curl https://localhost:8443/api/cluster/upgrade/stop \
  -X PUT \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`PUT /api/cluster/upgrade/stop`

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="stop-the-cluster-upgrade-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-user">User</h1>

Display User Details

## Get List Of Users

> Code samples

```bash
curl https://localhost:8443/api/user \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/user`

> Example responses

> 200 Response

```json
{
  "email": "string",
  "enabled": true,
  "lastUpdate": 0,
  "name": "string",
  "pwdExpirationDate": "string",
  "pwdUpdateRequired": true,
  "roles": [
    "string"
  ],
  "username": "string"
}
```

<h3 id="get-list-of-users-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<h3 id="get-list-of-users-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|email|string|true|none|User email address|
|enabled|boolean|true|none|Is the user enabled?|
|lastUpdate|integer|true|none|Details last updated|
|name|string|true|none|User Name|
|pwdExpirationDate|string|true|none|Password Expiration date|
|pwdUpdateRequired|boolean|true|none|Is Password Update Required?|
|roles|[string]|true|none|User Roles|
|username|string|true|none|Username of the user|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## post/api/user

> Code samples

```bash
curl https://localhost:8443/api/user \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "email": "string",
    "enabled": true,
    "name": "string",
    "password": "string",
    "pwdExpirationDate": "string",
    "pwdUpdateRequired": true,
    "roles": "string",
    "username": "string"
  }'
```

`POST /api/user`

> Body parameter

```json
{
  "email": "string",
  "enabled": true,
  "name": "string",
  "password": "string",
  "pwdExpirationDate": "string",
  "pwdUpdateRequired": true,
  "roles": "string",
  "username": "string"
}
```

<h3 id="postapiuser-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» email|body|string|false|none|
|» enabled|body|boolean|false|none|
|» name|body|string|false|none|
|» password|body|string|false|none|
|» pwdExpirationDate|body|string|false|none|
|» pwdUpdateRequired|body|boolean|false|none|
|» roles|body|string|false|none|
|» username|body|string|false|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapiuser-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## get/api/user/{username}

> Code samples

```bash
curl https://localhost:8443/api/user/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /api/user/{username}`

<h3 id="getapiuserusername-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|username|path|string|true|none|

> Example responses

> 200 Response

```json
{}
```

<h3 id="getapiuserusername-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## put/api/user/{username}

> Code samples

```bash
curl https://localhost:8443/api/user/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "email": "string",
    "enabled": "string",
    "name": "string",
    "password": "string",
    "pwdExpirationDate": "string",
    "pwdUpdateRequired": false,
    "roles": "string"
  }'
```

`PUT /api/user/{username}`

> Body parameter

```json
{
  "email": "string",
  "enabled": "string",
  "name": "string",
  "password": "string",
  "pwdExpirationDate": "string",
  "pwdUpdateRequired": false,
  "roles": "string"
}
```

<h3 id="putapiuserusername-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|username|path|string|true|none|
|body|body|object|false|none|
|» email|body|string|false|none|
|» enabled|body|string|false|none|
|» name|body|string|false|none|
|» password|body|string|false|none|
|» pwdExpirationDate|body|string|false|none|
|» pwdUpdateRequired|body|boolean|false|none|
|» roles|body|string|false|none|

> Example responses

> 200 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="putapiuserusername-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Resource updated.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

## delete/api/user/{username}

> Code samples

```bash
curl https://localhost:8443/api/user/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /api/user/{username}`

<h3 id="deleteapiuserusername-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|username|path|string|true|none|

> Example responses

> 202 Response

```json
{}
```

> 204 Response

```json
{}
```

<h3 id="deleteapiuserusername-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|204|No Content|Resource deleted.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-userchangepassword">UserChangePassword</h1>

Change User Password

## post/api/user/{username}/change_password

> Code samples

```bash
curl https://localhost:8443/api/user/string/change_password \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "new_password": "string",
    "old_password": "string"
  }'
```

`POST /api/user/{username}/change_password`

> Body parameter

```json
{
  "new_password": "string",
  "old_password": "string"
}
```

<h3 id="postapiuserusernamechangepassword-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|username|path|string|true|none|
|body|body|object|false|none|
|» new_password|body|string|true|none|
|» old_password|body|string|true|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapiuserusernamechangepassword-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>

<h1 id="ceph-rest-api-userpasswordpolicy">UserPasswordPolicy</h1>

Get User Password Policy Details

## post/api/user/validate_password

> Code samples

```bash
curl https://localhost:8443/api/user/validate_password \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "old_password": "string",
    "password": "string",
    "username": "string"
  }'
```

`POST /api/user/validate_password`


        Check if the password meets the password policy.
        :param password: The password to validate.
        :param username: The name of the user (optional).
        :param old_password: The old password (optional).
        :return: An object with properties valid, credits and valuation.
        'credits' contains the password complexity credits and
        'valuation' the textual summary of the validation.
        

> Body parameter

```json
{
  "old_password": "string",
  "password": "string",
  "username": "string"
}
```

<h3 id="postapiuservalidatepassword-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|false|none|
|» old_password|body|string|false|none|
|» password|body|string|true|none|
|» username|body|string|false|none|

> Example responses

> 201 Response

```json
{}
```

> 202 Response

```json
{}
```

<h3 id="postapiuservalidatepassword-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Resource created.|Inline|
|202|Accepted|Operation is still executing. Please check the task queue.|Inline|
|400|Bad Request|Operation exception. Please check the response body for details.|None|
|401|Unauthorized|Unauthenticated access. Please login first.|None|
|403|Forbidden|Unauthorized access. Please check your permissions.|None|
|500|Internal Server Error|Unexpected error. Please check the response body for the stack trace.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt
</aside>
