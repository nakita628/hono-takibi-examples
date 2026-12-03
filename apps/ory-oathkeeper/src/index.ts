import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getWellKnownJwksJsonRoute,
  getDecisionsRoute,
  getHealthAliveRoute,
  getHealthReadyRoute,
  getRulesRoute,
  getRulesIdRoute,
  getVersionRoute,
} from './routes'
import {
  getWellKnownJwksJsonRouteHandler,
  getDecisionsRouteHandler,
  getHealthAliveRouteHandler,
  getHealthReadyRouteHandler,
  getRulesRouteHandler,
  getRulesIdRouteHandler,
  getVersionRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getWellKnownJwksJsonRoute, getWellKnownJwksJsonRouteHandler)
  .openapi(getDecisionsRoute, getDecisionsRouteHandler)
  .openapi(getHealthAliveRoute, getHealthAliveRouteHandler)
  .openapi(getHealthReadyRoute, getHealthReadyRouteHandler)
  .openapi(getRulesRoute, getRulesRouteHandler)
  .openapi(getRulesIdRoute, getRulesIdRouteHandler)
  .openapi(getVersionRoute, getVersionRouteHandler)

export default app
