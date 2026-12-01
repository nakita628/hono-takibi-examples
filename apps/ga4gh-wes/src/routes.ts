import { createRoute, z } from '@hono/zod-openapi'

const WorkflowTypeVersionSchema = z
  .object({
    workflow_type_version: z
      .array(z.string())
      .exactOptional()
      .openapi({ description: 'an array of one or more acceptable types for the `workflow_type`' }),
  })
  .openapi({
    title: 'WorkflowTypeVersion',
    description: 'Available workflow types supported by a given instance of the service.',
    required: [],
  })
  .openapi('WorkflowTypeVersion')

const WorkflowEngineVersionSchema = z
  .object({
    workflow_engine_version: z
      .array(z.string())
      .exactOptional()
      .openapi({
        description:
          'An array of one or more acceptable engines versions for the `workflow_engine`',
      }),
  })
  .openapi({
    title: 'WorkflowEngineVersion',
    description: 'Available workflow engine versions supported by a given instance of the service.',
    required: [],
  })
  .openapi('WorkflowEngineVersion')

const DefaultWorkflowEngineParameterSchema = z
  .object({
    name: z.string().exactOptional().openapi({ description: 'The name of the parameter' }),
    type: z
      .string()
      .exactOptional()
      .openapi({ description: 'Describes the type of the parameter, e.g. float.' }),
    default_value: z
      .string()
      .exactOptional()
      .openapi({ description: 'The stringified version of the default parameter. e.g. "2.45".' }),
  })
  .openapi({
    title: 'DefaultWorkflowEngineParameter',
    description: 'A message that allows one to describe default parameters for a workflow engine.',
    required: [],
  })
  .openapi('DefaultWorkflowEngineParameter')

const ServiceInfoSchema = z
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
    type: z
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
      .openapi({
        description: 'Type of a GA4GH service',
        required: ['group', 'artifact', 'version'],
      }),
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
        workflow_type_versions: z.record(z.string(), WorkflowTypeVersionSchema),
        supported_wes_versions: z
          .array(z.string())
          .openapi({ description: 'The version(s) of the WES schema supported by this service' }),
        supported_filesystem_protocols: z
          .array(z.string())
          .openapi({
            description:
              "The filesystem protocols supported by this service, currently these may include common protocols using the terms 'http', 'https', 'sftp', 's3', 'gs', 'file', or 'synapse', but others  are possible and the terms beyond these core protocols are currently not fixed.   This section reports those protocols (either common or not) supported by this WES service.",
          }),
        workflow_engine_versions: z.record(z.string(), WorkflowEngineVersionSchema),
        default_workflow_engine_parameters: z
          .array(DefaultWorkflowEngineParameterSchema)
          .openapi({
            description:
              'Each workflow engine can present additional parameters that can be sent to the workflow engine. This message will list the default values, and their types for each workflow engine.',
          }),
        system_state_counts: z.record(
          z.string(),
          z
            .preprocess(
              (val) =>
                typeof val === 'number' && Number.isSafeInteger(val)
                  ? BigInt(val)
                  : typeof val === 'string' && /^-?\d+$/.test(val)
                    ? BigInt(val)
                    : val,
              z.int64(),
            )
            .openapi({ type: 'integer', format: 'int64' }),
        ),
        auth_instructions_url: z
          .string()
          .openapi({
            description:
              'A web page URL with human-readable instructions on how to get an authorization token for use with a specific WES endpoint.',
          }),
        tags: z
          .record(z.string(), z.string())
          .openapi({ description: 'Tags containing useful information about the WES service.' }),
      })
      .openapi({
        required: [
          'workflow_type_versions',
          'supported_wes_versions',
          'supported_filesystem_protocols',
          'workflow_engine_versions',
          'default_workflow_engine_parameters',
          'system_state_counts',
          'auth_instructions_url',
          'tags',
        ],
      }),
  )
  .openapi({ title: 'ServiceInfo' })
  .openapi('ServiceInfo')

const RunIdSchema = z
  .object({ run_id: z.string().exactOptional().openapi({ description: 'workflow run ID' }) })
  .openapi({ title: 'RunId', required: [] })
  .openapi('RunId')

