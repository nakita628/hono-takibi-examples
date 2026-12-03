import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getRolesRoute,
  postRolesRoute,
  getRolesNameRoute,
  putRolesNameRoute,
  deleteRolesNameRoute,
} from '../routes'

export const getRolesRouteHandler: RouteHandler<typeof getRolesRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postRolesRouteHandler: RouteHandler<typeof postRolesRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getRolesNameRouteHandler: RouteHandler<typeof getRolesNameRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const putRolesNameRouteHandler: RouteHandler<typeof putRolesNameRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteRolesNameRouteHandler: RouteHandler<typeof deleteRolesNameRoute> = async (c) => {
  throw new Error('Not implemented')
}
