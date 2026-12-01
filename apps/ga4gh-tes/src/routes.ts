import { createRoute, z } from '@hono/zod-openapi'

const TesCancelTaskResponseSchema = z
  .looseObject({})
  .openapi({ description: 'CancelTaskResponse describes a response from the CancelTask endpoint.' })
  .openapi('TesCancelTaskResponse')

const TesCreateTaskResponseSchema = z
  .object({ id: z.string().openapi({ description: 'Task identifier assigned by the server.' }) })
  .openapi({
    required: ['id'],
    description:
      'CreateTaskResponse describes a response from the CreateTask endpoint. It\nwill include the task ID that can be used to look up the status of the job.',
  })
  .openapi('TesCreateTaskResponse')

const TesExecutorSchema = z
  .object({
    image: z
      .string()
      .openapi({
        example: 'ubuntu:20.04',
        description:
          'Name of the container image. The string will be passed as the image\nargument to the containerization run command. Examples:\n   - `ubuntu`\n   - `quay.io/aptible/ubuntu`\n   - `gcr.io/my-org/my-image`\n   - `myregistryhost:5000/fedora/httpd:version1.0`',
      }),
    command: z
      .array(z.string())
      .openapi({
        description:
          'A sequence of program arguments to execute, where the first argument\nis the program to execute (i.e. argv). Example:\n```\n{\n  "command" : ["/bin/md5", "/data/file1"]\n}\n```',
        example: ['/bin/md5', '/data/file1'],
      }),
    workdir: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'The working directory that the command will be executed in.\nIf not defined, the system will default to the directory set by\nthe container image.',
        example: '/data/',
      }),
    stdin: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'Path inside the container to a file which will be piped\nto the executor\'s stdin. This must be an absolute path. This mechanism\ncould be used in conjunction with the input declaration to process\na data file using a tool that expects STDIN.\n\nFor example, to get the MD5 sum of a file by reading it into the STDIN\n```\n{\n  "command" : ["/bin/md5"],\n  "stdin" : "/data/file1"\n}\n```',
        example: '/data/file1',
      }),
    stdout: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'Path inside the container to a file where the executor\'s\nstdout will be written to. Must be an absolute path. Example:\n```\n{\n  "stdout" : "/tmp/stdout.log"\n}\n```',
        example: '/tmp/stdout.log',
      }),
    stderr: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'Path inside the container to a file where the executor\'s\nstderr will be written to. Must be an absolute path. Example:\n```\n{\n  "stderr" : "/tmp/stderr.log"\n}\n```',
        example: '/tmp/stderr.log',
      }),
    env: z
      .record(z.string(), z.string())
      .exactOptional()
      .openapi({
        description:
          'Enviromental variables to set within the container. Example:\n```\n{\n  "env" : {\n    "ENV_CONFIG_PATH" : "/data/config.file",\n    "BLASTDB" : "/data/GRC38",\n    "HMMERDB" : "/data/hmmer"\n  }\n}\n```',
        example: { BLASTDB: '/data/GRC38', HMMERDB: '/data/hmmer' },
      }),
    ignore_error: z
      .boolean()
      .exactOptional()
      .openapi({
        description:
          'Default behavior of running an array of executors is that execution\nstops on the first error. If `ignore_error` is `True`, then the\nrunner will record error exit codes, but will continue on to the next\ntesExecutor.',
      }),
  })
  .openapi({
    required: ['command', 'image'],
    description: 'Executor describes a command to be executed, and its environment.',
  })
  .openapi('TesExecutor')

const TesExecutorLogSchema = z
  .object({
    start_time: z
      .string()
      .exactOptional()
      .openapi({
        description: 'Time the executor started, in RFC 3339 format.',
        example: '2020-10-02T10:00:00-05:00',
      }),
    end_time: z
      .string()
      .exactOptional()
      .openapi({
        description: 'Time the executor ended, in RFC 3339 format.',
        example: '2020-10-02T11:00:00-05:00',
      }),
    stdout: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'Stdout content.\n\nThis is meant for convenience. No guarantees are made about the content.\nImplementations may chose different approaches: only the head, only the tail,\na URL reference only, etc.\n\nIn order to capture the full stdout client should set Executor.stdout\nto a container file path, and use Task.outputs to upload that file\nto permanent storage.',
      }),
    stderr: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'Stderr content.\n\nThis is meant for convenience. No guarantees are made about the content.\nImplementations may chose different approaches: only the head, only the tail,\na URL reference only, etc.\n\nIn order to capture the full stderr client should set Executor.stderr\nto a container file path, and use Task.outputs to upload that file\nto permanent storage.',
      }),
    exit_code: z.int32().openapi({ description: 'Exit code.' }),
  })
  .openapi({
    required: ['exit_code'],
    description: 'ExecutorLog describes logging information related to an Executor.',
  })
  .openapi('TesExecutorLog')

