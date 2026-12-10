import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getSecretsRoute,
  postSecretsRoute,
  getSecretsNameRoute,
  patchSecretsNameRoute,
  deleteSecretsNameRoute,
} from '../routes'

export const getSecretsRouteHandler: RouteHandler<typeof getSecretsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postSecretsRouteHandler: RouteHandler<typeof postSecretsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getSecretsNameRouteHandler: RouteHandler<typeof getSecretsNameRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const patchSecretsNameRouteHandler: RouteHandler<typeof patchSecretsNameRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteSecretsNameRouteHandler: RouteHandler<typeof deleteSecretsNameRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}
