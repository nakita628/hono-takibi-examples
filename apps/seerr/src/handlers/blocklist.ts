import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getBlocklistRoute,
  postBlocklistRoute,
  getBlocklistTmdbIdRoute,
  deleteBlocklistTmdbIdRoute,
  postBlocklistCollectionCollectionIdRoute,
  deleteBlocklistCollectionCollectionIdRoute,
} from '../routes'

export const getBlocklistRouteHandler: RouteHandler<typeof getBlocklistRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postBlocklistRouteHandler: RouteHandler<typeof postBlocklistRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getBlocklistTmdbIdRouteHandler: RouteHandler<typeof getBlocklistTmdbIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteBlocklistTmdbIdRouteHandler: RouteHandler<
  typeof deleteBlocklistTmdbIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postBlocklistCollectionCollectionIdRouteHandler: RouteHandler<
  typeof postBlocklistCollectionCollectionIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteBlocklistCollectionCollectionIdRouteHandler: RouteHandler<
  typeof deleteBlocklistCollectionCollectionIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}
