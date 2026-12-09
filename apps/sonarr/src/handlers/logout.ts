import type { RouteHandler } from '@hono/zod-openapi'
import type { getLogoutRoute, postLogoutBackchannelRoute } from '../routes'

export const getLogoutRouteHandler: RouteHandler<typeof getLogoutRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postLogoutBackchannelRouteHandler: RouteHandler<
  typeof postLogoutBackchannelRoute
> = async (c) => {
  throw new Error('Not implemented')
}
