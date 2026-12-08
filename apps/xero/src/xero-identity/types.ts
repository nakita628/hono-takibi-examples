type Connection = {
  id?: string
  tenantId?: string
  authEventId?: string
  tenantType?: string
  tenantName?: string
  createdDateUtc?: string
  updatedDateUtc?: string
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/Connections': {
      $get: {
        input: { query: { authEventId?: string } }
        output: Connection[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/Connections/:id': {
      $delete:
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
    }
  },
  '/'
>
export default routes