const StateSchema = z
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
    'CANCELING',
    'PREEMPTED',
  ])
  .openapi({
    title: 'State',
    description:
      "State can take any of the following values:\n\n  + UNKNOWN: The state of the task is unknown. This provides a safe default for messages where this field is missing, for example, so that a missing field does not accidentally imply that the state is QUEUED.\n\n  + QUEUED: The task is queued.\n\n  + INITIALIZING: The task has been assigned to a worker and is currently preparing to run. For example, the worker may be turning on, downloading input files, etc.\n\n  + RUNNING: The task is running. Input files are downloaded and the first Executor has been started.\n\n  + PAUSED: The task is paused. An implementation may have the ability to pause a task, but this is not required.\n\n  + COMPLETE: The task has completed running. Executors have exited without error\n  and output files have been successfully uploaded.\n\n  + EXECUTOR_ERROR: The task encountered an error in one of the Executor processes. Generally,\nthis means that an Executor exited with a non-zero exit code.\n\n  + SYSTEM_ERROR: The task was stopped due to a system error, but not from an Executor,\nfor example an upload failed due to network issues, the worker's ran out of disk space, etc.\n\n  + CANCELED: The task was canceled by the user.\n\n  + CANCELING: The task was canceled by the user, and is in the process of stopping.\n\n  + PREEMPTED: The task is stopped (preempted) by the system. The reasons for this would be tied to\nthe specific system running the job. Generally, this means that the system reclaimed the compute\ncapacity for reallocation.\n",
  })
  .openapi('State')

const RunStatusSchema = z
  .object({ run_id: z.string(), state: StateSchema.exactOptional() })
  .openapi({
    title: 'RunStatus',
    required: ['run_id'],
    description: 'State information of a workflow run',
  })
  .openapi('RunStatus')

const RunSummarySchema = RunStatusSchema.and(
  z
    .object({
      start_time: z
        .string()
        .exactOptional()
        .openapi({
          description: 'When the run started executing, in ISO 8601 format "%Y-%m-%dT%H:%M:%SZ"',
        }),
      end_time: z
        .string()
        .exactOptional()
        .openapi({
          description:
            'When the run stopped executing (completed, failed, or cancelled), in ISO 8601 format "%Y-%m-%dT%H:%M:%SZ"',
        }),
      tags: z
        .record(z.string(), z.string())
        .openapi({
          description: 'Arbitrary key/value tags added by the client during run creation',
        }),
    })
    .openapi({ required: ['tags'] }),
)
  .openapi({ title: 'RunSummary', description: 'Small description of a workflow run' })
  .openapi('RunSummary')

const RunRequestSchema = z
  .object({
    workflow_params: z
      .looseObject({})
      .exactOptional()
      .openapi({
        description:
          'OPTIONAL\nThe workflow run parameterizations (JSON encoded), including input and output file locations',
      }),
    workflow_type: z
      .string()
      .openapi({
        description:
          'REQUIRED\nThe workflow descriptor type, must be "CWL" or "WDL" currently (or another alternative supported by this WES instance)',
      }),
    workflow_type_version: z
      .string()
      .openapi({
        description:
          'REQUIRED\nThe workflow descriptor type version, must be one supported by this WES instance',
      }),
    tags: z
      .record(z.string(), z.string())
      .exactOptional()
      .openapi({
        description:
          'OPTIONAL\nArbitrary key-value tags to associate with the workflow run for organization, tracking, or metadata purposes. Examples include experiment names, user identifiers, sample IDs, or project codes.',
      }),
    workflow_engine_parameters: z
      .record(z.string(), z.string())
      .exactOptional()
      .openapi({
        description:
          'OPTIONAL\nAdditional engine-specific parameters to pass to the workflow engine.',
      }),
    workflow_engine: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'OPTIONAL\nThe workflow engine, must be one supported by this WES instance. Required if workflow_engine_version is provided.',
      }),
    workflow_engine_version: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'OPTIONAL\nThe workflow engine version, must be one supported by this WES instance. If workflow_engine is provided, but workflow_engine_version is not, servers can make no assumptions with regard to the engine version the WES instance uses to process the request if  that WES instance supports multiple versions of the requested engine.',
      }),
    workflow_url: z
      .string()
      .openapi({
        description:
          'REQUIRED\nThe primary workflow document. When `workflow_attachments` is used to attach files, the `workflow_url` may be a relative path to one of the attachments.',
      }),
  })
  .openapi({
    title: 'RunRequest',
    required: ['workflow_type', 'workflow_type_version', 'workflow_url'],
    description:
      'To execute a workflow, send a run request including all the details needed to begin downloading\nand executing a given workflow.\nIf workflow_engine and workflow_engine_version are not provided, servers can use the most recent workflow_engine_version of workflow_engine that WES instance uses to process the request if \nsupports for the requested workflow_type.',
  })
  .openapi('RunRequest')

