<h1 id="task-execution-service">Task Execution Service v1.1.0</h1>

> Scroll down for code samples, example requests and responses. Select a language for code samples from the tabs above or the mobile navigation menu.

## Executive Summary
The Task Execution Service (TES) API is a standardized schema and API for describing and executing batch execution tasks. A task defines a set of input files, a set of containers and commands to run, a set of output files and some other logging and metadata.

TES servers accept task documents and execute them asynchronously on available compute resources. A TES server could be built on top of a traditional HPC queuing system, such as Grid Engine, Slurm or cloud style compute systems such as AWS Batch or Kubernetes.
## Introduction
This document describes the TES API and provides details on the specific endpoints, request formats, and responses. It is intended to provide key information for developers of TES-compatible services as well as clients that will call these TES services. Use cases include:

  - Deploying existing workflow engines on new infrastructure. Workflow engines
  such as CWL-Tes and Cromwell have extentions for using TES. This will allow
  a system engineer to deploy them onto a new infrastructure using a job scheduling
  system not previously supported by the engine.

  - Developing a custom workflow management system. This API provides a common
  interface to asynchronous batch processing capabilities. A developer can write
  new tools against this interface and expect them to work using a variety of
  backend solutions that all support the same specification.


## Standards
The TES API specification is written in OpenAPI and embodies a RESTful service philosophy. It uses JSON in requests and responses and standard HTTP/HTTPS for information transport. HTTPS should be used rather than plain HTTP except for testing or internal-only purposes.
### Authentication and Authorization
Is is envisaged that most TES API instances will require users to authenticate to use the endpoints. However, the decision if authentication is required should be taken by TES API implementers.

If authentication is required, we recommend that TES implementations use an OAuth2  bearer token, although they can choose other mechanisms if appropriate.

Checking that a user is authorized to submit TES requests is a responsibility of TES implementations.
### CORS
If TES API implementation is to be used by another website or domain it must implement Cross Origin Resource Sharing (CORS). Please refer to https://w3id.org/ga4gh/product-approval-support/cors for more information about GA4GH’s recommendations and how to implement CORS.

Base URLs:

* <a href="https://raw.githubusercontent.com/ga4gh/tes/v1">https://raw.githubusercontent.com/ga4gh/tes/v1</a>

License: <a href="https://raw.githubusercontent.com/ga4gh/task-execution-schemas/develop/LICENSE">Apache 2.0</a>

# Authentication

- HTTP Authentication, scheme: bearer

- HTTP Authentication, scheme: basic

<h1 id="task-execution-service-taskservice">TaskService</h1>

## GetServiceInfo

<a id="opIdGetServiceInfo"></a>

> Code samples

```bash
curl http://localhost:8080/service-info \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /service-info`

Provides information about the service, this structure is based on the
standardized GA4GH service info structure. In addition, this endpoint
will also provide information about customized storage endpoints offered
by the TES server.

> Example responses

> 200 Response

```json
{
  "id": "org.ga4gh.myservice",
  "name": "My project",
  "type": {
    "group": "org.ga4gh",
    "artifact": "tes",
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
  "storage": [
    "file:///path/to/local/funnel-storage",
    "s3://ohsu-compbio-funnel/storage"
  ],
  "tesResources_backend_parameters": [
    "VmSize"
  ]
}
```

<h3 id="getserviceinfo-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK||[tesServiceInfo](#schematesserviceinfo)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, BasicAuth
</aside>

## ListTasks

<a id="opIdListTasks"></a>

> Code samples

```bash
curl http://localhost:8080/tasks \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /tasks`

List tasks tracked by the TES server. This includes queued, active and completed tasks.
How long completed tasks are stored by the system may be dependent on the underlying
implementation.

