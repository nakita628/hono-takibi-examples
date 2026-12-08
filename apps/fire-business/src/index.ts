import { OpenAPIHono } from '@hono/zod-openapi'
import {
  postV1AppsAccesstokensRoute,
  getV1AccountsRoute,
  postV1AccountsRoute,
  getV2AccountsRoute,
  getV2AccountsIcanRoute,
  putV2AccountsIcanRoute,
  putV2AccountsIcanInternationaldetailsRoute,
  getV2ActivitiesRoute,
  getV1AccountsIcanRoute,
  getV3AccountsIcanTransactionsRoute,
  getV1CardsRoute,
  postV1CardsRoute,
  getV1MeCardsCardIdTransactionsRoute,
  postV1MeCardsCardIdBlockRoute,
  postV1MeCardsCardIdUnblockRoute,
  postV1PaymentrequestsRoute,
  getV1PaymentrequestsPaymentRequestCodeRoute,
  getV2PaymentrequestsPaymentRequestCodePaymentsRoute,
  getV2PaymentrequestsPaymentRequestCodeReportsRoute,
  getV2PaymentrequestsSentRoute,
  getV2PaymentrequestsPaymentRequestCodePublicRoute,
  getV2FxRateRoute,
  getV2LimitsRoute,
  getV2WebhooksWebhookIdEventsEventTestRoute,
  getV2WebhooksRoute,
  getV2BatchesBatchUuidNewpayeesRoute,
  getV2PaymentsPaymentUuidRoute,
  getV1AspspsRoute,
  getV1UsersRoute,
  getV1UsersUserIdRoute,
  getV1AppsRoute,
  postV1AppsRoute,
  getV1AppsApplicationIdPermissionsRoute,
  getV1AppsPermissionsRoute,
  getV1PayeesRoute,
  getV1PayeesPayeeIdRoute,
  getV1PayeesPayeeIdTransactionsRoute,
  getV1DirectdebitsRoute,
  getV1DirectdebitsDirectDebitUuidRoute,
  postV1DirectdebitsDirectDebitUuidRejectRoute,
  getV1MandatesRoute,
  getV1MandatesMandateUuidRoute,
  putV1MandatesMandateUuidRoute,
  postV1MandatesMandateUuidCancelRoute,
  postV1MandatesMandateUuidActivateRoute,
  postV1BatchesRoute,
  getV1BatchesRoute,
  postV1BatchesBatchUuidInternaltransfersRoute,
  getV1BatchesBatchUuidInternaltransfersRoute,
  postV1BatchesBatchUuidBanktransfersRoute,
  getV1BatchesBatchUuidBanktransfersRoute,
  postV2BatchesBatchUuidInternationaltransfersRoute,
  getV2BatchesBatchUuidInternationaltransfersRoute,
  deleteV1BatchesBatchUuidInternaltransfersItemUuidRoute,
  deleteV1BatchesBatchUuidBanktransfersItemUuidRoute,
  deleteV2BatchesBatchUuidInternationaltransfersItemUuidRoute,
  deleteV1BatchesBatchUuidRoute,
  getV1BatchesBatchUuidRoute,
  putV1BatchesBatchUuidRoute,
  getV1BatchesBatchUuidApprovalsRoute,
  getV2UsersUserIdAddressRoute,
  getV2ServicesRoute,
  putV2PaymentrequestsPaymentRequestCodeStatusRoute,
} from './routes'
import {
  postV1AppsAccesstokensRouteHandler,
  getV1AccountsRouteHandler,
  postV1AccountsRouteHandler,
  getV2AccountsRouteHandler,
  getV2AccountsIcanRouteHandler,
  putV2AccountsIcanRouteHandler,
  putV2AccountsIcanInternationaldetailsRouteHandler,
  getV2ActivitiesRouteHandler,
  getV1AccountsIcanRouteHandler,
  getV3AccountsIcanTransactionsRouteHandler,
  getV1CardsRouteHandler,
  postV1CardsRouteHandler,
  getV1MeCardsCardIdTransactionsRouteHandler,
  postV1MeCardsCardIdBlockRouteHandler,
  postV1MeCardsCardIdUnblockRouteHandler,
  postV1PaymentrequestsRouteHandler,
  getV1PaymentrequestsPaymentRequestCodeRouteHandler,
  getV2PaymentrequestsPaymentRequestCodePaymentsRouteHandler,
  getV2PaymentrequestsPaymentRequestCodeReportsRouteHandler,
  getV2PaymentrequestsSentRouteHandler,
  getV2PaymentrequestsPaymentRequestCodePublicRouteHandler,
  getV2FxRateRouteHandler,
  getV2LimitsRouteHandler,
  getV2WebhooksWebhookIdEventsEventTestRouteHandler,
  getV2WebhooksRouteHandler,
  getV2BatchesBatchUuidNewpayeesRouteHandler,
  getV2PaymentsPaymentUuidRouteHandler,
  getV1AspspsRouteHandler,
  getV1UsersRouteHandler,
  getV1UsersUserIdRouteHandler,
  getV1AppsRouteHandler,
  postV1AppsRouteHandler,
  getV1AppsApplicationIdPermissionsRouteHandler,
  getV1AppsPermissionsRouteHandler,
  getV1PayeesRouteHandler,
  getV1PayeesPayeeIdRouteHandler,
  getV1PayeesPayeeIdTransactionsRouteHandler,
  getV1DirectdebitsRouteHandler,
  getV1DirectdebitsDirectDebitUuidRouteHandler,
  postV1DirectdebitsDirectDebitUuidRejectRouteHandler,
  getV1MandatesRouteHandler,
  getV1MandatesMandateUuidRouteHandler,
  putV1MandatesMandateUuidRouteHandler,
  postV1MandatesMandateUuidCancelRouteHandler,
  postV1MandatesMandateUuidActivateRouteHandler,
  postV1BatchesRouteHandler,
  getV1BatchesRouteHandler,
  postV1BatchesBatchUuidInternaltransfersRouteHandler,
  getV1BatchesBatchUuidInternaltransfersRouteHandler,
  postV1BatchesBatchUuidBanktransfersRouteHandler,
  getV1BatchesBatchUuidBanktransfersRouteHandler,
  postV2BatchesBatchUuidInternationaltransfersRouteHandler,
  getV2BatchesBatchUuidInternationaltransfersRouteHandler,
  deleteV1BatchesBatchUuidInternaltransfersItemUuidRouteHandler,
  deleteV1BatchesBatchUuidBanktransfersItemUuidRouteHandler,
  deleteV2BatchesBatchUuidInternationaltransfersItemUuidRouteHandler,
  deleteV1BatchesBatchUuidRouteHandler,
  getV1BatchesBatchUuidRouteHandler,
  putV1BatchesBatchUuidRouteHandler,
  getV1BatchesBatchUuidApprovalsRouteHandler,
  getV2UsersUserIdAddressRouteHandler,
  getV2ServicesRouteHandler,
  putV2PaymentrequestsPaymentRequestCodeStatusRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(postV1AppsAccesstokensRoute, postV1AppsAccesstokensRouteHandler)
  .openapi(getV1AccountsRoute, getV1AccountsRouteHandler)
  .openapi(postV1AccountsRoute, postV1AccountsRouteHandler)
  .openapi(getV2AccountsRoute, getV2AccountsRouteHandler)
  .openapi(getV2AccountsIcanRoute, getV2AccountsIcanRouteHandler)
  .openapi(putV2AccountsIcanRoute, putV2AccountsIcanRouteHandler)
  .openapi(
    putV2AccountsIcanInternationaldetailsRoute,
    putV2AccountsIcanInternationaldetailsRouteHandler,
  )
  .openapi(getV2ActivitiesRoute, getV2ActivitiesRouteHandler)
  .openapi(getV1AccountsIcanRoute, getV1AccountsIcanRouteHandler)
  .openapi(getV3AccountsIcanTransactionsRoute, getV3AccountsIcanTransactionsRouteHandler)
  .openapi(getV1CardsRoute, getV1CardsRouteHandler)
  .openapi(postV1CardsRoute, postV1CardsRouteHandler)
  .openapi(getV1MeCardsCardIdTransactionsRoute, getV1MeCardsCardIdTransactionsRouteHandler)
  .openapi(postV1MeCardsCardIdBlockRoute, postV1MeCardsCardIdBlockRouteHandler)
  .openapi(postV1MeCardsCardIdUnblockRoute, postV1MeCardsCardIdUnblockRouteHandler)
  .openapi(postV1PaymentrequestsRoute, postV1PaymentrequestsRouteHandler)
  .openapi(
    getV1PaymentrequestsPaymentRequestCodeRoute,
    getV1PaymentrequestsPaymentRequestCodeRouteHandler,
  )
  .openapi(
    getV2PaymentrequestsPaymentRequestCodePaymentsRoute,
    getV2PaymentrequestsPaymentRequestCodePaymentsRouteHandler,
  )
  .openapi(
    getV2PaymentrequestsPaymentRequestCodeReportsRoute,
    getV2PaymentrequestsPaymentRequestCodeReportsRouteHandler,
  )
  .openapi(getV2PaymentrequestsSentRoute, getV2PaymentrequestsSentRouteHandler)
  .openapi(
    getV2PaymentrequestsPaymentRequestCodePublicRoute,
    getV2PaymentrequestsPaymentRequestCodePublicRouteHandler,
  )
  .openapi(getV2FxRateRoute, getV2FxRateRouteHandler)
  .openapi(getV2LimitsRoute, getV2LimitsRouteHandler)
  .openapi(
    getV2WebhooksWebhookIdEventsEventTestRoute,
    getV2WebhooksWebhookIdEventsEventTestRouteHandler,
  )
  .openapi(getV2WebhooksRoute, getV2WebhooksRouteHandler)
  .openapi(getV2BatchesBatchUuidNewpayeesRoute, getV2BatchesBatchUuidNewpayeesRouteHandler)
  .openapi(getV2PaymentsPaymentUuidRoute, getV2PaymentsPaymentUuidRouteHandler)
  .openapi(getV1AspspsRoute, getV1AspspsRouteHandler)
  .openapi(getV1UsersRoute, getV1UsersRouteHandler)
  .openapi(getV1UsersUserIdRoute, getV1UsersUserIdRouteHandler)
  .openapi(getV1AppsRoute, getV1AppsRouteHandler)
  .openapi(postV1AppsRoute, postV1AppsRouteHandler)
  .openapi(getV1AppsApplicationIdPermissionsRoute, getV1AppsApplicationIdPermissionsRouteHandler)
  .openapi(getV1AppsPermissionsRoute, getV1AppsPermissionsRouteHandler)
  .openapi(getV1PayeesRoute, getV1PayeesRouteHandler)
  .openapi(getV1PayeesPayeeIdRoute, getV1PayeesPayeeIdRouteHandler)
  .openapi(getV1PayeesPayeeIdTransactionsRoute, getV1PayeesPayeeIdTransactionsRouteHandler)
  .openapi(getV1DirectdebitsRoute, getV1DirectdebitsRouteHandler)
  .openapi(getV1DirectdebitsDirectDebitUuidRoute, getV1DirectdebitsDirectDebitUuidRouteHandler)
  .openapi(
    postV1DirectdebitsDirectDebitUuidRejectRoute,
    postV1DirectdebitsDirectDebitUuidRejectRouteHandler,
  )
  .openapi(getV1MandatesRoute, getV1MandatesRouteHandler)
  .openapi(getV1MandatesMandateUuidRoute, getV1MandatesMandateUuidRouteHandler)
  .openapi(putV1MandatesMandateUuidRoute, putV1MandatesMandateUuidRouteHandler)
  .openapi(postV1MandatesMandateUuidCancelRoute, postV1MandatesMandateUuidCancelRouteHandler)
  .openapi(postV1MandatesMandateUuidActivateRoute, postV1MandatesMandateUuidActivateRouteHandler)
  .openapi(postV1BatchesRoute, postV1BatchesRouteHandler)
  .openapi(getV1BatchesRoute, getV1BatchesRouteHandler)
  .openapi(
    postV1BatchesBatchUuidInternaltransfersRoute,
    postV1BatchesBatchUuidInternaltransfersRouteHandler,
  )
  .openapi(
    getV1BatchesBatchUuidInternaltransfersRoute,
    getV1BatchesBatchUuidInternaltransfersRouteHandler,
  )
  .openapi(
    postV1BatchesBatchUuidBanktransfersRoute,
    postV1BatchesBatchUuidBanktransfersRouteHandler,
  )
  .openapi(getV1BatchesBatchUuidBanktransfersRoute, getV1BatchesBatchUuidBanktransfersRouteHandler)
  .openapi(
    postV2BatchesBatchUuidInternationaltransfersRoute,
    postV2BatchesBatchUuidInternationaltransfersRouteHandler,
  )
  .openapi(
    getV2BatchesBatchUuidInternationaltransfersRoute,
    getV2BatchesBatchUuidInternationaltransfersRouteHandler,
  )
  .openapi(
    deleteV1BatchesBatchUuidInternaltransfersItemUuidRoute,
    deleteV1BatchesBatchUuidInternaltransfersItemUuidRouteHandler,
  )
  .openapi(
    deleteV1BatchesBatchUuidBanktransfersItemUuidRoute,
    deleteV1BatchesBatchUuidBanktransfersItemUuidRouteHandler,
  )
  .openapi(
    deleteV2BatchesBatchUuidInternationaltransfersItemUuidRoute,
    deleteV2BatchesBatchUuidInternationaltransfersItemUuidRouteHandler,
  )
  .openapi(deleteV1BatchesBatchUuidRoute, deleteV1BatchesBatchUuidRouteHandler)
  .openapi(getV1BatchesBatchUuidRoute, getV1BatchesBatchUuidRouteHandler)
  .openapi(putV1BatchesBatchUuidRoute, putV1BatchesBatchUuidRouteHandler)
  .openapi(getV1BatchesBatchUuidApprovalsRoute, getV1BatchesBatchUuidApprovalsRouteHandler)
  .openapi(getV2UsersUserIdAddressRoute, getV2UsersUserIdAddressRouteHandler)
  .openapi(getV2ServicesRoute, getV2ServicesRouteHandler)
  .openapi(
    putV2PaymentrequestsPaymentRequestCodeStatusRoute,
    putV2PaymentrequestsPaymentRequestCodeStatusRouteHandler,
  )

export default app
