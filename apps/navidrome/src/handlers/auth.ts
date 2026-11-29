import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getAuthGrantsRoute,
  deleteAuthGrantsIdRoute,
  postAuthLogoutRoute,
  postAuthLoginRoute,
  postAuthSetupRoute,
  postAuthPasswordRoute,
} from '../routes'

export const getAuthGrantsRouteHandler: RouteHandler<typeof getAuthGrantsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteAuthGrantsIdRouteHandler: RouteHandler<typeof deleteAuthGrantsIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postAuthLogoutRouteHandler: RouteHandler<typeof postAuthLogoutRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postAuthLoginRouteHandler: RouteHandler<typeof postAuthLoginRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postAuthSetupRouteHandler: RouteHandler<typeof postAuthSetupRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postAuthPasswordRouteHandler: RouteHandler<typeof postAuthPasswordRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}
