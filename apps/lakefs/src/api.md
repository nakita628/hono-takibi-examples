<h1 id="lakefs-api">lakeFS API v1.0.0</h1>

> Scroll down for code samples, example requests and responses. Select a language for code samples from the tabs above or the mobile navigation menu.

lakeFS HTTP API

Base URLs:

* <a href="https://raw.githubusercontent.com/api/v1">https://raw.githubusercontent.com/api/v1</a> - lakeFS server endpoint

License: <a href="https://github.com/treeverse/lakeFS/blob/master/LICENSE">BUSL-1.1</a>

# Authentication

- HTTP Authentication, scheme: basic

- HTTP Authentication, scheme: bearer

* API Key (cookie_auth)
    - Parameter Name: **internal_auth_session**, in: cookie.

<h1 id="lakefs-api-internal">internal</h1>

## setup communications preferences

<a id="opIdsetupCommPrefs"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/setup_comm_prefs \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -d '{
    "firstName": "string",
    "lastName": "string",
    "email": "string",
    "companyName": "string",
    "country": "string",
    "featureUpdates": true,
    "securityUpdates": true
  }'
```

`POST /setup_comm_prefs`

> Body parameter

```json
{
  "firstName": "string",
  "lastName": "string",
  "email": "string",
  "companyName": "string",
  "country": "string",
  "featureUpdates": true,
  "securityUpdates": true
}
```

<h3 id="setup-communications-preferences-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[CommPrefsInput](#schemacommprefsinput)|true|none|
|» firstName|body|string|false|the provided first name|
|» lastName|body|string|false|the provided last name|
|» email|body|string|false|the provided email|
|» companyName|body|string|false|the provided company name|
|» country|body|string|false|the provided country|
|» featureUpdates|body|boolean|true|user preference to receive feature updates|
|» securityUpdates|body|boolean|true|**Deprecated.** Deprecated: no longer used|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 409 Response

```json
{
  "message": "string"
}
```

> 412 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="setup-communications-preferences-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|communication preferences saved successfully|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|409|Conflict|setup was already completed|[Error](#schemaerror)|
|412|Precondition Failed|wrong setup state for this operation|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="success">
This operation does not require authentication
</aside>

## check if the lakeFS installation is already set up

<a id="opIdgetSetupState"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/setup_lakefs \
  -H 'Accept: application/json'
```

`GET /setup_lakefs`

> Example responses

> 200 Response

```json
{
  "state": "initialized",
  "comm_prefs_missing": true,
  "login_config": {
    "login_failed_message": "string"
  }
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="check-if-the-lakefs-installation-is-already-set-up-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|lakeFS setup state|[SetupState](#schemasetupstate)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="success">
This operation does not require authentication
</aside>

## setup lakeFS and create a first user

<a id="opIdsetup"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/setup_lakefs \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -d '{
    "username": "string",
    "key": {
      "access_key_id": "AKIAIOSFODNN7EXAMPLE",
      "secret_access_key": "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"
    },
    "firstName": "string",
    "lastName": "string",
    "email": "string",
    "companyName": "string",
    "country": "string",
    "featureUpdates": true,
    "securityUpdates": true
  }'
```

`POST /setup_lakefs`

> Body parameter

```json
{
  "username": "string",
  "key": {
    "access_key_id": "AKIAIOSFODNN7EXAMPLE",
    "secret_access_key": "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"
  },
  "firstName": "string",
  "lastName": "string",
  "email": "string",
  "companyName": "string",
  "country": "string",
  "featureUpdates": true,
  "securityUpdates": true
}
```

<h3 id="setup-lakefs-and-create-a-first-user-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[Setup](#schemasetup)|true|none|
|» username|body|string|true|an identifier for the user (e.g. jane.doe)|
|» key|body|[AccessKeyCredentials](#schemaaccesskeycredentials)|false|none|
|» firstName|body|string|false|the provided first name|
|» lastName|body|string|false|the provided last name|
|» email|body|string|false|the provided email|
|» companyName|body|string|false|the provided company name|
|» country|body|string|false|the provided country|
|» featureUpdates|body|boolean|false|user preference to receive feature updates|
|» securityUpdates|body|boolean|false|**Deprecated.** Deprecated: no longer used|

> Example responses

> 200 Response

```json
{
  "access_key_id": "string",
  "secret_access_key": "string",
  "creation_date": 0
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 409 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="setup-lakefs-and-create-a-first-user-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|user created successfully|[CredentialsWithSecret](#schemacredentialswithsecret)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|409|Conflict|setup was already called|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="success">
This operation does not require authentication
</aside>

## set repository metadata

<a id="opIdsetRepositoryMetadata"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/metadata \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "metadata": {
      "property1": "string",
      "property2": "string"
    }
  }'
```

`POST /repositories/{repository}/metadata`

Set repository metadata. This will only add or update the provided keys, and will not remove any existing keys.


> Body parameter

```json
{
  "metadata": {
    "property1": "string",
    "property2": "string"
  }
}
```

<h3 id="set-repository-metadata-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|body|body|[RepositoryMetadataSet](#schemarepositorymetadataset)|true|none|
|» metadata|body|object|true|none|
|» » **additionalProperties**|body|string|false|none|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="set-repository-metadata-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|repository metadata set successfully|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## delete repository metadata

<a id="opIddeleteRepositoryMetadata"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/metadata \
  -X DELETE \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "keys": [
      "string"
    ]
  }'
```

`DELETE /repositories/{repository}/metadata`

Delete specified keys from the repository's metadata.


> Body parameter

```json
{
  "keys": [
    "string"
  ]
}
```

<h3 id="delete-repository-metadata-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|body|body|[RepositoryMetadataKeys](#schemarepositorymetadatakeys)|true|none|
|» keys|body|[string]|true|none|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="delete-repository-metadata-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|repository metadata keys deleted successfully|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## Dump repository refs (tags, commits, branches) to object store Deprecated: a new API will introduce long running operations

<a id="opIddumpRefs"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/refs/dump \
  -X PUT \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`PUT /repositories/{repository}/refs/dump`

<h3 id="dump-repository-refs-tags-commits-branches-to-object-store-deprecated-a-new-api-will-introduce-long-running-operations-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|

> Example responses

> 201 Response

```json
{
  "commits_meta_range_id": "string",
  "tags_meta_range_id": "string",
  "branches_meta_range_id": "string"
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="dump-repository-refs-tags-commits-branches-to-object-store-deprecated-a-new-api-will-introduce-long-running-operations-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|refs dump|[RefsDump](#schemarefsdump)|
|400|Bad Request|Validation Error|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## Restore repository refs (tags, commits, branches) from object store. Deprecated: a new API will introduce long running operations

<a id="opIdrestoreRefs"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/refs/restore \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "commits_meta_range_id": "string",
    "tags_meta_range_id": "string",
    "branches_meta_range_id": "string",
    "force": false
  }'
```

`PUT /repositories/{repository}/refs/restore`

> Body parameter

```json
{
  "commits_meta_range_id": "string",
  "tags_meta_range_id": "string",
  "branches_meta_range_id": "string",
  "force": false
}
```

<h3 id="restore-repository-refs-tags-commits-branches-from-object-store-deprecated-a-new-api-will-introduce-long-running-operations-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|body|body|[RefsRestore](#schemarefsrestore)|true|none|
|» commits_meta_range_id|body|string|true|none|
|» tags_meta_range_id|body|string|true|none|
|» branches_meta_range_id|body|string|true|none|
|» force|body|boolean|false|none|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="restore-repository-refs-tags-commits-branches-from-object-store-deprecated-a-new-api-will-introduce-long-running-operations-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|refs successfully loaded|None|
|400|Bad Request|Validation Error|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## create commit record

<a id="opIdCreateCommitRecord"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/commits \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "commit_id": "string",
    "version": 0,
    "committer": "string",
    "message": "string",
    "metarange_id": "string",
    "creation_date": 0,
    "parents": [
      "string"
    ],
    "metadata": {
      "property1": "string",
      "property2": "string"
    },
    "generation": 0,
    "force": false
  }'
```

`POST /repositories/{repository}/commits`

> Body parameter

```json
{
  "commit_id": "string",
  "version": 0,
  "committer": "string",
  "message": "string",
  "metarange_id": "string",
  "creation_date": 0,
  "parents": [
    "string"
  ],
  "metadata": {
    "property1": "string",
    "property2": "string"
  },
  "generation": 0,
  "force": false
}
```

<h3 id="create-commit-record-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|body|body|[CommitRecordCreation](#schemacommitrecordcreation)|true|none|
|» commit_id|body|string|true|id of the commit record|
|» version|body|integer|true|version of the commit record|
|» committer|body|string|true|committer of the commit record|
|» message|body|string|true|message of the commit record|
|» metarange_id|body|string|true|metarange_id of the commit record|
|» creation_date|body|integer(int64)|true|Unix Epoch in seconds|
|» parents|body|[string]|true|parents of the commit record|
|» metadata|body|object|false|metadata of the commit record|
|» » **additionalProperties**|body|string|false|none|
|» generation|body|integer(int64)|true|generation of the commit record|
|» force|body|boolean|false|none|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 403 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="create-commit-record-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|commit record created|None|
|400|Bad Request|Validation Error|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|403|Forbidden|Forbidden|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## uploadObjectPreflight

<a id="opIduploadObjectPreflight"></a>

> Code samples

```bash
curl 'http://localhost:8000/api/v1/repositories/string/branches/string/objects/stage_allowed?path=string' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}/branches/{branch}/objects/stage_allowed`

<h3 id="uploadobjectpreflight-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|branch|path|string|true|none|
|path|query|string|true|relative to the branch|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 403 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="uploadobjectpreflight-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|User has permissions to upload this object. This does not guarantee that the upload will be successful or even possible. It indicates only the permission at the time of calling this endpoint|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|403|Forbidden|Forbidden|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## stage an object's metadata for the given branch

<a id="opIdstageObject"></a>

> Code samples

```bash
curl 'http://localhost:8000/api/v1/repositories/string/branches/string/objects?path=string' \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "physical_address": "string",
    "checksum": "string",
    "size_bytes": 0,
    "mtime": 0,
    "metadata": {
      "property1": "string",
      "property2": "string"
    },
    "content_type": "string",
    "force": false
  }'
```

`PUT /repositories/{repository}/branches/{branch}/objects`

<aside class="warning">
This operation is deprecated
</aside>

> Body parameter

```json
{
  "physical_address": "string",
  "checksum": "string",
  "size_bytes": 0,
  "mtime": 0,
  "metadata": {
    "property1": "string",
    "property2": "string"
  },
  "content_type": "string",
  "force": false
}
```

