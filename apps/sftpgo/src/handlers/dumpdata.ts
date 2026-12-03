import type { RouteHandler } from '@hono/zod-openapi'
import type { getDumpdataRoute } from '../routes'

export const getDumpdataRouteHandler: RouteHandler<typeof getDumpdataRoute> = async (c) => {
  throw new Error('Not implemented')
}
