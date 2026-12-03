import type { RouteHandler } from '@hono/zod-openapi'
import type { getTokenRoute } from '../routes'

export const getTokenRouteHandler: RouteHandler<typeof getTokenRoute> = async (c) => {
  throw new Error('Not implemented')
}