const LogSchema = z
  .object({
    name: z.string().exactOptional().openapi({ description: 'The task or workflow name' }),
    cmd: z
      .array(z.string())
      .exactOptional()
      .openapi({ description: 'The command line that was executed' }),
    start_time: z
      .string()
      .exactOptional()
      .openapi({
        description: 'When the command started executing, in ISO 8601 format "%Y-%m-%dT%H:%M:%SZ"',
      }),
    end_time: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'When the command stopped executing (completed, failed, or cancelled), in ISO 8601 format "%Y-%m-%dT%H:%M:%SZ"',
      }),
    stdout: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'A URL to retrieve standard output logs of the workflow run or task.  This URL may change between status requests, or may not be available until the task or workflow has finished execution.  Should be available using the same credentials used to access the WES endpoint.',
      }),
    stderr: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'A URL to retrieve standard error logs of the workflow run or task.  This URL may change between status requests, or may not be available until the task or workflow has finished execution.  Should be available using the same credentials used to access the WES endpoint.',
      }),
    exit_code: z.int32().exactOptional().openapi({ description: 'Exit code of the program' }),
    system_logs: z
      .array(z.string())
      .exactOptional()
      .openapi({
        description:
          'System logs are any logs the system decides are relevant,\nwhich are not tied directly to a workflow.\nContent is implementation specific: format, size, etc.\n\nSystem logs may be collected here to provide convenient access.\n\nFor example, the system may include an error message that caused\na SYSTEM_ERROR state (e.g. disk is full), etc.',
      }),
  })
  .openapi({ title: 'Log', description: 'Log and other info', required: [] })
  .openapi('Log')

const TaskLogSchema = LogSchema.and(z.looseObject({}).openapi({ required: ['id', 'name'] }))
  .superRefine((val, ctx) => {
    if (typeof val === 'object' && val !== null && !Array.isArray(val)) {
      if (!Object.hasOwn(val, 'id')) {
        ctx.addIssue({ code: 'custom' })
      }
      if (!Object.hasOwn(val, 'name')) {
        ctx.addIssue({ code: 'custom' })
      }
    }
  })
  .and(
    z
      .object({
        id: z
          .string()
          .exactOptional()
          .openapi({ description: 'A unique identifier which may be used to reference the task' }),
        system_logs: z
          .array(z.string())
          .exactOptional()
          .openapi({
            description:
              'System logs are any logs the system decides are relevant,\nwhich are not tied directly to a task.\nContent is implementation specific: format, size, etc.\n\nSystem logs may be collected here to provide convenient access.\n\nFor example, the system may include the name of the host\nwhere the task is executing, an error message that caused\na SYSTEM_ERROR state (e.g. disk is full), etc.',
          }),
        tes_uri: z
          .string()
          .exactOptional()
          .openapi({
            description:
              'An optional URL pointing to an extended task definition defined by a [TES api](https://github.com/ga4gh/task-execution-schemas)',
          }),
      })
      .openapi({ required: [] }),
  )
  .openapi({
    title: 'TaskLog',
    required: ['id', 'name'],
    description: 'Runtime information for a given task',
  })
  .openapi('TaskLog')

const RunLogSchema = z
  .object({
    run_id: z.string().exactOptional().openapi({ description: 'workflow run ID' }),
    request: RunRequestSchema.exactOptional(),
    state: StateSchema.exactOptional(),
    run_log: LogSchema.exactOptional(),
    task_logs_url: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'A reference to the complete url which may be used to obtain a paginated list of task logs for this workflow',
      }),
    task_logs: z
      .array(z.union([LogSchema, TaskLogSchema]))
      .nullable()
      .exactOptional()
      .openapi({
        deprecated: true,
        description:
          'The logs, and other key info like timing and exit code, for each step in the workflow run. This field is deprecated and the `task_logs_url` should be used to retrieve a paginated list of steps from the workflow run. This field will be removed in the next major version of the  specification (2.0.0)',
      }),
    outputs: z
      .looseObject({})
      .exactOptional()
      .openapi({ description: 'The outputs from the workflow run.' }),
  })
  .openapi({ title: 'RunLog', required: [] })
  .openapi('RunLog')

