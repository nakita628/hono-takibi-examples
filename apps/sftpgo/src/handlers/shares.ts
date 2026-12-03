import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getSharesIdRoute,
  postSharesIdRoute,
  getSharesIdFilesRoute,
  getSharesIdDirsRoute,
  postSharesIdFileNameRoute,
} from '../routes'

export const getSharesIdRouteHandler: RouteHandler<typeof getSharesIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postSharesIdRouteHandler: RouteHandler<typeof postSharesIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getSharesIdFilesRouteHandler: RouteHandler<typeof getSharesIdFilesRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getSharesIdDirsRouteHandler: RouteHandler<typeof getSharesIdDirsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postSharesIdFileNameRouteHandler: RouteHandler<
  typeof postSharesIdFileNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}
