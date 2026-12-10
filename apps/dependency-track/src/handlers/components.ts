import type { RouteHandler } from '@hono/zod-openapi'
import type { postComponentsRoute, getComponentsRoute } from '../routes'

export const postComponentsRouteHandler: RouteHandler<typeof postComponentsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getComponentsRouteHandler: RouteHandler<typeof getComponentsRoute> = async (c) => {
  throw new Error('Not implemented')
}