<h3 id="stage-an-objects-metadata-for-the-given-branch-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|branch|path|string|true|none|
|path|query|string|true|relative to the branch|
|body|body|[ObjectStageCreation](#schemaobjectstagecreation)|true|none|
|» physical_address|body|string|true|none|
|» checksum|body|string|true|none|
|» size_bytes|body|integer(int64)|true|none|
|» mtime|body|integer(int64)|false|Unix Epoch in seconds|
|» metadata|body|[ObjectUserMetadata](#schemaobjectusermetadata)|false|none|
|» content_type|body|string|false|Object media type|
|» force|body|boolean|false|none|

> Example responses

> 201 Response

```json
{
  "path": "string",
  "path_type": "common_prefix",
  "physical_address": "string",
  "physical_address_expiry": 0,
  "checksum": "string",
  "size_bytes": 0,
  "mtime": 0,
  "metadata": {
    "property1": "string",
    "property2": "string"
  },
  "content_type": "string"
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 403 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="stage-an-objects-metadata-for-the-given-branch-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|object metadata|[ObjectStats](#schemaobjectstats)|
|400|Bad Request|Validation Error|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|403|Forbidden|Forbidden|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## creates symlink files corresponding to the given directory

<a id="opIdcreateSymlinkFile"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/refs/string/symlink \
  -X POST \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`POST /repositories/{repository}/refs/{branch}/symlink`

<h3 id="creates-symlink-files-corresponding-to-the-given-directory-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|branch|path|string|true|none|
|location|query|string|false|path to the table data|

> Example responses

> 201 Response

```json
{
  "location": "string"
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="creates-symlink-files-corresponding-to-the-given-directory-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|location created|[StorageURI](#schemastorageuri)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## return a lakeFS metadata object by ID

<a id="opIdgetMetadataObject"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/metadata/object/range/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}/metadata/object/{type}/{object_id}`

<h3 id="return-a-lakefs-metadata-object-by-id-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|presign|query|boolean|false|none|
|repository|path|string|true|none|
|object_id|path|string|true|none|
|type|path|string|true|none|

#### Enumerated Values

|Parameter|Value|
|---|---|
|type|range|
|type|meta_range|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="return-a-lakefs-metadata-object-by-id-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|object content|Inline|
|302|Found|Redirect to a pre-signed URL for the object|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|200|Content-Length|integer|int64|none|
|302|Location|string||none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## setGarbageCollectionRulesPreflight

<a id="opIdsetGarbageCollectionRulesPreflight"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/gc/rules/set_allowed \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}/gc/rules/set_allowed`

<h3 id="setgarbagecollectionrulespreflight-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="setgarbagecollectionrulespreflight-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|User has permissions to set garbage collection rules on this repository|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## internalGetGarbageCollectionRules

<a id="opIdinternalGetGarbageCollectionRules"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/gc/rules \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}/gc/rules`

<aside class="warning">
This operation is deprecated
</aside>

Deprecated; use getGCRules.

<h3 id="internalgetgarbagecollectionrules-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "default_retention_days": 0,
  "branches": [
    {
      "branch_id": "string",
      "retention_days": 0
    }
  ]
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="internalgetgarbagecollectionrules-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|gc rule list|[GarbageCollectionRules](#schemagarbagecollectionrules)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## internalSetGarbageCollectionRules

<a id="opIdinternalSetGarbageCollectionRules"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/gc/rules \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "default_retention_days": 0,
    "branches": [
      {
        "branch_id": "string",
        "retention_days": 0
      }
    ]
  }'
```

`POST /repositories/{repository}/gc/rules`

<aside class="warning">
This operation is deprecated
</aside>

Deprecated; use setGCRules.

> Body parameter

```json
{
  "default_retention_days": 0,
  "branches": [
    {
      "branch_id": "string",
      "retention_days": 0
    }
  ]
}
```

<h3 id="internalsetgarbagecollectionrules-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|body|body|[GarbageCollectionRules](#schemagarbagecollectionrules)|true|none|
|» default_retention_days|body|integer|true|none|
|» branches|body|[[GarbageCollectionRule](#schemagarbagecollectionrule)]|true|none|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="internalsetgarbagecollectionrules-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|set garbage collection rules successfully|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## internalDeleteGarbageCollectionRules

<a id="opIdinternalDeleteGarbageCollectionRules"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/gc/rules \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /repositories/{repository}/gc/rules`

<aside class="warning">
This operation is deprecated
</aside>

Deprecated; use deleteGCRules.

<h3 id="internaldeletegarbagecollectionrules-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="internaldeletegarbagecollectionrules-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|deleted garbage collection rules successfully|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## save lists of active commits for garbage collection

<a id="opIdprepareGarbageCollectionCommits"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/gc/prepare_commits \
  -X POST \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`POST /repositories/{repository}/gc/prepare_commits`

<h3 id="save-lists-of-active-commits-for-garbage-collection-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|

> Example responses

> 201 Response

```json
{
  "run_id": "64eaa103-d726-4a33-bcb8-7c0b4abfe09e",
  "gc_commits_location": "s3://my-storage-namespace/_lakefs/retention/commits",
  "gc_addresses_location": "s3://my-storage-namespace/_lakefs/retention/addresses",
  "gc_commits_presigned_url": "string"
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 403 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="save-lists-of-active-commits-for-garbage-collection-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|paths to commit dataset|[GarbageCollectionPrepareResponse](#schemagarbagecollectionprepareresponse)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|403|Forbidden|Forbidden|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## prepare gc commits

<a id="opIdprepareGarbageCollectionCommitsAsync"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/gc/prepare_commits/async \
  -X POST \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`POST /repositories/{repository}/gc/prepare_commits/async`

<h3 id="prepare-gc-commits-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|

> Example responses

> 202 Response

```json
{
  "id": "string"
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 403 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="prepare-gc-commits-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|GC prepare task started|[TaskCreation](#schemataskcreation)|
|400|Bad Request|Validation Error|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|403|Forbidden|Forbidden|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## get status of prepare gc commits operation

<a id="opIdprepareGarbageCollectionCommitsStatus"></a>

> Code samples

```bash
curl 'http://localhost:8000/api/v1/repositories/string/gc/prepare_commits/status?id=string' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}/gc/prepare_commits/status`

<h3 id="get-status-of-prepare-gc-commits-operation-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|query|string|true|Unique identifier of the prepare GC commits task|
|repository|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "task_id": "string",
  "completed": true,
  "update_time": "1970-01-01T00:00:00Z",
  "result": {
    "run_id": "64eaa103-d726-4a33-bcb8-7c0b4abfe09e",
    "gc_commits_location": "s3://my-storage-namespace/_lakefs/retention/commits",
    "gc_addresses_location": "s3://my-storage-namespace/_lakefs/retention/addresses",
    "gc_commits_presigned_url": "string"
  },
  "error": {
    "message": "string"
  }
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 403 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="get-status-of-prepare-gc-commits-operation-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|prepare GC commits task status|[PrepareGarbageCollectionCommitsStatus](#schemapreparegarbagecollectioncommitsstatus)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|403|Forbidden|Forbidden|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## save repository uncommitted metadata for garbage collection

<a id="opIdprepareGarbageCollectionUncommitted"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/gc/prepare_uncommited \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "continuation_token": "string"
  }'
```

`POST /repositories/{repository}/gc/prepare_uncommited`

> Body parameter

```json
{
  "continuation_token": "string"
}
```

<h3 id="save-repository-uncommitted-metadata-for-garbage-collection-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|body|body|[PrepareGCUncommittedRequest](#schemapreparegcuncommittedrequest)|false|none|
|» continuation_token|body|string|false|none|

> Example responses

> 201 Response

```json
{
  "run_id": "string",
  "gc_uncommitted_location": "string",
  "continuation_token": "string"
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 403 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="save-repository-uncommitted-metadata-for-garbage-collection-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|paths to commit dataset|[PrepareGCUncommittedResponse](#schemapreparegcuncommittedresponse)|
|400|Bad Request|Validation Error|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|403|Forbidden|Forbidden|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## createBranchProtectionRulePreflight

<a id="opIdcreateBranchProtectionRulePreflight"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/branch_protection/set_allowed \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}/branch_protection/set_allowed`

<h3 id="createbranchprotectionrulepreflight-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> 409 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="createbranchprotectionrulepreflight-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|User has permissions to create a branch protection rule in this repository|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|409|Conflict|Resource Conflicts With Target|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## get branch protection rules

<a id="opIdinternalGetBranchProtectionRules"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/branch_protection \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}/branch_protection`

<aside class="warning">
This operation is deprecated
</aside>

<h3 id="get-branch-protection-rules-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|

> Example responses

> 200 Response

```json
[
  {
    "pattern": "stable_*"
  }
]
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="get-branch-protection-rules-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|branch protection rules|Inline|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<h3 id="get-branch-protection-rules-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[BranchProtectionRule](#schemabranchprotectionrule)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## internalCreateBranchProtectionRule

<a id="opIdinternalCreateBranchProtectionRule"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/branch_protection \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "pattern": "stable_*"
  }'
```

`POST /repositories/{repository}/branch_protection`

<aside class="warning">
This operation is deprecated
</aside>

> Body parameter

```json
{
  "pattern": "stable_*"
}
```

<h3 id="internalcreatebranchprotectionrule-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|body|body|[BranchProtectionRule](#schemabranchprotectionrule)|true|none|
|» pattern|body|string|true|fnmatch pattern for the branch name, supporting * and ? wildcards|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="internalcreatebranchprotectionrule-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|branch protection rule created successfully|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## internalDeleteBranchProtectionRule

<a id="opIdinternalDeleteBranchProtectionRule"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/branch_protection \
  -X DELETE \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "pattern": "string"
  }'
```

`DELETE /repositories/{repository}/branch_protection`

<aside class="warning">
This operation is deprecated
</aside>

> Body parameter

```json
{
  "pattern": "string"
}
```

<h3 id="internaldeletebranchprotectionrule-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|body|body|object|true|none|
|» pattern|body|string|true|none|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="internaldeletebranchprotectionrule-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|branch protection rule deleted successfully|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## getLakeFSVersion

<a id="opIdgetLakeFSVersion"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/config/version \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /config/version`

<aside class="warning">
This operation is deprecated
</aside>

get version of lakeFS server

> Example responses

> 200 Response

```json
{
  "version": "string",
  "version_context": "string",
  "latest_version": "string",
  "upgrade_recommended": true,
  "upgrade_url": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

<h3 id="getlakefsversion-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|lakeFS version|[VersionConfig](#schemaversionconfig)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## getStorageConfig

<a id="opIdgetStorageConfig"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/config/storage \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /config/storage`

<aside class="warning">
This operation is deprecated
</aside>

retrieve lakeFS storage configuration

> Example responses

> 200 Response

```json
{
  "blockstore_type": "string",
  "blockstore_namespace_example": "string",
  "blockstore_namespace_ValidityRegex": "string",
  "default_namespace_prefix": "string",
  "pre_sign_support": true,
  "pre_sign_support_ui": true,
  "import_support": true,
  "import_validity_regex": "string",
  "pre_sign_multipart_upload": true,
  "blockstore_id": "string",
  "blockstore_description": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

<h3 id="getstorageconfig-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|lakeFS storage configuration|[StorageConfig](#schemastorageconfig)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## getGarbageCollectionConfig

<a id="opIdgetGarbageCollectionConfig"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/config/garbage-collection \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /config/garbage-collection`

get information of gc settings

> Example responses

> 200 Response

```json
{
  "grace_period": 0
}
```

> 401 Response

```json
{
  "message": "string"
}
```

<h3 id="getgarbagecollectionconfig-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|lakeFS garbage collection config|[GarbageCollectionConfig](#schemagarbagecollectionconfig)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## post stats events, this endpoint is meant for internal use only

<a id="opIdpostStatsEvents"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/statistics \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "events": [
      {
        "class": "string",
        "name": "string",
        "count": 0
      }
    ]
  }'
```

`POST /statistics`

> Body parameter

```json
{
  "events": [
    {
      "class": "string",
      "name": "string",
      "count": 0
    }
  ]
}
```

<h3 id="post-stats-events-this-endpoint-is-meant-for-internal-use-only-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[StatsEventsList](#schemastatseventslist)|true|none|
|» events|body|[[StatsEvent](#schemastatsevent)]|true|none|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="post-stats-events-this-endpoint-is-meant-for-internal-use-only-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|reported successfully|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## get usage report summary

<a id="opIdgetUsageReportSummary"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/usage-report/summary \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /usage-report/summary`

> Example responses

> 200 Response

```json
{
  "installation_id": "string",
  "reports": [
    {
      "year": 0,
      "month": 0,
      "count": 0
    }
  ]
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="get-usage-report-summary-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Usage report|[InstallationUsageReport](#schemainstallationusagereport)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

<h1 id="lakefs-api-auth">auth</h1>

## get current user

<a id="opIdgetCurrentUser"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/user \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /user`

> Example responses

> 200 Response

```json
{
  "user": {
    "id": "string",
    "creation_date": 0,
    "friendly_name": "string",
    "email": "string"
  }
}
```

<h3 id="get-current-user-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|user|[CurrentUser](#schemacurrentuser)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## perform a login

<a id="opIdlogin"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/auth/login \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -d '{
    "access_key_id": "string",
    "secret_access_key": "string"
  }'
```

`POST /auth/login`

> Body parameter

```json
{
  "access_key_id": "string",
  "secret_access_key": "string"
}
```

<h3 id="perform-a-login-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[LoginInformation](#schemalogininformation)|false|none|
|» access_key_id|body|string|true|none|
|» secret_access_key|body|string|true|none|

> Example responses

> 200 Response

```json
{
  "token": "string",
  "token_expiration": 0
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="perform-a-login-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful login|[AuthenticationToken](#schemaauthenticationtoken)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|200|Set-Cookie|string||none|

<aside class="success">
This operation does not require authentication
</aside>

## list users

<a id="opIdlistUsers"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/auth/users \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /auth/users`

<h3 id="list-users-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|prefix|query|string|false|return items prefixed with this value|
|after|query|string|false|return items after this value|
|amount|query|integer|false|how many items to return|

> Example responses

> 200 Response

```json
{
  "pagination": {
    "has_more": true,
    "next_offset": "string",
    "results": 0,
    "max_per_page": 0
  },
  "results": [
    {
      "id": "string",
      "creation_date": 0,
      "friendly_name": "string",
      "email": "string"
    }
  ]
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="list-users-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|user list|[UserList](#schemauserlist)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## create user

<a id="opIdcreateUser"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/auth/users \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "id": "string"
  }'
```

`POST /auth/users`

> Body parameter

```json
{
  "id": "string"
}
```

<h3 id="create-user-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[UserCreation](#schemausercreation)|false|none|
|» id|body|string|true|a unique identifier for the user.|

> Example responses

> 201 Response

```json
{
  "id": "string",
  "creation_date": 0,
  "friendly_name": "string",
  "email": "string"
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 409 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="create-user-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|user|[User](#schemauser)|
|400|Bad Request|validation error|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|409|Conflict|Resource Conflicts With Target|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## get user

<a id="opIdgetUser"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/auth/users/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /auth/users/{userId}`

<h3 id="get-user-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|userId|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "id": "string",
  "creation_date": 0,
  "friendly_name": "string",
  "email": "string"
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="get-user-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|user|[User](#schemauser)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## delete user

<a id="opIddeleteUser"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/auth/users/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /auth/users/{userId}`

<h3 id="delete-user-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|userId|path|string|true|none|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="delete-user-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|user deleted successfully|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## list groups

<a id="opIdlistGroups"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/auth/groups \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /auth/groups`

<h3 id="list-groups-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|prefix|query|string|false|return items prefixed with this value|
|after|query|string|false|return items after this value|
|amount|query|integer|false|how many items to return|

> Example responses

> 200 Response

```json
{
  "pagination": {
    "has_more": true,
    "next_offset": "string",
    "results": 0,
    "max_per_page": 0
  },
  "results": [
    {
      "id": "string",
      "name": "string",
      "description": "string",
      "creation_date": 0
    }
  ]
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="list-groups-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|group list|[GroupList](#schemagrouplist)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## create group

<a id="opIdcreateGroup"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/auth/groups \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "id": "string",
    "description": "string"
  }'
```

`POST /auth/groups`

> Body parameter

```json
{
  "id": "string",
  "description": "string"
}
```

<h3 id="create-group-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[GroupCreation](#schemagroupcreation)|false|none|
|» id|body|string|true|none|
|» description|body|string|false|none|

> Example responses

> 201 Response

```json
{
  "id": "string",
  "name": "string",
  "description": "string",
  "creation_date": 0
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="create-group-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|group|[Group](#schemagroup)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## get group

<a id="opIdgetGroup"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/auth/groups/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /auth/groups/{groupId}`

<h3 id="get-group-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|groupId|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "id": "string",
  "name": "string",
  "description": "string",
  "creation_date": 0
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="get-group-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|group|[Group](#schemagroup)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## delete group

<a id="opIddeleteGroup"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/auth/groups/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /auth/groups/{groupId}`

<h3 id="delete-group-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|groupId|path|string|true|none|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="delete-group-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|group deleted successfully|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## list policies

<a id="opIdlistPolicies"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/auth/policies \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /auth/policies`

<h3 id="list-policies-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|prefix|query|string|false|return items prefixed with this value|
|after|query|string|false|return items after this value|
|amount|query|integer|false|how many items to return|

> Example responses

> 200 Response

```json
{
  "pagination": {
    "has_more": true,
    "next_offset": "string",
    "results": 0,
    "max_per_page": 0
  },
  "results": [
    {
      "id": "string",
      "creation_date": 0,
      "statement": [
        {
          "effect": "allow",
          "resource": "string",
          "action": [
            "string"
          ],
          "condition": {
            "property1": {
              "IpAddress": [
                "192.168.0.1/32",
                "192.168.0.2/32"
              ]
            },
            "property2": {
              "IpAddress": [
                "192.168.0.1/32",
                "192.168.0.2/32"
              ]
            }
          }
        }
      ]
    }
  ]
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="list-policies-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|policy list|[PolicyList](#schemapolicylist)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## create policy

<a id="opIdcreatePolicy"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/auth/policies \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "id": "string",
    "creation_date": 0,
    "statement": [
      {
        "effect": "allow",
        "resource": "string",
        "action": [
          "string"
        ],
        "condition": {
          "property1": {
            "IpAddress": [
              "192.168.0.1/32",
              "192.168.0.2/32"
            ]
          },
          "property2": {
            "IpAddress": [
              "192.168.0.1/32",
              "192.168.0.2/32"
            ]
          }
        }
      }
    ]
  }'
```

`POST /auth/policies`

> Body parameter

```json
{
  "id": "string",
  "creation_date": 0,
  "statement": [
    {
      "effect": "allow",
      "resource": "string",
      "action": [
        "string"
      ],
      "condition": {
        "property1": {
          "IpAddress": [
            "192.168.0.1/32",
            "192.168.0.2/32"
          ]
        },
        "property2": {
          "IpAddress": [
            "192.168.0.1/32",
            "192.168.0.2/32"
          ]
        }
      }
    }
  ]
}
```

<h3 id="create-policy-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[Policy](#schemapolicy)|true|none|
|» id|body|string|true|none|
|» creation_date|body|integer(int64)|false|Unix Epoch in seconds|
|» statement|body|[[Statement](#schemastatement)]|true|none|

> Example responses

> 201 Response

```json
{
  "id": "string",
  "creation_date": 0,
  "statement": [
    {
      "effect": "allow",
      "resource": "string",
      "action": [
        "string"
      ],
      "condition": {
        "property1": {
          "IpAddress": [
            "192.168.0.1/32",
            "192.168.0.2/32"
          ]
        },
        "property2": {
          "IpAddress": [
            "192.168.0.1/32",
            "192.168.0.2/32"
          ]
        }
      }
    }
  ]
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 409 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="create-policy-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|policy|[Policy](#schemapolicy)|
|400|Bad Request|Validation Error|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|409|Conflict|Resource Conflicts With Target|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## get policy

<a id="opIdgetPolicy"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/auth/policies/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /auth/policies/{policyId}`

<h3 id="get-policy-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|policyId|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "id": "string",
  "creation_date": 0,
  "statement": [
    {
      "effect": "allow",
      "resource": "string",
      "action": [
        "string"
      ],
      "condition": {
        "property1": {
          "IpAddress": [
            "192.168.0.1/32",
            "192.168.0.2/32"
          ]
        },
        "property2": {
          "IpAddress": [
            "192.168.0.1/32",
            "192.168.0.2/32"
          ]
        }
      }
    }
  ]
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="get-policy-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|policy|[Policy](#schemapolicy)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## update policy

<a id="opIdupdatePolicy"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/auth/policies/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "id": "string",
    "creation_date": 0,
    "statement": [
      {
        "effect": "allow",
        "resource": "string",
        "action": [
          "string"
        ],
        "condition": {
          "property1": {
            "IpAddress": [
              "192.168.0.1/32",
              "192.168.0.2/32"
            ]
          },
          "property2": {
            "IpAddress": [
              "192.168.0.1/32",
              "192.168.0.2/32"
            ]
          }
        }
      }
    ]
  }'
```

`PUT /auth/policies/{policyId}`

> Body parameter

```json
{
  "id": "string",
  "creation_date": 0,
  "statement": [
    {
      "effect": "allow",
      "resource": "string",
      "action": [
        "string"
      ],
      "condition": {
        "property1": {
          "IpAddress": [
            "192.168.0.1/32",
            "192.168.0.2/32"
          ]
        },
        "property2": {
          "IpAddress": [
            "192.168.0.1/32",
            "192.168.0.2/32"
          ]
        }
      }
    }
  ]
}
```

<h3 id="update-policy-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|policyId|path|string|true|none|
|body|body|[Policy](#schemapolicy)|true|none|
|» id|body|string|true|none|
|» creation_date|body|integer(int64)|false|Unix Epoch in seconds|
|» statement|body|[[Statement](#schemastatement)]|true|none|

> Example responses

> 200 Response

```json
{
  "id": "string",
  "creation_date": 0,
  "statement": [
    {
      "effect": "allow",
      "resource": "string",
      "action": [
        "string"
      ],
      "condition": {
        "property1": {
          "IpAddress": [
            "192.168.0.1/32",
            "192.168.0.2/32"
          ]
        },
        "property2": {
          "IpAddress": [
            "192.168.0.1/32",
            "192.168.0.2/32"
          ]
        }
      }
    }
  ]
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="update-policy-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|policy|[Policy](#schemapolicy)|
|400|Bad Request|Validation Error|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## delete policy

<a id="opIddeletePolicy"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/auth/policies/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /auth/policies/{policyId}`

<h3 id="delete-policy-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|policyId|path|string|true|none|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="delete-policy-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|policy deleted successfully|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## list group members

<a id="opIdlistGroupMembers"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/auth/groups/string/members \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /auth/groups/{groupId}/members`

<h3 id="list-group-members-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|prefix|query|string|false|return items prefixed with this value|
|after|query|string|false|return items after this value|
|amount|query|integer|false|how many items to return|
|groupId|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "pagination": {
    "has_more": true,
    "next_offset": "string",
    "results": 0,
    "max_per_page": 0
  },
  "results": [
    {
      "id": "string",
      "creation_date": 0,
      "friendly_name": "string",
      "email": "string"
    }
  ]
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="list-group-members-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|group member list|[UserList](#schemauserlist)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## add group membership

<a id="opIdaddGroupMembership"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/auth/groups/string/members/string \
  -X PUT \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`PUT /auth/groups/{groupId}/members/{userId}`

<h3 id="add-group-membership-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|groupId|path|string|true|none|
|userId|path|string|true|none|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="add-group-membership-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|membership added successfully|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## delete group membership

<a id="opIddeleteGroupMembership"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/auth/groups/string/members/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /auth/groups/{groupId}/members/{userId}`

<h3 id="delete-group-membership-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|groupId|path|string|true|none|
|userId|path|string|true|none|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="delete-group-membership-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|membership deleted successfully|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## list user credentials

<a id="opIdlistUserCredentials"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/auth/users/string/credentials \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /auth/users/{userId}/credentials`

<h3 id="list-user-credentials-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|prefix|query|string|false|return items prefixed with this value|
|after|query|string|false|return items after this value|
|amount|query|integer|false|how many items to return|
|userId|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "pagination": {
    "has_more": true,
    "next_offset": "string",
    "results": 0,
    "max_per_page": 0
  },
  "results": [
    {
      "access_key_id": "string",
      "creation_date": 0
    }
  ]
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="list-user-credentials-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|credential list|[CredentialsList](#schemacredentialslist)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## create credentials

<a id="opIdcreateCredentials"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/auth/users/string/credentials \
  -X POST \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`POST /auth/users/{userId}/credentials`

<h3 id="create-credentials-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|userId|path|string|true|none|

> Example responses

> 201 Response

```json
{
  "access_key_id": "string",
  "secret_access_key": "string",
  "creation_date": 0
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="create-credentials-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|credentials|[CredentialsWithSecret](#schemacredentialswithsecret)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## get credentials

<a id="opIdgetCredentials"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/auth/users/string/credentials/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /auth/users/{userId}/credentials/{accessKeyId}`

<h3 id="get-credentials-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|userId|path|string|true|none|
|accessKeyId|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "access_key_id": "string",
  "creation_date": 0
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="get-credentials-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|credentials|[Credentials](#schemacredentials)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## delete credentials

<a id="opIddeleteCredentials"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/auth/users/string/credentials/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /auth/users/{userId}/credentials/{accessKeyId}`

<h3 id="delete-credentials-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|userId|path|string|true|none|
|accessKeyId|path|string|true|none|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="delete-credentials-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|credentials deleted successfully|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## list user groups

<a id="opIdlistUserGroups"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/auth/users/string/groups \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /auth/users/{userId}/groups`

<h3 id="list-user-groups-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|prefix|query|string|false|return items prefixed with this value|
|after|query|string|false|return items after this value|
|amount|query|integer|false|how many items to return|
|userId|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "pagination": {
    "has_more": true,
    "next_offset": "string",
    "results": 0,
    "max_per_page": 0
  },
  "results": [
    {
      "id": "string",
      "name": "string",
      "description": "string",
      "creation_date": 0
    }
  ]
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="list-user-groups-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|group list|[GroupList](#schemagrouplist)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## list user policies

<a id="opIdlistUserPolicies"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/auth/users/string/policies \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /auth/users/{userId}/policies`

<h3 id="list-user-policies-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|prefix|query|string|false|return items prefixed with this value|
|after|query|string|false|return items after this value|
|amount|query|integer|false|how many items to return|
|effective|query|boolean|false|will return all distinct policies attached to the user or any of its groups|
|userId|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "pagination": {
    "has_more": true,
    "next_offset": "string",
    "results": 0,
    "max_per_page": 0
  },
  "results": [
    {
      "id": "string",
      "creation_date": 0,
      "statement": [
        {
          "effect": "allow",
          "resource": "string",
          "action": [
            "string"
          ],
          "condition": {
            "property1": {
              "IpAddress": [
                "192.168.0.1/32",
                "192.168.0.2/32"
              ]
            },
            "property2": {
              "IpAddress": [
                "192.168.0.1/32",
                "192.168.0.2/32"
              ]
            }
          }
        }
      ]
    }
  ]
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="list-user-policies-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|policy list|[PolicyList](#schemapolicylist)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## attach policy to user

<a id="opIdattachPolicyToUser"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/auth/users/string/policies/string \
  -X PUT \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`PUT /auth/users/{userId}/policies/{policyId}`

<h3 id="attach-policy-to-user-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|userId|path|string|true|none|
|policyId|path|string|true|none|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="attach-policy-to-user-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|policy attached successfully|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## detach policy from user

<a id="opIddetachPolicyFromUser"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/auth/users/string/policies/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /auth/users/{userId}/policies/{policyId}`

<h3 id="detach-policy-from-user-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|userId|path|string|true|none|
|policyId|path|string|true|none|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="detach-policy-from-user-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|policy detached successfully|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## attach external principal to user

<a id="opIdcreateUserExternalPrincipal"></a>

> Code samples

```bash
curl 'http://localhost:8000/api/v1/auth/users/string/external/principals?principalId=string' \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "settings": {}
  }'
```

`POST /auth/users/{userId}/external/principals`

> Body parameter

```json
{
  "settings": {}
}
```

<h3 id="attach-external-principal-to-user-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|userId|path|string|true|none|
|principalId|query|string|true|none|
|body|body|[ExternalPrincipalCreation](#schemaexternalprincipalcreation)|false|none|
|» settings|body|object|false|none|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> 409 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="attach-external-principal-to-user-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|external principal attached successfully|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|409|Conflict|Resource Conflicts With Target|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## delete external principal from user

<a id="opIddeleteUserExternalPrincipal"></a>

> Code samples

```bash
curl 'http://localhost:8000/api/v1/auth/users/string/external/principals?principalId=string' \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /auth/users/{userId}/external/principals`

<h3 id="delete-external-principal-from-user-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|userId|path|string|true|none|
|principalId|query|string|true|none|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="delete-external-principal-from-user-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|external principal detached successfully|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## list user external policies attached to a user

<a id="opIdlistUserExternalPrincipals"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/auth/users/string/external/principals/ls \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /auth/users/{userId}/external/principals/ls`

<h3 id="list-user-external-policies-attached-to-a-user-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|prefix|query|string|false|return items prefixed with this value|
|after|query|string|false|return items after this value|
|amount|query|integer|false|how many items to return|
|userId|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "pagination": {
    "has_more": true,
    "next_offset": "string",
    "results": 0,
    "max_per_page": 0
  },
  "results": [
    {
      "id": "string",
      "user_id": "string",
      "settings": {}
    }
  ]
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="list-user-external-policies-attached-to-a-user-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|external principals list|[ExternalPrincipalList](#schemaexternalprincipallist)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## describe external principal by id

<a id="opIdgetExternalPrincipal"></a>

> Code samples

```bash
curl 'http://localhost:8000/api/v1/auth/external/principals?principalId=string' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /auth/external/principals`

<h3 id="describe-external-principal-by-id-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|principalId|query|string|true|none|

> Example responses

> 200 Response

```json
{
  "id": "string",
  "user_id": "string",
  "settings": {}
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="describe-external-principal-by-id-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|external principal|[ExternalPrincipal](#schemaexternalprincipal)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## list group policies

<a id="opIdlistGroupPolicies"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/auth/groups/string/policies \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /auth/groups/{groupId}/policies`

<h3 id="list-group-policies-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|prefix|query|string|false|return items prefixed with this value|
|after|query|string|false|return items after this value|
|amount|query|integer|false|how many items to return|
|groupId|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "pagination": {
    "has_more": true,
    "next_offset": "string",
    "results": 0,
    "max_per_page": 0
  },
  "results": [
    {
      "id": "string",
      "creation_date": 0,
      "statement": [
        {
          "effect": "allow",
          "resource": "string",
          "action": [
            "string"
          ],
          "condition": {
            "property1": {
              "IpAddress": [
                "192.168.0.1/32",
                "192.168.0.2/32"
              ]
            },
            "property2": {
              "IpAddress": [
                "192.168.0.1/32",
                "192.168.0.2/32"
              ]
            }
          }
        }
      ]
    }
  ]
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="list-group-policies-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|policy list|[PolicyList](#schemapolicylist)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## attach policy to group

<a id="opIdattachPolicyToGroup"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/auth/groups/string/policies/string \
  -X PUT \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`PUT /auth/groups/{groupId}/policies/{policyId}`

<h3 id="attach-policy-to-group-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|groupId|path|string|true|none|
|policyId|path|string|true|none|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="attach-policy-to-group-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|policy attached successfully|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## detach policy from group

<a id="opIddetachPolicyFromGroup"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/auth/groups/string/policies/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /auth/groups/{groupId}/policies/{policyId}`

<h3 id="detach-policy-from-group-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|groupId|path|string|true|none|
|policyId|path|string|true|none|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="detach-policy-from-group-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|policy detached successfully|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

<h1 id="lakefs-api-external">external</h1>

## perform a login using an external authenticator

<a id="opIdexternalPrincipalLogin"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/auth/external/principal/login \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -d '{
    "token_expiration_duration": 0,
    "identityRequest": {}
  }'
```

`POST /auth/external/principal/login`

> Body parameter

```json
{
  "token_expiration_duration": 0,
  "identityRequest": {}
}
```

<h3 id="perform-a-login-using-an-external-authenticator-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[ExternalLoginInformation](#schemaexternallogininformation)|false|none|
|» token_expiration_duration|body|integer|false|none|
|» identityRequest|body|object|true|none|

> Example responses

> 200 Response

```json
{
  "token": "string",
  "token_expiration": 0
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 403 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="perform-a-login-using-an-external-authenticator-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful external login|[AuthenticationToken](#schemaauthenticationtoken)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|403|Forbidden|Forbidden|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="success">
This operation does not require authentication
</aside>

<h1 id="lakefs-api-experimental">experimental</h1>

## perform a login with STS

<a id="opIdstsLogin"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/sts/login \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -d '{
    "code": "string",
    "state": "string",
    "redirect_uri": "string",
    "ttl_seconds": 0
  }'
```

`POST /sts/login`

> Body parameter

```json
{
  "code": "string",
  "state": "string",
  "redirect_uri": "string",
  "ttl_seconds": 0
}
```

<h3 id="perform-a-login-with-sts-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[StsAuthRequest](#schemastsauthrequest)|true|none|
|» code|body|string|true|none|
|» state|body|string|true|none|
|» redirect_uri|body|string|true|none|
|» ttl_seconds|body|integer(int64)|false|The time-to-live for the generated token in seconds.  The default<br>value is 3600 seconds (1 hour) maximum time allowed is 12 hours.<br>|

> Example responses

> 200 Response

```json
{
  "token": "string",
  "token_expiration": 0
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="perform-a-login-with-sts-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|successful STS login|[AuthenticationToken](#schemaauthenticationtoken)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="success">
This operation does not require authentication
</aside>

## hard reset branch

<a id="opIdhardResetBranch"></a>

> Code samples

```bash
curl 'http://localhost:8000/api/v1/repositories/string/branches/string/hard_reset?ref=string' \
  -X PUT \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`PUT /repositories/{repository}/branches/{branch}/hard_reset`

Relocate branch to refer to ref.  Branch must not contain uncommitted data.

<h3 id="hard-reset-branch-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|ref|query|string|true|After reset, branch will point at this reference.|
|force|query|boolean|false|none|
|repository|path|string|true|none|
|branch|path|string|true|none|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 403 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="hard-reset-branch-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|reset successful|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|403|Forbidden|Forbidden|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## Initiate a multipart upload

<a id="opIdcreatePresignMultipartUpload"></a>

> Code samples

```bash
curl 'http://localhost:8000/api/v1/repositories/string/branches/string/staging/pmpu?path=string' \
  -X POST \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`POST /repositories/{repository}/branches/{branch}/staging/pmpu`

Initiates a multipart upload and returns an upload ID with presigned URLs for each part (optional).
Part numbers starts with 1. Each part except the last one has minimum size depends on the underlying blockstore implementation.
For example working with S3 blockstore, minimum size is 5MB (excluding the last part).


<h3 id="initiate-a-multipart-upload-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|branch|path|string|true|none|
|path|query|string|true|relative to the branch|
|parts|query|integer|false|number of presigned URL parts required to upload|

> Example responses

> 201 Response

```json
{
  "upload_id": "string",
  "physical_address": "string",
  "presigned_urls": [
    "string"
  ]
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="initiate-a-multipart-upload-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Presign multipart upload initiated|[PresignMultipartUpload](#schemapresignmultipartupload)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## Complete a presign multipart upload request

<a id="opIdcompletePresignMultipartUpload"></a>

> Code samples

```bash
curl 'http://localhost:8000/api/v1/repositories/string/branches/string/staging/pmpu/string?path=string' \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "physical_address": "string",
    "parts": [
      {
        "part_number": 0,
        "etag": "string"
      }
    ],
    "user_metadata": {
      "property1": "string",
      "property2": "string"
    },
    "content_type": "string"
  }'
```

`PUT /repositories/{repository}/branches/{branch}/staging/pmpu/{uploadId}`

Completes a presign multipart upload by assembling the uploaded parts.

> Body parameter

```json
{
  "physical_address": "string",
  "parts": [
    {
      "part_number": 0,
      "etag": "string"
    }
  ],
  "user_metadata": {
    "property1": "string",
    "property2": "string"
  },
  "content_type": "string"
}
```

<h3 id="complete-a-presign-multipart-upload-request-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|branch|path|string|true|none|
|uploadId|path|string|true|none|
|path|query|string|true|relative to the branch|
|body|body|[CompletePresignMultipartUpload](#schemacompletepresignmultipartupload)|false|none|
|» physical_address|body|string|true|none|
|» parts|body|[[UploadPart](#schemauploadpart)]|true|List of uploaded parts, should be ordered by ascending part number|
|» user_metadata|body|object|false|none|
|» » **additionalProperties**|body|string|false|none|
|» content_type|body|string|false|Object media type|

> Example responses

> 200 Response

```json
{
  "path": "string",
  "path_type": "common_prefix",
  "physical_address": "string",
  "physical_address_expiry": 0,
  "checksum": "string",
  "size_bytes": 0,
  "mtime": 0,
  "metadata": {
    "property1": "string",
    "property2": "string"
  },
  "content_type": "string"
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> 409 Response

```json
{
  "physical_address": "string",
  "presigned_url": "string",
  "presigned_url_expiry": 0
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="complete-a-presign-multipart-upload-request-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Presign multipart upload completed|[ObjectStats](#schemaobjectstats)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|409|Conflict|conflict with a commit, try here|[StagingLocation](#schemastaginglocation)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## Abort a presign multipart upload

<a id="opIdabortPresignMultipartUpload"></a>

> Code samples

```bash
curl 'http://localhost:8000/api/v1/repositories/string/branches/string/staging/pmpu/string?path=string' \
  -X DELETE \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "physical_address": "string"
  }'
```

`DELETE /repositories/{repository}/branches/{branch}/staging/pmpu/{uploadId}`

Aborts a presign multipart upload.

> Body parameter

```json
{
  "physical_address": "string"
}
```

<h3 id="abort-a-presign-multipart-upload-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|branch|path|string|true|none|
|uploadId|path|string|true|none|
|path|query|string|true|relative to the branch|
|body|body|[AbortPresignMultipartUpload](#schemaabortpresignmultipartupload)|false|none|
|» physical_address|body|string|true|none|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="abort-a-presign-multipart-upload-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|Presign multipart upload aborted|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## uploadPart

<a id="opIduploadPart"></a>

> Code samples

```bash
curl 'http://localhost:8000/api/v1/repositories/string/branches/string/staging/pmpu/string/parts/1?path=string' \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "physical_address": "string"
  }'
```

`PUT /repositories/{repository}/branches/{branch}/staging/pmpu/{uploadId}/parts/{partNumber}`

Return a presigned URL to upload into a presigned multipart upload.

> Body parameter

```json
{
  "physical_address": "string"
}
```

<h3 id="uploadpart-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|branch|path|string|true|none|
|uploadId|path|string|true|none|
|path|query|string|true|none|
|partNumber|path|integer|true|none|
|body|body|[UploadPartFrom](#schemauploadpartfrom)|true|none|
|» physical_address|body|string|true|The physical address (of the entire intended object) returned from<br>createPresignMultipartUpload.<br>|

> Example responses

> 200 Response

```json
{
  "presigned_url": "string"
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="uploadpart-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|presigned URL to use for upload|[UploadTo](#schemauploadto)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## uploadPartCopy

<a id="opIduploadPartCopy"></a>

> Code samples

```bash
curl 'http://localhost:8000/api/v1/repositories/string/branches/string/staging/pmpu/string/parts/1/copy?path=string' \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "physical_address": "string",
    "copy_source": {
      "repository": "string",
      "ref": "string",
      "path": "string",
      "range": "string"
    }
  }'
```

`PUT /repositories/{repository}/branches/{branch}/staging/pmpu/{uploadId}/parts/{partNumber}/copy`

Upload a part by copying part of another object.

> Body parameter

```json
{
  "physical_address": "string",
  "copy_source": {
    "repository": "string",
    "ref": "string",
    "path": "string",
    "range": "string"
  }
}
```

<h3 id="uploadpartcopy-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|branch|path|string|true|none|
|uploadId|path|string|true|none|
|path|query|string|true|none|
|partNumber|path|integer|true|none|
|body|body|[UploadPartCopyFrom](#schemauploadpartcopyfrom)|true|none|
|» physical_address|body|string|true|The physical address (of the entire intended object) returned from<br>createPresignMultipartUpload.<br>|
|» copy_source|body|[CopyPartSource](#schemacopypartsource)|true|Source of copy|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="uploadpartcopy-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|part copied|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|204|ETag|string||none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

<h1 id="lakefs-api-repositories">repositories</h1>

## list repositories

<a id="opIdlistRepositories"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories`

<h3 id="list-repositories-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|prefix|query|string|false|return items prefixed with this value|
|after|query|string|false|return items after this value|
|amount|query|integer|false|how many items to return|
|search|query|string|false|string for searching relevant entries|

> Example responses

> 200 Response

```json
{
  "pagination": {
    "has_more": true,
    "next_offset": "string",
    "results": 0,
    "max_per_page": 0
  },
  "results": [
    {
      "id": "string",
      "creation_date": 0,
      "default_branch": "string",
      "storage_id": "string",
      "storage_namespace": "string",
      "read_only": true
    }
  ]
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="list-repositories-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|repository list|[RepositoryList](#schemarepositorylist)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## create repository

<a id="opIdcreateRepository"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "name": "string",
    "storage_id": "string",
    "storage_namespace": "s3://example-bucket/",
    "default_branch": "main",
    "sample_data": true,
    "read_only": true
  }'
```

`POST /repositories`

> Body parameter

```json
{
  "name": "string",
  "storage_id": "string",
  "storage_namespace": "s3://example-bucket/",
  "default_branch": "main",
  "sample_data": true,
  "read_only": true
}
```

<h3 id="create-repository-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|bare|query|boolean|false|If true, create a bare repository with no initial commit and branch|
|body|body|[RepositoryCreation](#schemarepositorycreation)|true|none|
|» name|body|string|true|none|
|» storage_id|body|string|false|Unique identifier of the underlying data store. *EXPERIMENTAL*|
|» storage_namespace|body|string|true|Filesystem URI to store the underlying data in (e.g. "s3://my-bucket/some/path/")|
|» default_branch|body|string|false|none|
|» sample_data|body|boolean|false|none|
|» read_only|body|boolean|false|none|

> Example responses

> 201 Response

```json
{
  "id": "string",
  "creation_date": 0,
  "default_branch": "string",
  "storage_id": "string",
  "storage_namespace": "string",
  "read_only": true
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 409 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="create-repository-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|repository|[Repository](#schemarepository)|
|400|Bad Request|Validation Error|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|409|Conflict|Resource Conflicts With Target|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## get repository

<a id="opIdgetRepository"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}`

<h3 id="get-repository-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "id": "string",
  "creation_date": 0,
  "default_branch": "string",
  "storage_id": "string",
  "storage_namespace": "string",
  "read_only": true
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="get-repository-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|repository|[Repository](#schemarepository)|
|400|Bad Request|Validation Error|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## delete repository

<a id="opIddeleteRepository"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /repositories/{repository}`

<h3 id="delete-repository-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|force|query|boolean|false|Bypass read-only protection and delete the repository|
|repository|path|string|true|none|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="delete-repository-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|repository deleted successfully|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## get repository metadata

<a id="opIdgetRepositoryMetadata"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/metadata \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}/metadata`

<h3 id="get-repository-metadata-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "property1": "string",
  "property2": "string"
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="get-repository-metadata-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|repository metadata|[RepositoryMetadata](#schemarepositorymetadata)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## get repository GC rules

<a id="opIdgetGCRules"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/settings/gc_rules \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}/settings/gc_rules`

<h3 id="get-repository-gc-rules-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "default_retention_days": 0,
  "branches": [
    {
      "branch_id": "string",
      "retention_days": 0
    }
  ]
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="get-repository-gc-rules-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|repository GC rules|[GarbageCollectionRules](#schemagarbagecollectionrules)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## setGCRules

<a id="opIdsetGCRules"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/settings/gc_rules \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "default_retention_days": 0,
    "branches": [
      {
        "branch_id": "string",
        "retention_days": 0
      }
    ]
  }'
```

`PUT /repositories/{repository}/settings/gc_rules`

> Body parameter

```json
{
  "default_retention_days": 0,
  "branches": [
    {
      "branch_id": "string",
      "retention_days": 0
    }
  ]
}
```

<h3 id="setgcrules-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|body|body|[GarbageCollectionRules](#schemagarbagecollectionrules)|true|none|
|» default_retention_days|body|integer|true|none|
|» branches|body|[[GarbageCollectionRule](#schemagarbagecollectionrule)]|true|none|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 403 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="setgcrules-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|set garbage collection rules successfully|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|403|Forbidden|Forbidden|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## deleteGCRules

<a id="opIddeleteGCRules"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/settings/gc_rules \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /repositories/{repository}/settings/gc_rules`

<h3 id="deletegcrules-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 403 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="deletegcrules-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|deleted garbage collection rules successfully|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|403|Forbidden|Forbidden|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## get branch protection rules

<a id="opIdgetBranchProtectionRules"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/settings/branch_protection \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}/settings/branch_protection`

<h3 id="get-branch-protection-rules-1-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|

> Example responses

> 200 Response

```json
[
  {
    "pattern": "stable_*"
  }
]
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="get-branch-protection-rules-1-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|branch protection rules|Inline|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<h3 id="get-branch-protection-rules-1-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[BranchProtectionRule](#schemabranchprotectionrule)]|false|none|none|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|200|ETag|string||none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## setBranchProtectionRules

<a id="opIdsetBranchProtectionRules"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/settings/branch_protection \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '[
    {
      "pattern": "stable_*"
    }
  ]'
```

`PUT /repositories/{repository}/settings/branch_protection`

> Body parameter

```json
[
  {
    "pattern": "stable_*"
  }
]
```

<h3 id="setbranchprotectionrules-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|If-Match|header|string|false|if provided, the branch protection rules will be updated only if the current ETag match the provided value|
|repository|path|string|true|none|
|body|body|[[BranchProtectionRule](#schemabranchprotectionrule)]|true|none|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 403 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> 412 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="setbranchprotectionrules-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|branch protection rule created successfully|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|403|Forbidden|Forbidden|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|412|Precondition Failed|Precondition Failed|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## Status of a repository dump task

<a id="opIddumpStatus"></a>

> Code samples

```bash
curl 'http://localhost:8000/api/v1/repositories/string/dump?task_id=string' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}/dump`

<h3 id="status-of-a-repository-dump-task-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|task_id|query|string|true|none|
|repository|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "id": "string",
  "done": true,
  "update_time": "1970-01-01T00:00:00Z",
  "error": "string",
  "refs": {
    "commits_meta_range_id": "string",
    "tags_meta_range_id": "string",
    "branches_meta_range_id": "string"
  }
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="status-of-a-repository-dump-task-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|dump task status|[RepositoryDumpStatus](#schemarepositorydumpstatus)|
|400|Bad Request|Validation Error|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## Backup the repository metadata (tags, commits, branches) and save the backup to the object store.

<a id="opIddumpSubmit"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/dump \
  -X POST \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`POST /repositories/{repository}/dump`

<h3 id="backup-the-repository-metadata-tags-commits-branches-and-save-the-backup-to-the-object-store-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|

> Example responses

> 202 Response

```json
{
  "id": "string"
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="backup-the-repository-metadata-tags-commits-branches-and-save-the-backup-to-the-object-store-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|dump task information|[TaskInfo](#schemataskinfo)|
|400|Bad Request|Validation Error|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## Status of a restore request

<a id="opIdrestoreStatus"></a>

> Code samples

```bash
curl 'http://localhost:8000/api/v1/repositories/string/restore?task_id=string' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}/restore`

<h3 id="status-of-a-restore-request-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|task_id|query|string|true|none|
|repository|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "id": "string",
  "done": true,
  "update_time": "1970-01-01T00:00:00Z",
  "error": "string"
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="status-of-a-restore-request-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|restore task status|[RepositoryRestoreStatus](#schemarepositoryrestorestatus)|
|400|Bad Request|Validation Error|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## Restore repository from a dump in the object store

<a id="opIdrestoreSubmit"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/restore \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "commits_meta_range_id": "string",
    "tags_meta_range_id": "string",
    "branches_meta_range_id": "string",
    "force": false
  }'
```

`POST /repositories/{repository}/restore`

> Body parameter

```json
{
  "commits_meta_range_id": "string",
  "tags_meta_range_id": "string",
  "branches_meta_range_id": "string",
  "force": false
}
```

<h3 id="restore-repository-from-a-dump-in-the-object-store-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|body|body|[RefsRestore](#schemarefsrestore)|true|none|
|» commits_meta_range_id|body|string|true|none|
|» tags_meta_range_id|body|string|true|none|
|» branches_meta_range_id|body|string|true|none|
|» force|body|boolean|false|none|

> Example responses

> 202 Response

```json
{
  "id": "string"
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 403 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="restore-repository-from-a-dump-in-the-object-store-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|restore task created|[TaskInfo](#schemataskinfo)|
|400|Bad Request|Validation Error|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|403|Forbidden|Forbidden|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

<h1 id="lakefs-api-tags">tags</h1>

## list tags

<a id="opIdlistTags"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/tags \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}/tags`

<h3 id="list-tags-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|prefix|query|string|false|return items prefixed with this value|
|after|query|string|false|return items after this value|
|amount|query|integer|false|how many items to return|
|repository|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "pagination": {
    "has_more": true,
    "next_offset": "string",
    "results": 0,
    "max_per_page": 0
  },
  "results": [
    {
      "id": "string",
      "commit_id": "string"
    }
  ]
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="list-tags-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|tag list|[RefList](#schemareflist)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## create tag

<a id="opIdcreateTag"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/tags \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "id": "string",
    "ref": "string",
    "force": false
  }'
```

`POST /repositories/{repository}/tags`

> Body parameter

```json
{
  "id": "string",
  "ref": "string",
  "force": false
}
```

<h3 id="create-tag-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|body|body|[TagCreation](#schematagcreation)|true|none|
|» id|body|string|true|ID of tag to create|
|» ref|body|string|true|the commit to tag|
|» force|body|boolean|false|none|

> Example responses

> 201 Response

```json
{
  "id": "string",
  "commit_id": "string"
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 403 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> 409 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="create-tag-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|tag|[Ref](#schemaref)|
|400|Bad Request|Validation Error|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|403|Forbidden|Forbidden|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|409|Conflict|Resource Conflicts With Target|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## get tag

<a id="opIdgetTag"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/tags/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}/tags/{tag}`

<h3 id="get-tag-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|tag|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "id": "string",
  "commit_id": "string"
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="get-tag-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|tag|[Ref](#schemaref)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## delete tag

<a id="opIddeleteTag"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/tags/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /repositories/{repository}/tags/{tag}`

<h3 id="delete-tag-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|force|query|boolean|false|none|
|repository|path|string|true|none|
|tag|path|string|true|none|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 403 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="delete-tag-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|tag deleted successfully|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|403|Forbidden|Forbidden|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

<h1 id="lakefs-api-branches">branches</h1>

## list branches

<a id="opIdlistBranches"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/branches \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}/branches`

<h3 id="list-branches-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|prefix|query|string|false|return items prefixed with this value|
|after|query|string|false|return items after this value|
|amount|query|integer|false|how many items to return|
|show_hidden|query|boolean|false|none|
|repository|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "pagination": {
    "has_more": true,
    "next_offset": "string",
    "results": 0,
    "max_per_page": 0
  },
  "results": [
    {
      "id": "string",
      "commit_id": "string"
    }
  ]
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="list-branches-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|branch list|[RefList](#schemareflist)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## create branch

<a id="opIdcreateBranch"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/branches \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "name": "string",
    "source": "string",
    "force": false,
    "hidden": false
  }'
```

`POST /repositories/{repository}/branches`

> Body parameter

```json
{
  "name": "string",
  "source": "string",
  "force": false,
  "hidden": false
}
```

<h3 id="create-branch-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|body|body|[BranchCreation](#schemabranchcreation)|true|none|
|» name|body|string|true|none|
|» source|body|string|true|none|
|» force|body|boolean|false|none|
|» hidden|body|boolean|false|When set, branch will not show up when listing branches by default. *EXPERIMENTAL*|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 403 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> 409 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="create-branch-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|reference|Inline|
|400|Bad Request|Validation Error|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|403|Forbidden|Forbidden|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|409|Conflict|Resource Conflicts With Target|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## get branch

<a id="opIdgetBranch"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/branches/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}/branches/{branch}`

<h3 id="get-branch-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|branch|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "id": "string",
  "commit_id": "string"
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="get-branch-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|branch|[Ref](#schemaref)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## reset branch

<a id="opIdresetBranch"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/branches/string \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "type": "object",
    "path": "string",
    "force": false
  }'
```

`PUT /repositories/{repository}/branches/{branch}`

> Body parameter

```json
{
  "type": "object",
  "path": "string",
  "force": false
}
```

<h3 id="reset-branch-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|branch|path|string|true|none|
|body|body|[ResetCreation](#schemaresetcreation)|true|none|
|» type|body|string|true|What to reset according to path.|
|» path|body|string|false|none|
|» force|body|boolean|false|none|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» type|object|
|» type|common_prefix|
|» type|reset|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 403 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="reset-branch-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|reset successful|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|403|Forbidden|Forbidden|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## delete branch

<a id="opIddeleteBranch"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/branches/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /repositories/{repository}/branches/{branch}`

<h3 id="delete-branch-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|force|query|boolean|false|none|
|repository|path|string|true|none|
|branch|path|string|true|none|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 403 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="delete-branch-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|branch deleted successfully|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|403|Forbidden|Forbidden|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## revert

<a id="opIdrevertBranch"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/branches/string/revert \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "ref": "string",
    "commit_overrides": {
      "message": "string",
      "metadata": {
        "property1": "string",
        "property2": "string"
      }
    },
    "parent_number": 0,
    "force": false,
    "allow_empty": false
  }'
```

`POST /repositories/{repository}/branches/{branch}/revert`

> Body parameter

```json
{
  "ref": "string",
  "commit_overrides": {
    "message": "string",
    "metadata": {
      "property1": "string",
      "property2": "string"
    }
  },
  "parent_number": 0,
  "force": false,
  "allow_empty": false
}
```

<h3 id="revert-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|branch|path|string|true|none|
|body|body|[RevertCreation](#schemarevertcreation)|true|none|
|» ref|body|string|true|the commit to revert, given by a ref|
|» commit_overrides|body|[CommitOverrides](#schemacommitoverrides)|false|none|
|» parent_number|body|integer|true|when reverting a merge commit, the parent number (starting from 1) relative to which to perform the revert.|
|» force|body|boolean|false|none|
|» allow_empty|body|boolean|false|allow empty commit (revert without changes)|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 403 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> 409 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="revert-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|revert successful|None|
|400|Bad Request|Validation Error|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|403|Forbidden|Forbidden|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|409|Conflict|Conflict Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## Replay the changes from the given commit on the branch

<a id="opIdcherryPick"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/branches/string/cherry-pick \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "ref": "string",
    "parent_number": 0,
    "commit_overrides": {
      "message": "string",
      "metadata": {
        "property1": "string",
        "property2": "string"
      }
    },
    "force": false
  }'
```

`POST /repositories/{repository}/branches/{branch}/cherry-pick`

> Body parameter

```json
{
  "ref": "string",
  "parent_number": 0,
  "commit_overrides": {
    "message": "string",
    "metadata": {
      "property1": "string",
      "property2": "string"
    }
  },
  "force": false
}
```

<h3 id="replay-the-changes-from-the-given-commit-on-the-branch-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|branch|path|string|true|none|
|body|body|[CherryPickCreation](#schemacherrypickcreation)|true|none|
|» ref|body|string|true|the commit to cherry-pick, given by a ref|
|» parent_number|body|integer|false|When cherry-picking a merge commit, the parent number (starting from 1) with which to perform the diff.<br>The default branch is parent 1.<br>|
|» commit_overrides|body|[CommitOverrides](#schemacommitoverrides)|false|none|
|» force|body|boolean|false|none|

> Example responses

> 201 Response

```json
{
  "id": "string",
  "parents": [
    "string"
  ],
  "committer": "string",
  "message": "string",
  "creation_date": 0,
  "meta_range_id": "string",
  "metadata": {
    "property1": "string",
    "property2": "string"
  },
  "generation": 0,
  "version": 0
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 403 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> 409 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="replay-the-changes-from-the-given-commit-on-the-branch-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|the cherry-pick commit|[Commit](#schemacommit)|
|400|Bad Request|Validation Error|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|403|Forbidden|Forbidden|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|409|Conflict|Conflict Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## diff branch

<a id="opIddiffBranch"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/branches/string/diff \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}/branches/{branch}/diff`

<h3 id="diff-branch-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|after|query|string|false|return items after this value|
|amount|query|integer|false|how many items to return|
|prefix|query|string|false|return items prefixed with this value|
|delimiter|query|string|false|delimiter used to group common prefixes by|
|repository|path|string|true|none|
|branch|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "pagination": {
    "has_more": true,
    "next_offset": "string",
    "results": 0,
    "max_per_page": 0
  },
  "results": [
    {
      "type": "added",
      "path": "string",
      "path_type": "common_prefix",
      "size_bytes": 0,
      "right": {
        "checksum": "string",
        "mtime": 0,
        "content_type": "string",
        "metadata": {
          "property1": "string",
          "property2": "string"
        }
      }
    }
  ]
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="diff-branch-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|diff of branch uncommitted changes|[DiffList](#schemadifflist)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

<h1 id="lakefs-api-refs">refs</h1>

## get commit log from ref. If both objects and prefixes are empty, return all commits.

<a id="opIdlogCommits"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/refs/string/commits \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}/refs/{ref}/commits`

<h3 id="get-commit-log-from-ref-if-both-objects-and-prefixes-are-empty-return-all-commits-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|after|query|string|false|return items after this value|
|amount|query|integer|false|how many items to return|
|objects|query|[string]|false|list of paths, each element is a path of a specific object|
|prefixes|query|[string]|false|list of paths, each element is a path of a prefix|
|limit|query|boolean|false|limit the number of items in return to 'amount'. Without further indication on actual number of items.|
|first_parent|query|boolean|false|if set to true, follow only the first parent upon reaching a merge commit|
|since|query|string(date-time)|false|Show commits more recent than a specific date-time. In case used with stop_at parameter, will stop at the first commit that meets any of the conditions.|
|stop_at|query|string|false|A reference to stop at. In case used with since parameter, will stop at the first commit that meets any of the conditions.|
|repository|path|string|true|none|
|ref|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "pagination": {
    "has_more": true,
    "next_offset": "string",
    "results": 0,
    "max_per_page": 0
  },
  "results": [
    {
      "id": "string",
      "parents": [
        "string"
      ],
      "committer": "string",
      "message": "string",
      "creation_date": 0,
      "meta_range_id": "string",
      "metadata": {
        "property1": "string",
        "property2": "string"
      },
      "generation": 0,
      "version": 0
    }
  ]
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="get-commit-log-from-ref-if-both-objects-and-prefixes-are-empty-return-all-commits-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|commit log|[CommitList](#schemacommitlist)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## find the merge base for 2 references

<a id="opIdfindMergeBase"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/refs/string/merge/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}/refs/{sourceRef}/merge/{destinationBranch}`

<h3 id="find-the-merge-base-for-2-references-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|sourceRef|path|string|true|source ref|
|destinationBranch|path|string|true|destination branch name|

> Example responses

> 200 Response

```json
{
  "source_commit_id": "string",
  "destination_commit_id": "string",
  "base_commit_id": "string"
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="find-the-merge-base-for-2-references-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Found the merge base|[FindMergeBaseResult](#schemafindmergebaseresult)|
|400|Bad Request|Validation Error|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## merge references

<a id="opIdmergeIntoBranch"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/refs/string/merge/string \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "message": "string",
    "metadata": {
      "property1": "string",
      "property2": "string"
    },
    "strategy": "string",
    "force": false,
    "allow_empty": false,
    "squash_merge": false
  }'
```

`POST /repositories/{repository}/refs/{sourceRef}/merge/{destinationBranch}`

> Body parameter

```json
{
  "message": "string",
  "metadata": {
    "property1": "string",
    "property2": "string"
  },
  "strategy": "string",
  "force": false,
  "allow_empty": false,
  "squash_merge": false
}
```

<h3 id="merge-references-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|sourceRef|path|string|true|source ref|
|destinationBranch|path|string|true|destination branch name|
|body|body|[Merge](#schemamerge)|false|none|
|» message|body|string|false|none|
|» metadata|body|object|false|none|
|» » **additionalProperties**|body|string|false|none|
|» strategy|body|string|false|In case of a merge conflict, this option will force the merge process to automatically favor changes from the dest branch ('dest-wins') or from the source branch('source-wins'). In case no selection is made, the merge process will fail in case of a conflict|
|» force|body|boolean|false|Allow merge into a read-only branch or into a branch with the same content|
|» allow_empty|body|boolean|false|Allow merge when the branches have the same content|
|» squash_merge|body|boolean|false|If set, set only the destination branch as a parent, which "squashes" the merge to<br>appear as a single commit on the destination branch.  The source commit is no longer<br>a part of the merge commit; consider adding it to the 'metadata' or 'message'<br>fields.  This behaves like a GitHub or GitLab "squash merge", or in Git terms 'git<br>merge --squash; git commit ...'.<br>|

> Example responses

> 200 Response

```json
{
  "reference": "string"
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 403 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> 409 Response

```json
{
  "reference": "string"
}
```

> 412 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="merge-references-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|merge completed|[MergeResult](#schemamergeresult)|
|400|Bad Request|Validation Error|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|403|Forbidden|Forbidden|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|409|Conflict|Conflict<br>Deprecated: content schema will return Error format and not an empty MergeResult<br>|[MergeResult](#schemamergeresult)|
|412|Precondition Failed|precondition failed (e.g. a pre-merge hook returned a failure)|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## diff references

<a id="opIddiffRefs"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/refs/string/diff/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}/refs/{leftRef}/diff/{rightRef}`

<h3 id="diff-references-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|leftRef|path|string|true|a reference (could be either a branch or a commit ID)|
|rightRef|path|string|true|a reference (could be either a branch or a commit ID) to compare against|
|after|query|string|false|return items after this value|
|amount|query|integer|false|how many items to return|
|prefix|query|string|false|return items prefixed with this value|
|delimiter|query|string|false|delimiter used to group common prefixes by|
|type|query|string|false|none|
|include_right_stats|query|boolean|false|If set to true, the diff will include right-side object stats. *EXPERIMENTAL*|

#### Enumerated Values

|Parameter|Value|
|---|---|
|type|two_dot|
|type|three_dot|

> Example responses

> 200 Response

```json
{
  "pagination": {
    "has_more": true,
    "next_offset": "string",
    "results": 0,
    "max_per_page": 0
  },
  "results": [
    {
      "type": "added",
      "path": "string",
      "path_type": "common_prefix",
      "size_bytes": 0,
      "right": {
        "checksum": "string",
        "mtime": 0,
        "content_type": "string",
        "metadata": {
          "property1": "string",
          "property2": "string"
        }
      }
    }
  ]
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="diff-references-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|diff between refs|[DiffList](#schemadifflist)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

<h1 id="lakefs-api-commits">commits</h1>

## create commit

<a id="opIdcommit"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/branches/string/commits \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "message": "string",
    "metadata": {
      "property1": "string",
      "property2": "string"
    },
    "date": 0,
    "allow_empty": false,
    "force": false
  }'
```

`POST /repositories/{repository}/branches/{branch}/commits`

> Body parameter

```json
{
  "message": "string",
  "metadata": {
    "property1": "string",
    "property2": "string"
  },
  "date": 0,
  "allow_empty": false,
  "force": false
}
```

<h3 id="create-commit-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|source_metarange|query|string|false|The source metarange to commit. Branch must not have uncommitted changes.|
|repository|path|string|true|none|
|branch|path|string|true|none|
|body|body|[CommitCreation](#schemacommitcreation)|true|none|
|» message|body|string|true|none|
|» metadata|body|object|false|none|
|» » **additionalProperties**|body|string|false|none|
|» date|body|integer(int64)|false|set date to override creation date in the commit (Unix Epoch in seconds)|
|» allow_empty|body|boolean|false|sets whether a commit can contain no changes|
|» force|body|boolean|false|none|

> Example responses

> 201 Response

```json
{
  "id": "string",
  "parents": [
    "string"
  ],
  "committer": "string",
  "message": "string",
  "creation_date": 0,
  "meta_range_id": "string",
  "metadata": {
    "property1": "string",
    "property2": "string"
  },
  "generation": 0,
  "version": 0
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 403 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> 409 Response

```json
{
  "message": "string"
}
```

> 412 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="create-commit-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|commit|[Commit](#schemacommit)|
|400|Bad Request|Validation Error|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|403|Forbidden|Forbidden|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|409|Conflict|Resource Conflicts With Target|[Error](#schemaerror)|
|412|Precondition Failed|Precondition Failed|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## get commit

<a id="opIdgetCommit"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/commits/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}/commits/{commitId}`

<h3 id="get-commit-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|commitId|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "id": "string",
  "parents": [
    "string"
  ],
  "committer": "string",
  "message": "string",
  "creation_date": 0,
  "meta_range_id": "string",
  "metadata": {
    "property1": "string",
    "property2": "string"
  },
  "generation": 0,
  "version": 0
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="get-commit-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|commit|[Commit](#schemacommit)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

<h1 id="lakefs-api-objects">objects</h1>

## get object content

<a id="opIdgetObject"></a>

> Code samples

```bash
curl 'http://localhost:8000/api/v1/repositories/string/refs/string/objects?path=string' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}/refs/{ref}/objects`

<h3 id="get-object-content-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|Range|header|string|false|Byte range to retrieve|
|If-None-Match|header|string|false|Returns response only if the object does not have a matching ETag|
|presign|query|boolean|false|none|
|repository|path|string|true|none|
|ref|path|string|true|a reference (could be either a branch or a commit ID)|
|path|query|string|true|relative to the ref|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> 410 Response

```json
{
  "message": "string"
}
```

> 416 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="get-object-content-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|object content|Inline|
|206|Partial Content|partial object content|Inline|
|302|Found|Redirect to a pre-signed URL for the object|None|
|304|Not Modified|Content not modified|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|410|Gone|object expired|[Error](#schemaerror)|
|416|Range Not Satisfiable|Requested Range Not Satisfiable|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|200|Content-Length|integer|int64|none|
|200|Last-Modified|string||none|
|200|ETag|string||none|
|206|Content-Length|integer|int64|none|
|206|Content-Range|string||none|
|206|Last-Modified|string||none|
|206|ETag|string||none|
|302|Location|string||none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## check if object exists

<a id="opIdheadObject"></a>

> Code samples

```bash
curl 'http://localhost:8000/api/v1/repositories/string/refs/string/objects?path=string' \
  -X HEAD \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`HEAD /repositories/{repository}/refs/{ref}/objects`

<h3 id="check-if-object-exists-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|Range|header|string|false|Byte range to retrieve|
|repository|path|string|true|none|
|ref|path|string|true|a reference (could be either a branch or a commit ID)|
|path|query|string|true|relative to the ref|

<h3 id="check-if-object-exists-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|object exists|None|
|206|Partial Content|partial object content info|None|
|400|Bad Request|Bad Request|None|
|401|Unauthorized|Unauthorized|None|
|404|Not Found|object not found|None|
|410|Gone|object expired|None|
|416|Range Not Satisfiable|Requested Range Not Satisfiable|None|
|429|Too Many Requests|too many requests|None|
|default|Default|internal server error|None|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|200|Content-Length|integer|int64|none|
|200|Last-Modified|string||none|
|200|ETag|string||none|
|206|Content-Length|integer|int64|none|
|206|Content-Range|string||none|
|206|Last-Modified|string||none|
|206|ETag|string||none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## uploadObject

<a id="opIduploadObject"></a>

> Code samples

```bash
curl 'http://localhost:8000/api/v1/repositories/string/branches/string/objects?path=string' \
  -X POST \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -F 'content=@/path/to/file'
```

`POST /repositories/{repository}/branches/{branch}/objects`

> Body parameter

```yaml
content: string
```

<h3 id="uploadobject-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|If-None-Match|header|string|false|Set to "*" to atomically allow the upload only if the key has no object yet. Other values are not supported.|
|If-Match|header|string|false|Set to the object's ETag to atomically allow operations only if the object's current ETag matches the provided value.|
|storageClass|query|string|false|**Deprecated.** Deprecated, this capability will not be supported in future releases.|
|force|query|boolean|false|none|
|repository|path|string|true|none|
|branch|path|string|true|none|
|path|query|string|true|relative to the branch|
|body|body|object|false|none|
|» content|body|string(binary)|false|Only a single file per upload which must be named "content".|

> Example responses

> 201 Response

```json
{
  "path": "string",
  "path_type": "common_prefix",
  "physical_address": "string",
  "physical_address_expiry": 0,
  "checksum": "string",
  "size_bytes": 0,
  "mtime": 0,
  "metadata": {
    "property1": "string",
    "property2": "string"
  },
  "content_type": "string"
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 403 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> 412 Response

```json
{
  "message": "string"
}
```

> 501 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="uploadobject-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|object metadata|[ObjectStats](#schemaobjectstats)|
|400|Bad Request|Validation Error|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|403|Forbidden|Forbidden|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|412|Precondition Failed|Precondition Failed|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|501|Not Implemented|Not Implemented|[Error](#schemaerror)|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## delete object. Missing objects will not return a NotFound error.

<a id="opIddeleteObject"></a>

> Code samples

```bash
curl 'http://localhost:8000/api/v1/repositories/string/branches/string/objects?path=string' \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /repositories/{repository}/branches/{branch}/objects`

<h3 id="delete-object-missing-objects-will-not-return-a-notfound-error-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|force|query|boolean|false|none|
|no_tombstone|query|boolean|false|delete entry without tombstone when possible *EXPERIMENTAL*|
|repository|path|string|true|none|
|branch|path|string|true|none|
|path|query|string|true|relative to the branch|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 403 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="delete-object-missing-objects-will-not-return-a-notfound-error-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|object deleted successfully|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|403|Forbidden|Forbidden|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## delete objects. Missing objects will not return a NotFound error.

<a id="opIddeleteObjects"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/branches/string/objects/delete \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "paths": [
      "string"
    ]
  }'
```

`POST /repositories/{repository}/branches/{branch}/objects/delete`

> Body parameter

```json
{
  "paths": [
    "string"
  ]
}
```

<h3 id="delete-objects-missing-objects-will-not-return-a-notfound-error-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|branch|path|string|true|none|
|force|query|boolean|false|none|
|no_tombstone|query|boolean|false|delete entry without tombstone when possible *EXPERIMENTAL*|
|body|body|[PathList](#schemapathlist)|true|none|
|» paths|body|[string]|true|none|

> Example responses

> 200 Response

```json
{
  "errors": [
    {
      "status_code": 0,
      "message": "string",
      "path": "string"
    }
  ]
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 403 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="delete-objects-missing-objects-will-not-return-a-notfound-error-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Delete objects response|[ObjectErrorList](#schemaobjecterrorlist)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|403|Forbidden|Forbidden|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## create a copy of an object

<a id="opIdcopyObject"></a>

> Code samples

```bash
curl 'http://localhost:8000/api/v1/repositories/string/branches/string/objects/copy?dest_path=string' \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "src_path": "string",
    "src_ref": "string",
    "force": false,
    "shallow": false
  }'
```

`POST /repositories/{repository}/branches/{branch}/objects/copy`

> Body parameter

```json
{
  "src_path": "string",
  "src_ref": "string",
  "force": false,
  "shallow": false
}
```

<h3 id="create-a-copy-of-an-object-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|branch|path|string|true|destination branch for the copy|
|dest_path|query|string|true|destination path relative to the branch|
|body|body|[ObjectCopyCreation](#schemaobjectcopycreation)|true|none|
|» src_path|body|string|true|path of the copied object relative to the ref|
|» src_ref|body|string|false|a reference, if empty uses the provided branch as ref|
|» force|body|boolean|false|none|
|» shallow|body|boolean|false|Create a shallow copy of the object (without copying the actual data). At the moment shallow copy only works for same repository and branch. <br>Please note that shallow copied objects might be in contention with garbage collection and branch retention policies - use with caution.<br>|

> Example responses

> 201 Response

```json
{
  "path": "string",
  "path_type": "common_prefix",
  "physical_address": "string",
  "physical_address_expiry": 0,
  "checksum": "string",
  "size_bytes": 0,
  "mtime": 0,
  "metadata": {
    "property1": "string",
    "property2": "string"
  },
  "content_type": "string"
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 403 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> 410 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="create-a-copy-of-an-object-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Copy object response|[ObjectStats](#schemaobjectstats)|
|400|Bad Request|Validation Error|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|403|Forbidden|Forbidden|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|410|Gone|source object expired|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## get object metadata

<a id="opIdstatObject"></a>

> Code samples

```bash
curl 'http://localhost:8000/api/v1/repositories/string/refs/string/objects/stat?path=string' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}/refs/{ref}/objects/stat`

<h3 id="get-object-metadata-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|ref|path|string|true|a reference (could be either a branch or a commit ID)|
|path|query|string|true|relative to the branch|
|user_metadata|query|boolean|false|none|
|presign|query|boolean|false|none|

> Example responses

> 200 Response

```json
{
  "path": "string",
  "path_type": "common_prefix",
  "physical_address": "string",
  "physical_address_expiry": 0,
  "checksum": "string",
  "size_bytes": 0,
  "mtime": 0,
  "metadata": {
    "property1": "string",
    "property2": "string"
  },
  "content_type": "string"
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="get-object-metadata-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|object metadata|[ObjectStats](#schemaobjectstats)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|410|Gone|object gone (but partial metadata may be available)|None|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## rewrite (all) object metadata

<a id="opIdupdateObjectUserMetadata"></a>

> Code samples

```bash
curl 'http://localhost:8000/api/v1/repositories/string/branches/string/objects/stat/user_metadata?path=string' \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "set": {
      "property1": "string",
      "property2": "string"
    }
  }'
```

`PUT /repositories/{repository}/branches/{branch}/objects/stat/user_metadata`

> Body parameter

```json
{
  "set": {
    "property1": "string",
    "property2": "string"
  }
}
```

<h3 id="rewrite-all-object-metadata-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|branch|path|string|true|branch to update|
|path|query|string|true|path to object relative to the branch|
|body|body|[UpdateObjectUserMetadata](#schemaupdateobjectusermetadata)|true|none|
|» set|body|[ObjectUserMetadata](#schemaobjectusermetadata)|true|Set this object user metadata|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="rewrite-all-object-metadata-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|User metadata updated|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## get object properties on underlying storage

<a id="opIdgetUnderlyingProperties"></a>

> Code samples

```bash
curl 'http://localhost:8000/api/v1/repositories/string/refs/string/objects/underlyingProperties?path=string' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}/refs/{ref}/objects/underlyingProperties`

<h3 id="get-object-properties-on-underlying-storage-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|ref|path|string|true|a reference (could be either a branch or a commit ID)|
|path|query|string|true|relative to the branch|

> Example responses

> 200 Response

```json
{
  "storage_class": "string"
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="get-object-properties-on-underlying-storage-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|object metadata on underlying storage|[UnderlyingObjectProperties](#schemaunderlyingobjectproperties)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## list objects under a given prefix

<a id="opIdlistObjects"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/refs/string/objects/ls \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}/refs/{ref}/objects/ls`

<h3 id="list-objects-under-a-given-prefix-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|ref|path|string|true|a reference (could be either a branch or a commit ID)|
|user_metadata|query|boolean|false|none|
|presign|query|boolean|false|none|
|after|query|string|false|return items after this value|
|amount|query|integer|false|how many items to return|
|delimiter|query|string|false|delimiter used to group common prefixes by|
|prefix|query|string|false|return items prefixed with this value|

> Example responses

> 200 Response

```json
{
  "pagination": {
    "has_more": true,
    "next_offset": "string",
    "results": 0,
    "max_per_page": 0
  },
  "results": [
    {
      "path": "string",
      "path_type": "common_prefix",
      "physical_address": "string",
      "physical_address_expiry": 0,
      "checksum": "string",
      "size_bytes": 0,
      "mtime": 0,
      "metadata": {
        "property1": "string",
        "property2": "string"
      },
      "content_type": "string"
    }
  ]
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="list-objects-under-a-given-prefix-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|object listing|[ObjectStatsList](#schemaobjectstatslist)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

<h1 id="lakefs-api-staging">staging</h1>

## generate an address to which the client can upload an object

<a id="opIdgetPhysicalAddress"></a>

> Code samples

```bash
curl 'http://localhost:8000/api/v1/repositories/string/branches/string/staging/backing?path=string' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}/branches/{branch}/staging/backing`

<h3 id="generate-an-address-to-which-the-client-can-upload-an-object-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|presign|query|boolean|false|none|
|repository|path|string|true|none|
|branch|path|string|true|none|
|path|query|string|true|relative to the branch|

> Example responses

> 200 Response

```json
{
  "physical_address": "string",
  "presigned_url": "string",
  "presigned_url_expiry": 0
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="generate-an-address-to-which-the-client-can-upload-an-object-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|physical address for staging area|[StagingLocation](#schemastaginglocation)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## associate staging on this physical address with a path

<a id="opIdlinkPhysicalAddress"></a>

> Code samples

```bash
curl 'http://localhost:8000/api/v1/repositories/string/branches/string/staging/backing?path=string' \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "staging": {
      "physical_address": "string",
      "presigned_url": "string",
      "presigned_url_expiry": 0
    },
    "checksum": "string",
    "size_bytes": 0,
    "user_metadata": {
      "property1": "string",
      "property2": "string"
    },
    "content_type": "string",
    "mtime": 0,
    "force": false
  }'
```

`PUT /repositories/{repository}/branches/{branch}/staging/backing`

Link the physical address with the path in lakeFS, creating an uncommitted change.
The given address can be one generated by getPhysicalAddress, or an address outside the repository's storage namespace.


> Body parameter

```json
{
  "staging": {
    "physical_address": "string",
    "presigned_url": "string",
    "presigned_url_expiry": 0
  },
  "checksum": "string",
  "size_bytes": 0,
  "user_metadata": {
    "property1": "string",
    "property2": "string"
  },
  "content_type": "string",
  "mtime": 0,
  "force": false
}
```

<h3 id="associate-staging-on-this-physical-address-with-a-path-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|If-None-Match|header|string|false|Set to "*" to atomically allow the upload only if the key has no object yet. Other values are not supported.|
|If-Match|header|string|false|Set to the object's ETag to atomically allow operations only if the object's current ETag matches the provided value.|
|repository|path|string|true|none|
|branch|path|string|true|none|
|path|query|string|true|relative to the branch|
|body|body|[StagingMetadata](#schemastagingmetadata)|true|none|
|» staging|body|[StagingLocation](#schemastaginglocation)|true|location for placing an object when staging it|
|» checksum|body|string|true|unique identifier of object content on backing store (typically ETag)|
|» size_bytes|body|integer(int64)|true|none|
|» user_metadata|body|object|false|none|
|» » **additionalProperties**|body|string|false|none|
|» content_type|body|string|false|Object media type|
|» mtime|body|integer(int64)|false|Unix Epoch in seconds.  May be ignored by server.|
|» force|body|boolean|false|none|

> Example responses

> 200 Response

```json
{
  "path": "string",
  "path_type": "common_prefix",
  "physical_address": "string",
  "physical_address_expiry": 0,
  "checksum": "string",
  "size_bytes": 0,
  "mtime": 0,
  "metadata": {
    "property1": "string",
    "property2": "string"
  },
  "content_type": "string"
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 403 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> 409 Response

```json
{
  "physical_address": "string",
  "presigned_url": "string",
  "presigned_url_expiry": 0
}
```

> 412 Response

```json
{
  "message": "string"
}
```

> 501 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="associate-staging-on-this-physical-address-with-a-path-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|object metadata|[ObjectStats](#schemaobjectstats)|
|400|Bad Request|Validation Error|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|403|Forbidden|Forbidden|[Error](#schemaerror)|
|404|Not Found|Internal Server Error|[Error](#schemaerror)|
|409|Conflict|conflict with a commit, try here|[StagingLocation](#schemastaginglocation)|
|412|Precondition Failed|Precondition Failed|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|501|Not Implemented|Not Implemented|[Error](#schemaerror)|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

<h1 id="lakefs-api-import">import</h1>

## get import status

<a id="opIdimportStatus"></a>

> Code samples

```bash
curl 'http://localhost:8000/api/v1/repositories/string/branches/string/import?id=string' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}/branches/{branch}/import`

<h3 id="get-import-status-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|query|string|true|Unique identifier of the import process|
|repository|path|string|true|none|
|branch|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "completed": true,
  "update_time": "1970-01-01T00:00:00Z",
  "ingested_objects": 0,
  "metarange_id": "string",
  "commit": {
    "id": "string",
    "parents": [
      "string"
    ],
    "committer": "string",
    "message": "string",
    "creation_date": 0,
    "meta_range_id": "string",
    "metadata": {
      "property1": "string",
      "property2": "string"
    },
    "generation": 0,
    "version": 0
  },
  "error": {
    "message": "string"
  }
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="get-import-status-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|import status|[ImportStatus](#schemaimportstatus)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## import data from object store

<a id="opIdimportStart"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/branches/string/import \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "commit": {
      "message": "Importing collections from S3"
    },
    "paths": [
      {
        "path": "s3://my-bucket/production/collections/",
        "destination": "collections/",
        "type": "common_prefix"
      },
      {
        "path": "s3://my-bucket/production/collections/file1",
        "destination": "collections/file1",
        "type": "object"
      }
    ]
  }'
```

`POST /repositories/{repository}/branches/{branch}/import`

> Body parameter

```json
{
  "commit": {
    "message": "Importing collections from S3"
  },
  "paths": [
    {
      "path": "s3://my-bucket/production/collections/",
      "destination": "collections/",
      "type": "common_prefix"
    },
    {
      "path": "s3://my-bucket/production/collections/file1",
      "destination": "collections/file1",
      "type": "object"
    }
  ]
}
```

<h3 id="import-data-from-object-store-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|branch|path|string|true|none|
|body|body|[ImportCreation](#schemaimportcreation)|true|none|
|» paths|body|[[ImportLocation](#schemaimportlocation)]|true|none|
|» commit|body|[CommitCreation](#schemacommitcreation)|true|none|
|» force|body|boolean|false|none|

> Example responses

> 202 Response

```json
{
  "id": "string"
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 403 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="import-data-from-object-store-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|202|Accepted|Import started|[ImportCreationResponse](#schemaimportcreationresponse)|
|400|Bad Request|Validation Error|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|403|Forbidden|Forbidden|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## cancel ongoing import

<a id="opIdimportCancel"></a>

> Code samples

```bash
curl 'http://localhost:8000/api/v1/repositories/string/branches/string/import?id=string' \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /repositories/{repository}/branches/{branch}/import`

<h3 id="cancel-ongoing-import-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|query|string|true|Unique identifier of the import process|
|repository|path|string|true|none|
|branch|path|string|true|none|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 403 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> 409 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="cancel-ongoing-import-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|import canceled successfully|None|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|403|Forbidden|Forbidden|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|409|Conflict|Resource Conflicts With Target|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

<h1 id="lakefs-api-actions">actions</h1>

## list runs

<a id="opIdlistRepositoryRuns"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/actions/runs \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}/actions/runs`

<h3 id="list-runs-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|after|query|string|false|return items after this value|
|amount|query|integer|false|how many items to return|
|branch|query|string|false|none|
|commit|query|string|false|none|

> Example responses

> 200 Response

```json
{
  "pagination": {
    "has_more": true,
    "next_offset": "string",
    "results": 0,
    "max_per_page": 0
  },
  "results": [
    {
      "run_id": "string",
      "branch": "string",
      "start_time": "1970-01-01T00:00:00Z",
      "end_time": "1970-01-01T00:00:00Z",
      "event_type": "string",
      "status": "failed",
      "commit_id": "string"
    }
  ]
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="list-runs-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|list action runs|[ActionRunList](#schemaactionrunlist)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## get a run

<a id="opIdgetRun"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/actions/runs/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}/actions/runs/{run_id}`

<h3 id="get-a-run-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|run_id|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "run_id": "string",
  "branch": "string",
  "start_time": "1970-01-01T00:00:00Z",
  "end_time": "1970-01-01T00:00:00Z",
  "event_type": "string",
  "status": "failed",
  "commit_id": "string"
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="get-a-run-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|action run result|[ActionRun](#schemaactionrun)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## list run hooks

<a id="opIdlistRunHooks"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/actions/runs/string/hooks \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}/actions/runs/{run_id}/hooks`

<h3 id="list-run-hooks-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|run_id|path|string|true|none|
|after|query|string|false|return items after this value|
|amount|query|integer|false|how many items to return|

> Example responses

> 200 Response

```json
{
  "pagination": {
    "has_more": true,
    "next_offset": "string",
    "results": 0,
    "max_per_page": 0
  },
  "results": [
    {
      "hook_run_id": "string",
      "action": "string",
      "hook_id": "string",
      "start_time": "1970-01-01T00:00:00Z",
      "end_time": "1970-01-01T00:00:00Z",
      "status": "failed"
    }
  ]
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="list-run-hooks-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|list specific run hooks|[HookRunList](#schemahookrunlist)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## get run hook output

<a id="opIdgetRunHookOutput"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/actions/runs/string/hooks/string/output \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}/actions/runs/{run_id}/hooks/{hook_run_id}/output`

<h3 id="get-run-hook-output-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|run_id|path|string|true|none|
|hook_run_id|path|string|true|none|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="get-run-hook-output-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|run hook output|Inline|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

<h1 id="lakefs-api-metadata">metadata</h1>

## return URI to a meta-range file

<a id="opIdgetMetaRange"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/metadata/meta_range/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}/metadata/meta_range/{meta_range}`

<h3 id="return-uri-to-a-meta-range-file-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|meta_range|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "location": "string"
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="return-uri-to-a-meta-range-file-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|meta-range URI|[StorageURI](#schemastorageuri)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|200|Location|string||redirect to S3|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## return URI to a range file

<a id="opIdgetRange"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/metadata/range/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}/metadata/range/{range}`

<h3 id="return-uri-to-a-range-file-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|range|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "location": "string"
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="return-uri-to-a-range-file-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|range URI|[StorageURI](#schemastorageuri)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|200|Location|string||redirect to S3|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

<h1 id="lakefs-api-pulls">pulls</h1>

## list pull requests

<a id="opIdlistPullRequests"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/pulls \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}/pulls`

Listed pull requests carry no description. Get a single pull request to read it.


<h3 id="list-pull-requests-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|prefix|query|string|false|return items prefixed with this value|
|after|query|string|false|return items after this value|
|amount|query|integer|false|how many items to return|
|status|query|string|false|none|
|repository|path|string|true|none|

#### Enumerated Values

|Parameter|Value|
|---|---|
|status|open|
|status|closed|
|status|all|

> Example responses

> 200 Response

```json
{
  "pagination": {
    "has_more": true,
    "next_offset": "string",
    "results": 0,
    "max_per_page": 0
  },
  "results": [
    {
      "status": "open",
      "title": "string",
      "description": "string",
      "id": "string",
      "creation_date": "1970-01-01T00:00:00Z",
      "author": "string",
      "source_branch": "string",
      "destination_branch": "string",
      "merged_commit_id": "string",
      "closed_date": "1970-01-01T00:00:00Z"
    }
  ]
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="list-pull-requests-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|list of pull requests|[PullRequestsList](#schemapullrequestslist)|
|400|Bad Request|Bad Request|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## create pull request

<a id="opIdcreatePullRequest"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/pulls \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "title": "string",
    "description": "string",
    "source_branch": "string",
    "destination_branch": "string"
  }'
```

`POST /repositories/{repository}/pulls`

> Body parameter

```json
{
  "title": "string",
  "description": "string",
  "source_branch": "string",
  "destination_branch": "string"
}
```

<h3 id="create-pull-request-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|body|body|[PullRequestCreation](#schemapullrequestcreation)|true|none|
|» title|body|string|true|none|
|» description|body|string|false|none|
|» source_branch|body|string|true|none|
|» destination_branch|body|string|true|none|

> Example responses

> 201 Response

```json
{
  "id": "string"
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 403 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> 409 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="create-pull-request-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|pull request created|[PullRequestCreationResponse](#schemapullrequestcreationresponse)|
|400|Bad Request|Validation Error|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|403|Forbidden|Forbidden|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|409|Conflict|Resource Conflicts With Target|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## get pull request

<a id="opIdgetPullRequest"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/pulls/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /repositories/{repository}/pulls/{pull_request}`

<h3 id="get-pull-request-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|pull_request|path|string|true|pull request id|

> Example responses

> 200 Response

```json
{
  "status": "open",
  "title": "string",
  "description": "string",
  "id": "string",
  "creation_date": "1970-01-01T00:00:00Z",
  "author": "string",
  "source_branch": "string",
  "destination_branch": "string",
  "merged_commit_id": "string",
  "closed_date": "1970-01-01T00:00:00Z"
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="get-pull-request-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|pull request|[PullRequest](#schemapullrequest)|
|400|Bad Request|Validation Error|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## update pull request

<a id="opIdupdatePullRequest"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/pulls/string \
  -X PATCH \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "status": "open",
    "title": "string",
    "description": "string"
  }'
```

`PATCH /repositories/{repository}/pulls/{pull_request}`

> Body parameter

```json
{
  "status": "open",
  "title": "string",
  "description": "string"
}
```

<h3 id="update-pull-request-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|pull_request|path|string|true|pull request id|
|body|body|[PullRequestBasic](#schemapullrequestbasic)|true|none|
|» status|body|string|false|none|
|» title|body|string|false|none|
|» description|body|string|false|Absent when listing pull requests.|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» status|open|
|» status|closed|
|» status|merged|

> Example responses

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 403 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="update-pull-request-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|pull request updated successfully|None|
|400|Bad Request|Validation Error|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|403|Forbidden|Forbidden|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

## merge pull request

<a id="opIdmergePullRequest"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/repositories/string/pulls/string/merge \
  -X PUT \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`PUT /repositories/{repository}/pulls/{pull_request}/merge`

<h3 id="merge-pull-request-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|repository|path|string|true|none|
|pull_request|path|string|true|pull request id|

> Example responses

> 200 Response

```json
{
  "reference": "string"
}
```

> 400 Response

```json
{
  "message": "string"
}
```

> 401 Response

```json
{
  "message": "string"
}
```

> 403 Response

```json
{
  "message": "string"
}
```

> 404 Response

```json
{
  "message": "string"
}
```

> 409 Response

```json
{
  "reference": "string"
}
```

> 412 Response

```json
{
  "message": "string"
}
```

> default Response

```json
{
  "message": "string"
}
```

<h3 id="merge-pull-request-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|merge completed|[MergeResult](#schemamergeresult)|
|400|Bad Request|Validation Error|[Error](#schemaerror)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|
|403|Forbidden|Forbidden|[Error](#schemaerror)|
|404|Not Found|Resource Not Found|[Error](#schemaerror)|
|409|Conflict|Conflict<br>Deprecated: content schema will return Error format and not an empty MergeResult<br>|[MergeResult](#schemamergeresult)|
|412|Precondition Failed|precondition failed|[Error](#schemaerror)|
|429|Too Many Requests|too many requests|None|
|default|Default|Internal Server Error|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

<h1 id="lakefs-api-healthcheck">healthCheck</h1>

## healthCheck

<a id="opIdhealthCheck"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/healthcheck
```

`GET /healthcheck`

check that the API server is up and running

<h3 id="healthcheck-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|NoContent|None|

<aside class="success">
This operation does not require authentication
</aside>

<h1 id="lakefs-api-config">config</h1>

## getConfig

<a id="opIdgetConfig"></a>

> Code samples

```bash
curl http://localhost:8000/api/v1/config \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /config`

retrieve lakeFS configuration

> Example responses

> 200 Response

```json
{
  "version_config": {
    "version": "string",
    "version_context": "string",
    "latest_version": "string",
    "upgrade_recommended": true,
    "upgrade_url": "string"
  },
  "storage_config": {
    "blockstore_type": "string",
    "blockstore_namespace_example": "string",
    "blockstore_namespace_ValidityRegex": "string",
    "default_namespace_prefix": "string",
    "pre_sign_support": true,
    "pre_sign_support_ui": true,
    "import_support": true,
    "import_validity_regex": "string",
    "pre_sign_multipart_upload": true,
    "blockstore_id": "string",
    "blockstore_description": "string"
  },
  "storage_config_list": [
    {
      "blockstore_type": "string",
      "blockstore_namespace_example": "string",
      "blockstore_namespace_ValidityRegex": "string",
      "default_namespace_prefix": "string",
      "pre_sign_support": true,
      "pre_sign_support_ui": true,
      "import_support": true,
      "import_validity_regex": "string",
      "pre_sign_multipart_upload": true,
      "blockstore_id": "string",
      "blockstore_description": "string"
    }
  ],
  "ui_config": {
    "custom_viewers": [
      {
        "name": "string",
        "url": "string",
        "extensions": [
          "string"
        ],
        "content_types": [
          "string"
        ]
      }
    ]
  },
  "capabilities_config": {}
}
```

> 401 Response

```json
{
  "message": "string"
}
```

<h3 id="getconfig-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|lakeFS configuration|[Config](#schemaconfig)|
|401|Unauthorized|Unauthorized|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
jwt_token, basic_auth, cookie_auth
</aside>

# Schemas

<h2 id="tocS_Pagination">Pagination</h2>
<!-- backwards compatibility -->
<a id="schemapagination"></a>
<a id="schema_Pagination"></a>
<a id="tocSpagination"></a>
<a id="tocspagination"></a>

```json
{
  "has_more": true,
  "next_offset": "string",
  "results": 0,
  "max_per_page": 0
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|has_more|boolean|true|none|Next page is available|
|next_offset|string|true|none|Token used to retrieve the next page|
|results|integer|true|none|Number of values found in the results|
|max_per_page|integer|true|none|Maximal number of entries per page|

<h2 id="tocS_Repository">Repository</h2>
<!-- backwards compatibility -->
<a id="schemarepository"></a>
<a id="schema_Repository"></a>
<a id="tocSrepository"></a>
<a id="tocsrepository"></a>

```json
{
  "id": "string",
  "creation_date": 0,
  "default_branch": "string",
  "storage_id": "string",
  "storage_namespace": "string",
  "read_only": true
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string|true|none|none|
|creation_date|integer(int64)|true|none|Unix Epoch in seconds|
|default_branch|string|true|none|none|
|storage_id|string|false|none|Unique identifier of the underlying data store. *EXPERIMENTAL*|
|storage_namespace|string|true|none|Filesystem URI to store the underlying data in (e.g. "s3://my-bucket/some/path/")|
|read_only|boolean|false|none|Whether the repository is a read-only repository- not relevant for bare repositories|

<h2 id="tocS_RepositoryMetadata">RepositoryMetadata</h2>
<!-- backwards compatibility -->
<a id="schemarepositorymetadata"></a>
<a id="schema_RepositoryMetadata"></a>
<a id="tocSrepositorymetadata"></a>
<a id="tocsrepositorymetadata"></a>

```json
{
  "property1": "string",
  "property2": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|**additionalProperties**|string|false|none|none|

<h2 id="tocS_RepositoryMetadataSet">RepositoryMetadataSet</h2>
<!-- backwards compatibility -->
<a id="schemarepositorymetadataset"></a>
<a id="schema_RepositoryMetadataSet"></a>
<a id="tocSrepositorymetadataset"></a>
<a id="tocsrepositorymetadataset"></a>

```json
{
  "metadata": {
    "property1": "string",
    "property2": "string"
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|metadata|object|true|none|none|

<h2 id="tocS_RepositoryMetadataKeys">RepositoryMetadataKeys</h2>
<!-- backwards compatibility -->
<a id="schemarepositorymetadatakeys"></a>
<a id="schema_RepositoryMetadataKeys"></a>
<a id="tocSrepositorymetadatakeys"></a>
<a id="tocsrepositorymetadatakeys"></a>

```json
{
  "keys": [
    "string"
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|keys|[string]|true|none|none|

<h2 id="tocS_RepositoryList">RepositoryList</h2>
<!-- backwards compatibility -->
<a id="schemarepositorylist"></a>
<a id="schema_RepositoryList"></a>
<a id="tocSrepositorylist"></a>
<a id="tocsrepositorylist"></a>

```json
{
  "pagination": {
    "has_more": true,
    "next_offset": "string",
    "results": 0,
    "max_per_page": 0
  },
  "results": [
    {
      "id": "string",
      "creation_date": 0,
      "default_branch": "string",
      "storage_id": "string",
      "storage_namespace": "string",
      "read_only": true
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|pagination|[Pagination](#schemapagination)|true|none|none|
|results|[[Repository](#schemarepository)]|true|none|none|

<h2 id="tocS_FindMergeBaseResult">FindMergeBaseResult</h2>
<!-- backwards compatibility -->
<a id="schemafindmergebaseresult"></a>
<a id="schema_FindMergeBaseResult"></a>
<a id="tocSfindmergebaseresult"></a>
<a id="tocsfindmergebaseresult"></a>

```json
{
  "source_commit_id": "string",
  "destination_commit_id": "string",
  "base_commit_id": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|source_commit_id|string|true|none|The commit ID of the merge source|
|destination_commit_id|string|true|none|The commit ID of the merge destination|
|base_commit_id|string|true|none|The commit ID of the merge base|

<h2 id="tocS_MergeResult">MergeResult</h2>
<!-- backwards compatibility -->
<a id="schemamergeresult"></a>
<a id="schema_MergeResult"></a>
<a id="tocSmergeresult"></a>
<a id="tocsmergeresult"></a>

```json
{
  "reference": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|reference|string|true|none|none|

<h2 id="tocS_RepositoryCreation">RepositoryCreation</h2>
<!-- backwards compatibility -->
<a id="schemarepositorycreation"></a>
<a id="schema_RepositoryCreation"></a>
<a id="tocSrepositorycreation"></a>
<a id="tocsrepositorycreation"></a>

```json
{
  "name": "string",
  "storage_id": "string",
  "storage_namespace": "s3://example-bucket/",
  "default_branch": "main",
  "sample_data": true,
  "read_only": true
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|name|string|true|none|none|
|storage_id|string|false|none|Unique identifier of the underlying data store. *EXPERIMENTAL*|
|storage_namespace|string|true|none|Filesystem URI to store the underlying data in (e.g. "s3://my-bucket/some/path/")|
|default_branch|string|false|none|none|
|sample_data|boolean|false|none|none|
|read_only|boolean|false|none|none|

<h2 id="tocS_PathList">PathList</h2>
<!-- backwards compatibility -->
<a id="schemapathlist"></a>
<a id="schema_PathList"></a>
<a id="tocSpathlist"></a>
<a id="tocspathlist"></a>

```json
{
  "paths": [
    "string"
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|paths|[string]|true|none|none|

<h2 id="tocS_DiffObjectStat">DiffObjectStat</h2>
<!-- backwards compatibility -->
<a id="schemadiffobjectstat"></a>
<a id="schema_DiffObjectStat"></a>
<a id="tocSdiffobjectstat"></a>
<a id="tocsdiffobjectstat"></a>

```json
{
  "checksum": "string",
  "mtime": 0,
  "content_type": "string",
  "metadata": {
    "property1": "string",
    "property2": "string"
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|checksum|string|true|none|none|
|mtime|integer(int64)|true|none|Unix Epoch in seconds|
|content_type|string|true|none|Object media type|
|metadata|[ObjectUserMetadata](#schemaobjectusermetadata)|false|none|none|

<h2 id="tocS_ObjectStats">ObjectStats</h2>
<!-- backwards compatibility -->
<a id="schemaobjectstats"></a>
<a id="schema_ObjectStats"></a>
<a id="tocSobjectstats"></a>
<a id="tocsobjectstats"></a>

```json
{
  "path": "string",
  "path_type": "common_prefix",
  "physical_address": "string",
  "physical_address_expiry": 0,
  "checksum": "string",
  "size_bytes": 0,
  "mtime": 0,
  "metadata": {
    "property1": "string",
    "property2": "string"
  },
  "content_type": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|path|string|true|none|none|
|path_type|string|true|none|none|
|physical_address|string|true|none|The location of the object on the underlying object store.<br>Formatted as a native URI with the object store type as scheme ("s3://...", "gs://...", etc.)<br>Or, in the case of presign=true, will be an HTTP URL to be consumed via regular HTTP GET<br>|
|physical_address_expiry|integer(int64)|false|none|If present and nonzero, physical_address is a pre-signed URL and<br>will expire at this Unix Epoch time.  This will be shorter than<br>the pre-signed URL lifetime if an authentication token is about<br>to expire.<br><br>This field is *optional*.<br>|
|checksum|string|true|none|none|
|size_bytes|integer(int64)|false|none|The number of bytes in the object.  lakeFS always populates this<br>field when returning ObjectStats.  This field is optional _for<br>the client_ to supply, for instance on upload.<br>|
|mtime|integer(int64)|true|none|Unix Epoch in seconds|
|metadata|[ObjectUserMetadata](#schemaobjectusermetadata)|false|none|none|
|content_type|string|false|none|Object media type|

#### Enumerated Values

|Property|Value|
|---|---|
|path_type|common_prefix|
|path_type|object|

<h2 id="tocS_ObjectStatsList">ObjectStatsList</h2>
<!-- backwards compatibility -->
<a id="schemaobjectstatslist"></a>
<a id="schema_ObjectStatsList"></a>
<a id="tocSobjectstatslist"></a>
<a id="tocsobjectstatslist"></a>

```json
{
  "pagination": {
    "has_more": true,
    "next_offset": "string",
    "results": 0,
    "max_per_page": 0
  },
  "results": [
    {
      "path": "string",
      "path_type": "common_prefix",
      "physical_address": "string",
      "physical_address_expiry": 0,
      "checksum": "string",
      "size_bytes": 0,
      "mtime": 0,
      "metadata": {
        "property1": "string",
        "property2": "string"
      },
      "content_type": "string"
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|pagination|[Pagination](#schemapagination)|true|none|none|
|results|[[ObjectStats](#schemaobjectstats)]|true|none|none|

<h2 id="tocS_UpdateObjectUserMetadata">UpdateObjectUserMetadata</h2>
<!-- backwards compatibility -->
<a id="schemaupdateobjectusermetadata"></a>
<a id="schema_UpdateObjectUserMetadata"></a>
<a id="tocSupdateobjectusermetadata"></a>
<a id="tocsupdateobjectusermetadata"></a>

```json
{
  "set": {
    "property1": "string",
    "property2": "string"
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|set|[ObjectUserMetadata](#schemaobjectusermetadata)|true|none|Set this object user metadata|

<h2 id="tocS_ObjectCopyCreation">ObjectCopyCreation</h2>
<!-- backwards compatibility -->
<a id="schemaobjectcopycreation"></a>
<a id="schema_ObjectCopyCreation"></a>
<a id="tocSobjectcopycreation"></a>
<a id="tocsobjectcopycreation"></a>

```json
{
  "src_path": "string",
  "src_ref": "string",
  "force": false,
  "shallow": false
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|src_path|string|true|none|path of the copied object relative to the ref|
|src_ref|string|false|none|a reference, if empty uses the provided branch as ref|
|force|boolean|false|none|none|
|shallow|boolean|false|none|Create a shallow copy of the object (without copying the actual data). At the moment shallow copy only works for same repository and branch. <br>Please note that shallow copied objects might be in contention with garbage collection and branch retention policies - use with caution.<br>|

<h2 id="tocS_ObjectStageCreation">ObjectStageCreation</h2>
<!-- backwards compatibility -->
<a id="schemaobjectstagecreation"></a>
<a id="schema_ObjectStageCreation"></a>
<a id="tocSobjectstagecreation"></a>
<a id="tocsobjectstagecreation"></a>

```json
{
  "physical_address": "string",
  "checksum": "string",
  "size_bytes": 0,
  "mtime": 0,
  "metadata": {
    "property1": "string",
    "property2": "string"
  },
  "content_type": "string",
  "force": false
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|physical_address|string|true|none|none|
|checksum|string|true|none|none|
|size_bytes|integer(int64)|true|none|none|
|mtime|integer(int64)|false|none|Unix Epoch in seconds|
|metadata|[ObjectUserMetadata](#schemaobjectusermetadata)|false|none|none|
|content_type|string|false|none|Object media type|
|force|boolean|false|none|none|

<h2 id="tocS_ObjectUserMetadata">ObjectUserMetadata</h2>
<!-- backwards compatibility -->
<a id="schemaobjectusermetadata"></a>
<a id="schema_ObjectUserMetadata"></a>
<a id="tocSobjectusermetadata"></a>
<a id="tocsobjectusermetadata"></a>

```json
{
  "property1": "string",
  "property2": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|**additionalProperties**|string|false|none|none|

<h2 id="tocS_UnderlyingObjectProperties">UnderlyingObjectProperties</h2>
<!-- backwards compatibility -->
<a id="schemaunderlyingobjectproperties"></a>
<a id="schema_UnderlyingObjectProperties"></a>
<a id="tocSunderlyingobjectproperties"></a>
<a id="tocsunderlyingobjectproperties"></a>

```json
{
  "storage_class": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|storage_class|string \| null|false|none|none|

<h2 id="tocS_Ref">Ref</h2>
<!-- backwards compatibility -->
<a id="schemaref"></a>
<a id="schema_Ref"></a>
<a id="tocSref"></a>
<a id="tocsref"></a>

```json
{
  "id": "string",
  "commit_id": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string|true|none|none|
|commit_id|string|true|none|none|

<h2 id="tocS_RefList">RefList</h2>
<!-- backwards compatibility -->
<a id="schemareflist"></a>
<a id="schema_RefList"></a>
<a id="tocSreflist"></a>
<a id="tocsreflist"></a>

```json
{
  "pagination": {
    "has_more": true,
    "next_offset": "string",
    "results": 0,
    "max_per_page": 0
  },
  "results": [
    {
      "id": "string",
      "commit_id": "string"
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|pagination|[Pagination](#schemapagination)|true|none|none|
|results|[[Ref](#schemaref)]|true|none|none|

<h2 id="tocS_Diff">Diff</h2>
<!-- backwards compatibility -->
<a id="schemadiff"></a>
<a id="schema_Diff"></a>
<a id="tocSdiff"></a>
<a id="tocsdiff"></a>

```json
{
  "type": "added",
  "path": "string",
  "path_type": "common_prefix",
  "size_bytes": 0,
  "right": {
    "checksum": "string",
    "mtime": 0,
    "content_type": "string",
    "metadata": {
      "property1": "string",
      "property2": "string"
    }
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|true|none|none|
|path|string|true|none|none|
|path_type|string|true|none|none|
|size_bytes|integer(int64)|false|none|represents the size of the added/changed/deleted entry|
|right|[DiffObjectStat](#schemadiffobjectstat)|false|none|ObjectStats of the right side of the diff.|

#### Enumerated Values

|Property|Value|
|---|---|
|type|added|
|type|removed|
|type|changed|
|type|conflict|
|type|prefix_changed|
|path_type|common_prefix|
|path_type|object|

<h2 id="tocS_DiffList">DiffList</h2>
<!-- backwards compatibility -->
<a id="schemadifflist"></a>
<a id="schema_DiffList"></a>
<a id="tocSdifflist"></a>
<a id="tocsdifflist"></a>

```json
{
  "pagination": {
    "has_more": true,
    "next_offset": "string",
    "results": 0,
    "max_per_page": 0
  },
  "results": [
    {
      "type": "added",
      "path": "string",
      "path_type": "common_prefix",
      "size_bytes": 0,
      "right": {
        "checksum": "string",
        "mtime": 0,
        "content_type": "string",
        "metadata": {
          "property1": "string",
          "property2": "string"
        }
      }
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|pagination|[Pagination](#schemapagination)|true|none|none|
|results|[[Diff](#schemadiff)]|true|none|none|

<h2 id="tocS_ResetCreation">ResetCreation</h2>
<!-- backwards compatibility -->
<a id="schemaresetcreation"></a>
<a id="schema_ResetCreation"></a>
<a id="tocSresetcreation"></a>
<a id="tocsresetcreation"></a>

```json
{
  "type": "object",
  "path": "string",
  "force": false
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|true|none|What to reset according to path.|
|path|string|false|none|none|
|force|boolean|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|object|
|type|common_prefix|
|type|reset|

<h2 id="tocS_CommitOverrides">CommitOverrides</h2>
<!-- backwards compatibility -->
<a id="schemacommitoverrides"></a>
<a id="schema_CommitOverrides"></a>
<a id="tocScommitoverrides"></a>
<a id="tocscommitoverrides"></a>

```json
{
  "message": "string",
  "metadata": {
    "property1": "string",
    "property2": "string"
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|message|string|false|none|replace the commit message|
|metadata|object|false|none|replace the metadata of the commit|

<h2 id="tocS_RevertCreation">RevertCreation</h2>
<!-- backwards compatibility -->
<a id="schemarevertcreation"></a>
<a id="schema_RevertCreation"></a>
<a id="tocSrevertcreation"></a>
<a id="tocsrevertcreation"></a>

```json
{
  "ref": "string",
  "commit_overrides": {
    "message": "string",
    "metadata": {
      "property1": "string",
      "property2": "string"
    }
  },
  "parent_number": 0,
  "force": false,
  "allow_empty": false
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|ref|string|true|none|the commit to revert, given by a ref|
|commit_overrides|[CommitOverrides](#schemacommitoverrides)|false|none|none|
|parent_number|integer|true|none|when reverting a merge commit, the parent number (starting from 1) relative to which to perform the revert.|
|force|boolean|false|none|none|
|allow_empty|boolean|false|none|allow empty commit (revert without changes)|

<h2 id="tocS_CherryPickCreation">CherryPickCreation</h2>
<!-- backwards compatibility -->
<a id="schemacherrypickcreation"></a>
<a id="schema_CherryPickCreation"></a>
<a id="tocScherrypickcreation"></a>
<a id="tocscherrypickcreation"></a>

```json
{
  "ref": "string",
  "parent_number": 0,
  "commit_overrides": {
    "message": "string",
    "metadata": {
      "property1": "string",
      "property2": "string"
    }
  },
  "force": false
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|ref|string|true|none|the commit to cherry-pick, given by a ref|
|parent_number|integer|false|none|When cherry-picking a merge commit, the parent number (starting from 1) with which to perform the diff.<br>The default branch is parent 1.<br>|
|commit_overrides|[CommitOverrides](#schemacommitoverrides)|false|none|none|
|force|boolean|false|none|none|

<h2 id="tocS_Commit">Commit</h2>
<!-- backwards compatibility -->
<a id="schemacommit"></a>
<a id="schema_Commit"></a>
<a id="tocScommit"></a>
<a id="tocscommit"></a>

```json
{
  "id": "string",
  "parents": [
    "string"
  ],
  "committer": "string",
  "message": "string",
  "creation_date": 0,
  "meta_range_id": "string",
  "metadata": {
    "property1": "string",
    "property2": "string"
  },
  "generation": 0,
  "version": 0
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string|true|none|none|
|parents|[string]|true|none|none|
|committer|string|true|none|none|
|message|string|true|none|none|
|creation_date|integer(int64)|true|none|Unix Epoch in seconds|
|meta_range_id|string|true|none|none|
|metadata|object|false|none|none|
|generation|integer(int64)|false|none|none|
|version|integer|false|none|none|

<h2 id="tocS_CommitList">CommitList</h2>
<!-- backwards compatibility -->
<a id="schemacommitlist"></a>
<a id="schema_CommitList"></a>
<a id="tocScommitlist"></a>
<a id="tocscommitlist"></a>

```json
{
  "pagination": {
    "has_more": true,
    "next_offset": "string",
    "results": 0,
    "max_per_page": 0
  },
  "results": [
    {
      "id": "string",
      "parents": [
        "string"
      ],
      "committer": "string",
      "message": "string",
      "creation_date": 0,
      "meta_range_id": "string",
      "metadata": {
        "property1": "string",
        "property2": "string"
      },
      "generation": 0,
      "version": 0
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|pagination|[Pagination](#schemapagination)|true|none|none|
|results|[[Commit](#schemacommit)]|true|none|none|

<h2 id="tocS_CommitCreation">CommitCreation</h2>
<!-- backwards compatibility -->
<a id="schemacommitcreation"></a>
<a id="schema_CommitCreation"></a>
<a id="tocScommitcreation"></a>
<a id="tocscommitcreation"></a>

```json
{
  "message": "string",
  "metadata": {
    "property1": "string",
    "property2": "string"
  },
  "date": 0,
  "allow_empty": false,
  "force": false
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|message|string|true|none|none|
|metadata|object|false|none|none|
|date|integer(int64)|false|none|set date to override creation date in the commit (Unix Epoch in seconds)|
|allow_empty|boolean|false|none|sets whether a commit can contain no changes|
|force|boolean|false|none|none|

<h2 id="tocS_CommitRecordCreation">CommitRecordCreation</h2>
<!-- backwards compatibility -->
<a id="schemacommitrecordcreation"></a>
<a id="schema_CommitRecordCreation"></a>
<a id="tocScommitrecordcreation"></a>
<a id="tocscommitrecordcreation"></a>

```json
{
  "commit_id": "string",
  "version": 0,
  "committer": "string",
  "message": "string",
  "metarange_id": "string",
  "creation_date": 0,
  "parents": [
    "string"
  ],
  "metadata": {
    "property1": "string",
    "property2": "string"
  },
  "generation": 0,
  "force": false
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|commit_id|string|true|none|id of the commit record|
|version|integer|true|none|version of the commit record|
|committer|string|true|none|committer of the commit record|
|message|string|true|none|message of the commit record|
|metarange_id|string|true|none|metarange_id of the commit record|
|creation_date|integer(int64)|true|none|Unix Epoch in seconds|
|parents|[string]|true|none|parents of the commit record|
|metadata|object|false|none|metadata of the commit record|
|generation|integer(int64)|true|none|generation of the commit record|
|force|boolean|false|none|none|

<h2 id="tocS_Merge">Merge</h2>
<!-- backwards compatibility -->
<a id="schemamerge"></a>
<a id="schema_Merge"></a>
<a id="tocSmerge"></a>
<a id="tocsmerge"></a>

```json
{
  "message": "string",
  "metadata": {
    "property1": "string",
    "property2": "string"
  },
  "strategy": "string",
  "force": false,
  "allow_empty": false,
  "squash_merge": false
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|message|string|false|none|none|
|metadata|object|false|none|none|
|strategy|string|false|none|In case of a merge conflict, this option will force the merge process to automatically favor changes from the dest branch ('dest-wins') or from the source branch('source-wins'). In case no selection is made, the merge process will fail in case of a conflict|
|force|boolean|false|none|Allow merge into a read-only branch or into a branch with the same content|
|allow_empty|boolean|false|none|Allow merge when the branches have the same content|
|squash_merge|boolean|false|none|If set, set only the destination branch as a parent, which "squashes" the merge to<br>appear as a single commit on the destination branch.  The source commit is no longer<br>a part of the merge commit; consider adding it to the 'metadata' or 'message'<br>fields.  This behaves like a GitHub or GitLab "squash merge", or in Git terms 'git<br>merge --squash; git commit ...'.<br>|

<h2 id="tocS_BranchCreation">BranchCreation</h2>
<!-- backwards compatibility -->
<a id="schemabranchcreation"></a>
<a id="schema_BranchCreation"></a>
<a id="tocSbranchcreation"></a>
<a id="tocsbranchcreation"></a>

```json
{
  "name": "string",
  "source": "string",
  "force": false,
  "hidden": false
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|name|string|true|none|none|
|source|string|true|none|none|
|force|boolean|false|none|none|
|hidden|boolean|false|none|When set, branch will not show up when listing branches by default. *EXPERIMENTAL*|

<h2 id="tocS_TagCreation">TagCreation</h2>
<!-- backwards compatibility -->
<a id="schematagcreation"></a>
<a id="schema_TagCreation"></a>
<a id="tocStagcreation"></a>
<a id="tocstagcreation"></a>

```json
{
  "id": "string",
  "ref": "string",
  "force": false
}
```

Make tag ID point at this REF.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string|true|none|ID of tag to create|
|ref|string|true|none|the commit to tag|
|force|boolean|false|none|none|

<h2 id="tocS_TaskInfo">TaskInfo</h2>
<!-- backwards compatibility -->
<a id="schemataskinfo"></a>
<a id="schema_TaskInfo"></a>
<a id="tocStaskinfo"></a>
<a id="tocstaskinfo"></a>

```json
{
  "id": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string|true|none|ID of the task|

<h2 id="tocS_RepositoryDumpStatus">RepositoryDumpStatus</h2>
<!-- backwards compatibility -->
<a id="schemarepositorydumpstatus"></a>
<a id="schema_RepositoryDumpStatus"></a>
<a id="tocSrepositorydumpstatus"></a>
<a id="tocsrepositorydumpstatus"></a>

```json
{
  "id": "string",
  "done": true,
  "update_time": "1970-01-01T00:00:00Z",
  "error": "string",
  "refs": {
    "commits_meta_range_id": "string",
    "tags_meta_range_id": "string",
    "branches_meta_range_id": "string"
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string|true|none|ID of the task|
|done|boolean|true|none|none|
|update_time|string(date-time)|true|none|none|
|error|string|false|none|none|
|refs|[RefsDump](#schemarefsdump)|false|none|none|

<h2 id="tocS_RepositoryRestoreStatus">RepositoryRestoreStatus</h2>
<!-- backwards compatibility -->
<a id="schemarepositoryrestorestatus"></a>
<a id="schema_RepositoryRestoreStatus"></a>
<a id="tocSrepositoryrestorestatus"></a>
<a id="tocsrepositoryrestorestatus"></a>

```json
{
  "id": "string",
  "done": true,
  "update_time": "1970-01-01T00:00:00Z",
  "error": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string|true|none|ID of the task|
|done|boolean|true|none|none|
|update_time|string(date-time)|true|none|none|
|error|string|false|none|none|

<h2 id="tocS_RefsDump">RefsDump</h2>
<!-- backwards compatibility -->
<a id="schemarefsdump"></a>
<a id="schema_RefsDump"></a>
<a id="tocSrefsdump"></a>
<a id="tocsrefsdump"></a>

```json
{
  "commits_meta_range_id": "string",
  "tags_meta_range_id": "string",
  "branches_meta_range_id": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|commits_meta_range_id|string|true|none|none|
|tags_meta_range_id|string|true|none|none|
|branches_meta_range_id|string|true|none|none|

<h2 id="tocS_RefsRestore">RefsRestore</h2>
<!-- backwards compatibility -->
<a id="schemarefsrestore"></a>
<a id="schema_RefsRestore"></a>
<a id="tocSrefsrestore"></a>
<a id="tocsrefsrestore"></a>

```json
{
  "commits_meta_range_id": "string",
  "tags_meta_range_id": "string",
  "branches_meta_range_id": "string",
  "force": false
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|commits_meta_range_id|string|true|none|none|
|tags_meta_range_id|string|true|none|none|
|branches_meta_range_id|string|true|none|none|
|force|boolean|false|none|none|

<h2 id="tocS_StorageURI">StorageURI</h2>
<!-- backwards compatibility -->
<a id="schemastorageuri"></a>
<a id="schema_StorageURI"></a>
<a id="tocSstorageuri"></a>
<a id="tocsstorageuri"></a>

```json
{
  "location": "string"
}
```

URI to a path in a storage provider (e.g. "s3://bucket1/path/to/object")

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|location|string|true|none|none|

<h2 id="tocS_Error">Error</h2>
<!-- backwards compatibility -->
<a id="schemaerror"></a>
<a id="schema_Error"></a>
<a id="tocSerror"></a>
<a id="tocserror"></a>

```json
{
  "message": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|message|string|true|none|short message explaining the error|

<h2 id="tocS_ObjectError">ObjectError</h2>
<!-- backwards compatibility -->
<a id="schemaobjecterror"></a>
<a id="schema_ObjectError"></a>
<a id="tocSobjecterror"></a>
<a id="tocsobjecterror"></a>

```json
{
  "status_code": 0,
  "message": "string",
  "path": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|status_code|integer|true|none|HTTP status code associated for operation on path|
|message|string|true|none|short message explaining status_code|
|path|string|false|none|affected path|

<h2 id="tocS_ObjectErrorList">ObjectErrorList</h2>
<!-- backwards compatibility -->
<a id="schemaobjecterrorlist"></a>
<a id="schema_ObjectErrorList"></a>
<a id="tocSobjecterrorlist"></a>
<a id="tocsobjecterrorlist"></a>

```json
{
  "errors": [
    {
      "status_code": 0,
      "message": "string",
      "path": "string"
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ObjectError](#schemaobjecterror)]|true|none|none|

<h2 id="tocS_User">User</h2>
<!-- backwards compatibility -->
<a id="schemauser"></a>
<a id="schema_User"></a>
<a id="tocSuser"></a>
<a id="tocsuser"></a>

```json
{
  "id": "string",
  "creation_date": 0,
  "friendly_name": "string",
  "email": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string|true|none|A unique identifier for the user. Cannot be edited.|
|creation_date|integer(int64)|true|none|Unix Epoch in seconds|
|friendly_name|string|false|none|A shorter name for the user than the id. Unlike id it does not identify the user (it<br>might not be unique). Used in some places in the UI.<br>|
|email|string|false|none|The email address of the user. If API authentication is enabled, this field is mandatory and will be invited to login.<br>If API authentication is disabled, this field will be ignored. All current APIAuthenticators require the email to be <br>lowercase and unique, although custom authenticators may not enforce this.<br>|

<h2 id="tocS_CurrentUser">CurrentUser</h2>
<!-- backwards compatibility -->
<a id="schemacurrentuser"></a>
<a id="schema_CurrentUser"></a>
<a id="tocScurrentuser"></a>
<a id="tocscurrentuser"></a>

```json
{
  "user": {
    "id": "string",
    "creation_date": 0,
    "friendly_name": "string",
    "email": "string"
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|user|[User](#schemauser)|true|none|none|

<h2 id="tocS_UserCreation">UserCreation</h2>
<!-- backwards compatibility -->
<a id="schemausercreation"></a>
<a id="schema_UserCreation"></a>
<a id="tocSusercreation"></a>
<a id="tocsusercreation"></a>

```json
{
  "id": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string|true|none|a unique identifier for the user.|

<h2 id="tocS_LoginConfig">LoginConfig</h2>
<!-- backwards compatibility -->
<a id="schemaloginconfig"></a>
<a id="schema_LoginConfig"></a>
<a id="tocSloginconfig"></a>
<a id="tocsloginconfig"></a>

```json
{
  "login_failed_message": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|login_failed_message|string|false|none|Message to display to users who fail to login; a full sentence that is rendered<br>in HTML and may contain a link to a secondary login method<br>|

<h2 id="tocS_SetupState">SetupState</h2>
<!-- backwards compatibility -->
<a id="schemasetupstate"></a>
<a id="schema_SetupState"></a>
<a id="tocSsetupstate"></a>
<a id="tocssetupstate"></a>

```json
{
  "state": "initialized",
  "comm_prefs_missing": true,
  "login_config": {
    "login_failed_message": "string"
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|state|string|false|none|none|
|comm_prefs_missing|boolean|false|none|true if the comm prefs are missing.|
|login_config|[LoginConfig](#schemaloginconfig)|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|state|initialized|
|state|not_initialized|

<h2 id="tocS_AccessKeyCredentials">AccessKeyCredentials</h2>
<!-- backwards compatibility -->
<a id="schemaaccesskeycredentials"></a>
<a id="schema_AccessKeyCredentials"></a>
<a id="tocSaccesskeycredentials"></a>
<a id="tocsaccesskeycredentials"></a>

```json
{
  "access_key_id": "AKIAIOSFODNN7EXAMPLE",
  "secret_access_key": "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|access_key_id|string|true|none|access key ID to set for user for use in integration testing.|
|secret_access_key|string|true|none|secret access key to set for user for use in integration testing.|

<h2 id="tocS_Setup">Setup</h2>
<!-- backwards compatibility -->
<a id="schemasetup"></a>
<a id="schema_Setup"></a>
<a id="tocSsetup"></a>
<a id="tocssetup"></a>

```json
{
  "username": "string",
  "key": {
    "access_key_id": "AKIAIOSFODNN7EXAMPLE",
    "secret_access_key": "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"
  },
  "firstName": "string",
  "lastName": "string",
  "email": "string",
  "companyName": "string",
  "country": "string",
  "featureUpdates": true,
  "securityUpdates": true
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|username|string|true|none|an identifier for the user (e.g. jane.doe)|
|key|[AccessKeyCredentials](#schemaaccesskeycredentials)|false|none|none|
|firstName|string|false|none|the provided first name|
|lastName|string|false|none|the provided last name|
|email|string|false|none|the provided email|
|companyName|string|false|none|the provided company name|
|country|string|false|none|the provided country|
|featureUpdates|boolean|false|none|user preference to receive feature updates|
|securityUpdates|boolean|false|none|**Deprecated.** Deprecated: no longer used|

<h2 id="tocS_CommPrefsInput">CommPrefsInput</h2>
<!-- backwards compatibility -->
<a id="schemacommprefsinput"></a>
<a id="schema_CommPrefsInput"></a>
<a id="tocScommprefsinput"></a>
<a id="tocscommprefsinput"></a>

```json
{
  "firstName": "string",
  "lastName": "string",
  "email": "string",
  "companyName": "string",
  "country": "string",
  "featureUpdates": true,
  "securityUpdates": true
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|firstName|string|false|none|the provided first name|
|lastName|string|false|none|the provided last name|
|email|string|false|none|the provided email|
|companyName|string|false|none|the provided company name|
|country|string|false|none|the provided country|
|featureUpdates|boolean|true|none|user preference to receive feature updates|
|securityUpdates|boolean|true|none|**Deprecated.** Deprecated: no longer used|

<h2 id="tocS_Credentials">Credentials</h2>
<!-- backwards compatibility -->
<a id="schemacredentials"></a>
<a id="schema_Credentials"></a>
<a id="tocScredentials"></a>
<a id="tocscredentials"></a>

```json
{
  "access_key_id": "string",
  "creation_date": 0
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|access_key_id|string|true|none|none|
|creation_date|integer(int64)|true|none|Unix Epoch in seconds|

<h2 id="tocS_CredentialsList">CredentialsList</h2>
<!-- backwards compatibility -->
<a id="schemacredentialslist"></a>
<a id="schema_CredentialsList"></a>
<a id="tocScredentialslist"></a>
<a id="tocscredentialslist"></a>

```json
{
  "pagination": {
    "has_more": true,
    "next_offset": "string",
    "results": 0,
    "max_per_page": 0
  },
  "results": [
    {
      "access_key_id": "string",
      "creation_date": 0
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|pagination|[Pagination](#schemapagination)|true|none|none|
|results|[[Credentials](#schemacredentials)]|true|none|none|

<h2 id="tocS_CredentialsWithSecret">CredentialsWithSecret</h2>
<!-- backwards compatibility -->
<a id="schemacredentialswithsecret"></a>
<a id="schema_CredentialsWithSecret"></a>
<a id="tocScredentialswithsecret"></a>
<a id="tocscredentialswithsecret"></a>

```json
{
  "access_key_id": "string",
  "secret_access_key": "string",
  "creation_date": 0
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|access_key_id|string|true|none|none|
|secret_access_key|string|true|none|none|
|creation_date|integer(int64)|true|none|Unix Epoch in seconds|

<h2 id="tocS_Group">Group</h2>
<!-- backwards compatibility -->
<a id="schemagroup"></a>
<a id="schema_Group"></a>
<a id="tocSgroup"></a>
<a id="tocsgroup"></a>

```json
{
  "id": "string",
  "name": "string",
  "description": "string",
  "creation_date": 0
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string|true|none|none|
|name|string|false|none|none|
|description|string|false|none|none|
|creation_date|integer(int64)|true|none|Unix Epoch in seconds|

<h2 id="tocS_GroupList">GroupList</h2>
<!-- backwards compatibility -->
<a id="schemagrouplist"></a>
<a id="schema_GroupList"></a>
<a id="tocSgrouplist"></a>
<a id="tocsgrouplist"></a>

```json
{
  "pagination": {
    "has_more": true,
    "next_offset": "string",
    "results": 0,
    "max_per_page": 0
  },
  "results": [
    {
      "id": "string",
      "name": "string",
      "description": "string",
      "creation_date": 0
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|pagination|[Pagination](#schemapagination)|true|none|none|
|results|[[Group](#schemagroup)]|true|none|none|

<h2 id="tocS_UserList">UserList</h2>
<!-- backwards compatibility -->
<a id="schemauserlist"></a>
<a id="schema_UserList"></a>
<a id="tocSuserlist"></a>
<a id="tocsuserlist"></a>

```json
{
  "pagination": {
    "has_more": true,
    "next_offset": "string",
    "results": 0,
    "max_per_page": 0
  },
  "results": [
    {
      "id": "string",
      "creation_date": 0,
      "friendly_name": "string",
      "email": "string"
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|pagination|[Pagination](#schemapagination)|true|none|none|
|results|[[User](#schemauser)]|true|none|none|

<h2 id="tocS_LoginInformation">LoginInformation</h2>
<!-- backwards compatibility -->
<a id="schemalogininformation"></a>
<a id="schema_LoginInformation"></a>
<a id="tocSlogininformation"></a>
<a id="tocslogininformation"></a>

```json
{
  "access_key_id": "string",
  "secret_access_key": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|access_key_id|string|true|none|none|
|secret_access_key|string|true|none|none|

<h2 id="tocS_ExternalLoginInformation">ExternalLoginInformation</h2>
<!-- backwards compatibility -->
<a id="schemaexternallogininformation"></a>
<a id="schema_ExternalLoginInformation"></a>
<a id="tocSexternallogininformation"></a>
<a id="tocsexternallogininformation"></a>

```json
{
  "token_expiration_duration": 0,
  "identityRequest": {}
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|token_expiration_duration|integer|false|none|none|
|identityRequest|object|true|none|none|

<h2 id="tocS_StsAuthRequest">StsAuthRequest</h2>
<!-- backwards compatibility -->
<a id="schemastsauthrequest"></a>
<a id="schema_StsAuthRequest"></a>
<a id="tocSstsauthrequest"></a>
<a id="tocsstsauthrequest"></a>

```json
{
  "code": "string",
  "state": "string",
  "redirect_uri": "string",
  "ttl_seconds": 0
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|state|string|true|none|none|
|redirect_uri|string|true|none|none|
|ttl_seconds|integer(int64)|false|none|The time-to-live for the generated token in seconds.  The default<br>value is 3600 seconds (1 hour) maximum time allowed is 12 hours.<br>|

<h2 id="tocS_AuthenticationToken">AuthenticationToken</h2>
<!-- backwards compatibility -->
<a id="schemaauthenticationtoken"></a>
<a id="schema_AuthenticationToken"></a>
<a id="tocSauthenticationtoken"></a>
<a id="tocsauthenticationtoken"></a>

```json
{
  "token": "string",
  "token_expiration": 0
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|token|string|true|none|a JWT token that could be used to authenticate requests|
|token_expiration|integer(int64)|false|none|Unix Epoch in seconds|

<h2 id="tocS_GroupCreation">GroupCreation</h2>
<!-- backwards compatibility -->
<a id="schemagroupcreation"></a>
<a id="schema_GroupCreation"></a>
<a id="tocSgroupcreation"></a>
<a id="tocsgroupcreation"></a>

```json
{
  "id": "string",
  "description": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string|true|none|none|
|description|string|false|none|none|

<h2 id="tocS_PolicyCondition">PolicyCondition</h2>
<!-- backwards compatibility -->
<a id="schemapolicycondition"></a>
<a id="schema_PolicyCondition"></a>
<a id="tocSpolicycondition"></a>
<a id="tocspolicycondition"></a>

```json
{
  "IpAddress": [
    "192.168.0.1/32",
    "192.168.0.2/32"
  ]
}
```

Condition operator (e.g., IpAddress)

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|**additionalProperties**|[string]|false|none|none|

<h2 id="tocS_Statement">Statement</h2>
<!-- backwards compatibility -->
<a id="schemastatement"></a>
<a id="schema_Statement"></a>
<a id="tocSstatement"></a>
<a id="tocsstatement"></a>

```json
{
  "effect": "allow",
  "resource": "string",
  "action": [
    "string"
  ],
  "condition": {
    "property1": {
      "IpAddress": [
        "192.168.0.1/32",
        "192.168.0.2/32"
      ]
    },
    "property2": {
      "IpAddress": [
        "192.168.0.1/32",
        "192.168.0.2/32"
      ]
    }
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|effect|string|true|none|none|
|resource|string|true|none|none|
|action|[string]|true|none|none|
|condition|object|false|none|Optional conditions for when this statement applies.|

#### Enumerated Values

|Property|Value|
|---|---|
|effect|allow|
|effect|deny|

<h2 id="tocS_Policy">Policy</h2>
<!-- backwards compatibility -->
<a id="schemapolicy"></a>
<a id="schema_Policy"></a>
<a id="tocSpolicy"></a>
<a id="tocspolicy"></a>

```json
{
  "id": "string",
  "creation_date": 0,
  "statement": [
    {
      "effect": "allow",
      "resource": "string",
      "action": [
        "string"
      ],
      "condition": {
        "property1": {
          "IpAddress": [
            "192.168.0.1/32",
            "192.168.0.2/32"
          ]
        },
        "property2": {
          "IpAddress": [
            "192.168.0.1/32",
            "192.168.0.2/32"
          ]
        }
      }
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string|true|none|none|
|creation_date|integer(int64)|false|none|Unix Epoch in seconds|
|statement|[[Statement](#schemastatement)]|true|none|none|

<h2 id="tocS_PolicyList">PolicyList</h2>
<!-- backwards compatibility -->
<a id="schemapolicylist"></a>
<a id="schema_PolicyList"></a>
<a id="tocSpolicylist"></a>
<a id="tocspolicylist"></a>

```json
{
  "pagination": {
    "has_more": true,
    "next_offset": "string",
    "results": 0,
    "max_per_page": 0
  },
  "results": [
    {
      "id": "string",
      "creation_date": 0,
      "statement": [
        {
          "effect": "allow",
          "resource": "string",
          "action": [
            "string"
          ],
          "condition": {
            "property1": {
              "IpAddress": [
                "192.168.0.1/32",
                "192.168.0.2/32"
              ]
            },
            "property2": {
              "IpAddress": [
                "192.168.0.1/32",
                "192.168.0.2/32"
              ]
            }
          }
        }
      ]
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|pagination|[Pagination](#schemapagination)|true|none|none|
|results|[[Policy](#schemapolicy)]|true|none|none|

<h2 id="tocS_StorageConfig">StorageConfig</h2>
<!-- backwards compatibility -->
<a id="schemastorageconfig"></a>
<a id="schema_StorageConfig"></a>
<a id="tocSstorageconfig"></a>
<a id="tocsstorageconfig"></a>

```json
{
  "blockstore_type": "string",
  "blockstore_namespace_example": "string",
  "blockstore_namespace_ValidityRegex": "string",
  "default_namespace_prefix": "string",
  "pre_sign_support": true,
  "pre_sign_support_ui": true,
  "import_support": true,
  "import_validity_regex": "string",
  "pre_sign_multipart_upload": true,
  "blockstore_id": "string",
  "blockstore_description": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|blockstore_type|string|true|none|none|
|blockstore_namespace_example|string|true|none|none|
|blockstore_namespace_ValidityRegex|string|true|none|none|
|default_namespace_prefix|string|false|none|none|
|pre_sign_support|boolean|true|none|none|
|pre_sign_support_ui|boolean|true|none|none|
|import_support|boolean|true|none|none|
|import_validity_regex|string|true|none|none|
|pre_sign_multipart_upload|boolean|false|none|none|
|blockstore_id|string|false|none|none|
|blockstore_description|string|false|none|none|

<h2 id="tocS_StorageConfigList">StorageConfigList</h2>
<!-- backwards compatibility -->
<a id="schemastorageconfiglist"></a>
<a id="schema_StorageConfigList"></a>
<a id="tocSstorageconfiglist"></a>
<a id="tocsstorageconfiglist"></a>

```json
[
  {
    "blockstore_type": "string",
    "blockstore_namespace_example": "string",
    "blockstore_namespace_ValidityRegex": "string",
    "default_namespace_prefix": "string",
    "pre_sign_support": true,
    "pre_sign_support_ui": true,
    "import_support": true,
    "import_validity_regex": "string",
    "pre_sign_multipart_upload": true,
    "blockstore_id": "string",
    "blockstore_description": "string"
  }
]
```

<h2 id="tocS_Config">Config</h2>
<!-- backwards compatibility -->
<a id="schemaconfig"></a>
<a id="schema_Config"></a>
<a id="tocSconfig"></a>
<a id="tocsconfig"></a>

```json
{
  "version_config": {
    "version": "string",
    "version_context": "string",
    "latest_version": "string",
    "upgrade_recommended": true,
    "upgrade_url": "string"
  },
  "storage_config": {
    "blockstore_type": "string",
    "blockstore_namespace_example": "string",
    "blockstore_namespace_ValidityRegex": "string",
    "default_namespace_prefix": "string",
    "pre_sign_support": true,
    "pre_sign_support_ui": true,
    "import_support": true,
    "import_validity_regex": "string",
    "pre_sign_multipart_upload": true,
    "blockstore_id": "string",
    "blockstore_description": "string"
  },
  "storage_config_list": [
    {
      "blockstore_type": "string",
      "blockstore_namespace_example": "string",
      "blockstore_namespace_ValidityRegex": "string",
      "default_namespace_prefix": "string",
      "pre_sign_support": true,
      "pre_sign_support_ui": true,
      "import_support": true,
      "import_validity_regex": "string",
      "pre_sign_multipart_upload": true,
      "blockstore_id": "string",
      "blockstore_description": "string"
    }
  ],
  "ui_config": {
    "custom_viewers": [
      {
        "name": "string",
        "url": "string",
        "extensions": [
          "string"
        ],
        "content_types": [
          "string"
        ]
      }
    ]
  },
  "capabilities_config": {}
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|version_config|[VersionConfig](#schemaversionconfig)|false|none|none|
|storage_config|[StorageConfig](#schemastorageconfig)|false|none|none|
|storage_config_list|[StorageConfigList](#schemastorageconfiglist)|false|none|none|
|ui_config|[UIConfig](#schemauiconfig)|false|none|none|
|capabilities_config|[CapabilitiesConfig](#schemacapabilitiesconfig)|false|none|none|

<h2 id="tocS_VersionConfig">VersionConfig</h2>
<!-- backwards compatibility -->
<a id="schemaversionconfig"></a>
<a id="schema_VersionConfig"></a>
<a id="tocSversionconfig"></a>
<a id="tocsversionconfig"></a>

```json
{
  "version": "string",
  "version_context": "string",
  "latest_version": "string",
  "upgrade_recommended": true,
  "upgrade_url": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|version|string|false|none|none|
|version_context|string|false|none|none|
|latest_version|string|false|none|none|
|upgrade_recommended|boolean|false|none|none|
|upgrade_url|string|false|none|none|

<h2 id="tocS_UIConfig">UIConfig</h2>
<!-- backwards compatibility -->
<a id="schemauiconfig"></a>
<a id="schema_UIConfig"></a>
<a id="tocSuiconfig"></a>
<a id="tocsuiconfig"></a>

```json
{
  "custom_viewers": [
    {
      "name": "string",
      "url": "string",
      "extensions": [
        "string"
      ],
      "content_types": [
        "string"
      ]
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|custom_viewers|[[CustomViewer](#schemacustomviewer)]|false|none|none|

<h2 id="tocS_CustomViewer">CustomViewer</h2>
<!-- backwards compatibility -->
<a id="schemacustomviewer"></a>
<a id="schema_CustomViewer"></a>
<a id="tocScustomviewer"></a>
<a id="tocscustomviewer"></a>

```json
{
  "name": "string",
  "url": "string",
  "extensions": [
    "string"
  ],
  "content_types": [
    "string"
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|name|string|true|none|none|
|url|string|true|none|none|
|extensions|[string]|false|none|none|
|content_types|[string]|false|none|none|

<h2 id="tocS_CapabilitiesConfig">CapabilitiesConfig</h2>
<!-- backwards compatibility -->
<a id="schemacapabilitiesconfig"></a>
<a id="schema_CapabilitiesConfig"></a>
<a id="tocScapabilitiesconfig"></a>
<a id="tocscapabilitiesconfig"></a>

```json
{}
```

<h2 id="tocS_GarbageCollectionConfig">GarbageCollectionConfig</h2>
<!-- backwards compatibility -->
<a id="schemagarbagecollectionconfig"></a>
<a id="schema_GarbageCollectionConfig"></a>
<a id="tocSgarbagecollectionconfig"></a>
<a id="tocsgarbagecollectionconfig"></a>

```json
{
  "grace_period": 0
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|grace_period|integer|false|none|Duration in seconds. Objects created in the recent grace_period will not be collected.|

<h2 id="tocS_ActionRun">ActionRun</h2>
<!-- backwards compatibility -->
<a id="schemaactionrun"></a>
<a id="schema_ActionRun"></a>
<a id="tocSactionrun"></a>
<a id="tocsactionrun"></a>

```json
{
  "run_id": "string",
  "branch": "string",
  "start_time": "1970-01-01T00:00:00Z",
  "end_time": "1970-01-01T00:00:00Z",
  "event_type": "string",
  "status": "failed",
  "commit_id": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|run_id|string|true|none|none|
|branch|string|true|none|none|
|start_time|string(date-time)|true|none|none|
|end_time|string(date-time)|false|none|none|
|event_type|string|true|none|none|
|status|string|true|none|none|
|commit_id|string|true|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|status|failed|
|status|completed|

<h2 id="tocS_ActionRunList">ActionRunList</h2>
<!-- backwards compatibility -->
<a id="schemaactionrunlist"></a>
<a id="schema_ActionRunList"></a>
<a id="tocSactionrunlist"></a>
<a id="tocsactionrunlist"></a>

```json
{
  "pagination": {
    "has_more": true,
    "next_offset": "string",
    "results": 0,
    "max_per_page": 0
  },
  "results": [
    {
      "run_id": "string",
      "branch": "string",
      "start_time": "1970-01-01T00:00:00Z",
      "end_time": "1970-01-01T00:00:00Z",
      "event_type": "string",
      "status": "failed",
      "commit_id": "string"
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|pagination|[Pagination](#schemapagination)|true|none|none|
|results|[[ActionRun](#schemaactionrun)]|true|none|none|

<h2 id="tocS_HookRun">HookRun</h2>
<!-- backwards compatibility -->
<a id="schemahookrun"></a>
<a id="schema_HookRun"></a>
<a id="tocShookrun"></a>
<a id="tocshookrun"></a>

```json
{
  "hook_run_id": "string",
  "action": "string",
  "hook_id": "string",
  "start_time": "1970-01-01T00:00:00Z",
  "end_time": "1970-01-01T00:00:00Z",
  "status": "failed"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|hook_run_id|string|true|none|none|
|action|string|true|none|none|
|hook_id|string|true|none|none|
|start_time|string(date-time)|true|none|none|
|end_time|string(date-time)|false|none|none|
|status|string|true|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|status|failed|
|status|completed|

<h2 id="tocS_HookRunList">HookRunList</h2>
<!-- backwards compatibility -->
<a id="schemahookrunlist"></a>
<a id="schema_HookRunList"></a>
<a id="tocShookrunlist"></a>
<a id="tocshookrunlist"></a>

```json
{
  "pagination": {
    "has_more": true,
    "next_offset": "string",
    "results": 0,
    "max_per_page": 0
  },
  "results": [
    {
      "hook_run_id": "string",
      "action": "string",
      "hook_id": "string",
      "start_time": "1970-01-01T00:00:00Z",
      "end_time": "1970-01-01T00:00:00Z",
      "status": "failed"
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|pagination|[Pagination](#schemapagination)|true|none|none|
|results|[[HookRun](#schemahookrun)]|true|none|none|

<h2 id="tocS_StagingLocation">StagingLocation</h2>
<!-- backwards compatibility -->
<a id="schemastaginglocation"></a>
<a id="schema_StagingLocation"></a>
<a id="tocSstaginglocation"></a>
<a id="tocsstaginglocation"></a>

```json
{
  "physical_address": "string",
  "presigned_url": "string",
  "presigned_url_expiry": 0
}
```

location for placing an object when staging it

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|physical_address|string|false|none|none|
|presigned_url|string \| null|false|none|if presign=true is passed in the request, this field will contain a pre-signed URL to use when uploading|
|presigned_url_expiry|integer(int64)|false|none|If present and nonzero, physical_address is a pre-signed URL and<br>will expire at this Unix Epoch time.  This will be shorter than<br>the pre-signed URL lifetime if an authentication token is about<br>to expire.<br><br>This field is *optional*.<br>|

<h2 id="tocS_StagingMetadata">StagingMetadata</h2>
<!-- backwards compatibility -->
<a id="schemastagingmetadata"></a>
<a id="schema_StagingMetadata"></a>
<a id="tocSstagingmetadata"></a>
<a id="tocsstagingmetadata"></a>

```json
{
  "staging": {
    "physical_address": "string",
    "presigned_url": "string",
    "presigned_url_expiry": 0
  },
  "checksum": "string",
  "size_bytes": 0,
  "user_metadata": {
    "property1": "string",
    "property2": "string"
  },
  "content_type": "string",
  "mtime": 0,
  "force": false
}
```

information about uploaded object

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|staging|[StagingLocation](#schemastaginglocation)|true|none|location for placing an object when staging it|
|checksum|string|true|none|unique identifier of object content on backing store (typically ETag)|
|size_bytes|integer(int64)|true|none|none|
|user_metadata|object|false|none|none|
|content_type|string|false|none|Object media type|
|mtime|integer(int64)|false|none|Unix Epoch in seconds.  May be ignored by server.|
|force|boolean|false|none|none|

<h2 id="tocS_GarbageCollectionPrepareResponse">GarbageCollectionPrepareResponse</h2>
<!-- backwards compatibility -->
<a id="schemagarbagecollectionprepareresponse"></a>
<a id="schema_GarbageCollectionPrepareResponse"></a>
<a id="tocSgarbagecollectionprepareresponse"></a>
<a id="tocsgarbagecollectionprepareresponse"></a>

```json
{
  "run_id": "64eaa103-d726-4a33-bcb8-7c0b4abfe09e",
  "gc_commits_location": "s3://my-storage-namespace/_lakefs/retention/commits",
  "gc_addresses_location": "s3://my-storage-namespace/_lakefs/retention/addresses",
  "gc_commits_presigned_url": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|run_id|string|true|none|a unique identifier generated for this GC job|
|gc_commits_location|string|true|none|location of the resulting commits csv table (partitioned by run_id)|
|gc_addresses_location|string|true|none|location to use for expired addresses parquet table (partitioned by run_id)|
|gc_commits_presigned_url|string|false|none|a presigned url to download the commits csv|

<h2 id="tocS_PrepareGarbageCollectionCommitsStatus">PrepareGarbageCollectionCommitsStatus</h2>
<!-- backwards compatibility -->
<a id="schemapreparegarbagecollectioncommitsstatus"></a>
<a id="schema_PrepareGarbageCollectionCommitsStatus"></a>
<a id="tocSpreparegarbagecollectioncommitsstatus"></a>
<a id="tocspreparegarbagecollectioncommitsstatus"></a>

```json
{
  "task_id": "string",
  "completed": true,
  "update_time": "1970-01-01T00:00:00Z",
  "result": {
    "run_id": "64eaa103-d726-4a33-bcb8-7c0b4abfe09e",
    "gc_commits_location": "s3://my-storage-namespace/_lakefs/retention/commits",
    "gc_addresses_location": "s3://my-storage-namespace/_lakefs/retention/addresses",
    "gc_commits_presigned_url": "string"
  },
  "error": {
    "message": "string"
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|task_id|string|true|none|the id of the task preparing the GC commits|
|completed|boolean|true|none|true if the task has completed (either successfully or with an error)|
|update_time|string(date-time)|true|none|last time the task status was updated|
|result|[GarbageCollectionPrepareResponse](#schemagarbagecollectionprepareresponse)|false|none|none|
|error|[Error](#schemaerror)|false|none|none|

<h2 id="tocS_PrepareGCUncommittedRequest">PrepareGCUncommittedRequest</h2>
<!-- backwards compatibility -->
<a id="schemapreparegcuncommittedrequest"></a>
<a id="schema_PrepareGCUncommittedRequest"></a>
<a id="tocSpreparegcuncommittedrequest"></a>
<a id="tocspreparegcuncommittedrequest"></a>

```json
{
  "continuation_token": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|continuation_token|string|false|none|none|

<h2 id="tocS_PrepareGCUncommittedResponse">PrepareGCUncommittedResponse</h2>
<!-- backwards compatibility -->
<a id="schemapreparegcuncommittedresponse"></a>
<a id="schema_PrepareGCUncommittedResponse"></a>
<a id="tocSpreparegcuncommittedresponse"></a>
<a id="tocspreparegcuncommittedresponse"></a>

```json
{
  "run_id": "string",
  "gc_uncommitted_location": "string",
  "continuation_token": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|run_id|string|true|none|none|
|gc_uncommitted_location|string|true|none|location of uncommitted information data|
|continuation_token|string|false|none|none|

<h2 id="tocS_GarbageCollectionRule">GarbageCollectionRule</h2>
<!-- backwards compatibility -->
<a id="schemagarbagecollectionrule"></a>
<a id="schema_GarbageCollectionRule"></a>
<a id="tocSgarbagecollectionrule"></a>
<a id="tocsgarbagecollectionrule"></a>

```json
{
  "branch_id": "string",
  "retention_days": 0
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|branch_id|string|true|none|none|
|retention_days|integer|true|none|none|

<h2 id="tocS_GarbageCollectionRules">GarbageCollectionRules</h2>
<!-- backwards compatibility -->
<a id="schemagarbagecollectionrules"></a>
<a id="schema_GarbageCollectionRules"></a>
<a id="tocSgarbagecollectionrules"></a>
<a id="tocsgarbagecollectionrules"></a>

```json
{
  "default_retention_days": 0,
  "branches": [
    {
      "branch_id": "string",
      "retention_days": 0
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|default_retention_days|integer|true|none|none|
|branches|[[GarbageCollectionRule](#schemagarbagecollectionrule)]|true|none|none|

<h2 id="tocS_BranchProtectionRule">BranchProtectionRule</h2>
<!-- backwards compatibility -->
<a id="schemabranchprotectionrule"></a>
<a id="schema_BranchProtectionRule"></a>
<a id="tocSbranchprotectionrule"></a>
<a id="tocsbranchprotectionrule"></a>

```json
{
  "pattern": "stable_*"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|pattern|string|true|none|fnmatch pattern for the branch name, supporting * and ? wildcards|

<h2 id="tocS_ImportLocation">ImportLocation</h2>
<!-- backwards compatibility -->
<a id="schemaimportlocation"></a>
<a id="schema_ImportLocation"></a>
<a id="tocSimportlocation"></a>
<a id="tocsimportlocation"></a>

```json
{
  "type": "common_prefix",
  "path": "s3://my-bucket/production/collections/",
  "destination": "collections/"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|true|none|Path type, can either be 'common_prefix' or 'object'|
|path|string|true|none|A source location to a 'common_prefix' or to a single object. Must match the lakeFS installation blockstore type.|
|destination|string|true|none|Destination for the imported objects on the branch. Must be a relative path to the branch.<br>If the type is an 'object', the destination is the exact object name under the branch.<br>If the type is a 'common_prefix', the destination is the prefix under the branch.<br>|

#### Enumerated Values

|Property|Value|
|---|---|
|type|common_prefix|
|type|object|

<h2 id="tocS_ImportCreation">ImportCreation</h2>
<!-- backwards compatibility -->
<a id="schemaimportcreation"></a>
<a id="schema_ImportCreation"></a>
<a id="tocSimportcreation"></a>
<a id="tocsimportcreation"></a>

```json
{
  "commit": {
    "message": "Importing collections from S3"
  },
  "paths": [
    {
      "path": "s3://my-bucket/production/collections/",
      "destination": "collections/",
      "type": "common_prefix"
    },
    {
      "path": "s3://my-bucket/production/collections/file1",
      "destination": "collections/file1",
      "type": "object"
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|paths|[[ImportLocation](#schemaimportlocation)]|true|none|none|
|commit|[CommitCreation](#schemacommitcreation)|true|none|none|
|force|boolean|false|none|none|

<h2 id="tocS_RangeMetadata">RangeMetadata</h2>
<!-- backwards compatibility -->
<a id="schemarangemetadata"></a>
<a id="schema_RangeMetadata"></a>
<a id="tocSrangemetadata"></a>
<a id="tocsrangemetadata"></a>

```json
{
  "id": "480e19972a6fbe98ab8e81ae5efdfd1a29037587e91244e87abd4adefffdb01c",
  "min_key": "production/collections/some/file_1.parquet",
  "max_key": "production/collections/some/file_8229.parquet",
  "count": 0,
  "estimated_size": 0
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string|true|none|ID of the range.|
|min_key|string|true|none|First key in the range.|
|max_key|string|true|none|Last key in the range.|
|count|integer|true|none|Number of records in the range.|
|estimated_size|integer|true|none|Estimated size of the range in bytes|

<h2 id="tocS_ImportStatus">ImportStatus</h2>
<!-- backwards compatibility -->
<a id="schemaimportstatus"></a>
<a id="schema_ImportStatus"></a>
<a id="tocSimportstatus"></a>
<a id="tocsimportstatus"></a>

```json
{
  "completed": true,
  "update_time": "1970-01-01T00:00:00Z",
  "ingested_objects": 0,
  "metarange_id": "string",
  "commit": {
    "id": "string",
    "parents": [
      "string"
    ],
    "committer": "string",
    "message": "string",
    "creation_date": 0,
    "meta_range_id": "string",
    "metadata": {
      "property1": "string",
      "property2": "string"
    },
    "generation": 0,
    "version": 0
  },
  "error": {
    "message": "string"
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|completed|boolean|true|none|none|
|update_time|string(date-time)|true|none|none|
|ingested_objects|integer(int64)|false|none|Number of objects processed so far|
|metarange_id|string|false|none|none|
|commit|[Commit](#schemacommit)|false|none|none|
|error|[Error](#schemaerror)|false|none|none|

<h2 id="tocS_ImportCreationResponse">ImportCreationResponse</h2>
<!-- backwards compatibility -->
<a id="schemaimportcreationresponse"></a>
<a id="schema_ImportCreationResponse"></a>
<a id="tocSimportcreationresponse"></a>
<a id="tocsimportcreationresponse"></a>

```json
{
  "id": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string|true|none|The id of the import process|

<h2 id="tocS_TaskCreation">TaskCreation</h2>
<!-- backwards compatibility -->
<a id="schemataskcreation"></a>
<a id="schema_TaskCreation"></a>
<a id="tocStaskcreation"></a>
<a id="tocstaskcreation"></a>

```json
{
  "id": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string|true|none|The id of the new task|

<h2 id="tocS_MetaRangeCreation">MetaRangeCreation</h2>
<!-- backwards compatibility -->
<a id="schemametarangecreation"></a>
<a id="schema_MetaRangeCreation"></a>
<a id="tocSmetarangecreation"></a>
<a id="tocsmetarangecreation"></a>

```json
{
  "ranges": [
    {
      "id": "480e19972a6fbe98ab8e81ae5efdfd1a29037587e91244e87abd4adefffdb01c",
      "min_key": "production/collections/some/file_1.parquet",
      "max_key": "production/collections/some/file_8229.parquet",
      "count": 0,
      "estimated_size": 0
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|ranges|[[RangeMetadata](#schemarangemetadata)]|true|none|none|

<h2 id="tocS_MetaRangeCreationResponse">MetaRangeCreationResponse</h2>
<!-- backwards compatibility -->
<a id="schemametarangecreationresponse"></a>
<a id="schema_MetaRangeCreationResponse"></a>
<a id="tocSmetarangecreationresponse"></a>
<a id="tocsmetarangecreationresponse"></a>

```json
{
  "id": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string|false|none|The id of the created metarange|

<h2 id="tocS_UpdateToken">UpdateToken</h2>
<!-- backwards compatibility -->
<a id="schemaupdatetoken"></a>
<a id="schema_UpdateToken"></a>
<a id="tocSupdatetoken"></a>
<a id="tocsupdatetoken"></a>

```json
{
  "staging_token": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|staging_token|string|true|none|none|

<h2 id="tocS_StatsEvent">StatsEvent</h2>
<!-- backwards compatibility -->
<a id="schemastatsevent"></a>
<a id="schema_StatsEvent"></a>
<a id="tocSstatsevent"></a>
<a id="tocsstatsevent"></a>

```json
{
  "class": "string",
  "name": "string",
  "count": 0
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|class|string|true|none|stats event class (e.g. "s3_gateway", "openapi_request", "experimental-feature", "ui-event")|
|name|string|true|none|stats event name (e.g. "put_object", "create_repository", "<experimental-feature-name>")|
|count|integer|true|none|number of events of the class and name|

<h2 id="tocS_StatsEventsList">StatsEventsList</h2>
<!-- backwards compatibility -->
<a id="schemastatseventslist"></a>
<a id="schema_StatsEventsList"></a>
<a id="tocSstatseventslist"></a>
<a id="tocsstatseventslist"></a>

```json
{
  "events": [
    {
      "class": "string",
      "name": "string",
      "count": 0
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|events|[[StatsEvent](#schemastatsevent)]|true|none|none|

<h2 id="tocS_PresignMultipartUpload">PresignMultipartUpload</h2>
<!-- backwards compatibility -->
<a id="schemapresignmultipartupload"></a>
<a id="schema_PresignMultipartUpload"></a>
<a id="tocSpresignmultipartupload"></a>
<a id="tocspresignmultipartupload"></a>

```json
{
  "upload_id": "string",
  "physical_address": "string",
  "presigned_urls": [
    "string"
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|upload_id|string|true|none|none|
|physical_address|string|true|none|none|
|presigned_urls|[string]|false|none|none|

<h2 id="tocS_UploadPart">UploadPart</h2>
<!-- backwards compatibility -->
<a id="schemauploadpart"></a>
<a id="schema_UploadPart"></a>
<a id="tocSuploadpart"></a>
<a id="tocsuploadpart"></a>

```json
{
  "part_number": 0,
  "etag": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|part_number|integer|true|none|none|
|etag|string|true|none|none|

<h2 id="tocS_UploadPartFrom">UploadPartFrom</h2>
<!-- backwards compatibility -->
<a id="schemauploadpartfrom"></a>
<a id="schema_UploadPartFrom"></a>
<a id="tocSuploadpartfrom"></a>
<a id="tocsuploadpartfrom"></a>

```json
{
  "physical_address": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|physical_address|string|true|none|The physical address (of the entire intended object) returned from<br>createPresignMultipartUpload.<br>|

<h2 id="tocS_CopyPartSource">CopyPartSource</h2>
<!-- backwards compatibility -->
<a id="schemacopypartsource"></a>
<a id="schema_CopyPartSource"></a>
<a id="tocScopypartsource"></a>
<a id="tocscopypartsource"></a>

```json
{
  "repository": "string",
  "ref": "string",
  "path": "string",
  "range": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|repository|string|true|none|none|
|ref|string|true|none|none|
|path|string|true|none|none|
|range|string|false|none|Range of bytes to copy|

<h2 id="tocS_UploadPartCopyFrom">UploadPartCopyFrom</h2>
<!-- backwards compatibility -->
<a id="schemauploadpartcopyfrom"></a>
<a id="schema_UploadPartCopyFrom"></a>
<a id="tocSuploadpartcopyfrom"></a>
<a id="tocsuploadpartcopyfrom"></a>

```json
{
  "physical_address": "string",
  "copy_source": {
    "repository": "string",
    "ref": "string",
    "path": "string",
    "range": "string"
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|physical_address|string|true|none|The physical address (of the entire intended object) returned from<br>createPresignMultipartUpload.<br>|
|copy_source|[CopyPartSource](#schemacopypartsource)|true|none|Source of copy|

<h2 id="tocS_UploadTo">UploadTo</h2>
<!-- backwards compatibility -->
<a id="schemauploadto"></a>
<a id="schema_UploadTo"></a>
<a id="tocSuploadto"></a>
<a id="tocsuploadto"></a>

```json
{
  "presigned_url": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|presigned_url|string|true|none|none|

<h2 id="tocS_CompletePresignMultipartUpload">CompletePresignMultipartUpload</h2>
<!-- backwards compatibility -->
<a id="schemacompletepresignmultipartupload"></a>
<a id="schema_CompletePresignMultipartUpload"></a>
<a id="tocScompletepresignmultipartupload"></a>
<a id="tocscompletepresignmultipartupload"></a>

```json
{
  "physical_address": "string",
  "parts": [
    {
      "part_number": 0,
      "etag": "string"
    }
  ],
  "user_metadata": {
    "property1": "string",
    "property2": "string"
  },
  "content_type": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|physical_address|string|true|none|none|
|parts|[[UploadPart](#schemauploadpart)]|true|none|List of uploaded parts, should be ordered by ascending part number|
|user_metadata|object|false|none|none|
|content_type|string|false|none|Object media type|

<h2 id="tocS_AbortPresignMultipartUpload">AbortPresignMultipartUpload</h2>
<!-- backwards compatibility -->
<a id="schemaabortpresignmultipartupload"></a>
<a id="schema_AbortPresignMultipartUpload"></a>
<a id="tocSabortpresignmultipartupload"></a>
<a id="tocsabortpresignmultipartupload"></a>

```json
{
  "physical_address": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|physical_address|string|true|none|none|

<h2 id="tocS_UsageReport">UsageReport</h2>
<!-- backwards compatibility -->
<a id="schemausagereport"></a>
<a id="schema_UsageReport"></a>
<a id="tocSusagereport"></a>
<a id="tocsusagereport"></a>

```json
{
  "year": 0,
  "month": 0,
  "count": 0
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|year|integer|true|none|none|
|month|integer|true|none|none|
|count|integer(int64)|true|none|none|

<h2 id="tocS_InstallationUsageReport">InstallationUsageReport</h2>
<!-- backwards compatibility -->
<a id="schemainstallationusagereport"></a>
<a id="schema_InstallationUsageReport"></a>
<a id="tocSinstallationusagereport"></a>
<a id="tocsinstallationusagereport"></a>

```json
{
  "installation_id": "string",
  "reports": [
    {
      "year": 0,
      "month": 0,
      "count": 0
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|installation_id|string|true|none|none|
|reports|[[UsageReport](#schemausagereport)]|true|none|none|

<h2 id="tocS_ExternalPrincipalList">ExternalPrincipalList</h2>
<!-- backwards compatibility -->
<a id="schemaexternalprincipallist"></a>
<a id="schema_ExternalPrincipalList"></a>
<a id="tocSexternalprincipallist"></a>
<a id="tocsexternalprincipallist"></a>

```json
{
  "pagination": {
    "has_more": true,
    "next_offset": "string",
    "results": 0,
    "max_per_page": 0
  },
  "results": [
    {
      "id": "string",
      "user_id": "string",
      "settings": {}
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|pagination|[Pagination](#schemapagination)|true|none|none|
|results|[[ExternalPrincipal](#schemaexternalprincipal)]|true|none|none|

<h2 id="tocS_ExternalPrincipalSettings">ExternalPrincipalSettings</h2>
<!-- backwards compatibility -->
<a id="schemaexternalprincipalsettings"></a>
<a id="schema_ExternalPrincipalSettings"></a>
<a id="tocSexternalprincipalsettings"></a>
<a id="tocsexternalprincipalsettings"></a>

```json
{
  "property1": "string",
  "property2": "string"
}
```

Additional settings to be consumed by the remote authenticator

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|**additionalProperties**|string|false|none|none|

<h2 id="tocS_ExternalPrincipalCreation">ExternalPrincipalCreation</h2>
<!-- backwards compatibility -->
<a id="schemaexternalprincipalcreation"></a>
<a id="schema_ExternalPrincipalCreation"></a>
<a id="tocSexternalprincipalcreation"></a>
<a id="tocsexternalprincipalcreation"></a>

```json
{
  "settings": {}
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|settings|object|false|none|none|

<h2 id="tocS_ExternalPrincipal">ExternalPrincipal</h2>
<!-- backwards compatibility -->
<a id="schemaexternalprincipal"></a>
<a id="schema_ExternalPrincipal"></a>
<a id="tocSexternalprincipal"></a>
<a id="tocsexternalprincipal"></a>

```json
{
  "id": "string",
  "user_id": "string",
  "settings": {}
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string|true|none|A unique identifier for the external principal i.e aws:sts::123:assumed-role/role-name|
|user_id|string|true|none|lakeFS user ID to associate with an external principal.<br>|
|settings|object|false|none|none|

<h2 id="tocS_PullRequestBasic">PullRequestBasic</h2>
<!-- backwards compatibility -->
<a id="schemapullrequestbasic"></a>
<a id="schema_PullRequestBasic"></a>
<a id="tocSpullrequestbasic"></a>
<a id="tocspullrequestbasic"></a>

```json
{
  "status": "open",
  "title": "string",
  "description": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|status|string|false|none|none|
|title|string|false|none|none|
|description|string|false|none|Absent when listing pull requests.|

#### Enumerated Values

|Property|Value|
|---|---|
|status|open|
|status|closed|
|status|merged|

<h2 id="tocS_PullRequest">PullRequest</h2>
<!-- backwards compatibility -->
<a id="schemapullrequest"></a>
<a id="schema_PullRequest"></a>
<a id="tocSpullrequest"></a>
<a id="tocspullrequest"></a>

```json
{
  "status": "open",
  "title": "string",
  "description": "string",
  "id": "string",
  "creation_date": "1970-01-01T00:00:00Z",
  "author": "string",
  "source_branch": "string",
  "destination_branch": "string",
  "merged_commit_id": "string",
  "closed_date": "1970-01-01T00:00:00Z"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|status|string|true|none|none|
|title|string|true|none|none|
|description|string|false|none|Absent when listing pull requests.|
|id|string|true|none|none|
|creation_date|string(date-time)|true|none|none|
|author|string|true|none|none|
|source_branch|string|true|none|none|
|destination_branch|string|true|none|none|
|merged_commit_id|string|false|none|the commit id of merged PRs|
|closed_date|string(date-time)|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|status|open|
|status|closed|
|status|merged|

<h2 id="tocS_PullRequestsList">PullRequestsList</h2>
<!-- backwards compatibility -->
<a id="schemapullrequestslist"></a>
<a id="schema_PullRequestsList"></a>
<a id="tocSpullrequestslist"></a>
<a id="tocspullrequestslist"></a>

```json
{
  "pagination": {
    "has_more": true,
    "next_offset": "string",
    "results": 0,
    "max_per_page": 0
  },
  "results": [
    {
      "status": "open",
      "title": "string",
      "description": "string",
      "id": "string",
      "creation_date": "1970-01-01T00:00:00Z",
      "author": "string",
      "source_branch": "string",
      "destination_branch": "string",
      "merged_commit_id": "string",
      "closed_date": "1970-01-01T00:00:00Z"
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|pagination|[Pagination](#schemapagination)|true|none|none|
|results|[[PullRequest](#schemapullrequest)]|true|none|none|

<h2 id="tocS_PullRequestCreation">PullRequestCreation</h2>
<!-- backwards compatibility -->
<a id="schemapullrequestcreation"></a>
<a id="schema_PullRequestCreation"></a>
<a id="tocSpullrequestcreation"></a>
<a id="tocspullrequestcreation"></a>

```json
{
  "title": "string",
  "description": "string",
  "source_branch": "string",
  "destination_branch": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|title|string|true|none|none|
|description|string|false|none|none|
|source_branch|string|true|none|none|
|destination_branch|string|true|none|none|

<h2 id="tocS_PullRequestCreationResponse">PullRequestCreationResponse</h2>
<!-- backwards compatibility -->
<a id="schemapullrequestcreationresponse"></a>
<a id="schema_PullRequestCreationResponse"></a>
<a id="tocSpullrequestcreationresponse"></a>
<a id="tocspullrequestcreationresponse"></a>

```json
{
  "id": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string|true|none|ID of the pull request|
