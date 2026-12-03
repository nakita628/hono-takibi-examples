import type { RouteHandler } from '@hono/zod-openapi'
import type { getRetentionUsersChecksRoute } from '../routes'

export const getRetentionUsersChecksRouteHandler: RouteHandler<
  typeof getRetentionUsersChecksRoute
> = async (c) => {
  throw new Error('Not implemented')
}
