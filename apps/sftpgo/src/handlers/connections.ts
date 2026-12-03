import type { RouteHandler } from '@hono/zod-openapi'
import type { getConnectionsRoute, deleteConnectionsConnectionIDRoute } from '../routes'

export const getConnectionsRouteHandler: RouteHandler<typeof getConnectionsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteConnectionsConnectionIDRouteHandler: RouteHandler<
  typeof deleteConnectionsConnectionIDRoute
> = async (c) => {
  throw new Error('Not implemented')
}
