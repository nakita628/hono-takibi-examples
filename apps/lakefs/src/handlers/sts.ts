import type { RouteHandler } from '@hono/zod-openapi'
import type { postStsLoginRoute } from '../routes'

export const postStsLoginRouteHandler: RouteHandler<typeof postStsLoginRoute> = async (c) => {
  throw new Error('Not implemented')
}