const TesFileTypeSchema = z
  .enum(['FILE', 'DIRECTORY'])
  .default('FILE')
  .openapi({
    description:
      'Define if input/output element is a file or a directory. It is not required\nthat the user provide this value, but it is required that the server fill in the\nvalue once the information is avalible at run time.',
  })
  .openapi('TesFileType')

const TesInputSchema = z
  .object({
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    url: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'REQUIRED, unless "content" is set.\n\nURL in long term storage, for example:\n - s3://my-object-store/file1\n - gs://my-bucket/file2\n - file:///path/to/my/file\n - /path/to/my/file',
        example: 's3://my-object-store/file1',
      }),
    path: z
      .string()
      .openapi({
        description: 'Path of the file inside the container.\nMust be an absolute path.',
        example: '/data/file1',
      }),
    type: TesFileTypeSchema.exactOptional(),
    content: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'File content literal.\n\nImplementations should support a minimum of 128 KiB in this field\nand may define their own maximum.\n\nUTF-8 encoded\n\nIf content is not empty, "url" must be ignored.',
      }),
    streamable: z
      .boolean()
      .exactOptional()
      .openapi({
        description:
          'Indicate that a file resource could be accessed using a streaming\ninterface, ie a FUSE mounted s3 object. This flag indicates that\nusing a streaming mount, as opposed to downloading the whole file to\nthe local scratch space, may be faster despite the latency and\noverhead. This does not mean that the backend will use a streaming\ninterface, as it may not be provided by the vendor, but if the\ncapacity is avalible it can be used without degrading the\nperformance of the underlying program.',
      }),
  })
  .openapi({ required: ['path'], description: 'Input describes Task input files.' })
  .openapi('TesInput')

const TesStateSchema = z
  .enum([
    'UNKNOWN',
    'QUEUED',
    'INITIALIZING',
    'RUNNING',
    'PAUSED',
    'COMPLETE',
    'EXECUTOR_ERROR',
    'SYSTEM_ERROR',
    'CANCELED',
    'PREEMPTED',
    'CANCELING',
  ])
  .default('UNKNOWN')
  .openapi({
    readOnly: true,
    description:
      "Task state as defined by the server.\n\n - `UNKNOWN`: The state of the task is unknown. The cause for this status\n  message may be dependent on the underlying system. The `UNKNOWN` states\n  provides a safe default for messages where this field is missing so\n  that a missing field does not accidentally imply that\n  the state is QUEUED.\n - `QUEUED`: The task is queued and awaiting resources to begin computing.\n - `INITIALIZING`: The task has been assigned to a worker and is currently preparing to run.\nFor example, the worker may be turning on, downloading input files, etc.\n - `RUNNING`: The task is running. Input files are downloaded and the first Executor\nhas been started.\n - `PAUSED`: The task is paused. The reasons for this would be tied to\n  the specific system running the job. An implementation may have the ability\n  to pause a task, but this is not required.\n - `COMPLETE`: The task has completed running. Executors have exited without error\nand output files have been successfully uploaded.\n - `EXECUTOR_ERROR`: The task encountered an error in one of the Executor processes. Generally,\nthis means that an Executor exited with a non-zero exit code.\n - `SYSTEM_ERROR`: The task was stopped due to a system error, but not from an Executor,\nfor example an upload failed due to network issues, the worker's ran out\nof disk space, etc.\n - `CANCELED`: The task was canceled by the user, and downstream resources have been deleted.\n - `CANCELING`: The task was canceled by the user,\nbut the downstream resources are still awaiting deletion.\n - `PREEMPTED`: The task is stopped (preempted) by the system. The reasons for this would be tied to\nthe specific system running the job. Generally, this means that the system reclaimed the compute\ncapacity for reallocation.",
    example: 'COMPLETE',
  })
  .openapi('TesState')

