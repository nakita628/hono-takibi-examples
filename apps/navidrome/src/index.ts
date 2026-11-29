import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getServerRoute,
  getCapabilitiesRoute,
  getOpenapiJsonRoute,
  getAuthGrantsRoute,
  getOpenapiYamlRoute,
  deleteAuthGrantsIdRoute,
  postAuthLogoutRoute,
  postAuthLoginRoute,
  postAuthSetupRoute,
  postAuthPasswordRoute,
} from './routes'
import {
  getServerRouteHandler,
  getCapabilitiesRouteHandler,
  getOpenapiJsonRouteHandler,
  getAuthGrantsRouteHandler,
  getOpenapiYamlRouteHandler,
  deleteAuthGrantsIdRouteHandler,
  postAuthLogoutRouteHandler,
  postAuthLoginRouteHandler,
  postAuthSetupRouteHandler,
  postAuthPasswordRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getServerRoute, getServerRouteHandler)
  .openapi(getCapabilitiesRoute, getCapabilitiesRouteHandler)
  .openapi(getOpenapiJsonRoute, getOpenapiJsonRouteHandler)
  .openapi(getAuthGrantsRoute, getAuthGrantsRouteHandler)
  .openapi(getOpenapiYamlRoute, getOpenapiYamlRouteHandler)
  .openapi(deleteAuthGrantsIdRoute, deleteAuthGrantsIdRouteHandler)
  .openapi(postAuthLogoutRoute, postAuthLogoutRouteHandler)
  .openapi(postAuthLoginRoute, postAuthLoginRouteHandler)
  .openapi(postAuthSetupRoute, postAuthSetupRouteHandler)
  .openapi(postAuthPasswordRoute, postAuthPasswordRouteHandler)

export default app
