import { OpenAPIHono } from '@hono/zod-openapi'
import {
  postV1SystemoneRoute,
  postApiGenerateRoute,
  postApiChatRoute,
  postApiEmbedRoute,
  getApiTagsRoute,
  getApiPsRoute,
  postApiShowRoute,
  postApiCreateRoute,
  headApiBlobsDigestRoute,
  postApiBlobsDigestRoute,
  postApiCopyRoute,
  postApiPullRoute,
  postApiPushRoute,
  deleteApiDeleteRoute,
  getApiVersionRoute,
  getApiUsageRoute,
  getApiBalanceRoute,
} from './routes'
import {
  postV1SystemoneRouteHandler,
  postApiGenerateRouteHandler,
  postApiChatRouteHandler,
  postApiEmbedRouteHandler,
  getApiTagsRouteHandler,
  getApiPsRouteHandler,
  postApiShowRouteHandler,
  postApiCreateRouteHandler,
  headApiBlobsDigestRouteHandler,
  postApiBlobsDigestRouteHandler,
  postApiCopyRouteHandler,
  postApiPullRouteHandler,
  postApiPushRouteHandler,
  deleteApiDeleteRouteHandler,
  getApiVersionRouteHandler,
  getApiUsageRouteHandler,
  getApiBalanceRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(postV1SystemoneRoute, postV1SystemoneRouteHandler)
  .openapi(postApiGenerateRoute, postApiGenerateRouteHandler)
  .openapi(postApiChatRoute, postApiChatRouteHandler)
  .openapi(postApiEmbedRoute, postApiEmbedRouteHandler)
  .openapi(getApiTagsRoute, getApiTagsRouteHandler)
  .openapi(getApiPsRoute, getApiPsRouteHandler)
  .openapi(postApiShowRoute, postApiShowRouteHandler)
  .openapi(postApiCreateRoute, postApiCreateRouteHandler)
  .openapi(headApiBlobsDigestRoute, headApiBlobsDigestRouteHandler)
  .openapi(postApiBlobsDigestRoute, postApiBlobsDigestRouteHandler)
  .openapi(postApiCopyRoute, postApiCopyRouteHandler)
  .openapi(postApiPullRoute, postApiPullRouteHandler)
  .openapi(postApiPushRoute, postApiPushRouteHandler)
  .openapi(deleteApiDeleteRoute, deleteApiDeleteRouteHandler)
  .openapi(getApiVersionRoute, getApiVersionRouteHandler)
  .openapi(getApiUsageRoute, getApiUsageRouteHandler)
  .openapi(getApiBalanceRoute, getApiBalanceRouteHandler)

export default app
