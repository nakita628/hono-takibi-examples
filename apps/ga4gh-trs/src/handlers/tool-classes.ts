import type { RouteHandler } from '@hono/zod-openapi'
import type { getToolClassesRoute } from '../routes'

export const getToolClassesRouteHandler: RouteHandler<typeof getToolClassesRoute> = async (c) => {
  throw new Error('Not implemented')
}
