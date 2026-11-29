import type { RouteHandler } from '@hono/zod-openapi'
import type { postSetupCommPrefsRoute } from '../routes'

export const postSetupCommPrefsRouteHandler: RouteHandler<typeof postSetupCommPrefsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}