const TaskListResponseSchema = z
  .object({
    task_logs: z
      .array(TaskLogSchema)
      .exactOptional()
      .openapi({
        description:
          'The logs, and other key info like timing and exit code, for each step in the workflow run.',
      }),
    next_page_token: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'A token which may be supplied as `page_token` in workflow run task list request to get the next page of results.  An empty string indicates there are no more items to return.',
      }),
  })
  .openapi({
    title: 'TaskListResponse',
    description:
      'The service will return a TaskListResponse when receiving a successful TaskListRequest.',
    required: [],
  })
  .openapi('TaskListResponse')

const RunListResponseSchema = z
  .object({
    runs: z
      .array(z.union([RunStatusSchema, RunSummarySchema]))
      .exactOptional()
      .openapi({
        description:
          'A list of workflow runs that the service has executed or is executing. The list is filtered to only include runs that the caller has permission to see.',
      }),
    next_page_token: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'A token which may be supplied as `page_token` in workflow run list request to get the next page of results.  An empty string indicates there are no more items to return.',
      }),
    total_runs: z
      .int()
      .exactOptional()
      .openapi({
        description:
          'Total count of workflow runs that the service has executed or is executing and the caller has permission to see.',
      }),
  })
  .openapi({
    title: 'RunListResponse',
    description:
      'The service will return a RunListResponse when receiving a successful RunListRequest. DEPRECIATION WARNING: The use of `RunStatus` as the schema for `runs` array items will not be permitted from the next major version of the specification (2.0.0) onwards. We encourage implementers to use `RunSummary` instead.\n',
    required: [],
  })
  .openapi('RunListResponse')

const ErrorResponseSchema = z
  .object({
    msg: z.string().exactOptional().openapi({ description: 'A detailed error message.' }),
    status_code: z
      .int32()
      .exactOptional()
      .openapi({ description: 'The integer representing the HTTP status code (e.g. 200, 404).' }),
  })
  .openapi({
    title: 'ErrorResponse',
    description: 'An object that can optionally include information about the error.',
    required: [],
  })
  .openapi('ErrorResponse')

export const getServiceInfoRoute = createRoute({
  method: 'get',
  path: '/service-info',
  tags: ['Service Info'],
  summary: 'GetServiceInfo',
  description:
    'Includes information related, but not limited to, the workflow descriptor formats, versions supported, the WES API versions supported, and information about general service availability and access.',
  operationId: 'GetServiceInfo',
  responses: {
    200: {
      description: '',
      content: { 'application/json': { schema: ServiceInfoSchema } },
      headers: z.object({}),
    },
    400: {
      description: 'The request is malformed.',
      content: { 'application/json': { schema: ErrorResponseSchema } },
    },
    401: {
      description: 'The request is unauthorized.',
      content: { 'application/json': { schema: ErrorResponseSchema } },
    },
    403: {
      description: 'The requester is not authorized to perform this action.',
      content: { 'application/json': { schema: ErrorResponseSchema } },
    },
    500: {
      description: 'An unexpected error occurred.',
      content: { 'application/json': { schema: ErrorResponseSchema } },
    },
  },
})

