type NextPage = { after: string; link?: string }
type ForwardPaging = { next?: NextPage }
type PublicTemplate = {
  body?: string
  createdAt?: bigint
  folderId?: string
  id: string
  name?: string
  ownerId?: string
  subject?: string
  updatedAt?: bigint
}
type CollectionResponsePublicTemplateForwardPaging = {
  paging?: ForwardPaging
  results: PublicTemplate[]
}
type PublicTemplateInput = { body: string; folderId?: string; name: string; subject?: string }
type PublicFolder = { createdAt?: bigint; id: string; name?: string; updatedAt?: bigint }
type CollectionResponsePublicFolderForwardPaging = {
  paging?: ForwardPaging
  results: PublicFolder[]
}
type PublicTemplateUpdate = { body?: string; folderId?: string; name?: string; subject?: string }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/automation/email-templates/2026-09': {
      $get:
        | {
            input: { query: { after?: string; limit?: unknown } }
            output: CollectionResponsePublicTemplateForwardPaging
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { after?: string; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
      $post:
        | {
            input: { json: PublicTemplateInput }
            output: PublicTemplate
            outputFormat: 'json'
            status: 201
          }
        | { input: { json: PublicTemplateInput }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/automation/email-templates/2026-09/folders': {
      $get:
        | {
            input: { query: { after?: string; limit?: unknown } }
            output: CollectionResponsePublicFolderForwardPaging
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { after?: string; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/automation/email-templates/2026-09/:templateId': {
      $get:
        | {
            input: { param: { templateId: unknown } }
            output: PublicTemplate
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { templateId: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
      $patch:
        | {
            input: { param: { templateId: unknown } } & { json: PublicTemplateUpdate }
            output: PublicTemplate
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { templateId: unknown } } & { json: PublicTemplateUpdate }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  },
  '/'
>
export default routes
