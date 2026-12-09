import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getMbusApiRoute,
  getMbusHatRoute,
  postMbusHatOnRoute,
  postMbusHatOffRoute,
  postMbusScanDeviceBaudrateRoute,
  postMbusGetDeviceBaudrateAddressRoute,
  postMbusGetMultiDeviceBaudrateAddressMaxframesRoute,
} from './routes'
import {
  getMbusApiRouteHandler,
  getMbusHatRouteHandler,
  postMbusHatOnRouteHandler,
  postMbusHatOffRouteHandler,
  postMbusScanDeviceBaudrateRouteHandler,
  postMbusGetDeviceBaudrateAddressRouteHandler,
  postMbusGetMultiDeviceBaudrateAddressMaxframesRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getMbusApiRoute, getMbusApiRouteHandler)
  .openapi(getMbusHatRoute, getMbusHatRouteHandler)
  .openapi(postMbusHatOnRoute, postMbusHatOnRouteHandler)
  .openapi(postMbusHatOffRoute, postMbusHatOffRouteHandler)
  .openapi(postMbusScanDeviceBaudrateRoute, postMbusScanDeviceBaudrateRouteHandler)
  .openapi(postMbusGetDeviceBaudrateAddressRoute, postMbusGetDeviceBaudrateAddressRouteHandler)
  .openapi(
    postMbusGetMultiDeviceBaudrateAddressMaxframesRoute,
    postMbusGetMultiDeviceBaudrateAddressMaxframesRouteHandler,
  )

export default app
