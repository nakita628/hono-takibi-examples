import type { RouteHandler } from '@hono/zod-openapi'
import type { getIsosRoute, getIsosIdRoute } from '../routes'

export const getIsosRouteHandler: RouteHandler<typeof getIsosRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getIsosIdRouteHandler: RouteHandler<typeof getIsosIdRoute> = async (c) => {
  throw new Error('Not implemented')
}
