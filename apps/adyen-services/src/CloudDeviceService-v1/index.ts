import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getMerchantsMerchantAccountConnectedDevicesRoute,
  postMerchantsMerchantAccountDevicesDeviceIdAsyncRoute,
  getMerchantsMerchantAccountDevicesDeviceIdStatusRoute,
  postMerchantsMerchantAccountDevicesDeviceIdSyncRoute,
} from './routes'
import {
  getMerchantsMerchantAccountConnectedDevicesRouteHandler,
  postMerchantsMerchantAccountDevicesDeviceIdAsyncRouteHandler,
  getMerchantsMerchantAccountDevicesDeviceIdStatusRouteHandler,
  postMerchantsMerchantAccountDevicesDeviceIdSyncRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(
    getMerchantsMerchantAccountConnectedDevicesRoute,
    getMerchantsMerchantAccountConnectedDevicesRouteHandler,
  )
  .openapi(
    postMerchantsMerchantAccountDevicesDeviceIdAsyncRoute,
    postMerchantsMerchantAccountDevicesDeviceIdAsyncRouteHandler,
  )
  .openapi(
    getMerchantsMerchantAccountDevicesDeviceIdStatusRoute,
    getMerchantsMerchantAccountDevicesDeviceIdStatusRouteHandler,
  )
  .openapi(
    postMerchantsMerchantAccountDevicesDeviceIdSyncRoute,
    postMerchantsMerchantAccountDevicesDeviceIdSyncRouteHandler,
  )

export default app
