import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getApikeysRoute,
  postApikeysRoute,
  getApikeysIdRoute,
  putApikeysIdRoute,
  deleteApikeysIdRoute,
} from '../routes'

export const getApikeysRouteHandler: RouteHandler<typeof getApikeysRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postApikeysRouteHandler: RouteHandler<typeof postApikeysRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getApikeysIdRouteHandler: RouteHandler<typeof getApikeysIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const putApikeysIdRouteHandler: RouteHandler<typeof putApikeysIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApikeysIdRouteHandler: RouteHandler<typeof deleteApikeysIdRoute> = async (c) => {
  throw new Error('Not implemented')
}
