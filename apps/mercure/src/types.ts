type ProtectedResourceMetadata = {
  resource: string
  bearer_methods_supported?: string[]
  authorization_servers?: string[]
  authorization_details_types_supported?: string[]
  mercure_cookie?: string
  mercure_subscriptions?: boolean
}
type Subscription = {
  id: string
  type: string
  match: string
  match_type: string
  subscriber: string
  active: boolean
  payload?: { [key: string]: unknown }
  last_event_id?: string
}
type Subscriptions = {
  id: string
  type: string
  last_event_id: string
  subscriptions: Subscription[]
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/.well-known/mercure': {
      $get:
        | {
            input: {
              query: { match?: unknown; match_urlpattern?: unknown; last_event_id?: string }
            } & { header: { 'Last-Event-ID'?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              query: { match?: unknown; match_urlpattern?: unknown; last_event_id?: string }
            } & { header: { 'Last-Event-ID'?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: { match?: unknown; match_urlpattern?: unknown; last_event_id?: string }
            } & { header: { 'Last-Event-ID'?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
      $post:
        | {
            input: {
              form: {
                topic: string
                data: string
                private?: boolean
                id?: string
                type?: string
                retry?: number
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              form: {
                topic: string
                data: string
                private?: boolean
                id?: string
                type?: string
                retry?: number
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              form: {
                topic: string
                data: string
                private?: boolean
                id?: string
                type?: string
                retry?: number
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              form: {
                topic: string
                data: string
                private?: boolean
                id?: string
                type?: string
                retry?: number
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/.well-known/oauth-protected-resource/.well-known/mercure': {
      $get: { input: {}; output: ProtectedResourceMetadata; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/.well-known/mercure/subscriptions': {
      $get:
        | { input: {}; output: Subscriptions; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
    }
  } & {
    '/.well-known/mercure/subscriptions/:match_type/:match': {
      $get:
        | {
            input: { param: { match_type: string; match: string } }
            output: Subscriptions
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { match_type: string; match: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { match_type: string; match: string } }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/.well-known/mercure/subscriptions/:match_type/:match/:subscriber': {
      $get:
        | {
            input: { param: { match_type: string; match: string; subscriber: string } }
            output: Subscriptions
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { match_type: string; match: string; subscriber: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { match_type: string; match: string; subscriber: string } }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  },
  '/'
>
export default routes