const TesOutputSchema = z
  .object({
    name: z.string().exactOptional().openapi({ description: 'User-provided name of output file' }),
    description: z
      .string()
      .exactOptional()
      .openapi({
        description: 'Optional users provided description field, can be used for documentation.',
      }),
    url: z
      .string()
      .openapi({
        description:
          'URL at which the TES server makes the output accessible after the task is complete.\nWhen tesOutput.path contains wildcards, it must be a directory; see\n`tesOutput.path_prefix` for details on how output URLs are constructed in this case.\nFor Example:\n - `s3://my-object-store/file1`\n - `gs://my-bucket/file2`\n - `file:///path/to/my/file`',
      }),
    path: z
      .string()
      .openapi({
        description:
          'Absolute path of the file inside the container.\nMay contain pattern matching wildcards to select multiple outputs at once, but mind\nimplications for `tesOutput.url` and `tesOutput.path_prefix`.\nOnly wildcards defined in IEEE Std 1003.1-2017 (POSIX), 12.3 are supported; see\nhttps://pubs.opengroup.org/onlinepubs/9699919799/utilities/V3_chap02.html#tag_18_13',
      }),
    path_prefix: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'Prefix to be removed from matching outputs if `tesOutput.path` contains wildcards;\noutput URLs are constructed by appending pruned paths to the directory specfied\nin `tesOutput.url`.\nRequired if `tesOutput.path` contains wildcards, ignored otherwise.',
      }),
    type: TesFileTypeSchema.exactOptional(),
  })
  .openapi({ required: ['path', 'url'], description: 'Output describes Task output files.' })
  .openapi('TesOutput')

const TesResourcesSchema = z
  .object({
    cpu_cores: z
      .int32()
      .exactOptional()
      .openapi({ description: 'Requested number of CPUs', example: 4 }),
    preemptible: z
      .boolean()
      .exactOptional()
      .openapi({
        description:
          "Define if the task is allowed to run on preemptible compute instances,\nfor example, AWS Spot. This option may have no effect when utilized\non some backends that don't have the concept of preemptible jobs.",
        example: false,
      }),
    ram_gb: z
      .float64()
      .exactOptional()
      .openapi({ description: 'Requested RAM required in gigabytes (GB)', example: 8 }),
    disk_gb: z
      .float64()
      .exactOptional()
      .openapi({ description: 'Requested disk size in gigabytes (GB)', example: 40 }),
    zones: z
      .array(z.string())
      .exactOptional()
      .openapi({
        description:
          'Request that the task be run in these compute zones. How this string\nis utilized will be dependent on the backend system. For example, a\nsystem based on a cluster queueing system may use this string to define\npriorty queue to which the job is assigned.',
        example: ['us-west-1'],
      }),
    backend_parameters: z
      .record(z.string(), z.string())
      .exactOptional()
      .openapi({
        description:
          'Key/value pairs for backend configuration.\nServiceInfo shall return a list of keys that a backend supports.\nKeys are case insensitive.\nIt is expected that clients pass all runtime or hardware requirement key/values\nthat are not mapped to existing tesResources properties to backend_parameters.\nBackends shall log system warnings if a key is passed that is unsupported.\nBackends shall not store or return unsupported keys if included in a task.\nIf backend_parameters_strict equals true,\nbackends should fail the task if any key/values are unsupported, otherwise,\nbackends should attempt to run the task\nIntended uses include VM size selection, coprocessor configuration, etc.\nExample:\n```\n{\n  "backend_parameters" : {\n    "VmSize" : "Standard_D64_v3"\n  }\n}\n```',
        example: { VmSize: 'Standard_D64_v3' },
      }),
    backend_parameters_strict: z
      .boolean()
      .default(false)
      .exactOptional()
      .openapi({
        description:
          'If set to true, backends should fail the task if any backend_parameters\nkey/values are unsupported, otherwise, backends should attempt to run the task',
        example: false,
      }),
  })
  .openapi({ description: 'Resources describes the resources requested by a task.', required: [] })
  .openapi('TesResources')

