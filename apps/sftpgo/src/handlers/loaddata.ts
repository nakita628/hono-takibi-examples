import type { RouteHandler } from '@hono/zod-openapi'
import type { getLoaddataRoute, postLoaddataRoute } from '../routes'

export const getLoaddataRouteHandler: RouteHandler<typeof getLoaddataRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postLoaddataRouteHandler: RouteHandler<typeof postLoaddataRoute> = async (c) => {
  throw new Error('Not implemented')
}
