import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getBlacklistRoute,
  postBlacklistRoute,
  getBlacklistTmdbIdRoute,
  deleteBlacklistTmdbIdRoute,
} from '../routes'

export const getBlacklistRouteHandler: RouteHandler<typeof getBlacklistRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postBlacklistRouteHandler: RouteHandler<typeof postBlacklistRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getBlacklistTmdbIdRouteHandler: RouteHandler<typeof getBlacklistTmdbIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteBlacklistTmdbIdRouteHandler: RouteHandler<
  typeof deleteBlacklistTmdbIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}
