import type { RouteHandler } from '@hono/zod-openapi'
import type { postStripeWebhookRoute } from '../routes'

export const postStripeWebhookRouteHandler: RouteHandler<typeof postStripeWebhookRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}
