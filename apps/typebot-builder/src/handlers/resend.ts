import type { RouteHandler } from '@hono/zod-openapi'
import type { postResendWebhookRoute } from '../routes'

export const postResendWebhookRouteHandler: RouteHandler<typeof postResendWebhookRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}
