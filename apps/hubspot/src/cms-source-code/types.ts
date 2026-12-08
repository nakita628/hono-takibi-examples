type FileExtractRequest = { path: string }
type TaskLocator = { id: string; links?: { [key: string]: string } }
type ActionResponse = {
  completedAt: string
  links?: { [key: string]: string }
  requestedAt?: string
  startedAt: string
  status: 'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'
}
type AssetFileMetadata = {
  archivedAt?: bigint
  children?: string[]
  createdAt: bigint
  folder: boolean
  hash?: string
  id: string
  name: string
  updatedAt: bigint
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/cms/source-code/2026-09/extract/async': {
      $post:
        | {
            input: { json: FileExtractRequest }
            output: TaskLocator
            outputFormat: 'json'
            status: 202
          }
        | { input: { json: FileExtractRequest }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/cms/source-code/2026-09/extract/async/tasks/:taskId/status': {
      $get:
        | {
            input: { param: { taskId: unknown } }
            output: ActionResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { taskId: unknown } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/cms/source-code/2026-09/:environment/content/:path': {
      $get: {
        input: { param: { environment: string; path: string } }
        output: {}
        outputFormat: string
        status: 200
      }
      $put:
        | {
            input: { param: { environment: string; path: string } } & { form: { file?: File } }
            output: AssetFileMetadata
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { environment: string; path: string } } & { form: { file?: File } }
            output: {}
            outputFormat: string
            status: 200
          }
      $post:
        | {
            input: { param: { environment: string; path: string } } & { form: { file?: File } }
            output: AssetFileMetadata
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { environment: string; path: string } } & { form: { file?: File } }
            output: {}
            outputFormat: string
            status: 200
          }
      $delete:
        | {
            input: { param: { environment: string; path: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { environment: string; path: string } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/cms/source-code/2026-09/:environment/metadata/:path': {
      $get:
        | {
            input: { param: { environment: string; path: string } } & {
              query: { properties?: string }
            }
            output: AssetFileMetadata
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { environment: string; path: string } } & {
              query: { properties?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/cms/source-code/2026-09/:environment/validate/:path': {
      $post: {
        input: { param: { environment: string; path: string } } & { form: { file?: File } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  },
  '/'
>
export default routes
