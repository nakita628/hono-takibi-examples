import type { RouteHandler } from '@hono/zod-openapi'
import type { getAiSessionsRoute, deleteAiSessionsAiSessionIdRoute } from '../routes'

export const getAiSessionsRouteHandler: RouteHandler<typeof getAiSessionsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteAiSessionsAiSessionIdRouteHandler: RouteHandler<
  typeof deleteAiSessionsAiSessionIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}
