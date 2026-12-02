import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getV2HealthLiveRoute,
  getV2HealthReadyRoute,
  getV2ModelsMODELNAMEVersionsMODELVERSIONReadyRoute,
  getV2IndexRoute,
  getV2ModelsMODELNAMEVersionsMODELVERSIONRoute,
  postV2ModelsMODELNAMEVersionsMODELVERSIONInferRoute,
} from './routes'
import {
  getV2HealthLiveRouteHandler,
  getV2HealthReadyRouteHandler,
  getV2ModelsMODELNAMEVersionsMODELVERSIONReadyRouteHandler,
  getV2IndexRouteHandler,
  getV2ModelsMODELNAMEVersionsMODELVERSIONRouteHandler,
  postV2ModelsMODELNAMEVersionsMODELVERSIONInferRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getV2HealthLiveRoute, getV2HealthLiveRouteHandler)
  .openapi(getV2HealthReadyRoute, getV2HealthReadyRouteHandler)
  .openapi(
    getV2ModelsMODELNAMEVersionsMODELVERSIONReadyRoute,
    getV2ModelsMODELNAMEVersionsMODELVERSIONReadyRouteHandler,
  )
  .openapi(getV2IndexRoute, getV2IndexRouteHandler)
  .openapi(
    getV2ModelsMODELNAMEVersionsMODELVERSIONRoute,
    getV2ModelsMODELNAMEVersionsMODELVERSIONRouteHandler,
  )
  .openapi(
    postV2ModelsMODELNAMEVersionsMODELVERSIONInferRoute,
    postV2ModelsMODELNAMEVersionsMODELVERSIONInferRouteHandler,
  )

export default app
