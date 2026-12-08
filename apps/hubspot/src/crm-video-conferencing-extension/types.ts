type ExternalSettings = {
  createMeetingUrl: string
  deleteMeetingUrl?: string
  fetchAccountsUri?: string
  updateMeetingUrl?: string
  userVerifyUrl?: string
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/crm/extensions/videoconferencing/2026-09/settings/:appId': {
      $get:
        | {
            input: { param: { appId: unknown } }
            output: ExternalSettings
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { appId: unknown } }; output: {}; outputFormat: string; status: 200 }
      $put:
        | {
            input: { param: { appId: unknown } } & { json: ExternalSettings }
            output: ExternalSettings
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { appId: unknown } } & { json: ExternalSettings }
            output: {}
            outputFormat: string
            status: 200
          }
      $delete:
        | { input: { param: { appId: unknown } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { appId: unknown } }; output: {}; outputFormat: string; status: 200 }
    }
  },
  '/'
>
export default routes
