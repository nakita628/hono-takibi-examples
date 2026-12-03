import type { RouteHandler } from '@hono/zod-openapi'
import type { getDecisionsRoute } from '../routes'

export const getDecisionsRouteHandler: RouteHandler<typeof getDecisionsRoute> = async (c) => {
  throw new Error('Not implemented')
}