export const getRunsRoute = createRoute({
  method: 'get',
  path: '/runs',
  tags: ['Workflow Runs'],
  summary: 'ListRuns',
  description:
    'This list should be provided in a stable ordering. (The actual ordering is implementation dependent.) When paging through the list, the client should not make assumptions about live updates, but should assume the contents of the list reflect the workflow list at the moment that the first page is requested.  To monitor a specific workflow run, use GetRunStatus or GetRunLog.',
  operationId: 'ListRuns',
  request: {
    query: z.object({
      page_size: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .exactOptional()
        .openapi({
          param: {
            name: 'page_size',
            in: 'query',
            description:
              'OPTIONAL The preferred number of workflow runs to return in a page. If not provided, the implementation should use a default page size. The implementation must not return more items than `page_size`, but it may return fewer.  Clients should not assume that if fewer than `page_size` items are returned that all items have been returned.  The availability of additional pages is indicated by the value of `next_page_token` in the response.',
            style: 'form',
            explode: true,
            schema: { type: 'integer', format: 'int64' },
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
              'OPTIONAL Token to use to indicate where to start getting results. If unspecified, return the first page of results.',
            style: 'form',
            explode: true,
            schema: { type: 'string' },
            required: false,
          },
        }),
    }),
  },
  responses: {
    200: {
      description: '',
      content: { 'application/json': { schema: RunListResponseSchema } },
      headers: z.object({}),
    },
    400: {
      description: 'The request is malformed.',
      content: { 'application/json': { schema: ErrorResponseSchema } },
    },
    401: {
      description: 'The request is unauthorized.',
      content: { 'application/json': { schema: ErrorResponseSchema } },
    },
    403: {
      description: 'The requester is not authorized to perform this action.',
      content: { 'application/json': { schema: ErrorResponseSchema } },
    },
    500: {
      description: 'An unexpected error occurred.',
      content: { 'application/json': { schema: ErrorResponseSchema } },
    },
  },
})

export const postRunsRoute = createRoute({
  method: 'post',
  path: '/runs',
  tags: ['Workflow Runs'],
  summary: 'RunWorkflow',
  description:
    'This endpoint creates a new workflow run and returns a `RunId` to monitor its progress.\nThe `workflow_attachment` array may be used to upload files that are required to execute the workflow, including the primary workflow, tools imported by the workflow, other files referenced by the workflow, or files which are part of the input.  The implementation should stage these files to a temporary directory and execute the workflow from there. These parts must have a Content-Disposition header with a "filename" provided for each part.  Filenames may include subdirectories, but must not include references to parent directories with \'..\' -- implementations should guard against maliciously constructed filenames.\nThe `workflow_url` is either an absolute URL to a workflow file that is accessible by the WES endpoint, or a relative URL corresponding to one of the files attached using `workflow_attachment`.\nThe `workflow_params` JSON object specifies input parameters, such as input files.  The exact format of the JSON object depends on the conventions of the workflow language being used.  Input files should either be absolute URLs, or relative URLs corresponding to files uploaded using `workflow_attachment`.  The WES endpoint must understand and be able to access URLs supplied in the input.  This is implementation specific.\nThe `workflow_type` is the type of workflow language and must be "CWL" or "WDL" currently (or another alternative supported by this WES instance).\nThe `workflow_type_version` is the version of the workflow language submitted and must be one supported by this WES instance.\nThe `workflow_engine` is the engine that supports the workflow_type and must be supported by this WES instance.\nThe `workflow_engine_version` is the version of workflow engine and must be supported by this WES instance.\nSee the `RunRequest` schema documentation for complete field descriptions.',
  operationId: 'RunWorkflow',
  request: {
    body: {
      content: {
        'multipart/form-data': {
          schema: z
            .object({
              workflow_params: z
                .string()
                .exactOptional()
                .openapi({
                  description: 'JSON-encoded workflow parameters (see RunRequest for details)',
                }),
              workflow_type: z
                .string()
                .openapi({
                  description:
                    'Workflow descriptor type, must be "CWL" or "WDL" currently (or another alternative supported by this WES instance)',
                }),
              workflow_type_version: z
                .string()
                .openapi({
                  description:
                    'The workflow descriptor type version, must be one supported by this WES instance',
                }),
              tags: z
                .string()
                .exactOptional()
                .openapi({
                  description: 'JSON-encoded object containing key-value tags for the workflow run',
                }),
              workflow_engine: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'The workflow engine, must be one supported by this WES instance. Required if workflow_engine_version is provided.',
                }),
              workflow_engine_version: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'The workflow engine version, must be one supported by this WES instance.',
                }),
              workflow_engine_parameters: z
                .string()
                .exactOptional()
                .openapi({ description: 'JSON-encoded engine-specific parameters' }),
              workflow_url: z
                .string()
                .openapi({
                  description:
                    'The workflow document. When workflow_attachment is used to attach files, the workflow_url may be a relative path to one of the attachments.',
                }),
              workflow_attachment: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.file().openapi({ type: 'string', format: 'binary' })),
                )
                .exactOptional()
                .openapi({
                  description:
                    'Files to be staged for workflow execution. You set the filename/path using the Content-Disposition header in the multipart form submission. The files are staged to a temporary directory and can be referenced by relative path in the workflow_url.',
                }),
            })
            .openapi({ required: ['workflow_type', 'workflow_type_version', 'workflow_url'] }),
        },
      },
      required: true,
    },
  },
  responses: {
    200: {
      description: '',
      content: { 'application/json': { schema: RunIdSchema } },
      headers: z.object({}),
    },
    400: {
      description: 'The request is malformed.',
      content: { 'application/json': { schema: ErrorResponseSchema } },
    },
    401: {
      description: 'The request is unauthorized.',
      content: { 'application/json': { schema: ErrorResponseSchema } },
    },
    403: {
      description: 'The requester is not authorized to perform this action.',
      content: { 'application/json': { schema: ErrorResponseSchema } },
    },
    500: {
      description: 'An unexpected error occurred.',
      content: { 'application/json': { schema: ErrorResponseSchema } },
    },
  },
})

