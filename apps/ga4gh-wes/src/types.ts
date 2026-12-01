type WorkflowTypeVersion = { workflow_type_version?: string[] }
type WorkflowEngineVersion = { workflow_engine_version?: string[] }
type DefaultWorkflowEngineParameter = { name?: string; type?: string; default_value?: string }
type ServiceInfo = {
  id: string
  name: string
  type: { group: string; artifact: string; version: string }
  description?: string
  organization: { name: string; url: string }
  contactUrl?: string
  documentationUrl?: string
  createdAt?: string
  updatedAt?: string
  environment?: string
  version: string
} & {
  workflow_type_versions: { [key: string]: WorkflowTypeVersion }
  supported_wes_versions: string[]
  supported_filesystem_protocols: string[]
  workflow_engine_versions: { [key: string]: WorkflowEngineVersion }
  default_workflow_engine_parameters: DefaultWorkflowEngineParameter[]
  system_state_counts: { [key: string]: bigint }
  auth_instructions_url: string
  tags: { [key: string]: string }
}
type ErrorResponse = { msg?: string; status_code?: number }
type State =
  | 'UNKNOWN'
  | 'QUEUED'
  | 'INITIALIZING'
  | 'RUNNING'
  | 'PAUSED'
  | 'COMPLETE'
  | 'EXECUTOR_ERROR'
  | 'SYSTEM_ERROR'
  | 'CANCELED'
  | 'CANCELING'
  | 'PREEMPTED'
type RunStatus = { run_id: string; state?: State }
type RunSummary = RunStatus & {
  start_time?: string
  end_time?: string
  tags: { [key: string]: string }
}
type RunListResponse = {
  runs?: (RunStatus | RunSummary)[]
  next_page_token?: string
  total_runs?: number
}
type RunId = { run_id?: string }
type RunRequest = {
  workflow_params?: { [key: string]: unknown }
  workflow_type: string
  workflow_type_version: string
  tags?: { [key: string]: string }
  workflow_engine_parameters?: { [key: string]: string }
  workflow_engine?: string
  workflow_engine_version?: string
  workflow_url: string
}
type Log = {
  name?: string
  cmd?: string[]
  start_time?: string
  end_time?: string
  stdout?: string
  stderr?: string
  exit_code?: number
  system_logs?: string[]
}
type TaskLog = Log & { id?: string; system_logs?: string[]; tes_uri?: string }
type RunLog = {
  run_id?: string
  request?: RunRequest
  state?: State
  run_log?: Log
  task_logs_url?: string
  task_logs?: (Log | TaskLog)[] | null
  outputs?: { [key: string]: unknown }
}
type TaskListResponse = { task_logs?: TaskLog[]; next_page_token?: string }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/service-info': {
      $get:
        | { input: {}; output: ServiceInfo; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 400 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/runs': {
      $get:
        | {
            input: { query: { page_size?: unknown; page_token?: string } }
            output: RunListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { page_size?: unknown; page_token?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { page_size?: unknown; page_token?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { page_size?: unknown; page_token?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { page_size?: unknown; page_token?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: {
              form: {
                workflow_params?: string
                workflow_type: string
                workflow_type_version: string
                tags?: string
                workflow_engine?: string
                workflow_engine_version?: string
                workflow_engine_parameters?: string
                workflow_url: string
                workflow_attachment?: File[]
              }
            }
            output: RunId
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              form: {
                workflow_params?: string
                workflow_type: string
                workflow_type_version: string
                tags?: string
                workflow_engine?: string
                workflow_engine_version?: string
                workflow_engine_parameters?: string
                workflow_url: string
                workflow_attachment?: File[]
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              form: {
                workflow_params?: string
                workflow_type: string
                workflow_type_version: string
                tags?: string
                workflow_engine?: string
                workflow_engine_version?: string
                workflow_engine_parameters?: string
                workflow_url: string
                workflow_attachment?: File[]
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              form: {
                workflow_params?: string
                workflow_type: string
                workflow_type_version: string
                tags?: string
                workflow_engine?: string
                workflow_engine_version?: string
                workflow_engine_parameters?: string
                workflow_url: string
                workflow_attachment?: File[]
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              form: {
                workflow_params?: string
                workflow_type: string
                workflow_type_version: string
                tags?: string
                workflow_engine?: string
                workflow_engine_version?: string
                workflow_engine_parameters?: string
                workflow_url: string
                workflow_attachment?: File[]
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/runs/:run_id': {
      $get:
        | {
            input: { param: { run_id: string } }
            output: RunLog
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { run_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { run_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { run_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { run_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/runs/:run_id/status': {
      $get:
        | {
            input: { param: { run_id: string } }
            output: RunStatus
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { run_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { run_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { run_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { run_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/runs/:run_id/tasks': {
      $get:
        | {
            input: { param: { run_id: string } } & {
              query: { page_size?: unknown; page_token?: string }
            }
            output: TaskListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { run_id: string } } & {
              query: { page_size?: unknown; page_token?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { run_id: string } } & {
              query: { page_size?: unknown; page_token?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { run_id: string } } & {
              query: { page_size?: unknown; page_token?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { run_id: string } } & {
              query: { page_size?: unknown; page_token?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/runs/:run_id/tasks/:task_id': {
      $get:
        | {
            input: { param: { run_id: string; task_id: string } }
            output: TaskLog
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { run_id: string; task_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { run_id: string; task_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { run_id: string; task_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { run_id: string; task_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/runs/:run_id/cancel': {
      $post:
        | { input: { param: { run_id: string } }; output: RunId; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { run_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { run_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { run_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { run_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  },
  '/'
>
export default routes
