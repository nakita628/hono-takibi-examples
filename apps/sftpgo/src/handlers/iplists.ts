import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getIplistsTypeRoute,
  postIplistsTypeRoute,
  getIplistsTypeIpornetRoute,
  putIplistsTypeIpornetRoute,
  deleteIplistsTypeIpornetRoute,
} from '../routes'

export const getIplistsTypeRouteHandler: RouteHandler<typeof getIplistsTypeRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postIplistsTypeRouteHandler: RouteHandler<typeof postIplistsTypeRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getIplistsTypeIpornetRouteHandler: RouteHandler<
  typeof getIplistsTypeIpornetRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putIplistsTypeIpornetRouteHandler: RouteHandler<
  typeof putIplistsTypeIpornetRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteIplistsTypeIpornetRouteHandler: RouteHandler<
  typeof deleteIplistsTypeIpornetRoute
> = async (c) => {
  throw new Error('Not implemented')
}
