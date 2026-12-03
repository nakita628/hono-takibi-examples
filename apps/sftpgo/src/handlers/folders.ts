import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getFoldersRoute,
  postFoldersRoute,
  getFoldersNameRoute,
  putFoldersNameRoute,
  deleteFoldersNameRoute,
} from '../routes'

export const getFoldersRouteHandler: RouteHandler<typeof getFoldersRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postFoldersRouteHandler: RouteHandler<typeof postFoldersRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getFoldersNameRouteHandler: RouteHandler<typeof getFoldersNameRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const putFoldersNameRouteHandler: RouteHandler<typeof putFoldersNameRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteFoldersNameRouteHandler: RouteHandler<typeof deleteFoldersNameRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}