const TesOutputFileLogSchema = z
  .object({
    url: z
      .string()
      .openapi({ description: 'URL of the file in storage, e.g. s3://bucket/file.txt' }),
    path: z
      .string()
      .openapi({ description: 'Path of the file inside the container. Must be an absolute path.' }),
    size_bytes: z
      .string()
      .openapi({
        description:
          "Size of the file in bytes. Note, this is currently coded as a string\nbecause official JSON doesn't support int64 numbers.",
        example: '1024',
      }),
  })
  .openapi({
    required: ['path', 'size_bytes', 'url'],
    description:
      'OutputFileLog describes a single output file. This describes\nfile details after the task has completed successfully,\nfor logging purposes.',
  })
  .openapi('TesOutputFileLog')

const TesTaskLogSchema = z
  .object({
    logs: z.array(TesExecutorLogSchema).openapi({ description: 'Logs for each executor' }),
    metadata: z
      .record(z.string(), z.string())
      .exactOptional()
      .openapi({
        description: 'Arbitrary logging metadata included by the implementation.',
        example: { host: 'worker-001', slurmm_id: '123456' },
      }),
    start_time: z
      .string()
      .exactOptional()
      .openapi({
        description: 'When the task started, in RFC 3339 format.',
        example: '2020-10-02T10:00:00-05:00',
      }),
    end_time: z
      .string()
      .exactOptional()
      .openapi({
        description: 'When the task ended, in RFC 3339 format.',
        example: '2020-10-02T11:00:00-05:00',
      }),
    outputs: z
      .array(TesOutputFileLogSchema)
      .openapi({
        description:
          'Information about all output files. Directory outputs are\nflattened into separate items.',
      }),
    system_logs: z
      .array(z.string())
      .exactOptional()
      .openapi({
        description:
          'System logs are any logs the system decides are relevant,\nwhich are not tied directly to an Executor process.\nContent is implementation specific: format, size, etc.\n\nSystem logs may be collected here to provide convenient access.\n\nFor example, the system may include the name of the host\nwhere the task is executing, an error message that caused\na SYSTEM_ERROR state (e.g. disk is full), etc.\n\nSystem logs are only included in the FULL task view.',
      }),
  })
  .openapi({
    required: ['logs', 'outputs'],
    description: 'TaskLog describes logging information related to a Task.',
  })
  .openapi('TesTaskLog')

const TesTaskSchema = z
  .object({
    id: z
      .string()
      .exactOptional()
      .openapi({
        description: 'Task identifier assigned by the server.',
        readOnly: true,
        example: 'job-0012345',
      }),
    state: TesStateSchema.exactOptional(),
    name: z.string().exactOptional().openapi({ description: 'User-provided task name.' }),
    description: z
      .string()
      .exactOptional()
      .openapi({
        description: 'Optional user-provided description of task for documentation purposes.',
      }),
    inputs: z
      .array(TesInputSchema)
      .exactOptional()
      .openapi({
        description:
          'Input files that will be used by the task. Inputs will be downloaded\nand mounted into the executor container as defined by the task request\ndocument.',
        example: [{ url: 's3://my-object-store/file1', path: '/data/file1' }],
      }),
    outputs: z
      .array(TesOutputSchema)
      .exactOptional()
      .openapi({
        description:
          'Output files.\nOutputs will be uploaded from the executor container to long-term storage.',
        example: [{ path: '/data/outfile', url: 's3://my-object-store/outfile-1', type: 'FILE' }],
      }),
    resources: TesResourcesSchema.exactOptional(),
    executors: z
      .array(TesExecutorSchema)
      .openapi({
        description:
          'An array of executors to be run. Each of the executors will run one\nat a time sequentially. Each executor is a different command that\nwill be run, and each can utilize a different docker image. But each of\nthe executors will see the same mapped inputs and volumes that are declared\nin the parent CreateTask message.\n\nExecution stops on the first error.',
      }),
    volumes: z
      .array(z.string())
      .exactOptional()
      .openapi({
        example: ['/vol/A/'],
        description:
          'Volumes are directories which may be used to share data between\nExecutors. Volumes are initialized as empty directories by the\nsystem when the task starts and are mounted at the same path\nin each Executor.\n\nFor example, given a volume defined at `/vol/A`,\nexecutor 1 may write a file to `/vol/A/exec1.out.txt`, then\nexecutor 2 may read from that file.\n\n(Essentially, this translates to a `docker run -v` flag where\nthe container path is the same for each executor).',
      }),
    tags: z
      .record(z.string(), z.string())
      .exactOptional()
      .openapi({
        example: { WORKFLOW_ID: 'cwl-01234', PROJECT_GROUP: 'alice-lab' },
        description:
          'A key-value map of arbitrary tags. These can be used to store meta-data\nand annotations about a task. Example:\n```\n{\n  "tags" : {\n      "WORKFLOW_ID" : "cwl-01234",\n      "PROJECT_GROUP" : "alice-lab"\n  }\n}\n```',
      }),
    logs: z
      .array(TesTaskLogSchema)
      .exactOptional()
      .openapi({
        description:
          'Task logging information.\nNormally, this will contain only one entry, but in the case where\na task fails and is retried, an entry will be appended to this list.',
        readOnly: true,
      }),
    creation_time: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'Date + time the task was created, in RFC 3339 format.\nThis is set by the system, not the client.',
        example: '2020-10-02T10:00:00-05:00',
        readOnly: true,
      }),
  })
  .openapi({ required: ['executors'], description: 'Task describes an instance of a task.' })
  .openapi('TesTask')

