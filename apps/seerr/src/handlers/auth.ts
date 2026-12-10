import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getAuthMeRoute,
  postAuthPlexRoute,
  postAuthJellyfinRoute,
  postAuthJellyfinQuickconnectInitiateRoute,
  getAuthJellyfinQuickconnectCheckRoute,
  postAuthJellyfinQuickconnectAuthenticateRoute,
  postAuthLocalRoute,
  postAuthLogoutRoute,
  postAuthResetPasswordRoute,
  postAuthResetPasswordGuidRoute,
} from '../routes'

export const getAuthMeRouteHandler: RouteHandler<typeof getAuthMeRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postAuthPlexRouteHandler: RouteHandler<typeof postAuthPlexRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postAuthJellyfinRouteHandler: RouteHandler<typeof postAuthJellyfinRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postAuthJellyfinQuickconnectInitiateRouteHandler: RouteHandler<
  typeof postAuthJellyfinQuickconnectInitiateRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getAuthJellyfinQuickconnectCheckRouteHandler: RouteHandler<
  typeof getAuthJellyfinQuickconnectCheckRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postAuthJellyfinQuickconnectAuthenticateRouteHandler: RouteHandler<
  typeof postAuthJellyfinQuickconnectAuthenticateRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postAuthLocalRouteHandler: RouteHandler<typeof postAuthLocalRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postAuthLogoutRouteHandler: RouteHandler<typeof postAuthLogoutRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postAuthResetPasswordRouteHandler: RouteHandler<
  typeof postAuthResetPasswordRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postAuthResetPasswordGuidRouteHandler: RouteHandler<
  typeof postAuthResetPasswordGuidRoute
> = async (c) => {
  throw new Error('Not implemented')
}
