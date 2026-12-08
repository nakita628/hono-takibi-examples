type IpRange = {
  cidr: string
  description: string
  direction: 'EGRESS' | 'INGRESS'
  service: 'API' | 'DNS' | 'EMAIL' | 'TEST_SERVICE' | 'WEB_SCRAPING'
}
type CollectionResponseIpRangeNoPaging = { results: IpRange[] }
type WebhookSubscription = {
  appId: number
  createdAt: bigint
  createdByUserId?: number
  id: bigint
  portalId: number
  updatedAt: bigint
  webhookUrl: string
}
type CollectionResponseWebhookSubscriptionNoPaging = { results: WebhookSubscription[] }
type WebhookSubscriptionRequest = { webhookUrl: string }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/meta/network-origins/2026-09/ip-ranges': {
      $get:
        | {
            input: { query: { direction?: unknown; service?: unknown } }
            output: CollectionResponseIpRangeNoPaging
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { direction?: unknown; service?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/meta/network-origins/2026-09/ip-ranges/simple': {
      $get:
        | {
            input: { query: { direction?: unknown; service?: unknown } }
            output: string
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { query: { direction?: unknown; service?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/:appId': {
      $get:
        | {
            input: { param: { appId: unknown } }
            output: CollectionResponseWebhookSubscriptionNoPaging
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { appId: unknown } }; output: {}; outputFormat: string; status: 200 }
      $post:
        | {
            input: { param: { appId: unknown } } & { json: WebhookSubscriptionRequest }
            output: WebhookSubscription
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { appId: unknown } } & { json: WebhookSubscriptionRequest }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/:appId/:subscription-id': {
      $delete:
        | {
            input: { param: { appId: unknown; 'subscription-id': unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { appId: unknown; 'subscription-id': unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/:appId/:subscription-id/test': {
      $post:
        | {
            input: { param: { appId: unknown; 'subscription-id': unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { appId: unknown; 'subscription-id': unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  },
  '/'
>
export default routes