export const getRunsRunIdRoute = createRoute({
  method: 'get',
  path: '/runs/{run_id}',
  tags: ['Workflow Runs'],
  summary: 'GetRunLog',
  description:
    'This endpoint provides detailed information about a given workflow run. The returned result has information about the outputs produced by this workflow (if available), a log object which allows the stderr and stdout to be retrieved, a log array so stderr/stdout for individual tasks can be retrieved, and the overall state of the workflow run (e.g. RUNNING, see the State section).',
  operationId: 'GetRunLog',
  request: {
    params: z.object({
      run_id: z
        .string()
        .openapi({
          param: {
            name: 'run_id',
            in: 'path',
            description: '',
            required: true,
            style: 'simple',
            schema: { type: 'string' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: '',
      content: { 'application/json': { schema: RunLogSchema } },
      headers: z.object({}),
    },
    401: {
      description: 'The request is unauthorized.',
      content: { 'application/json': { schema: ErrorResponseSchema } },
    },
    403: {
      description: 'The requester is not authorized to perform this action.',
      content: { 'application/json': { schema: ErrorResponseSchema } },
    },
    404: {
      description: 'The requested workflow run not found.',
      content: { 'application/json': { schema: ErrorResponseSchema } },
    },
    500: {
      description: 'An unexpected error occurred.',
      content: { 'application/json': { schema: ErrorResponseSchema } },
    },
  },
})

export const getRunsRunIdStatusRoute = createRoute({
  method: 'get',
  path: '/runs/{run_id}/status',
  tags: ['Workflow Runs'],
  summary: 'GetRunStatus',
  description:
    'This provides an abbreviated (and likely fast depending on implementation) status of the running workflow, returning a simple result with the  overall state of the workflow run (e.g. RUNNING, see the State section).',
  operationId: 'GetRunStatus',
  request: {
    params: z.object({
      run_id: z
        .string()
        .openapi({
          param: {
            name: 'run_id',
            in: 'path',
            description: '',
            required: true,
            style: 'simple',
            schema: { type: 'string' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: '',
      content: { 'application/json': { schema: RunStatusSchema } },
      headers: z.object({}),
    },
    401: {
      description: 'The request is unauthorized.',
      content: { 'application/json': { schema: ErrorResponseSchema } },
    },
    403: {
      description: 'The requester is not authorized to perform this action.',
      content: { 'application/json': { schema: ErrorResponseSchema } },
    },
    404: {
      description: "The requested workflow run wasn't found.",
      content: { 'application/json': { schema: ErrorResponseSchema } },
    },
    500: {
      description: 'An unexpected error occurred.',
      content: { 'application/json': { schema: ErrorResponseSchema } },
    },
  },
})

export const getRunsRunIdTasksRoute = createRoute({
  method: 'get',
  path: '/runs/{run_id}/tasks',
  tags: ['Workflow Runs'],
  summary: 'ListTasks',
  description:
    'This endpoint provides a paginated list of tasks that were executed as part of a given workflow run. Task ordering should be the same as what would be returned in a `RunLog` response body.',
  operationId: 'ListTasks',
  request: {
    params: z.object({
      run_id: z
        .string()
        .openapi({
          param: {
            name: 'run_id',
            in: 'path',
            description: '',
            required: true,
            style: 'simple',
            schema: { type: 'string' },
          },
        }),
    }),
    query: z.object({
      page_size: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .exactOptional()
        .openapi({
          param: {
            name: 'page_size',
            in: 'query',
            description:
              'OPTIONAL The preferred number of task logs to return in a page. If not provided, the implementation should use a default page size. The implementation must not return more items than `page_size`, but it may return fewer.  Clients should not assume that if fewer than `page_size` items are returned that all items have been returned.  The availability of additional pages is indicated by the value of `next_page_token` in the response.',
            style: 'form',
            explode: true,
            schema: { type: 'integer', format: 'int64' },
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
              'OPTIONAL Token to use to indicate where to start getting results. If unspecified, return the first page of results.',
            style: 'form',
            explode: true,
            schema: { type: 'string' },
            required: false,
          },
        }),
    }),
  },
  responses: {
    200: {
      description: '',
      content: { 'application/json': { schema: TaskListResponseSchema } },
      headers: z.object({}),
    },
    401: {
      description: 'The request is unauthorized.',
      content: { 'application/json': { schema: ErrorResponseSchema } },
    },
    403: {
      description: 'The requester is not authorized to perform this action.',
      content: { 'application/json': { schema: ErrorResponseSchema } },
    },
    404: {
      description: "The requested workflow run wasn't found.",
      content: { 'application/json': { schema: ErrorResponseSchema } },
    },
    500: {
      description: 'An unexpected error occurred.',
      content: { 'application/json': { schema: ErrorResponseSchema } },
    },
  },
})

export const getRunsRunIdTasksTaskIdRoute = createRoute({
  method: 'get',
  path: '/runs/{run_id}/tasks/{task_id}',
  tags: ['Workflow Runs'],
  summary: 'GetTask',
  description:
    'This endpoint provides a mechanism to retrieve information on a specific task, if it exists',
  operationId: 'GetTask',
  request: {
    params: z.object({
      run_id: z
        .string()
        .openapi({
          param: {
            name: 'run_id',
            in: 'path',
            description: '',
            required: true,
            style: 'simple',
            schema: { type: 'string' },
          },
        }),
      task_id: z
        .string()
        .openapi({
          param: {
            name: 'task_id',
            in: 'path',
            description: '',
            required: true,
            style: 'simple',
            schema: { type: 'string' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: '',
      content: { 'application/json': { schema: TaskLogSchema } },
      headers: z.object({}),
    },
    401: {
      description: 'The request is unauthorized.',
      content: { 'application/json': { schema: ErrorResponseSchema } },
    },
    403: {
      description: 'The requester is not authorized to perform this action.',
      content: { 'application/json': { schema: ErrorResponseSchema } },
    },
    404: {
      description: "The requested task wasn't found.",
      content: { 'application/json': { schema: ErrorResponseSchema } },
    },
    500: {
      description: 'An unexpected error occurred.',
      content: { 'application/json': { schema: ErrorResponseSchema } },
    },
  },
})

export const postRunsRunIdCancelRoute = createRoute({
  method: 'post',
  path: '/runs/{run_id}/cancel',
  tags: ['Workflow Runs'],
  summary: 'CancelRun',
  description: 'Cancel a running workflow.',
  operationId: 'CancelRun',
  request: {
    params: z.object({
      run_id: z
        .string()
        .openapi({
          param: {
            name: 'run_id',
            in: 'path',
            description: '',
            required: true,
            style: 'simple',
            schema: { type: 'string' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: '',
      content: { 'application/json': { schema: RunIdSchema } },
      headers: z.object({}),
    },
    401: {
      description: 'The request is unauthorized.',
      content: { 'application/json': { schema: ErrorResponseSchema } },
    },
    403: {
      description: 'The requester is not authorized to perform this action.',
      content: { 'application/json': { schema: ErrorResponseSchema } },
    },
    404: {
      description: "The requested workflow run wasn't found.",
      content: { 'application/json': { schema: ErrorResponseSchema } },
    },
    500: {
      description: 'An unexpected error occurred.',
      content: { 'application/json': { schema: ErrorResponseSchema } },
    },
  },
})
