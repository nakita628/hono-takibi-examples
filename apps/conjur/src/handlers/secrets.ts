import type { RouteHandler } from '@hono/zod-openapi'
import type {
  postSecretsAccountKindIdentifierRoute,
  getSecretsAccountKindIdentifierRoute,
  getSecretsRoute,
} from '../routes'

export const postSecretsAccountKindIdentifierRouteHandler: RouteHandler<
  typeof postSecretsAccountKindIdentifierRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getSecretsAccountKindIdentifierRouteHandler: RouteHandler<
  typeof getSecretsAccountKindIdentifierRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getSecretsRouteHandler: RouteHandler<typeof getSecretsRoute> = async (c) => {
  throw new Error('Not implemented')
}
