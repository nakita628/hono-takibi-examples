import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getCommercePaymentLinks202609PaymentLinksRoute,
  postCommercePaymentLinks202609PaymentLinksRoute,
  getCommercePaymentLinks202609PaymentLinksPaymentLinkIdRoute,
  deleteCommercePaymentLinks202609PaymentLinksPaymentLinkIdRoute,
  patchCommercePaymentLinks202609PaymentLinksPaymentLinkIdRoute,
} from './routes'
import {
  getCommercePaymentLinks202609PaymentLinksRouteHandler,
  postCommercePaymentLinks202609PaymentLinksRouteHandler,
  getCommercePaymentLinks202609PaymentLinksPaymentLinkIdRouteHandler,
  deleteCommercePaymentLinks202609PaymentLinksPaymentLinkIdRouteHandler,
  patchCommercePaymentLinks202609PaymentLinksPaymentLinkIdRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(
    getCommercePaymentLinks202609PaymentLinksRoute,
    getCommercePaymentLinks202609PaymentLinksRouteHandler,
  )
  .openapi(
    postCommercePaymentLinks202609PaymentLinksRoute,
    postCommercePaymentLinks202609PaymentLinksRouteHandler,
  )
  .openapi(
    getCommercePaymentLinks202609PaymentLinksPaymentLinkIdRoute,
    getCommercePaymentLinks202609PaymentLinksPaymentLinkIdRouteHandler,
  )
  .openapi(
    deleteCommercePaymentLinks202609PaymentLinksPaymentLinkIdRoute,
    deleteCommercePaymentLinks202609PaymentLinksPaymentLinkIdRouteHandler,
  )
  .openapi(
    patchCommercePaymentLinks202609PaymentLinksPaymentLinkIdRoute,
    patchCommercePaymentLinks202609PaymentLinksPaymentLinkIdRouteHandler,
  )

export default app
