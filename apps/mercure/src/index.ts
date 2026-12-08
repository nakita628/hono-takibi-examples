import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getWellKnownMercureRoute,
  postWellKnownMercureRoute,
  getWellKnownOauthProtectedResourceWellKnownMercureRoute,
  getWellKnownMercureSubscriptionsRoute,
  getWellKnownMercureSubscriptionsMatchTypeMatchRoute,
  getWellKnownMercureSubscriptionsMatchTypeMatchSubscriberRoute,
} from './routes'
import {
  getWellKnownMercureRouteHandler,
  postWellKnownMercureRouteHandler,
  getWellKnownOauthProtectedResourceWellKnownMercureRouteHandler,
  getWellKnownMercureSubscriptionsRouteHandler,
  getWellKnownMercureSubscriptionsMatchTypeMatchRouteHandler,
  getWellKnownMercureSubscriptionsMatchTypeMatchSubscriberRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getWellKnownMercureRoute, getWellKnownMercureRouteHandler)
  .openapi(postWellKnownMercureRoute, postWellKnownMercureRouteHandler)
  .openapi(
    getWellKnownOauthProtectedResourceWellKnownMercureRoute,
    getWellKnownOauthProtectedResourceWellKnownMercureRouteHandler,
  )
  .openapi(getWellKnownMercureSubscriptionsRoute, getWellKnownMercureSubscriptionsRouteHandler)
  .openapi(
    getWellKnownMercureSubscriptionsMatchTypeMatchRoute,
    getWellKnownMercureSubscriptionsMatchTypeMatchRouteHandler,
  )
  .openapi(
    getWellKnownMercureSubscriptionsMatchTypeMatchSubscriberRoute,
    getWellKnownMercureSubscriptionsMatchTypeMatchSubscriberRouteHandler,
  )

export default app
