import { OpenAPIHono } from '@hono/zod-openapi'
import {
  postDomesticVrpConsentsRoute,
  getDomesticVrpConsentsConsentIdRoute,
  deleteDomesticVrpConsentsConsentIdRoute,
  putDomesticVrpConsentsConsentIdRoute,
  patchDomesticVrpConsentsConsentIdRoute,
  postDomesticVrpConsentsConsentIdFundsConfirmationRoute,
  postDomesticVrpsRoute,
  getDomesticVrpsDomesticVRPIdRoute,
  getDomesticVrpsDomesticVRPIdPaymentDetailsRoute,
} from './routes'
import {
  postDomesticVrpConsentsRouteHandler,
  getDomesticVrpConsentsConsentIdRouteHandler,
  deleteDomesticVrpConsentsConsentIdRouteHandler,
  putDomesticVrpConsentsConsentIdRouteHandler,
  patchDomesticVrpConsentsConsentIdRouteHandler,
  postDomesticVrpConsentsConsentIdFundsConfirmationRouteHandler,
  postDomesticVrpsRouteHandler,
  getDomesticVrpsDomesticVRPIdRouteHandler,
  getDomesticVrpsDomesticVRPIdPaymentDetailsRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(postDomesticVrpConsentsRoute, postDomesticVrpConsentsRouteHandler)
  .openapi(getDomesticVrpConsentsConsentIdRoute, getDomesticVrpConsentsConsentIdRouteHandler)
  .openapi(deleteDomesticVrpConsentsConsentIdRoute, deleteDomesticVrpConsentsConsentIdRouteHandler)
  .openapi(putDomesticVrpConsentsConsentIdRoute, putDomesticVrpConsentsConsentIdRouteHandler)
  .openapi(patchDomesticVrpConsentsConsentIdRoute, patchDomesticVrpConsentsConsentIdRouteHandler)
  .openapi(
    postDomesticVrpConsentsConsentIdFundsConfirmationRoute,
    postDomesticVrpConsentsConsentIdFundsConfirmationRouteHandler,
  )
  .openapi(postDomesticVrpsRoute, postDomesticVrpsRouteHandler)
  .openapi(getDomesticVrpsDomesticVRPIdRoute, getDomesticVrpsDomesticVRPIdRouteHandler)
  .openapi(
    getDomesticVrpsDomesticVRPIdPaymentDetailsRoute,
    getDomesticVrpsDomesticVRPIdPaymentDetailsRouteHandler,
  )

export default app
