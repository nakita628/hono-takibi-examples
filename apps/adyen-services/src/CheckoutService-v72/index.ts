import { OpenAPIHono } from '@hono/zod-openapi'
import {
  postApplePaySessionsRoute,
  postCancelsRoute,
  postCardDetailsRoute,
  postDonationCampaignsRoute,
  postDonationsRoute,
  postForwardRoute,
  postOrdersRoute,
  postOrdersCancelRoute,
  postOriginKeysRoute,
  postPaymentLinksRoute,
  getPaymentLinksLinkIdRoute,
  patchPaymentLinksLinkIdRoute,
  postPaymentMethodsRoute,
  postPaymentMethodsBalanceRoute,
  postPaymentsRoute,
  postPaymentsDetailsRoute,
  postPaymentsPaymentPspReferenceAmountUpdatesRoute,
  postPaymentsPaymentPspReferenceCancelsRoute,
  postPaymentsPaymentPspReferenceCapturesRoute,
  postPaymentsPaymentPspReferenceRefundsRoute,
  postPaymentsPaymentPspReferenceReversalsRoute,
  postPaypalUpdateOrderRoute,
  postSessionsRoute,
  getSessionsSessionIdRoute,
  patchSessionsSessionIdRoute,
  getStoredPaymentMethodsRoute,
  postStoredPaymentMethodsRoute,
  deleteStoredPaymentMethodsStoredPaymentMethodIdRoute,
  postCalculateTaxRoute,
  postValidateShopperIdRoute,
  postVerifyShopperTaxIdentificationRoute,
} from './routes'
import {
  postApplePaySessionsRouteHandler,
  postCancelsRouteHandler,
  postCardDetailsRouteHandler,
  postDonationCampaignsRouteHandler,
  postDonationsRouteHandler,
  postForwardRouteHandler,
  postOrdersRouteHandler,
  postOrdersCancelRouteHandler,
  postOriginKeysRouteHandler,
  postPaymentLinksRouteHandler,
  getPaymentLinksLinkIdRouteHandler,
  patchPaymentLinksLinkIdRouteHandler,
  postPaymentMethodsRouteHandler,
  postPaymentMethodsBalanceRouteHandler,
  postPaymentsRouteHandler,
  postPaymentsDetailsRouteHandler,
  postPaymentsPaymentPspReferenceAmountUpdatesRouteHandler,
  postPaymentsPaymentPspReferenceCancelsRouteHandler,
  postPaymentsPaymentPspReferenceCapturesRouteHandler,
  postPaymentsPaymentPspReferenceRefundsRouteHandler,
  postPaymentsPaymentPspReferenceReversalsRouteHandler,
  postPaypalUpdateOrderRouteHandler,
  postSessionsRouteHandler,
  getSessionsSessionIdRouteHandler,
  patchSessionsSessionIdRouteHandler,
  getStoredPaymentMethodsRouteHandler,
  postStoredPaymentMethodsRouteHandler,
  deleteStoredPaymentMethodsStoredPaymentMethodIdRouteHandler,
  postCalculateTaxRouteHandler,
  postValidateShopperIdRouteHandler,
  postVerifyShopperTaxIdentificationRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(postApplePaySessionsRoute, postApplePaySessionsRouteHandler)
  .openapi(postCancelsRoute, postCancelsRouteHandler)
  .openapi(postCardDetailsRoute, postCardDetailsRouteHandler)
  .openapi(postDonationCampaignsRoute, postDonationCampaignsRouteHandler)
  .openapi(postDonationsRoute, postDonationsRouteHandler)
  .openapi(postForwardRoute, postForwardRouteHandler)
  .openapi(postOrdersRoute, postOrdersRouteHandler)
  .openapi(postOrdersCancelRoute, postOrdersCancelRouteHandler)
  .openapi(postOriginKeysRoute, postOriginKeysRouteHandler)
  .openapi(postPaymentLinksRoute, postPaymentLinksRouteHandler)
  .openapi(getPaymentLinksLinkIdRoute, getPaymentLinksLinkIdRouteHandler)
  .openapi(patchPaymentLinksLinkIdRoute, patchPaymentLinksLinkIdRouteHandler)
  .openapi(postPaymentMethodsRoute, postPaymentMethodsRouteHandler)
  .openapi(postPaymentMethodsBalanceRoute, postPaymentMethodsBalanceRouteHandler)
  .openapi(postPaymentsRoute, postPaymentsRouteHandler)
  .openapi(postPaymentsDetailsRoute, postPaymentsDetailsRouteHandler)
  .openapi(
    postPaymentsPaymentPspReferenceAmountUpdatesRoute,
    postPaymentsPaymentPspReferenceAmountUpdatesRouteHandler,
  )
  .openapi(
    postPaymentsPaymentPspReferenceCancelsRoute,
    postPaymentsPaymentPspReferenceCancelsRouteHandler,
  )
  .openapi(
    postPaymentsPaymentPspReferenceCapturesRoute,
    postPaymentsPaymentPspReferenceCapturesRouteHandler,
  )
  .openapi(
    postPaymentsPaymentPspReferenceRefundsRoute,
    postPaymentsPaymentPspReferenceRefundsRouteHandler,
  )
  .openapi(
    postPaymentsPaymentPspReferenceReversalsRoute,
    postPaymentsPaymentPspReferenceReversalsRouteHandler,
  )
  .openapi(postPaypalUpdateOrderRoute, postPaypalUpdateOrderRouteHandler)
  .openapi(postSessionsRoute, postSessionsRouteHandler)
  .openapi(getSessionsSessionIdRoute, getSessionsSessionIdRouteHandler)
  .openapi(patchSessionsSessionIdRoute, patchSessionsSessionIdRouteHandler)
  .openapi(getStoredPaymentMethodsRoute, getStoredPaymentMethodsRouteHandler)
  .openapi(postStoredPaymentMethodsRoute, postStoredPaymentMethodsRouteHandler)
  .openapi(
    deleteStoredPaymentMethodsStoredPaymentMethodIdRoute,
    deleteStoredPaymentMethodsStoredPaymentMethodIdRouteHandler,
  )
  .openapi(postCalculateTaxRoute, postCalculateTaxRouteHandler)
  .openapi(postValidateShopperIdRoute, postValidateShopperIdRouteHandler)
  .openapi(postVerifyShopperTaxIdentificationRoute, postVerifyShopperTaxIdentificationRouteHandler)

export default app
