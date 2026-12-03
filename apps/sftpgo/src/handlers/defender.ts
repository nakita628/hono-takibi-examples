import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getDefenderHostsRoute,
  getDefenderHostsIdRoute,
  deleteDefenderHostsIdRoute,
} from '../routes'

export const getDefenderHostsRouteHandler: RouteHandler<typeof getDefenderHostsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getDefenderHostsIdRouteHandler: RouteHandler<typeof getDefenderHostsIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteDefenderHostsIdRouteHandler: RouteHandler<
  typeof deleteDefenderHostsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}
