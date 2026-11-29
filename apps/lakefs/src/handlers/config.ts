import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getConfigRoute,
  getConfigVersionRoute,
  getConfigStorageRoute,
  getConfigGarbageCollectionRoute,
} from '../routes'

export const getConfigRouteHandler: RouteHandler<typeof getConfigRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getConfigVersionRouteHandler: RouteHandler<typeof getConfigVersionRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getConfigStorageRouteHandler: RouteHandler<typeof getConfigStorageRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getConfigGarbageCollectionRouteHandler: RouteHandler<
  typeof getConfigGarbageCollectionRoute
> = async (c) => {
  throw new Error('Not implemented')
}
