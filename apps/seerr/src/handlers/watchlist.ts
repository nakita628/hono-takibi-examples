import type { RouteHandler } from '@hono/zod-openapi'
import type { postWatchlistRoute, deleteWatchlistTmdbIdRoute } from '../routes'

export const postWatchlistRouteHandler: RouteHandler<typeof postWatchlistRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteWatchlistTmdbIdRouteHandler: RouteHandler<
  typeof deleteWatchlistTmdbIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}
