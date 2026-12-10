import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getGrantsRoute,
  postGrantsRoute,
  getGrantsIdRoute,
  getTransactionsRoute,
  getTransactionsIdRoute,
  getTransfersRoute,
  postTransfersRoute,
  postTransfersApproveRoute,
  postTransfersCancelRoute,
  getTransfersIdRoute,
  postTransfersTransferIdReturnsRoute,
  postCashoutsRoute,
} from './routes'
import {
  getGrantsRouteHandler,
  postGrantsRouteHandler,
  getGrantsIdRouteHandler,
  getTransactionsRouteHandler,
  getTransactionsIdRouteHandler,
  getTransfersRouteHandler,
  postTransfersRouteHandler,
  postTransfersApproveRouteHandler,
  postTransfersCancelRouteHandler,
  getTransfersIdRouteHandler,
  postTransfersTransferIdReturnsRouteHandler,
  postCashoutsRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getGrantsRoute, getGrantsRouteHandler)
  .openapi(postGrantsRoute, postGrantsRouteHandler)
  .openapi(getGrantsIdRoute, getGrantsIdRouteHandler)
  .openapi(getTransactionsRoute, getTransactionsRouteHandler)
  .openapi(getTransactionsIdRoute, getTransactionsIdRouteHandler)
  .openapi(getTransfersRoute, getTransfersRouteHandler)
  .openapi(postTransfersRoute, postTransfersRouteHandler)
  .openapi(postTransfersApproveRoute, postTransfersApproveRouteHandler)
  .openapi(postTransfersCancelRoute, postTransfersCancelRouteHandler)
  .openapi(getTransfersIdRoute, getTransfersIdRouteHandler)
  .openapi(postTransfersTransferIdReturnsRoute, postTransfersTransferIdReturnsRouteHandler)
  .openapi(postCashoutsRoute, postCashoutsRouteHandler)

export default app