const TesListTasksResponseSchema = z
  .object({
    tasks: z
      .array(TesTaskSchema)
      .openapi({
        description:
          'List of tasks. These tasks will be based on the original submitted\ntask document, but with other fields, such as the job state and\nlogging info, added/changed as the job progresses.',
      }),
    next_page_token: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'Token used to return the next page of results. This value can be used\nin the `page_token` field of the next ListTasks request.',
      }),
  })
  .openapi({
    required: ['tasks'],
    description: 'ListTasksResponse describes a response from the ListTasks endpoint.',
  })
  .openapi('TesListTasksResponse')

const TesServiceInfoAllOf0TypeSchema = z
  .object({
    group: z
      .string()
      .openapi({
        description:
          "Namespace in reverse domain name format. Use `org.ga4gh` for implementations compliant with official GA4GH specifications. For services with custom APIs not standardized by GA4GH, or implementations diverging from official GA4GH specifications, use a different namespace (e.g. your organization's reverse domain name).",
        example: 'org.ga4gh',
      }),
    artifact: z
      .string()
      .openapi({
        description:
          'Name of the API or GA4GH specification implemented. Official GA4GH types should be assigned as part of standards approval process. Custom artifacts are supported.',
        example: 'beacon',
      }),
    version: z
      .string()
      .openapi({
        description:
          'Version of the API or specification. GA4GH specifications use semantic versioning.',
        example: '1.0.0',
      }),
  })
  .openapi({ description: 'Type of a GA4GH service', required: ['group', 'artifact', 'version'] })
  .openapi('TesServiceInfoAllOf0Type')

const TesServiceTypeSchema = TesServiceInfoAllOf0TypeSchema.and(
  z
    .object({ artifact: z.literal('tes').openapi({ example: 'tes' }) })
    .openapi({ required: ['artifact'] }),
).openapi('TesServiceType')

