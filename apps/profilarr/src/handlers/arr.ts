import type { RouteHandler } from '@hono/zod-openapi'
import type { getArrRoute, postArrRoute, patchArrIdRoute, deleteArrIdRoute } from '../routes'

export const getArrRouteHandler: RouteHandler<typeof getArrRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postArrRouteHandler: RouteHandler<typeof postArrRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const patchArrIdRouteHandler: RouteHandler<typeof patchArrIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteArrIdRouteHandler: RouteHandler<typeof deleteArrIdRoute> = async (c) => {
  throw new Error('Not implemented')
}
