import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getAuthnAccountLoginRoute,
  postAuthnAccountLoginAuthenticateRoute,
  putAuthnAccountPasswordRoute,
  putAuthnAccountApiKeyRoute,
} from '../routes'

export const getAuthnAccountLoginRouteHandler: RouteHandler<
  typeof getAuthnAccountLoginRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postAuthnAccountLoginAuthenticateRouteHandler: RouteHandler<
  typeof postAuthnAccountLoginAuthenticateRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putAuthnAccountPasswordRouteHandler: RouteHandler<
  typeof putAuthnAccountPasswordRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putAuthnAccountApiKeyRouteHandler: RouteHandler<
  typeof putAuthnAccountApiKeyRoute
> = async (c) => {
  throw new Error('Not implemented')
}
