<h1 id="workflow-execution-service">Workflow Execution Service v1.1.0</h1>

> Scroll down for code samples, example requests and responses. Select a language for code samples from the tabs above or the mobile navigation menu.

*Run standard workflows on workflow execution platforms in a platform-agnostic way.*

## Executive Summary

The Workflow Execution Service (WES) API provides a standard way for users to submit workflow requests to workflow execution systems, and to monitor their execution. This API lets users run a single workflow (currently [**CWL**](https://www.commonwl.org/) or [**WDL**](http://www.openwdl.org/) formatted workflows, other types may be supported in the future) on multiple different platforms, clouds, and environments.

Key features of the API:

- can request that a workflow be run
- can pass parameters to that workflow (e.g. input files, cmdline arguments)
- can get information about running workflows (e.g. status, errors, output file locations)
- can cancel a running workflow
- can retrieve logs and outputs file locations from a workflow run

Base URLs:

* <a href="https://www.example.com/ga4gh/wes/v1">https://www.example.com/ga4gh/wes/v1</a>

<h1 id="workflow-execution-service-service-info">Service Info</h1>

Get information about the workflow execution service

## GetServiceInfo

<a id="opIdGetServiceInfo"></a>

> Code samples

```bash
curl http://localhost:8080/service-info \
  -H 'Accept: application/json'
```

`GET /service-info`

Includes information related, but not limited to, the workflow descriptor formats, versions supported, the WES API versions supported, and information about general service availability and access.

> Example responses

> 200 Response

```json
{
  "id": "org.ga4gh.myservice",
  "name": "My project",
  "type": {
    "group": "org.ga4gh",
    "artifact": "beacon",
    "version": "1.0.0"
  },
  "description": "This service provides...",
  "organization": {
    "name": "My organization",
    "url": "https://example.com"
  },
  "contactUrl": "mailto:support@example.com",
  "documentationUrl": "https://docs.myservice.example.com",
  "createdAt": "2019-06-04T12:58:19Z",
  "updatedAt": "2019-06-04T12:58:19Z",
  "environment": "test",
  "version": "1.0.0",
  "workflow_type_versions": {
    "property1": {
      "workflow_type_version": [
        "string"
      ]
    },
    "property2": {
      "workflow_type_version": [
        "string"
      ]
    }
  },
  "supported_wes_versions": [
    "string"
  ],
  "supported_filesystem_protocols": [
    "string"
  ],
  "workflow_engine_versions": {
    "property1": {
      "workflow_engine_version": [
        "string"
      ]
    },
    "property2": {
      "workflow_engine_version": [
        "string"
      ]
    }
  },
  "default_workflow_engine_parameters": [
    {
      "name": "string",
      "type": "string",
      "default_value": "string"
    }
  ],
  "system_state_counts": {
    "property1": 0,
    "property2": 0
  },
  "auth_instructions_url": "string",
  "tags": {
    "property1": "string",
    "property2": "string"
  }
}
```

> 400 Response

```json
{
  "msg": "string",
  "status_code": 0
}
```

> 401 Response

```json
{
  "msg": "string",
  "status_code": 0
}
```

> 403 Response

```json
{
  "msg": "string",
  "status_code": 0
}
```

> 500 Response

```json
{
  "msg": "string",
  "status_code": 0
}
```

<h3 id="getserviceinfo-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK||[ServiceInfo](#schemaserviceinfo)|
|400|Bad Request|The request is malformed.|[ErrorResponse](#schemaerrorresponse)|
|401|Unauthorized|The request is unauthorized.|[ErrorResponse](#schemaerrorresponse)|
|403|Forbidden|The requester is not authorized to perform this action.|[ErrorResponse](#schemaerrorresponse)|
|500|Internal Server Error|An unexpected error occurred.|[ErrorResponse](#schemaerrorresponse)|

<aside class="success">
This operation does not require authentication
</aside>

<h1 id="workflow-execution-service-workflow-runs">Workflow Runs</h1>

Submit and monitor workflows in a WES environment

## ListRuns

<a id="opIdListRuns"></a>

> Code samples

```bash
curl http://localhost:8080/runs \
  -H 'Accept: application/json'
```

`GET /runs`

This list should be provided in a stable ordering. (The actual ordering is implementation dependent.) When paging through the list, the client should not make assumptions about live updates, but should assume the contents of the list reflect the workflow list at the moment that the first page is requested.  To monitor a specific workflow run, use GetRunStatus or GetRunLog.

<h3 id="listruns-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|page_size|query|integer(int64)|false|OPTIONAL The preferred number of workflow runs to return in a page. If not provided, the implementation should use a default page size. The implementation must not return more items than `page_size`, but it may return fewer.  Clients should not assume that if fewer than `page_size` items are returned that all items have been returned.  The availability of additional pages is indicated by the value of `next_page_token` in the response.|
|page_token|query|string|false|OPTIONAL Token to use to indicate where to start getting results. If unspecified, return the first page of results.|

> Example responses

> 200 Response

```json
{
  "runs": [
    {
      "run_id": "string",
      "state": "UNKNOWN"
    }
  ],
  "next_page_token": "string",
  "total_runs": 0
}
```

> 400 Response

```json
{
  "msg": "string",
  "status_code": 0
}
```

> 401 Response

```json
{
  "msg": "string",
  "status_code": 0
}
```

> 403 Response

```json
{
  "msg": "string",
  "status_code": 0
}
```

> 500 Response

```json
{
  "msg": "string",
  "status_code": 0
}
```

<h3 id="listruns-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK||[RunListResponse](#schemarunlistresponse)|
|400|Bad Request|The request is malformed.|[ErrorResponse](#schemaerrorresponse)|
|401|Unauthorized|The request is unauthorized.|[ErrorResponse](#schemaerrorresponse)|
|403|Forbidden|The requester is not authorized to perform this action.|[ErrorResponse](#schemaerrorresponse)|
|500|Internal Server Error|An unexpected error occurred.|[ErrorResponse](#schemaerrorresponse)|

<aside class="success">
This operation does not require authentication
</aside>

## RunWorkflow

<a id="opIdRunWorkflow"></a>

> Code samples

```bash
curl http://localhost:8080/runs \
  -X POST \
  -H 'Accept: application/json' \
  -F 'workflow_params=string' \
  -F 'workflow_type=string' \
  -F 'workflow_type_version=string' \
  -F 'tags=string' \
  -F 'workflow_engine=string' \
  -F 'workflow_engine_version=string' \
  -F 'workflow_engine_parameters=string' \
  -F 'workflow_url=string' \
  -F 'workflow_attachment=["string"]'
```

`POST /runs`

This endpoint creates a new workflow run and returns a `RunId` to monitor its progress.
The `workflow_attachment` array may be used to upload files that are required to execute the workflow, including the primary workflow, tools imported by the workflow, other files referenced by the workflow, or files which are part of the input.  The implementation should stage these files to a temporary directory and execute the workflow from there. These parts must have a Content-Disposition header with a "filename" provided for each part.  Filenames may include subdirectories, but must not include references to parent directories with '..' -- implementations should guard against maliciously constructed filenames.
The `workflow_url` is either an absolute URL to a workflow file that is accessible by the WES endpoint, or a relative URL corresponding to one of the files attached using `workflow_attachment`.
The `workflow_params` JSON object specifies input parameters, such as input files.  The exact format of the JSON object depends on the conventions of the workflow language being used.  Input files should either be absolute URLs, or relative URLs corresponding to files uploaded using `workflow_attachment`.  The WES endpoint must understand and be able to access URLs supplied in the input.  This is implementation specific.
The `workflow_type` is the type of workflow language and must be "CWL" or "WDL" currently (or another alternative supported by this WES instance).
The `workflow_type_version` is the version of the workflow language submitted and must be one supported by this WES instance.
The `workflow_engine` is the engine that supports the workflow_type and must be supported by this WES instance.
The `workflow_engine_version` is the version of workflow engine and must be supported by this WES instance.
See the `RunRequest` schema documentation for complete field descriptions.

> Body parameter

```yaml
workflow_params: string
workflow_type: string
workflow_type_version: string
tags: string
workflow_engine: string
workflow_engine_version: string
workflow_engine_parameters: string
workflow_url: string
workflow_attachment:
  - string
```

<h3 id="runworkflow-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|object|true|none|
|» workflow_params|body|string|false|JSON-encoded workflow parameters (see RunRequest for details)|
|» workflow_type|body|string|true|Workflow descriptor type, must be "CWL" or "WDL" currently (or another alternative supported by this WES instance)|
|» workflow_type_version|body|string|true|The workflow descriptor type version, must be one supported by this WES instance|
|» tags|body|string|false|JSON-encoded object containing key-value tags for the workflow run|
|» workflow_engine|body|string|false|The workflow engine, must be one supported by this WES instance. Required if workflow_engine_version is provided.|
|» workflow_engine_version|body|string|false|The workflow engine version, must be one supported by this WES instance.|
|» workflow_engine_parameters|body|string|false|JSON-encoded engine-specific parameters|
|» workflow_url|body|string|true|The workflow document. When workflow_attachment is used to attach files, the workflow_url may be a relative path to one of the attachments.|
|» workflow_attachment|body|[string(binary)]|false|Files to be staged for workflow execution. You set the filename/path using the Content-Disposition header in the multipart form submission. The files are staged to a temporary directory and can be referenced by relative path in the workflow_url.|

> Example responses

> 200 Response

```json
{
  "run_id": "string"
}
```

> 400 Response

```json
{
  "msg": "string",
  "status_code": 0
}
```

> 401 Response

```json
{
  "msg": "string",
  "status_code": 0
}
```

> 403 Response

```json
{
  "msg": "string",
  "status_code": 0
}
```

> 500 Response

```json
{
  "msg": "string",
  "status_code": 0
}
```

<h3 id="runworkflow-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK||[RunId](#schemarunid)|
|400|Bad Request|The request is malformed.|[ErrorResponse](#schemaerrorresponse)|
|401|Unauthorized|The request is unauthorized.|[ErrorResponse](#schemaerrorresponse)|
|403|Forbidden|The requester is not authorized to perform this action.|[ErrorResponse](#schemaerrorresponse)|
|500|Internal Server Error|An unexpected error occurred.|[ErrorResponse](#schemaerrorresponse)|

<aside class="success">
This operation does not require authentication
</aside>

## GetRunLog

<a id="opIdGetRunLog"></a>

> Code samples

```bash
curl http://localhost:8080/runs/string \
  -H 'Accept: application/json'
```

`GET /runs/{run_id}`

This endpoint provides detailed information about a given workflow run. The returned result has information about the outputs produced by this workflow (if available), a log object which allows the stderr and stdout to be retrieved, a log array so stderr/stdout for individual tasks can be retrieved, and the overall state of the workflow run (e.g. RUNNING, see the State section).

<h3 id="getrunlog-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|run_id|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "run_id": "string",
  "request": {
    "workflow_params": {},
    "workflow_type": "string",
    "workflow_type_version": "string",
    "tags": {
      "property1": "string",
      "property2": "string"
    },
    "workflow_engine_parameters": {
      "property1": "string",
      "property2": "string"
    },
    "workflow_engine": "string",
    "workflow_engine_version": "string",
    "workflow_url": "string"
  },
  "state": "UNKNOWN",
  "run_log": {
    "name": "string",
    "cmd": [
      "string"
    ],
    "start_time": "string",
    "end_time": "string",
    "stdout": "string",
    "stderr": "string",
    "exit_code": 0,
    "system_logs": [
      "string"
    ]
  },
  "task_logs_url": "string",
  "task_logs": [
    {
      "name": "string",
      "cmd": [
        "string"
      ],
      "start_time": "string",
      "end_time": "string",
      "stdout": "string",
      "stderr": "string",
      "exit_code": 0,
      "system_logs": [
        "string"
      ]
    }
  ],
  "outputs": {}
}
```

> 401 Response

```json
{
  "msg": "string",
  "status_code": 0
}
```

> 403 Response

```json
{
  "msg": "string",
  "status_code": 0
}
```

> 404 Response

```json
{
  "msg": "string",
  "status_code": 0
}
```

> 500 Response

```json
{
  "msg": "string",
  "status_code": 0
}
```

<h3 id="getrunlog-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK||[RunLog](#schemarunlog)|
|401|Unauthorized|The request is unauthorized.|[ErrorResponse](#schemaerrorresponse)|
|403|Forbidden|The requester is not authorized to perform this action.|[ErrorResponse](#schemaerrorresponse)|
|404|Not Found|The requested workflow run not found.|[ErrorResponse](#schemaerrorresponse)|
|500|Internal Server Error|An unexpected error occurred.|[ErrorResponse](#schemaerrorresponse)|

<aside class="success">
This operation does not require authentication
</aside>

## GetRunStatus

<a id="opIdGetRunStatus"></a>

> Code samples

```bash
curl http://localhost:8080/runs/string/status \
  -H 'Accept: application/json'
```

`GET /runs/{run_id}/status`

This provides an abbreviated (and likely fast depending on implementation) status of the running workflow, returning a simple result with the  overall state of the workflow run (e.g. RUNNING, see the State section).

<h3 id="getrunstatus-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|run_id|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "run_id": "string",
  "state": "UNKNOWN"
}
```

> 401 Response

```json
{
  "msg": "string",
  "status_code": 0
}
```

> 403 Response

```json
{
  "msg": "string",
  "status_code": 0
}
```

> 404 Response

```json
{
  "msg": "string",
  "status_code": 0
}
```

> 500 Response

```json
{
  "msg": "string",
  "status_code": 0
}
```

<h3 id="getrunstatus-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK||[RunStatus](#schemarunstatus)|
|401|Unauthorized|The request is unauthorized.|[ErrorResponse](#schemaerrorresponse)|
|403|Forbidden|The requester is not authorized to perform this action.|[ErrorResponse](#schemaerrorresponse)|
|404|Not Found|The requested workflow run wasn't found.|[ErrorResponse](#schemaerrorresponse)|
|500|Internal Server Error|An unexpected error occurred.|[ErrorResponse](#schemaerrorresponse)|

<aside class="success">
This operation does not require authentication
</aside>

## ListTasks

<a id="opIdListTasks"></a>

> Code samples

```bash
curl http://localhost:8080/runs/string/tasks \
  -H 'Accept: application/json'
```

`GET /runs/{run_id}/tasks`

This endpoint provides a paginated list of tasks that were executed as part of a given workflow run. Task ordering should be the same as what would be returned in a `RunLog` response body.

<h3 id="listtasks-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|run_id|path|string|true|none|
|page_size|query|integer(int64)|false|OPTIONAL The preferred number of task logs to return in a page. If not provided, the implementation should use a default page size. The implementation must not return more items than `page_size`, but it may return fewer.  Clients should not assume that if fewer than `page_size` items are returned that all items have been returned.  The availability of additional pages is indicated by the value of `next_page_token` in the response.|
|page_token|query|string|false|OPTIONAL Token to use to indicate where to start getting results. If unspecified, return the first page of results.|

> Example responses

> 200 Response

```json
{
  "task_logs": [
    {
      "name": "string",
      "cmd": [
        "string"
      ],
      "start_time": "string",
      "end_time": "string",
      "stdout": "string",
      "stderr": "string",
      "exit_code": 0,
      "system_logs": [
        "string"
      ],
      "id": "string",
      "tes_uri": "string"
    }
  ],
  "next_page_token": "string"
}
```

> 401 Response

```json
{
  "msg": "string",
  "status_code": 0
}
```

> 403 Response

```json
{
  "msg": "string",
  "status_code": 0
}
```

> 404 Response

```json
{
  "msg": "string",
  "status_code": 0
}
```

> 500 Response

```json
{
  "msg": "string",
  "status_code": 0
}
```

<h3 id="listtasks-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK||[TaskListResponse](#schematasklistresponse)|
|401|Unauthorized|The request is unauthorized.|[ErrorResponse](#schemaerrorresponse)|
|403|Forbidden|The requester is not authorized to perform this action.|[ErrorResponse](#schemaerrorresponse)|
|404|Not Found|The requested workflow run wasn't found.|[ErrorResponse](#schemaerrorresponse)|
|500|Internal Server Error|An unexpected error occurred.|[ErrorResponse](#schemaerrorresponse)|

<aside class="success">
This operation does not require authentication
</aside>

## GetTask

<a id="opIdGetTask"></a>

> Code samples

```bash
curl http://localhost:8080/runs/string/tasks/string \
  -H 'Accept: application/json'
```

`GET /runs/{run_id}/tasks/{task_id}`

This endpoint provides a mechanism to retrieve information on a specific task, if it exists

<h3 id="gettask-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|run_id|path|string|true|none|
|task_id|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "name": "string",
  "cmd": [
    "string"
  ],
  "start_time": "string",
  "end_time": "string",
  "stdout": "string",
  "stderr": "string",
  "exit_code": 0,
  "system_logs": [
    "string"
  ],
  "id": "string",
  "tes_uri": "string"
}
```

> 401 Response

```json
{
  "msg": "string",
  "status_code": 0
}
```

> 403 Response

```json
{
  "msg": "string",
  "status_code": 0
}
```

> 404 Response

```json
{
  "msg": "string",
  "status_code": 0
}
```

> 500 Response

```json
{
  "msg": "string",
  "status_code": 0
}
```

<h3 id="gettask-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK||[TaskLog](#schematasklog)|
|401|Unauthorized|The request is unauthorized.|[ErrorResponse](#schemaerrorresponse)|
|403|Forbidden|The requester is not authorized to perform this action.|[ErrorResponse](#schemaerrorresponse)|
|404|Not Found|The requested task wasn't found.|[ErrorResponse](#schemaerrorresponse)|
|500|Internal Server Error|An unexpected error occurred.|[ErrorResponse](#schemaerrorresponse)|

<aside class="success">
This operation does not require authentication
</aside>

## CancelRun

<a id="opIdCancelRun"></a>

> Code samples

```bash
curl http://localhost:8080/runs/string/cancel \
  -X POST \
  -H 'Accept: application/json'
```

`POST /runs/{run_id}/cancel`

Cancel a running workflow.

<h3 id="cancelrun-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|run_id|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "run_id": "string"
}
```

> 401 Response

```json
{
  "msg": "string",
  "status_code": 0
}
```

> 403 Response

```json
{
  "msg": "string",
  "status_code": 0
}
```

> 404 Response

```json
{
  "msg": "string",
  "status_code": 0
}
```

> 500 Response

```json
{
  "msg": "string",
  "status_code": 0
}
```

<h3 id="cancelrun-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK||[RunId](#schemarunid)|
|401|Unauthorized|The request is unauthorized.|[ErrorResponse](#schemaerrorresponse)|
|403|Forbidden|The requester is not authorized to perform this action.|[ErrorResponse](#schemaerrorresponse)|
|404|Not Found|The requested workflow run wasn't found.|[ErrorResponse](#schemaerrorresponse)|
|500|Internal Server Error|An unexpected error occurred.|[ErrorResponse](#schemaerrorresponse)|

<aside class="success">
This operation does not require authentication
</aside>

# Schemas

<h2 id="tocS_ServiceInfo">ServiceInfo</h2>
<!-- backwards compatibility -->
<a id="schemaserviceinfo"></a>
<a id="schema_ServiceInfo"></a>
<a id="tocSserviceinfo"></a>
<a id="tocsserviceinfo"></a>

```json
{
  "id": "org.ga4gh.myservice",
  "name": "My project",
  "type": {
    "group": "org.ga4gh",
    "artifact": "beacon",
    "version": "1.0.0"
  },
  "description": "This service provides...",
  "organization": {
    "name": "My organization",
    "url": "https://example.com"
  },
  "contactUrl": "mailto:support@example.com",
  "documentationUrl": "https://docs.myservice.example.com",
  "createdAt": "2019-06-04T12:58:19Z",
  "updatedAt": "2019-06-04T12:58:19Z",
  "environment": "test",
  "version": "1.0.0",
  "workflow_type_versions": {
    "property1": {
      "workflow_type_version": [
        "string"
      ]
    },
    "property2": {
      "workflow_type_version": [
        "string"
      ]
    }
  },
  "supported_wes_versions": [
    "string"
  ],
  "supported_filesystem_protocols": [
    "string"
  ],
  "workflow_engine_versions": {
    "property1": {
      "workflow_engine_version": [
        "string"
      ]
    },
    "property2": {
      "workflow_engine_version": [
        "string"
      ]
    }
  },
  "default_workflow_engine_parameters": [
    {
      "name": "string",
      "type": "string",
      "default_value": "string"
    }
  ],
  "system_state_counts": {
    "property1": 0,
    "property2": 0
  },
  "auth_instructions_url": "string",
  "tags": {
    "property1": "string",
    "property2": "string"
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string|true|none|Unique ID of this service. Reverse domain name notation is recommended, though not required. The identifier should attempt to be globally unique so it can be used in downstream aggregator services e.g. Service Registry.|
|name|string|true|none|Name of this service. Should be human readable.|
|type|object|true|none|Type of a GA4GH service|
|description|string|false|none|Description of the service. Should be human readable and provide information about the service.|
|organization|object|true|none|Organization providing the service|
|contactUrl|string(uri)|false|none|URL of the contact for the provider of this service, e.g. a link to a contact form (RFC 3986 format), or an email (RFC 2368 format).|
|documentationUrl|string(uri)|false|none|URL of the documentation of this service (RFC 3986 format). This should help someone learn how to use your service, including any specifics required to access data, e.g. authentication.|
|createdAt|string(date-time)|false|none|Timestamp describing when the service was first deployed and available (RFC 3339 format)|
|updatedAt|string(date-time)|false|none|Timestamp describing when the service was last updated (RFC 3339 format)|
|environment|string|false|none|Environment the service is running in. Use this to distinguish between production, development and testing/staging deployments. Suggested values are prod, test, dev, staging. However this is advised and not enforced.|
|version|string|true|none|Version of the service being described. Semantic versioning is recommended, but other identifiers, such as dates or commit hashes, are also allowed. The version should be changed whenever the service is updated.|
|workflow_type_versions|object|true|none|none|
|supported_wes_versions|[string]|true|none|The version(s) of the WES schema supported by this service|
|supported_filesystem_protocols|[string]|true|none|The filesystem protocols supported by this service, currently these may include common protocols using the terms 'http', 'https', 'sftp', 's3', 'gs', 'file', or 'synapse', but others  are possible and the terms beyond these core protocols are currently not fixed.   This section reports those protocols (either common or not) supported by this WES service.|
|workflow_engine_versions|object|true|none|none|
|default_workflow_engine_parameters|[[DefaultWorkflowEngineParameter](#schemadefaultworkflowengineparameter)]|true|none|Each workflow engine can present additional parameters that can be sent to the workflow engine. This message will list the default values, and their types for each workflow engine.|
|system_state_counts|object|true|none|none|
|auth_instructions_url|string|true|none|A web page URL with human-readable instructions on how to get an authorization token for use with a specific WES endpoint.|
|tags|object|true|none|Tags containing useful information about the WES service.|

<h2 id="tocS_RunId">RunId</h2>
<!-- backwards compatibility -->
<a id="schemarunid"></a>
<a id="schema_RunId"></a>
<a id="tocSrunid"></a>
<a id="tocsrunid"></a>

```json
{
  "run_id": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|run_id|string|false|none|workflow run ID|

<h2 id="tocS_State">State</h2>
<!-- backwards compatibility -->
<a id="schemastate"></a>
<a id="schema_State"></a>
<a id="tocSstate"></a>
<a id="tocsstate"></a>

```json
"UNKNOWN"
```

State can take any of the following values:

  + UNKNOWN: The state of the task is unknown. This provides a safe default for messages where this field is missing, for example, so that a missing field does not accidentally imply that the state is QUEUED.

  + QUEUED: The task is queued.

  + INITIALIZING: The task has been assigned to a worker and is currently preparing to run. For example, the worker may be turning on, downloading input files, etc.

  + RUNNING: The task is running. Input files are downloaded and the first Executor has been started.

  + PAUSED: The task is paused. An implementation may have the ability to pause a task, but this is not required.

  + COMPLETE: The task has completed running. Executors have exited without error
  and output files have been successfully uploaded.

  + EXECUTOR_ERROR: The task encountered an error in one of the Executor processes. Generally,
this means that an Executor exited with a non-zero exit code.

  + SYSTEM_ERROR: The task was stopped due to a system error, but not from an Executor,
for example an upload failed due to network issues, the worker's ran out of disk space, etc.

  + CANCELED: The task was canceled by the user.

  + CANCELING: The task was canceled by the user, and is in the process of stopping.

  + PREEMPTED: The task is stopped (preempted) by the system. The reasons for this would be tied to
the specific system running the job. Generally, this means that the system reclaimed the compute
capacity for reallocation.

<h2 id="tocS_RunStatus">RunStatus</h2>
<!-- backwards compatibility -->
<a id="schemarunstatus"></a>
<a id="schema_RunStatus"></a>
<a id="tocSrunstatus"></a>
<a id="tocsrunstatus"></a>

```json
{
  "run_id": "string",
  "state": "UNKNOWN"
}
```

State information of a workflow run

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|run_id|string|true|none|none|
|state|[State](#schemastate)|false|none|State can take any of the following values:<br><br>  + UNKNOWN: The state of the task is unknown. This provides a safe default for messages where this field is missing, for example, so that a missing field does not accidentally imply that the state is QUEUED.<br><br>  + QUEUED: The task is queued.<br><br>  + INITIALIZING: The task has been assigned to a worker and is currently preparing to run. For example, the worker may be turning on, downloading input files, etc.<br><br>  + RUNNING: The task is running. Input files are downloaded and the first Executor has been started.<br><br>  + PAUSED: The task is paused. An implementation may have the ability to pause a task, but this is not required.<br><br>  + COMPLETE: The task has completed running. Executors have exited without error<br>  and output files have been successfully uploaded.<br><br>  + EXECUTOR_ERROR: The task encountered an error in one of the Executor processes. Generally,<br>this means that an Executor exited with a non-zero exit code.<br><br>  + SYSTEM_ERROR: The task was stopped due to a system error, but not from an Executor,<br>for example an upload failed due to network issues, the worker's ran out of disk space, etc.<br><br>  + CANCELED: The task was canceled by the user.<br><br>  + CANCELING: The task was canceled by the user, and is in the process of stopping.<br><br>  + PREEMPTED: The task is stopped (preempted) by the system. The reasons for this would be tied to<br>the specific system running the job. Generally, this means that the system reclaimed the compute<br>capacity for reallocation.<br>|

#### Enumerated Values

|Property|Value|
|---|---|
|state|UNKNOWN|
|state|QUEUED|
|state|INITIALIZING|
|state|RUNNING|
|state|PAUSED|
|state|COMPLETE|
|state|EXECUTOR_ERROR|
|state|SYSTEM_ERROR|
|state|CANCELED|
|state|CANCELING|
|state|PREEMPTED|

<h2 id="tocS_RunSummary">RunSummary</h2>
<!-- backwards compatibility -->
<a id="schemarunsummary"></a>
<a id="schema_RunSummary"></a>
<a id="tocSrunsummary"></a>
<a id="tocsrunsummary"></a>

```json
{
  "run_id": "string",
  "state": "UNKNOWN",
  "start_time": "string",
  "end_time": "string",
  "tags": {
    "property1": "string",
    "property2": "string"
  }
}
```

Small description of a workflow run

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|run_id|string|true|none|none|
|state|[State](#schemastate)|false|none|State can take any of the following values:<br><br>  + UNKNOWN: The state of the task is unknown. This provides a safe default for messages where this field is missing, for example, so that a missing field does not accidentally imply that the state is QUEUED.<br><br>  + QUEUED: The task is queued.<br><br>  + INITIALIZING: The task has been assigned to a worker and is currently preparing to run. For example, the worker may be turning on, downloading input files, etc.<br><br>  + RUNNING: The task is running. Input files are downloaded and the first Executor has been started.<br><br>  + PAUSED: The task is paused. An implementation may have the ability to pause a task, but this is not required.<br><br>  + COMPLETE: The task has completed running. Executors have exited without error<br>  and output files have been successfully uploaded.<br><br>  + EXECUTOR_ERROR: The task encountered an error in one of the Executor processes. Generally,<br>this means that an Executor exited with a non-zero exit code.<br><br>  + SYSTEM_ERROR: The task was stopped due to a system error, but not from an Executor,<br>for example an upload failed due to network issues, the worker's ran out of disk space, etc.<br><br>  + CANCELED: The task was canceled by the user.<br><br>  + CANCELING: The task was canceled by the user, and is in the process of stopping.<br><br>  + PREEMPTED: The task is stopped (preempted) by the system. The reasons for this would be tied to<br>the specific system running the job. Generally, this means that the system reclaimed the compute<br>capacity for reallocation.<br>|
|start_time|string|false|none|When the run started executing, in ISO 8601 format "%Y-%m-%dT%H:%M:%SZ"|
|end_time|string|false|none|When the run stopped executing (completed, failed, or cancelled), in ISO 8601 format "%Y-%m-%dT%H:%M:%SZ"|
|tags|object|true|none|Arbitrary key/value tags added by the client during run creation|

#### Enumerated Values

|Property|Value|
|---|---|
|state|UNKNOWN|
|state|QUEUED|
|state|INITIALIZING|
|state|RUNNING|
|state|PAUSED|
|state|COMPLETE|
|state|EXECUTOR_ERROR|
|state|SYSTEM_ERROR|
|state|CANCELED|
|state|CANCELING|
|state|PREEMPTED|

<h2 id="tocS_RunRequest">RunRequest</h2>
<!-- backwards compatibility -->
<a id="schemarunrequest"></a>
<a id="schema_RunRequest"></a>
<a id="tocSrunrequest"></a>
<a id="tocsrunrequest"></a>

```json
{
  "workflow_params": {},
  "workflow_type": "string",
  "workflow_type_version": "string",
  "tags": {
    "property1": "string",
    "property2": "string"
  },
  "workflow_engine_parameters": {
    "property1": "string",
    "property2": "string"
  },
  "workflow_engine": "string",
  "workflow_engine_version": "string",
  "workflow_url": "string"
}
```

To execute a workflow, send a run request including all the details needed to begin downloading
and executing a given workflow.
If workflow_engine and workflow_engine_version are not provided, servers can use the most recent workflow_engine_version of workflow_engine that WES instance uses to process the request if 
supports for the requested workflow_type.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|workflow_params|object|false|none|OPTIONAL<br>The workflow run parameterizations (JSON encoded), including input and output file locations|
|workflow_type|string|true|none|REQUIRED<br>The workflow descriptor type, must be "CWL" or "WDL" currently (or another alternative supported by this WES instance)|
|workflow_type_version|string|true|none|REQUIRED<br>The workflow descriptor type version, must be one supported by this WES instance|
|tags|object|false|none|OPTIONAL<br>Arbitrary key-value tags to associate with the workflow run for organization, tracking, or metadata purposes. Examples include experiment names, user identifiers, sample IDs, or project codes.|
|workflow_engine_parameters|object|false|none|OPTIONAL<br>Additional engine-specific parameters to pass to the workflow engine.|
|workflow_engine|string|false|none|OPTIONAL<br>The workflow engine, must be one supported by this WES instance. Required if workflow_engine_version is provided.|
|workflow_engine_version|string|false|none|OPTIONAL<br>The workflow engine version, must be one supported by this WES instance. If workflow_engine is provided, but workflow_engine_version is not, servers can make no assumptions with regard to the engine version the WES instance uses to process the request if  that WES instance supports multiple versions of the requested engine.|
|workflow_url|string|true|none|REQUIRED<br>The primary workflow document. When `workflow_attachments` is used to attach files, the `workflow_url` may be a relative path to one of the attachments.|

<h2 id="tocS_RunLog">RunLog</h2>
<!-- backwards compatibility -->
<a id="schemarunlog"></a>
<a id="schema_RunLog"></a>
<a id="tocSrunlog"></a>
<a id="tocsrunlog"></a>

```json
{
  "run_id": "string",
  "request": {
    "workflow_params": {},
    "workflow_type": "string",
    "workflow_type_version": "string",
    "tags": {
      "property1": "string",
      "property2": "string"
    },
    "workflow_engine_parameters": {
      "property1": "string",
      "property2": "string"
    },
    "workflow_engine": "string",
    "workflow_engine_version": "string",
    "workflow_url": "string"
  },
  "state": "UNKNOWN",
  "run_log": {
    "name": "string",
    "cmd": [
      "string"
    ],
    "start_time": "string",
    "end_time": "string",
    "stdout": "string",
    "stderr": "string",
    "exit_code": 0,
    "system_logs": [
      "string"
    ]
  },
  "task_logs_url": "string",
  "task_logs": [
    {
      "name": "string",
      "cmd": [
        "string"
      ],
      "start_time": "string",
      "end_time": "string",
      "stdout": "string",
      "stderr": "string",
      "exit_code": 0,
      "system_logs": [
        "string"
      ]
    }
  ],
  "outputs": {}
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|run_id|string|false|none|workflow run ID|
|request|[RunRequest](#schemarunrequest)|false|none|To execute a workflow, send a run request including all the details needed to begin downloading<br>and executing a given workflow.<br>If workflow_engine and workflow_engine_version are not provided, servers can use the most recent workflow_engine_version of workflow_engine that WES instance uses to process the request if <br>supports for the requested workflow_type.|
|state|[State](#schemastate)|false|none|State can take any of the following values:<br><br>  + UNKNOWN: The state of the task is unknown. This provides a safe default for messages where this field is missing, for example, so that a missing field does not accidentally imply that the state is QUEUED.<br><br>  + QUEUED: The task is queued.<br><br>  + INITIALIZING: The task has been assigned to a worker and is currently preparing to run. For example, the worker may be turning on, downloading input files, etc.<br><br>  + RUNNING: The task is running. Input files are downloaded and the first Executor has been started.<br><br>  + PAUSED: The task is paused. An implementation may have the ability to pause a task, but this is not required.<br><br>  + COMPLETE: The task has completed running. Executors have exited without error<br>  and output files have been successfully uploaded.<br><br>  + EXECUTOR_ERROR: The task encountered an error in one of the Executor processes. Generally,<br>this means that an Executor exited with a non-zero exit code.<br><br>  + SYSTEM_ERROR: The task was stopped due to a system error, but not from an Executor,<br>for example an upload failed due to network issues, the worker's ran out of disk space, etc.<br><br>  + CANCELED: The task was canceled by the user.<br><br>  + CANCELING: The task was canceled by the user, and is in the process of stopping.<br><br>  + PREEMPTED: The task is stopped (preempted) by the system. The reasons for this would be tied to<br>the specific system running the job. Generally, this means that the system reclaimed the compute<br>capacity for reallocation.<br>|
|run_log|[Log](#schemalog)|false|none|Log and other info|
|task_logs_url|string|false|none|A reference to the complete url which may be used to obtain a paginated list of task logs for this workflow|
|task_logs|[[Log](#schemalog) \| [TaskLog](#schematasklog)]|false|none|**Deprecated.** The logs, and other key info like timing and exit code, for each step in the workflow run. This field is deprecated and the `task_logs_url` should be used to retrieve a paginated list of steps from the workflow run. This field will be removed in the next major version of the  specification (2.0.0)|
|outputs|object|false|none|The outputs from the workflow run.|

#### Enumerated Values

|Property|Value|
|---|---|
|state|UNKNOWN|
|state|QUEUED|
|state|INITIALIZING|
|state|RUNNING|
|state|PAUSED|
|state|COMPLETE|
|state|EXECUTOR_ERROR|
|state|SYSTEM_ERROR|
|state|CANCELED|
|state|CANCELING|
|state|PREEMPTED|

<h2 id="tocS_Log">Log</h2>
<!-- backwards compatibility -->
<a id="schemalog"></a>
<a id="schema_Log"></a>
<a id="tocSlog"></a>
<a id="tocslog"></a>

```json
{
  "name": "string",
  "cmd": [
    "string"
  ],
  "start_time": "string",
  "end_time": "string",
  "stdout": "string",
  "stderr": "string",
  "exit_code": 0,
  "system_logs": [
    "string"
  ]
}
```

Log and other info

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|name|string|false|none|The task or workflow name|
|cmd|[string]|false|none|The command line that was executed|
|start_time|string|false|none|When the command started executing, in ISO 8601 format "%Y-%m-%dT%H:%M:%SZ"|
|end_time|string|false|none|When the command stopped executing (completed, failed, or cancelled), in ISO 8601 format "%Y-%m-%dT%H:%M:%SZ"|
|stdout|string|false|none|A URL to retrieve standard output logs of the workflow run or task.  This URL may change between status requests, or may not be available until the task or workflow has finished execution.  Should be available using the same credentials used to access the WES endpoint.|
|stderr|string|false|none|A URL to retrieve standard error logs of the workflow run or task.  This URL may change between status requests, or may not be available until the task or workflow has finished execution.  Should be available using the same credentials used to access the WES endpoint.|
|exit_code|integer(int32)|false|none|Exit code of the program|
|system_logs|[string]|false|none|System logs are any logs the system decides are relevant,<br>which are not tied directly to a workflow.<br>Content is implementation specific: format, size, etc.<br><br>System logs may be collected here to provide convenient access.<br><br>For example, the system may include an error message that caused<br>a SYSTEM_ERROR state (e.g. disk is full), etc.|

<h2 id="tocS_DefaultWorkflowEngineParameter">DefaultWorkflowEngineParameter</h2>
<!-- backwards compatibility -->
<a id="schemadefaultworkflowengineparameter"></a>
<a id="schema_DefaultWorkflowEngineParameter"></a>
<a id="tocSdefaultworkflowengineparameter"></a>
<a id="tocsdefaultworkflowengineparameter"></a>

```json
{
  "name": "string",
  "type": "string",
  "default_value": "string"
}
```

A message that allows one to describe default parameters for a workflow engine.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|name|string|false|none|The name of the parameter|
|type|string|false|none|Describes the type of the parameter, e.g. float.|
|default_value|string|false|none|The stringified version of the default parameter. e.g. "2.45".|

<h2 id="tocS_WorkflowTypeVersion">WorkflowTypeVersion</h2>
<!-- backwards compatibility -->
<a id="schemaworkflowtypeversion"></a>
<a id="schema_WorkflowTypeVersion"></a>
<a id="tocSworkflowtypeversion"></a>
<a id="tocsworkflowtypeversion"></a>

```json
{
  "workflow_type_version": [
    "string"
  ]
}
```

Available workflow types supported by a given instance of the service.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|workflow_type_version|[string]|false|none|an array of one or more acceptable types for the `workflow_type`|

<h2 id="tocS_TaskListResponse">TaskListResponse</h2>
<!-- backwards compatibility -->
<a id="schematasklistresponse"></a>
<a id="schema_TaskListResponse"></a>
<a id="tocStasklistresponse"></a>
<a id="tocstasklistresponse"></a>

```json
{
  "task_logs": [
    {
      "name": "string",
      "cmd": [
        "string"
      ],
      "start_time": "string",
      "end_time": "string",
      "stdout": "string",
      "stderr": "string",
      "exit_code": 0,
      "system_logs": [
        "string"
      ],
      "id": "string",
      "tes_uri": "string"
    }
  ],
  "next_page_token": "string"
}
```

The service will return a TaskListResponse when receiving a successful TaskListRequest.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|task_logs|[[TaskLog](#schematasklog)]|false|none|The logs, and other key info like timing and exit code, for each step in the workflow run.|
|next_page_token|string|false|none|A token which may be supplied as `page_token` in workflow run task list request to get the next page of results.  An empty string indicates there are no more items to return.|

<h2 id="tocS_TaskLog">TaskLog</h2>
<!-- backwards compatibility -->
<a id="schematasklog"></a>
<a id="schema_TaskLog"></a>
<a id="tocStasklog"></a>
<a id="tocstasklog"></a>

```json
{
  "name": "string",
  "cmd": [
    "string"
  ],
  "start_time": "string",
  "end_time": "string",
  "stdout": "string",
  "stderr": "string",
  "exit_code": 0,
  "system_logs": [
    "string"
  ],
  "id": "string",
  "tes_uri": "string"
}
```

Runtime information for a given task

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|name|string|true|none|The task or workflow name|
|cmd|[string]|false|none|The command line that was executed|
|start_time|string|false|none|When the command started executing, in ISO 8601 format "%Y-%m-%dT%H:%M:%SZ"|
|end_time|string|false|none|When the command stopped executing (completed, failed, or cancelled), in ISO 8601 format "%Y-%m-%dT%H:%M:%SZ"|
|stdout|string|false|none|A URL to retrieve standard output logs of the workflow run or task.  This URL may change between status requests, or may not be available until the task or workflow has finished execution.  Should be available using the same credentials used to access the WES endpoint.|
|stderr|string|false|none|A URL to retrieve standard error logs of the workflow run or task.  This URL may change between status requests, or may not be available until the task or workflow has finished execution.  Should be available using the same credentials used to access the WES endpoint.|
|exit_code|integer(int32)|false|none|Exit code of the program|
|system_logs|[string]|false|none|System logs are any logs the system decides are relevant,<br>which are not tied directly to a workflow.<br>Content is implementation specific: format, size, etc.<br><br>System logs may be collected here to provide convenient access.<br><br>For example, the system may include an error message that caused<br>a SYSTEM_ERROR state (e.g. disk is full), etc.|
|id|string|true|none|A unique identifier which may be used to reference the task|
|system_logs|[string]|false|none|System logs are any logs the system decides are relevant,<br>which are not tied directly to a task.<br>Content is implementation specific: format, size, etc.<br><br>System logs may be collected here to provide convenient access.<br><br>For example, the system may include the name of the host<br>where the task is executing, an error message that caused<br>a SYSTEM_ERROR state (e.g. disk is full), etc.|
|tes_uri|string|false|none|An optional URL pointing to an extended task definition defined by a [TES api](https://github.com/ga4gh/task-execution-schemas)|

<h2 id="tocS_WorkflowEngineVersion">WorkflowEngineVersion</h2>
<!-- backwards compatibility -->
<a id="schemaworkflowengineversion"></a>
<a id="schema_WorkflowEngineVersion"></a>
<a id="tocSworkflowengineversion"></a>
<a id="tocsworkflowengineversion"></a>

```json
{
  "workflow_engine_version": [
    "string"
  ]
}
```

Available workflow engine versions supported by a given instance of the service.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|workflow_engine_version|[string]|false|none|An array of one or more acceptable engines versions for the `workflow_engine`|

<h2 id="tocS_RunListResponse">RunListResponse</h2>
<!-- backwards compatibility -->
<a id="schemarunlistresponse"></a>
<a id="schema_RunListResponse"></a>
<a id="tocSrunlistresponse"></a>
<a id="tocsrunlistresponse"></a>

```json
{
  "runs": [
    {
      "run_id": "string",
      "state": "UNKNOWN"
    }
  ],
  "next_page_token": "string",
  "total_runs": 0
}
```

The service will return a RunListResponse when receiving a successful RunListRequest. DEPRECIATION WARNING: The use of `RunStatus` as the schema for `runs` array items will not be permitted from the next major version of the specification (2.0.0) onwards. We encourage implementers to use `RunSummary` instead.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|runs|[[RunStatus](#schemarunstatus) \| [RunSummary](#schemarunsummary)]|false|none|A list of workflow runs that the service has executed or is executing. The list is filtered to only include runs that the caller has permission to see.|
|next_page_token|string|false|none|A token which may be supplied as `page_token` in workflow run list request to get the next page of results.  An empty string indicates there are no more items to return.|
|total_runs|integer|false|none|Total count of workflow runs that the service has executed or is executing and the caller has permission to see.|

<h2 id="tocS_ErrorResponse">ErrorResponse</h2>
<!-- backwards compatibility -->
<a id="schemaerrorresponse"></a>
<a id="schema_ErrorResponse"></a>
<a id="tocSerrorresponse"></a>
<a id="tocserrorresponse"></a>

```json
{
  "msg": "string",
  "status_code": 0
}
```

An object that can optionally include information about the error.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|msg|string|false|none|A detailed error message.|
|status_code|integer(int32)|false|none|The integer representing the HTTP status code (e.g. 200, 404).|