<h3 id="listtasks-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name_prefix|query|string|false|OPTIONAL. Filter the list to include tasks where the name matches this prefix.<br>If unspecified, no task name filtering is done.|
|state|query|[tesState](#schematesstate)|false|OPTIONAL. Filter tasks by state. If unspecified,<br>no task state filtering is done.|
|tag_key|query|[string]|false|OPTIONAL. Provide key tag to filter. The field tag_key is an array<br>of key values, and will be zipped with an optional tag_value array.<br>So the query:<br>```<br>  ?tag_key=foo1&tag_value=bar1&tag_key=foo2&tag_value=bar2<br>```<br>Should be constructed into the structure { "foo1" : "bar1", "foo2" : "bar2"}<br><br>```<br>  ?tag_key=foo1<br>```<br>Should be constructed into the structure {"foo1" : ""}<br><br>If the tag_value is empty, it will be treated as matching any possible value.<br>If a tag value is provided, both the tag's key and value must be exact<br>matches for a task to be returned.<br>Filter                            Tags                          Match?<br>----------------------------------------------------------------------<br>{"foo": "bar"}                    {"foo": "bar"}                Yes<br>{"foo": "bar"}                    {"foo": "bat"}                No<br>{"foo": ""}                       {"foo": ""}                   Yes<br>{"foo": "bar", "baz": "bat"}      {"foo": "bar", "baz": "bat"}  Yes<br>{"foo": "bar"}                    {"foo": "bar", "baz": "bat"}  Yes<br>{"foo": "bar", "baz": "bat"}      {"foo": "bar"}                No<br>{"foo": ""}                       {"foo": "bar"}                Yes<br>{"foo": ""}                       {}                            No|
|tag_value|query|[string]|false|OPTIONAL. The companion value field for tag_key|
|page_size|query|integer(int32)|false|Optional number of tasks to return in one page.<br>Must be less than 2048. Defaults to 256.|
|page_token|query|string|false|OPTIONAL. Page token is used to retrieve the next page of results.<br>If unspecified, returns the first page of results. The value can be found<br>in the `next_page_token` field of the last returned result of ListTasks|
|view|query|string|false|OPTIONAL. Affects the fields included in the returned Task messages.<br><br>`MINIMAL`: Task message will include ONLY the fields:<br>- `tesTask.Id`<br>- `tesTask.State`<br><br>`BASIC`: Task message will include all fields EXCEPT:<br>- `tesTask.ExecutorLog.stdout`<br>- `tesTask.ExecutorLog.stderr`<br>- `tesInput.content`<br>- `tesTaskLog.system_logs`<br><br>`FULL`: Task message includes all fields.|

#### Enumerated Values

|Parameter|Value|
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
|state|PREEMPTED|
|state|CANCELING|
|view|MINIMAL|
|view|BASIC|
|view|FULL|

> Example responses

> 200 Response

```json
{
  "tasks": [
    {
      "id": "job-0012345",
      "state": "COMPLETE",
      "name": "string",
      "description": "string",
      "inputs": [
        {
          "url": "s3://my-object-store/file1",
          "path": "/data/file1"
        }
      ],
      "outputs": [
        {
          "path": "/data/outfile",
          "url": "s3://my-object-store/outfile-1",
          "type": "FILE"
        }
      ],
      "resources": {
        "cpu_cores": 4,
        "preemptible": false,
        "ram_gb": 8,
        "disk_gb": 40,
        "zones": [
          "us-west-1"
        ],
        "backend_parameters": {
          "VmSize": "Standard_D64_v3"
        },
        "backend_parameters_strict": false
      },
      "executors": [
        {
          "image": "ubuntu:20.04",
          "command": [
            "/bin/md5",
            "/data/file1"
          ],
          "workdir": "/data/",
          "stdin": "/data/file1",
          "stdout": "/tmp/stdout.log",
          "stderr": "/tmp/stderr.log",
          "env": {
            "BLASTDB": "/data/GRC38",
            "HMMERDB": "/data/hmmer"
          },
          "ignore_error": true
        }
      ],
      "volumes": [
        "/vol/A/"
      ],
      "tags": {
        "WORKFLOW_ID": "cwl-01234",
        "PROJECT_GROUP": "alice-lab"
      },
      "logs": [
        {
          "logs": [
            {
              "start_time": "2020-10-02T10:00:00-05:00",
              "end_time": "2020-10-02T11:00:00-05:00",
              "stdout": "string",
              "stderr": "string",
              "exit_code": 0
            }
          ],
          "metadata": {
            "host": "worker-001",
            "slurmm_id": "123456"
          },
          "start_time": "2020-10-02T10:00:00-05:00",
          "end_time": "2020-10-02T11:00:00-05:00",
          "outputs": [
            {
              "url": "string",
              "path": "string",
              "size_bytes": "1024"
            }
          ],
          "system_logs": [
            "string"
          ]
        }
      ],
      "creation_time": "2020-10-02T10:00:00-05:00"
    }
  ],
  "next_page_token": "string"
}
```

<h3 id="listtasks-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK||[tesListTasksResponse](#schemateslisttasksresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, BasicAuth
</aside>

## CreateTask

<a id="opIdCreateTask"></a>

> Code samples

```bash
curl http://localhost:8080/tasks \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "name": "string",
    "description": "string",
    "inputs": [
      {
        "url": "s3://my-object-store/file1",
        "path": "/data/file1"
      }
    ],
    "outputs": [
      {
        "path": "/data/outfile",
        "url": "s3://my-object-store/outfile-1",
        "type": "FILE"
      }
    ],
    "resources": {
      "cpu_cores": 4,
      "preemptible": false,
      "ram_gb": 8,
      "disk_gb": 40,
      "zones": [
        "us-west-1"
      ],
      "backend_parameters": {
        "VmSize": "Standard_D64_v3"
      },
      "backend_parameters_strict": false
    },
    "executors": [
      {
        "image": "ubuntu:20.04",
        "command": [
          "/bin/md5",
          "/data/file1"
        ],
        "workdir": "/data/",
        "stdin": "/data/file1",
        "stdout": "/tmp/stdout.log",
        "stderr": "/tmp/stderr.log",
        "env": {
          "BLASTDB": "/data/GRC38",
          "HMMERDB": "/data/hmmer"
        },
        "ignore_error": true
      }
    ],
    "volumes": [
      "/vol/A/"
    ],
    "tags": {
      "WORKFLOW_ID": "cwl-01234",
      "PROJECT_GROUP": "alice-lab"
    }
  }'
```

`POST /tasks`

Create a new task. The user provides a Task document, which the server
uses as a basis and adds additional fields.

> Body parameter

```json
{
  "name": "string",
  "description": "string",
  "inputs": [
    {
      "url": "s3://my-object-store/file1",
      "path": "/data/file1"
    }
  ],
  "outputs": [
    {
      "path": "/data/outfile",
      "url": "s3://my-object-store/outfile-1",
      "type": "FILE"
    }
  ],
  "resources": {
    "cpu_cores": 4,
    "preemptible": false,
    "ram_gb": 8,
    "disk_gb": 40,
    "zones": [
      "us-west-1"
    ],
    "backend_parameters": {
      "VmSize": "Standard_D64_v3"
    },
    "backend_parameters_strict": false
  },
  "executors": [
    {
      "image": "ubuntu:20.04",
      "command": [
        "/bin/md5",
        "/data/file1"
      ],
      "workdir": "/data/",
      "stdin": "/data/file1",
      "stdout": "/tmp/stdout.log",
      "stderr": "/tmp/stderr.log",
      "env": {
        "BLASTDB": "/data/GRC38",
        "HMMERDB": "/data/hmmer"
      },
      "ignore_error": true
    }
  ],
  "volumes": [
    "/vol/A/"
  ],
  "tags": {
    "WORKFLOW_ID": "cwl-01234",
    "PROJECT_GROUP": "alice-lab"
  }
}
```

<h3 id="createtask-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[tesTask](#schematestask)|true|none|
|» name|body|string|false|User-provided task name.|
|» description|body|string|false|Optional user-provided description of task for documentation purposes.|
|» inputs|body|[[tesInput](#schematesinput)]|false|Input files that will be used by the task. Inputs will be downloaded<br>and mounted into the executor container as defined by the task request<br>document.|
|» outputs|body|[[tesOutput](#schematesoutput)]|false|Output files.<br>Outputs will be uploaded from the executor container to long-term storage.|
|» resources|body|[tesResources](#schematesresources)|false|Resources describes the resources requested by a task.|
|» executors|body|[[tesExecutor](#schematesexecutor)]|true|An array of executors to be run. Each of the executors will run one<br>at a time sequentially. Each executor is a different command that<br>will be run, and each can utilize a different docker image. But each of<br>the executors will see the same mapped inputs and volumes that are declared<br>in the parent CreateTask message.<br><br>Execution stops on the first error.|
|» volumes|body|[string]|false|Volumes are directories which may be used to share data between<br>Executors. Volumes are initialized as empty directories by the<br>system when the task starts and are mounted at the same path<br>in each Executor.<br><br>For example, given a volume defined at `/vol/A`,<br>executor 1 may write a file to `/vol/A/exec1.out.txt`, then<br>executor 2 may read from that file.<br><br>(Essentially, this translates to a `docker run -v` flag where<br>the container path is the same for each executor).|
|» tags|body|object|false|A key-value map of arbitrary tags. These can be used to store meta-data<br>and annotations about a task. Example:<br>```<br>{<br>  "tags" : {<br>      "WORKFLOW_ID" : "cwl-01234",<br>      "PROJECT_GROUP" : "alice-lab"<br>  }<br>}<br>```|
|» » **additionalProperties**|body|string|false|none|

> Example responses

> 200 Response

```json
{
  "id": "string"
}
```

<h3 id="createtask-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK||[tesCreateTaskResponse](#schematescreatetaskresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, BasicAuth
</aside>

## GetTask

<a id="opIdGetTask"></a>

> Code samples

```bash
curl http://localhost:8080/tasks/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /tasks/{id}`

Get a single task, based on providing the exact task ID string.

<h3 id="gettask-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|string|true|ID of task to retrieve.|
|view|query|string|false|OPTIONAL. Affects the fields included in the returned Task messages.<br><br>`MINIMAL`: Task message will include ONLY the fields:<br>- `tesTask.Id`<br>- `tesTask.State`<br><br>`BASIC`: Task message will include all fields EXCEPT:<br>- `tesTask.ExecutorLog.stdout`<br>- `tesTask.ExecutorLog.stderr`<br>- `tesInput.content`<br>- `tesTaskLog.system_logs`<br><br>`FULL`: Task message includes all fields.|

#### Enumerated Values

|Parameter|Value|
|---|---|
|view|MINIMAL|
|view|BASIC|
|view|FULL|

> Example responses

> 200 Response

```json
{
  "id": "job-0012345",
  "state": "COMPLETE",
  "name": "string",
  "description": "string",
  "inputs": [
    {
      "url": "s3://my-object-store/file1",
      "path": "/data/file1"
    }
  ],
  "outputs": [
    {
      "path": "/data/outfile",
      "url": "s3://my-object-store/outfile-1",
      "type": "FILE"
    }
  ],
  "resources": {
    "cpu_cores": 4,
    "preemptible": false,
    "ram_gb": 8,
    "disk_gb": 40,
    "zones": [
      "us-west-1"
    ],
    "backend_parameters": {
      "VmSize": "Standard_D64_v3"
    },
    "backend_parameters_strict": false
  },
  "executors": [
    {
      "image": "ubuntu:20.04",
      "command": [
        "/bin/md5",
        "/data/file1"
      ],
      "workdir": "/data/",
      "stdin": "/data/file1",
      "stdout": "/tmp/stdout.log",
      "stderr": "/tmp/stderr.log",
      "env": {
        "BLASTDB": "/data/GRC38",
        "HMMERDB": "/data/hmmer"
      },
      "ignore_error": true
    }
  ],
  "volumes": [
    "/vol/A/"
  ],
  "tags": {
    "WORKFLOW_ID": "cwl-01234",
    "PROJECT_GROUP": "alice-lab"
  },
  "logs": [
    {
      "logs": [
        {
          "start_time": "2020-10-02T10:00:00-05:00",
          "end_time": "2020-10-02T11:00:00-05:00",
          "stdout": "string",
          "stderr": "string",
          "exit_code": 0
        }
      ],
      "metadata": {
        "host": "worker-001",
        "slurmm_id": "123456"
      },
      "start_time": "2020-10-02T10:00:00-05:00",
      "end_time": "2020-10-02T11:00:00-05:00",
      "outputs": [
        {
          "url": "string",
          "path": "string",
          "size_bytes": "1024"
        }
      ],
      "system_logs": [
        "string"
      ]
    }
  ],
  "creation_time": "2020-10-02T10:00:00-05:00"
}
```

<h3 id="gettask-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK||[tesTask](#schematestask)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, BasicAuth
</aside>

## CancelTask

<a id="opIdCancelTask"></a>

> Code samples

```bash
curl http://localhost:8080/tasks/string:cancel \
  -X POST \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`POST /tasks/{id}:cancel`

Cancel a task based on providing an exact task ID.

<h3 id="canceltask-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|string|true|ID of task to be canceled.|

> Example responses

> 200 Response

```json
{}
```

<h3 id="canceltask-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK||[tesCancelTaskResponse](#schematescanceltaskresponse)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BearerAuth, BasicAuth
</aside>

# Schemas

<h2 id="tocS_tesCancelTaskResponse">tesCancelTaskResponse</h2>
<!-- backwards compatibility -->
<a id="schematescanceltaskresponse"></a>
<a id="schema_tesCancelTaskResponse"></a>
<a id="tocStescanceltaskresponse"></a>
<a id="tocstescanceltaskresponse"></a>

```json
{}
```

CancelTaskResponse describes a response from the CancelTask endpoint.

<h2 id="tocS_tesCreateTaskResponse">tesCreateTaskResponse</h2>
<!-- backwards compatibility -->
<a id="schematescreatetaskresponse"></a>
<a id="schema_tesCreateTaskResponse"></a>
<a id="tocStescreatetaskresponse"></a>
<a id="tocstescreatetaskresponse"></a>

```json
{
  "id": "string"
}
```

CreateTaskResponse describes a response from the CreateTask endpoint. It
will include the task ID that can be used to look up the status of the job.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string|true|none|Task identifier assigned by the server.|

<h2 id="tocS_tesExecutor">tesExecutor</h2>
<!-- backwards compatibility -->
<a id="schematesexecutor"></a>
<a id="schema_tesExecutor"></a>
<a id="tocStesexecutor"></a>
<a id="tocstesexecutor"></a>

```json
{
  "image": "ubuntu:20.04",
  "command": [
    "/bin/md5",
    "/data/file1"
  ],
  "workdir": "/data/",
  "stdin": "/data/file1",
  "stdout": "/tmp/stdout.log",
  "stderr": "/tmp/stderr.log",
  "env": {
    "BLASTDB": "/data/GRC38",
    "HMMERDB": "/data/hmmer"
  },
  "ignore_error": true
}
```

Executor describes a command to be executed, and its environment.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|image|string|true|none|Name of the container image. The string will be passed as the image<br>argument to the containerization run command. Examples:<br>   - `ubuntu`<br>   - `quay.io/aptible/ubuntu`<br>   - `gcr.io/my-org/my-image`<br>   - `myregistryhost:5000/fedora/httpd:version1.0`|
|command|[string]|true|none|A sequence of program arguments to execute, where the first argument<br>is the program to execute (i.e. argv). Example:<br>```<br>{<br>  "command" : ["/bin/md5", "/data/file1"]<br>}<br>```|
|workdir|string|false|none|The working directory that the command will be executed in.<br>If not defined, the system will default to the directory set by<br>the container image.|
|stdin|string|false|none|Path inside the container to a file which will be piped<br>to the executor's stdin. This must be an absolute path. This mechanism<br>could be used in conjunction with the input declaration to process<br>a data file using a tool that expects STDIN.<br><br>For example, to get the MD5 sum of a file by reading it into the STDIN<br>```<br>{<br>  "command" : ["/bin/md5"],<br>  "stdin" : "/data/file1"<br>}<br>```|
|stdout|string|false|none|Path inside the container to a file where the executor's<br>stdout will be written to. Must be an absolute path. Example:<br>```<br>{<br>  "stdout" : "/tmp/stdout.log"<br>}<br>```|
|stderr|string|false|none|Path inside the container to a file where the executor's<br>stderr will be written to. Must be an absolute path. Example:<br>```<br>{<br>  "stderr" : "/tmp/stderr.log"<br>}<br>```|
|env|object|false|none|Enviromental variables to set within the container. Example:<br>```<br>{<br>  "env" : {<br>    "ENV_CONFIG_PATH" : "/data/config.file",<br>    "BLASTDB" : "/data/GRC38",<br>    "HMMERDB" : "/data/hmmer"<br>  }<br>}<br>```|
|ignore_error|boolean|false|none|Default behavior of running an array of executors is that execution<br>stops on the first error. If `ignore_error` is `True`, then the<br>runner will record error exit codes, but will continue on to the next<br>tesExecutor.|

<h2 id="tocS_tesExecutorLog">tesExecutorLog</h2>
<!-- backwards compatibility -->
<a id="schematesexecutorlog"></a>
<a id="schema_tesExecutorLog"></a>
<a id="tocStesexecutorlog"></a>
<a id="tocstesexecutorlog"></a>

```json
{
  "start_time": "2020-10-02T10:00:00-05:00",
  "end_time": "2020-10-02T11:00:00-05:00",
  "stdout": "string",
  "stderr": "string",
  "exit_code": 0
}
```

ExecutorLog describes logging information related to an Executor.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|start_time|string|false|none|Time the executor started, in RFC 3339 format.|
|end_time|string|false|none|Time the executor ended, in RFC 3339 format.|
|stdout|string|false|none|Stdout content.<br><br>This is meant for convenience. No guarantees are made about the content.<br>Implementations may chose different approaches: only the head, only the tail,<br>a URL reference only, etc.<br><br>In order to capture the full stdout client should set Executor.stdout<br>to a container file path, and use Task.outputs to upload that file<br>to permanent storage.|
|stderr|string|false|none|Stderr content.<br><br>This is meant for convenience. No guarantees are made about the content.<br>Implementations may chose different approaches: only the head, only the tail,<br>a URL reference only, etc.<br><br>In order to capture the full stderr client should set Executor.stderr<br>to a container file path, and use Task.outputs to upload that file<br>to permanent storage.|
|exit_code|integer(int32)|true|none|Exit code.|

<h2 id="tocS_tesFileType">tesFileType</h2>
<!-- backwards compatibility -->
<a id="schematesfiletype"></a>
<a id="schema_tesFileType"></a>
<a id="tocStesfiletype"></a>
<a id="tocstesfiletype"></a>

```json
"FILE"
```

Define if input/output element is a file or a directory. It is not required
that the user provide this value, but it is required that the server fill in the
value once the information is avalible at run time.

<h2 id="tocS_tesInput">tesInput</h2>
<!-- backwards compatibility -->
<a id="schematesinput"></a>
<a id="schema_tesInput"></a>
<a id="tocStesinput"></a>
<a id="tocstesinput"></a>

```json
{
  "name": "string",
  "description": "string",
  "url": "s3://my-object-store/file1",
  "path": "/data/file1",
  "type": "FILE",
  "content": "string",
  "streamable": true
}
```

Input describes Task input files.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|name|string|false|none|none|
|description|string|false|none|none|
|url|string|false|none|REQUIRED, unless "content" is set.<br><br>URL in long term storage, for example:<br> - s3://my-object-store/file1<br> - gs://my-bucket/file2<br> - file:///path/to/my/file<br> - /path/to/my/file|
|path|string|true|none|Path of the file inside the container.<br>Must be an absolute path.|
|type|[tesFileType](#schematesfiletype)|false|none|Define if input/output element is a file or a directory. It is not required<br>that the user provide this value, but it is required that the server fill in the<br>value once the information is avalible at run time.|
|content|string|false|none|File content literal.<br><br>Implementations should support a minimum of 128 KiB in this field<br>and may define their own maximum.<br><br>UTF-8 encoded<br><br>If content is not empty, "url" must be ignored.|
|streamable|boolean|false|none|Indicate that a file resource could be accessed using a streaming<br>interface, ie a FUSE mounted s3 object. This flag indicates that<br>using a streaming mount, as opposed to downloading the whole file to<br>the local scratch space, may be faster despite the latency and<br>overhead. This does not mean that the backend will use a streaming<br>interface, as it may not be provided by the vendor, but if the<br>capacity is avalible it can be used without degrading the<br>performance of the underlying program.|

#### Enumerated Values

|Property|Value|
|---|---|
|type|FILE|
|type|DIRECTORY|

<h2 id="tocS_tesListTasksResponse">tesListTasksResponse</h2>
<!-- backwards compatibility -->
<a id="schemateslisttasksresponse"></a>
<a id="schema_tesListTasksResponse"></a>
<a id="tocSteslisttasksresponse"></a>
<a id="tocsteslisttasksresponse"></a>

```json
{
  "tasks": [
    {
      "id": "job-0012345",
      "state": "COMPLETE",
      "name": "string",
      "description": "string",
      "inputs": [
        {
          "url": "s3://my-object-store/file1",
          "path": "/data/file1"
        }
      ],
      "outputs": [
        {
          "path": "/data/outfile",
          "url": "s3://my-object-store/outfile-1",
          "type": "FILE"
        }
      ],
      "resources": {
        "cpu_cores": 4,
        "preemptible": false,
        "ram_gb": 8,
        "disk_gb": 40,
        "zones": [
          "us-west-1"
        ],
        "backend_parameters": {
          "VmSize": "Standard_D64_v3"
        },
        "backend_parameters_strict": false
      },
      "executors": [
        {
          "image": "ubuntu:20.04",
          "command": [
            "/bin/md5",
            "/data/file1"
          ],
          "workdir": "/data/",
          "stdin": "/data/file1",
          "stdout": "/tmp/stdout.log",
          "stderr": "/tmp/stderr.log",
          "env": {
            "BLASTDB": "/data/GRC38",
            "HMMERDB": "/data/hmmer"
          },
          "ignore_error": true
        }
      ],
      "volumes": [
        "/vol/A/"
      ],
      "tags": {
        "WORKFLOW_ID": "cwl-01234",
        "PROJECT_GROUP": "alice-lab"
      },
      "logs": [
        {
          "logs": [
            {
              "start_time": "2020-10-02T10:00:00-05:00",
              "end_time": "2020-10-02T11:00:00-05:00",
              "stdout": "string",
              "stderr": "string",
              "exit_code": 0
            }
          ],
          "metadata": {
            "host": "worker-001",
            "slurmm_id": "123456"
          },
          "start_time": "2020-10-02T10:00:00-05:00",
          "end_time": "2020-10-02T11:00:00-05:00",
          "outputs": [
            {
              "url": "string",
              "path": "string",
              "size_bytes": "1024"
            }
          ],
          "system_logs": [
            "string"
          ]
        }
      ],
      "creation_time": "2020-10-02T10:00:00-05:00"
    }
  ],
  "next_page_token": "string"
}
```

ListTasksResponse describes a response from the ListTasks endpoint.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|tasks|[[tesTask](#schematestask)]|true|none|List of tasks. These tasks will be based on the original submitted<br>task document, but with other fields, such as the job state and<br>logging info, added/changed as the job progresses.|
|next_page_token|string|false|none|Token used to return the next page of results. This value can be used<br>in the `page_token` field of the next ListTasks request.|

<h2 id="tocS_tesOutput">tesOutput</h2>
<!-- backwards compatibility -->
<a id="schematesoutput"></a>
<a id="schema_tesOutput"></a>
<a id="tocStesoutput"></a>
<a id="tocstesoutput"></a>

```json
{
  "name": "string",
  "description": "string",
  "url": "string",
  "path": "string",
  "path_prefix": "string",
  "type": "FILE"
}
```

Output describes Task output files.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|name|string|false|none|User-provided name of output file|
|description|string|false|none|Optional users provided description field, can be used for documentation.|
|url|string|true|none|URL at which the TES server makes the output accessible after the task is complete.<br>When tesOutput.path contains wildcards, it must be a directory; see<br>`tesOutput.path_prefix` for details on how output URLs are constructed in this case.<br>For Example:<br> - `s3://my-object-store/file1`<br> - `gs://my-bucket/file2`<br> - `file:///path/to/my/file`|
|path|string|true|none|Absolute path of the file inside the container.<br>May contain pattern matching wildcards to select multiple outputs at once, but mind<br>implications for `tesOutput.url` and `tesOutput.path_prefix`.<br>Only wildcards defined in IEEE Std 1003.1-2017 (POSIX), 12.3 are supported; see<br>https://pubs.opengroup.org/onlinepubs/9699919799/utilities/V3_chap02.html#tag_18_13|
|path_prefix|string|false|none|Prefix to be removed from matching outputs if `tesOutput.path` contains wildcards;<br>output URLs are constructed by appending pruned paths to the directory specfied<br>in `tesOutput.url`.<br>Required if `tesOutput.path` contains wildcards, ignored otherwise.|
|type|[tesFileType](#schematesfiletype)|false|none|Define if input/output element is a file or a directory. It is not required<br>that the user provide this value, but it is required that the server fill in the<br>value once the information is avalible at run time.|

#### Enumerated Values

|Property|Value|
|---|---|
|type|FILE|
|type|DIRECTORY|

<h2 id="tocS_tesOutputFileLog">tesOutputFileLog</h2>
<!-- backwards compatibility -->
<a id="schematesoutputfilelog"></a>
<a id="schema_tesOutputFileLog"></a>
<a id="tocStesoutputfilelog"></a>
<a id="tocstesoutputfilelog"></a>

```json
{
  "url": "string",
  "path": "string",
  "size_bytes": "1024"
}
```

OutputFileLog describes a single output file. This describes
file details after the task has completed successfully,
for logging purposes.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|url|string|true|none|URL of the file in storage, e.g. s3://bucket/file.txt|
|path|string|true|none|Path of the file inside the container. Must be an absolute path.|
|size_bytes|string(int64)|true|none|Size of the file in bytes. Note, this is currently coded as a string<br>because official JSON doesn't support int64 numbers.|

<h2 id="tocS_tesResources">tesResources</h2>
<!-- backwards compatibility -->
<a id="schematesresources"></a>
<a id="schema_tesResources"></a>
<a id="tocStesresources"></a>
<a id="tocstesresources"></a>

```json
{
  "cpu_cores": 4,
  "preemptible": false,
  "ram_gb": 8,
  "disk_gb": 40,
  "zones": [
    "us-west-1"
  ],
  "backend_parameters": {
    "VmSize": "Standard_D64_v3"
  },
  "backend_parameters_strict": false
}
```

Resources describes the resources requested by a task.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|cpu_cores|integer(int32)|false|none|Requested number of CPUs|
|preemptible|boolean(boolean)|false|none|Define if the task is allowed to run on preemptible compute instances,<br>for example, AWS Spot. This option may have no effect when utilized<br>on some backends that don't have the concept of preemptible jobs.|
|ram_gb|number(double)|false|none|Requested RAM required in gigabytes (GB)|
|disk_gb|number(double)|false|none|Requested disk size in gigabytes (GB)|
|zones|[string]|false|none|Request that the task be run in these compute zones. How this string<br>is utilized will be dependent on the backend system. For example, a<br>system based on a cluster queueing system may use this string to define<br>priorty queue to which the job is assigned.|
|backend_parameters|object|false|none|Key/value pairs for backend configuration.<br>ServiceInfo shall return a list of keys that a backend supports.<br>Keys are case insensitive.<br>It is expected that clients pass all runtime or hardware requirement key/values<br>that are not mapped to existing tesResources properties to backend_parameters.<br>Backends shall log system warnings if a key is passed that is unsupported.<br>Backends shall not store or return unsupported keys if included in a task.<br>If backend_parameters_strict equals true,<br>backends should fail the task if any key/values are unsupported, otherwise,<br>backends should attempt to run the task<br>Intended uses include VM size selection, coprocessor configuration, etc.<br>Example:<br>```<br>{<br>  "backend_parameters" : {<br>    "VmSize" : "Standard_D64_v3"<br>  }<br>}<br>```|
|backend_parameters_strict|boolean(boolean)|false|none|If set to true, backends should fail the task if any backend_parameters<br>key/values are unsupported, otherwise, backends should attempt to run the task|

<h2 id="tocS_tesServiceType">tesServiceType</h2>
<!-- backwards compatibility -->
<a id="schematesservicetype"></a>
<a id="schema_tesServiceType"></a>
<a id="tocStesservicetype"></a>
<a id="tocstesservicetype"></a>

```json
{
  "group": "org.ga4gh",
  "artifact": "tes",
  "version": "1.0.0"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|group|string|true|none|Namespace in reverse domain name format. Use `org.ga4gh` for implementations compliant with official GA4GH specifications. For services with custom APIs not standardized by GA4GH, or implementations diverging from official GA4GH specifications, use a different namespace (e.g. your organization's reverse domain name).|
|artifact|string|true|none|Name of the API or GA4GH specification implemented. Official GA4GH types should be assigned as part of standards approval process. Custom artifacts are supported.|
|version|string|true|none|Version of the API or specification. GA4GH specifications use semantic versioning.|
|artifact|string|true|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|artifact|tes|

<h2 id="tocS_tesServiceInfo">tesServiceInfo</h2>
<!-- backwards compatibility -->
<a id="schematesserviceinfo"></a>
<a id="schema_tesServiceInfo"></a>
<a id="tocStesserviceinfo"></a>
<a id="tocstesserviceinfo"></a>

```json
{
  "id": "org.ga4gh.myservice",
  "name": "My project",
  "type": {
    "group": "org.ga4gh",
    "artifact": "tes",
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
  "storage": [
    "file:///path/to/local/funnel-storage",
    "s3://ohsu-compbio-funnel/storage"
  ],
  "tesResources_backend_parameters": [
    "VmSize"
  ]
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
|storage|[string]|false|none|Lists some, but not necessarily all, storage locations supported<br>by the service.|
|tesResources_backend_parameters|[string]|false|none|Lists all tesResources.backend_parameters keys supported<br>by the service|
|type|[tesServiceType](#schematesservicetype)|true|none|none|

<h2 id="tocS_tesState">tesState</h2>
<!-- backwards compatibility -->
<a id="schematesstate"></a>
<a id="schema_tesState"></a>
<a id="tocStesstate"></a>
<a id="tocstesstate"></a>

```json
"COMPLETE"
```

Task state as defined by the server.

 - `UNKNOWN`: The state of the task is unknown. The cause for this status
  message may be dependent on the underlying system. The `UNKNOWN` states
  provides a safe default for messages where this field is missing so
  that a missing field does not accidentally imply that
  the state is QUEUED.
 - `QUEUED`: The task is queued and awaiting resources to begin computing.
 - `INITIALIZING`: The task has been assigned to a worker and is currently preparing to run.
For example, the worker may be turning on, downloading input files, etc.
 - `RUNNING`: The task is running. Input files are downloaded and the first Executor
has been started.
 - `PAUSED`: The task is paused. The reasons for this would be tied to
  the specific system running the job. An implementation may have the ability
  to pause a task, but this is not required.
 - `COMPLETE`: The task has completed running. Executors have exited without error
and output files have been successfully uploaded.
 - `EXECUTOR_ERROR`: The task encountered an error in one of the Executor processes. Generally,
this means that an Executor exited with a non-zero exit code.
 - `SYSTEM_ERROR`: The task was stopped due to a system error, but not from an Executor,
for example an upload failed due to network issues, the worker's ran out
of disk space, etc.
 - `CANCELED`: The task was canceled by the user, and downstream resources have been deleted.
 - `CANCELING`: The task was canceled by the user,
but the downstream resources are still awaiting deletion.
 - `PREEMPTED`: The task is stopped (preempted) by the system. The reasons for this would be tied to
the specific system running the job. Generally, this means that the system reclaimed the compute
capacity for reallocation.

<h2 id="tocS_tesTask">tesTask</h2>
<!-- backwards compatibility -->
<a id="schematestask"></a>
<a id="schema_tesTask"></a>
<a id="tocStestask"></a>
<a id="tocstestask"></a>

```json
{
  "id": "job-0012345",
  "state": "COMPLETE",
  "name": "string",
  "description": "string",
  "inputs": [
    {
      "url": "s3://my-object-store/file1",
      "path": "/data/file1"
    }
  ],
  "outputs": [
    {
      "path": "/data/outfile",
      "url": "s3://my-object-store/outfile-1",
      "type": "FILE"
    }
  ],
  "resources": {
    "cpu_cores": 4,
    "preemptible": false,
    "ram_gb": 8,
    "disk_gb": 40,
    "zones": [
      "us-west-1"
    ],
    "backend_parameters": {
      "VmSize": "Standard_D64_v3"
    },
    "backend_parameters_strict": false
  },
  "executors": [
    {
      "image": "ubuntu:20.04",
      "command": [
        "/bin/md5",
        "/data/file1"
      ],
      "workdir": "/data/",
      "stdin": "/data/file1",
      "stdout": "/tmp/stdout.log",
      "stderr": "/tmp/stderr.log",
      "env": {
        "BLASTDB": "/data/GRC38",
        "HMMERDB": "/data/hmmer"
      },
      "ignore_error": true
    }
  ],
  "volumes": [
    "/vol/A/"
  ],
  "tags": {
    "WORKFLOW_ID": "cwl-01234",
    "PROJECT_GROUP": "alice-lab"
  },
  "logs": [
    {
      "logs": [
        {
          "start_time": "2020-10-02T10:00:00-05:00",
          "end_time": "2020-10-02T11:00:00-05:00",
          "stdout": "string",
          "stderr": "string",
          "exit_code": 0
        }
      ],
      "metadata": {
        "host": "worker-001",
        "slurmm_id": "123456"
      },
      "start_time": "2020-10-02T10:00:00-05:00",
      "end_time": "2020-10-02T11:00:00-05:00",
      "outputs": [
        {
          "url": "string",
          "path": "string",
          "size_bytes": "1024"
        }
      ],
      "system_logs": [
        "string"
      ]
    }
  ],
  "creation_time": "2020-10-02T10:00:00-05:00"
}
```

Task describes an instance of a task.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string|false|read-only|Task identifier assigned by the server.|
|state|[tesState](#schematesstate)|false|read-only|Task state as defined by the server.<br><br> - `UNKNOWN`: The state of the task is unknown. The cause for this status<br>  message may be dependent on the underlying system. The `UNKNOWN` states<br>  provides a safe default for messages where this field is missing so<br>  that a missing field does not accidentally imply that<br>  the state is QUEUED.<br> - `QUEUED`: The task is queued and awaiting resources to begin computing.<br> - `INITIALIZING`: The task has been assigned to a worker and is currently preparing to run.<br>For example, the worker may be turning on, downloading input files, etc.<br> - `RUNNING`: The task is running. Input files are downloaded and the first Executor<br>has been started.<br> - `PAUSED`: The task is paused. The reasons for this would be tied to<br>  the specific system running the job. An implementation may have the ability<br>  to pause a task, but this is not required.<br> - `COMPLETE`: The task has completed running. Executors have exited without error<br>and output files have been successfully uploaded.<br> - `EXECUTOR_ERROR`: The task encountered an error in one of the Executor processes. Generally,<br>this means that an Executor exited with a non-zero exit code.<br> - `SYSTEM_ERROR`: The task was stopped due to a system error, but not from an Executor,<br>for example an upload failed due to network issues, the worker's ran out<br>of disk space, etc.<br> - `CANCELED`: The task was canceled by the user, and downstream resources have been deleted.<br> - `CANCELING`: The task was canceled by the user,<br>but the downstream resources are still awaiting deletion.<br> - `PREEMPTED`: The task is stopped (preempted) by the system. The reasons for this would be tied to<br>the specific system running the job. Generally, this means that the system reclaimed the compute<br>capacity for reallocation.|
|name|string|false|none|User-provided task name.|
|description|string|false|none|Optional user-provided description of task for documentation purposes.|
|inputs|[[tesInput](#schematesinput)]|false|none|Input files that will be used by the task. Inputs will be downloaded<br>and mounted into the executor container as defined by the task request<br>document.|
|outputs|[[tesOutput](#schematesoutput)]|false|none|Output files.<br>Outputs will be uploaded from the executor container to long-term storage.|
|resources|[tesResources](#schematesresources)|false|none|Resources describes the resources requested by a task.|
|executors|[[tesExecutor](#schematesexecutor)]|true|none|An array of executors to be run. Each of the executors will run one<br>at a time sequentially. Each executor is a different command that<br>will be run, and each can utilize a different docker image. But each of<br>the executors will see the same mapped inputs and volumes that are declared<br>in the parent CreateTask message.<br><br>Execution stops on the first error.|
|volumes|[string]|false|none|Volumes are directories which may be used to share data between<br>Executors. Volumes are initialized as empty directories by the<br>system when the task starts and are mounted at the same path<br>in each Executor.<br><br>For example, given a volume defined at `/vol/A`,<br>executor 1 may write a file to `/vol/A/exec1.out.txt`, then<br>executor 2 may read from that file.<br><br>(Essentially, this translates to a `docker run -v` flag where<br>the container path is the same for each executor).|
|tags|object|false|none|A key-value map of arbitrary tags. These can be used to store meta-data<br>and annotations about a task. Example:<br>```<br>{<br>  "tags" : {<br>      "WORKFLOW_ID" : "cwl-01234",<br>      "PROJECT_GROUP" : "alice-lab"<br>  }<br>}<br>```|
|logs|[[tesTaskLog](#schematestasklog)]|false|read-only|Task logging information.<br>Normally, this will contain only one entry, but in the case where<br>a task fails and is retried, an entry will be appended to this list.|
|creation_time|string|false|read-only|Date + time the task was created, in RFC 3339 format.<br>This is set by the system, not the client.|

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
|state|PREEMPTED|
|state|CANCELING|

<h2 id="tocS_tesTaskLog">tesTaskLog</h2>
<!-- backwards compatibility -->
<a id="schematestasklog"></a>
<a id="schema_tesTaskLog"></a>
<a id="tocStestasklog"></a>
<a id="tocstestasklog"></a>

```json
{
  "logs": [
    {
      "start_time": "2020-10-02T10:00:00-05:00",
      "end_time": "2020-10-02T11:00:00-05:00",
      "stdout": "string",
      "stderr": "string",
      "exit_code": 0
    }
  ],
  "metadata": {
    "host": "worker-001",
    "slurmm_id": "123456"
  },
  "start_time": "2020-10-02T10:00:00-05:00",
  "end_time": "2020-10-02T11:00:00-05:00",
  "outputs": [
    {
      "url": "string",
      "path": "string",
      "size_bytes": "1024"
    }
  ],
  "system_logs": [
    "string"
  ]
}
```

TaskLog describes logging information related to a Task.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|logs|[[tesExecutorLog](#schematesexecutorlog)]|true|none|Logs for each executor|
|metadata|object|false|none|Arbitrary logging metadata included by the implementation.|
|start_time|string|false|none|When the task started, in RFC 3339 format.|
|end_time|string|false|none|When the task ended, in RFC 3339 format.|
|outputs|[[tesOutputFileLog](#schematesoutputfilelog)]|true|none|Information about all output files. Directory outputs are<br>flattened into separate items.|
|system_logs|[string]|false|none|System logs are any logs the system decides are relevant,<br>which are not tied directly to an Executor process.<br>Content is implementation specific: format, size, etc.<br><br>System logs may be collected here to provide convenient access.<br><br>For example, the system may include the name of the host<br>where the task is executing, an error message that caused<br>a SYSTEM_ERROR state (e.g. disk is full), etc.<br><br>System logs are only included in the FULL task view.|