const TesServiceInfoSchema = z
  .object({
    id: z
      .string()
      .openapi({
        description:
          'Unique ID of this service. Reverse domain name notation is recommended, though not required. The identifier should attempt to be globally unique so it can be used in downstream aggregator services e.g. Service Registry.',
        example: 'org.ga4gh.myservice',
      }),
    name: z
      .string()
      .openapi({
        description: 'Name of this service. Should be human readable.',
        example: 'My project',
      }),
    type: TesServiceInfoAllOf0TypeSchema,
    description: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'Description of the service. Should be human readable and provide information about the service.',
        example: 'This service provides...',
      }),
    organization: z
      .object({
        name: z
          .string()
          .openapi({
            description: 'Name of the organization responsible for the service',
            example: 'My organization',
          }),
        url: z
          .url()
          .openapi({
            description: 'URL of the website of the organization (RFC 3986 format)',
            example: 'https://example.com',
          }),
      })
      .openapi({ description: 'Organization providing the service', required: ['name', 'url'] }),
    contactUrl: z
      .url()
      .exactOptional()
      .openapi({
        description:
          'URL of the contact for the provider of this service, e.g. a link to a contact form (RFC 3986 format), or an email (RFC 2368 format).',
        example: 'mailto:support@example.com',
      }),
    documentationUrl: z
      .url()
      .exactOptional()
      .openapi({
        description:
          'URL of the documentation of this service (RFC 3986 format). This should help someone learn how to use your service, including any specifics required to access data, e.g. authentication.',
        example: 'https://docs.myservice.example.com',
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        description:
          'Timestamp describing when the service was first deployed and available (RFC 3339 format)',
        example: '2019-06-04T12:58:19Z',
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({
        description: 'Timestamp describing when the service was last updated (RFC 3339 format)',
        example: '2019-06-04T12:58:19Z',
      }),
    environment: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'Environment the service is running in. Use this to distinguish between production, development and testing/staging deployments. Suggested values are prod, test, dev, staging. However this is advised and not enforced.',
        example: 'test',
      }),
    version: z
      .string()
      .openapi({
        description:
          'Version of the service being described. Semantic versioning is recommended, but other identifiers, such as dates or commit hashes, are also allowed. The version should be changed whenever the service is updated.',
        example: '1.0.0',
      }),
  })
  .openapi({
    description: 'GA4GH service',
    required: ['id', 'name', 'type', 'organization', 'version'],
  })
  .and(
    z
      .object({
        storage: z
          .array(z.string())
          .exactOptional()
          .openapi({
            description:
              'Lists some, but not necessarily all, storage locations supported\nby the service.',
            example: ['file:///path/to/local/funnel-storage', 's3://ohsu-compbio-funnel/storage'],
          }),
        tesResources_backend_parameters: z
          .array(z.string())
          .exactOptional()
          .openapi({
            description: 'Lists all tesResources.backend_parameters keys supported\nby the service',
            example: ['VmSize'],
          }),
        type: TesServiceTypeSchema.exactOptional(),
      })
      .openapi({ required: [] }),
  )
  .openapi('TesServiceInfo')

const ViewParamsSchema = z
  .enum(['MINIMAL', 'BASIC', 'FULL'])
  .default('MINIMAL')
  .exactOptional()
  .openapi({
    param: {
      name: 'view',
      in: 'query',
      description:
        'OPTIONAL. Affects the fields included in the returned Task messages.\n\n`MINIMAL`: Task message will include ONLY the fields:\n- `tesTask.Id`\n- `tesTask.State`\n\n`BASIC`: Task message will include all fields EXCEPT:\n- `tesTask.ExecutorLog.stdout`\n- `tesTask.ExecutorLog.stderr`\n- `tesInput.content`\n- `tesTaskLog.system_logs`\n\n`FULL`: Task message includes all fields.',
      schema: { type: 'string', default: 'MINIMAL', enum: ['MINIMAL', 'BASIC', 'FULL'] },
      required: false,
    },
  })

const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const getServiceInfoRoute = createRoute({
  method: 'get',
  path: '/service-info',
  tags: ['TaskService'],
  summary: 'GetServiceInfo',
  description:
    'Provides information about the service, this structure is based on the\nstandardized GA4GH service info structure. In addition, this endpoint\nwill also provide information about customized storage endpoints offered\nby the TES server.',
  operationId: 'GetServiceInfo',
  responses: {
    200: { description: '', content: { 'application/json': { schema: TesServiceInfoSchema } } },
  },
  security: [{ BearerAuth: [] }, { BasicAuth: [] }],
})

