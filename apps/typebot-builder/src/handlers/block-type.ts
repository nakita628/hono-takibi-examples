import type { RouteHandler } from '@hono/zod-openapi'
import type { getBlockTypeOauthAuthorizeRoute } from '../routes'

export const getBlockTypeOauthAuthorizeRouteHandler: RouteHandler<
  typeof getBlockTypeOauthAuthorizeRoute
> = async (c) => {
  throw new Error('Not implemented')
}
