type TesServiceType = { artifact: 'tes' }
type TesServiceInfo = {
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
} & { storage?: string[]; tesResources_backend_parameters?: string[]; type?: TesServiceType }
type TesState =
  | 'UNKNOWN'
  | 'QUEUED'
  | 'INITIALIZING'
  | 'RUNNING'
  | 'PAUSED'
  | 'COMPLETE'
  | 'EXECUTOR_ERROR'
  | 'SYSTEM_ERROR'
  | 'CANCELED'
  | 'PREEMPTED'
  | 'CANCELING'
type TesFileType = 'FILE' | 'DIRECTORY'
type TesInput = {
  name?: string
  description?: string
  url?: string
  path: string
  type?: TesFileType
  content?: string
  streamable?: boolean
}
type TesOutput = {
  name?: string
  description?: string
  url: string
  path: string
  path_prefix?: string
  type?: TesFileType
}
type TesResources = {
  cpu_cores?: number
  preemptible?: boolean
  ram_gb?: number
  disk_gb?: number
  zones?: string[]
  backend_parameters?: { [key: string]: string }
  backend_parameters_strict?: boolean
}
type TesExecutor = {
  image: string
  command: string[]
  workdir?: string
  stdin?: string
  stdout?: string
  stderr?: string
  env?: { [key: string]: string }
  ignore_error?: boolean
}
type TesExecutorLog = {
  start_time?: string
  end_time?: string
  stdout?: string
  stderr?: string
  exit_code: number
}
type TesOutputFileLog = { url: string; path: string; size_bytes: string }
type TesTaskLog = {
  logs: TesExecutorLog[]
  metadata?: { [key: string]: string }
  start_time?: string
  end_time?: string
  outputs: TesOutputFileLog[]
  system_logs?: string[]
}
type TesTask = {
  id?: string
  state?: TesState
  name?: string
  description?: string
  inputs?: TesInput[]
  outputs?: TesOutput[]
  resources?: TesResources
  executors: TesExecutor[]
  volumes?: string[]
  tags?: { [key: string]: string }
  logs?: TesTaskLog[]
  creation_time?: string
}
type TesListTasksResponse = { tasks: TesTask[]; next_page_token?: string }
type TesCreateTaskResponse = { id: string }
type TesCancelTaskResponse = { [key: string]: unknown }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/service-info': {
      $get: { input: {}; output: TesServiceInfo; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/tasks': {
      $get: {
        input: {
          query: {
            name_prefix?: string
            state?: TesState
            tag_key?: unknown
            tag_value?: unknown
            page_size?: unknown
            page_token?: string
            view?: 'MINIMAL' | 'BASIC' | 'FULL'
          }
        }
        output: TesListTasksResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { json: TesTask }
        output: TesCreateTaskResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/tasks/:id': {
      $get: {
        input: { param: { id: string } } & { query: { view?: 'MINIMAL' | 'BASIC' | 'FULL' } }
        output: TesTask
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/tasks/:id:cancel': {
      $post: {
        input: { param: { id: string } }
        output: TesCancelTaskResponse
        outputFormat: 'json'
        status: 200
      }
    }
  },
  '/'
>
export default routes