export const getTasksRoute = createRoute({
  method: 'get',
  path: '/tasks',
  tags: ['TaskService'],
  summary: 'ListTasks',
  description:
    'List tasks tracked by the TES server. This includes queued, active and completed tasks.\nHow long completed tasks are stored by the system may be dependent on the underlying\nimplementation.',
  operationId: 'ListTasks',
  request: {
    query: z.object({
      name_prefix: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'name_prefix',
            in: 'query',
            description:
              'OPTIONAL. Filter the list to include tasks where the name matches this prefix.\nIf unspecified, no task name filtering is done.',
            schema: { type: 'string' },
            required: false,
          },
        }),
      state: TesStateSchema.openapi({
        param: {
          name: 'state',
          description:
            'OPTIONAL. Filter tasks by state. If unspecified,\nno task state filtering is done.',
          in: 'query',
          required: false,
          schema: { $ref: '#/components/schemas/tesState' },
        },
      }).exactOptional(),
      tag_key: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'tag_key',
            description:
              'OPTIONAL. Provide key tag to filter. The field tag_key is an array\nof key values, and will be zipped with an optional tag_value array.\nSo the query:\n```\n  ?tag_key=foo1&tag_value=bar1&tag_key=foo2&tag_value=bar2\n```\nShould be constructed into the structure { "foo1" : "bar1", "foo2" : "bar2"}\n\n```\n  ?tag_key=foo1\n```\nShould be constructed into the structure {"foo1" : ""}\n\nIf the tag_value is empty, it will be treated as matching any possible value.\nIf a tag value is provided, both the tag\'s key and value must be exact\nmatches for a task to be returned.\nFilter                            Tags                          Match?\n----------------------------------------------------------------------\n{"foo": "bar"}                    {"foo": "bar"}                Yes\n{"foo": "bar"}                    {"foo": "bat"}                No\n{"foo": ""}                       {"foo": ""}                   Yes\n{"foo": "bar", "baz": "bat"}      {"foo": "bar", "baz": "bat"}  Yes\n{"foo": "bar"}                    {"foo": "bar", "baz": "bat"}  Yes\n{"foo": "bar", "baz": "bat"}      {"foo": "bar"}                No\n{"foo": ""}                       {"foo": "bar"}                Yes\n{"foo": ""}                       {}                            No',
            in: 'query',
            required: false,
            schema: { type: 'array', items: { type: 'string' } },
          },
        }),
      tag_value: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'tag_value',
            description: 'OPTIONAL. The companion value field for tag_key',
            in: 'query',
            required: false,
            schema: { type: 'array', items: { type: 'string' } },
          },
        }),
      page_size: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32(),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'page_size',
            in: 'query',
            description:
              'Optional number of tasks to return in one page.\nMust be less than 2048. Defaults to 256.',
            schema: { type: 'integer', format: 'int32' },
            required: false,
          },
        }),
      page_token: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'page_token',
            in: 'query',
            description:
              'OPTIONAL. Page token is used to retrieve the next page of results.\nIf unspecified, returns the first page of results. The value can be found\nin the `next_page_token` field of the last returned result of ListTasks',
            schema: { type: 'string' },
            required: false,
          },
        }),
      view: ViewParamsSchema,
    }),
  },
  responses: {
    200: {
      description: '',
      content: { 'application/json': { schema: TesListTasksResponseSchema } },
    },
  },
  security: [{ BearerAuth: [] }, { BasicAuth: [] }],
})

export const postTasksRoute = createRoute({
  method: 'post',
  path: '/tasks',
  tags: ['TaskService'],
  summary: 'CreateTask',
  description:
    'Create a new task. The user provides a Task document, which the server\nuses as a basis and adds additional fields.',
  operationId: 'CreateTask',
  request: { body: { content: { 'application/json': { schema: TesTaskSchema } }, required: true } },
  responses: {
    200: {
      description: '',
      content: { 'application/json': { schema: TesCreateTaskResponseSchema } },
    },
  },
  security: [{ BearerAuth: [] }, { BasicAuth: [] }],
})

export const getTasksIdRoute = createRoute({
  method: 'get',
  path: '/tasks/{id}',
  tags: ['TaskService'],
  summary: 'GetTask',
  description: 'Get a single task, based on providing the exact task ID string.',
  operationId: 'GetTask',
  request: {
    params: z.object({
      id: z
        .string()
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'ID of task to retrieve.',
            schema: { type: 'string' },
          },
        }),
    }),
    query: z.object({ view: ViewParamsSchema }),
  },
  responses: {
    200: { description: '', content: { 'application/json': { schema: TesTaskSchema } } },
  },
  security: [{ BearerAuth: [] }, { BasicAuth: [] }],
})

export const postTasksIdCancelRoute = createRoute({
  method: 'post',
  path: '/tasks/{id}:cancel',
  tags: ['TaskService'],
  summary: 'CancelTask',
  description: 'Cancel a task based on providing an exact task ID.',
  operationId: 'CancelTask',
  request: {
    params: z.object({
      id: z
        .string()
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            description: 'ID of task to be canceled.',
            required: true,
            schema: { type: 'string' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: '',
      content: { 'application/json': { schema: TesCancelTaskResponseSchema } },
    },
  },
  security: [{ BearerAuth: [] }, { BasicAuth: [] }],
})
