import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getWellKnownMercureRoute,
  postWellKnownMercureRoute,
  getWellKnownOauthProtectedResourceWellKnownMercureRoute,
  getWellKnownMercureSubscriptionsRoute,
  getWellKnownMercureSubscriptionsMatchTypeMatchRoute,
  getWellKnownMercureSubscriptionsMatchTypeMatchSubscriberRoute,
} from '../routes'

export const getWellKnownMercureRouteHandler: RouteHandler<
  typeof getWellKnownMercureRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postWellKnownMercureRouteHandler: RouteHandler<
  typeof postWellKnownMercureRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getWellKnownOauthProtectedResourceWellKnownMercureRouteHandler: RouteHandler<
  typeof getWellKnownOauthProtectedResourceWellKnownMercureRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getWellKnownMercureSubscriptionsRouteHandler: RouteHandler<
  typeof getWellKnownMercureSubscriptionsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getWellKnownMercureSubscriptionsMatchTypeMatchRouteHandler: RouteHandler<
  typeof getWellKnownMercureSubscriptionsMatchTypeMatchRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getWellKnownMercureSubscriptionsMatchTypeMatchSubscriberRouteHandler: RouteHandler<
  typeof getWellKnownMercureSubscriptionsMatchTypeMatchSubscriberRoute
> = async (c) => {
  throw new Error('Not implemented')
}
