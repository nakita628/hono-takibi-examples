import { OpenAPIHono } from '@hono/zod-openapi'
import {
  postAccountHoldersRoute,
  getAccountHoldersIdRoute,
  patchAccountHoldersIdRoute,
  getAccountHoldersIdBalanceAccountsRoute,
  getAccountHoldersIdTaxFormsRoute,
  getAccountHoldersIdTransactionRulesRoute,
  postBalanceAccountsRoute,
  getBalanceAccountsBalanceAccountIdSweepsRoute,
  postBalanceAccountsBalanceAccountIdSweepsRoute,
  getBalanceAccountsBalanceAccountIdSweepsSweepIdRoute,
  deleteBalanceAccountsBalanceAccountIdSweepsSweepIdRoute,
  patchBalanceAccountsBalanceAccountIdSweepsSweepIdRoute,
  getBalanceAccountsIdRoute,
  patchBalanceAccountsIdRoute,
  getBalanceAccountsIdPaymentInstrumentsRoute,
  getBalanceAccountsIdTransactionRulesRoute,
  getBalancePlatformsIdRoute,
  getBalancePlatformsIdAccountHoldersRoute,
  getBalancePlatformsIdTransactionRulesRoute,
  getCardordersRoute,
  getCardordersIdItemsRoute,
  getGrantAccountsIdRoute,
  getGrantOffersRoute,
  getGrantOffersGrantOfferIdRoute,
  getNetworkTokensNetworkTokenIdRoute,
  patchNetworkTokensNetworkTokenIdRoute,
  postPaymentInstrumentGroupsRoute,
  getPaymentInstrumentGroupsIdRoute,
  getPaymentInstrumentGroupsIdTransactionRulesRoute,
  postPaymentInstrumentsRoute,
  postPaymentInstrumentsRevealRoute,
  getPaymentInstrumentsIdRoute,
  patchPaymentInstrumentsIdRoute,
  getPaymentInstrumentsIdNetworkTokenActivationDataRoute,
  postPaymentInstrumentsIdNetworkTokenActivationDataRoute,
  getPaymentInstrumentsIdNetworkTokensRoute,
  getPaymentInstrumentsIdRevealRoute,
  getPaymentInstrumentsIdTransactionRulesRoute,
  postPinsChangeRoute,
  postPinsRevealRoute,
  getPublicKeyRoute,
  getRegisteredDevicesRoute,
  postRegisteredDevicesRoute,
  postRegisteredDevicesDeviceIdAssociationsRoute,
  patchRegisteredDevicesDeviceIdAssociationsRoute,
  deleteRegisteredDevicesIdRoute,
  patchRegisteredDevicesIdRoute,
  postTransactionRulesRoute,
  getTransactionRulesTransactionRuleIdRoute,
  deleteTransactionRulesTransactionRuleIdRoute,
  patchTransactionRulesTransactionRuleIdRoute,
  postTransferRoutesCalculateRoute,
  postValidateBankAccountIdentificationRoute,
  getAccountHoldersIdTaxFormSummaryRoute,
  getBalanceAccountsBalanceAccountIdPayoutSchedulesRoute,
  postBalanceAccountsBalanceAccountIdPayoutSchedulesRoute,
  getBalanceAccountsBalanceAccountIdPayoutSchedulesIdRoute,
  deleteBalanceAccountsBalanceAccountIdPayoutSchedulesIdRoute,
  patchBalanceAccountsBalanceAccountIdPayoutSchedulesIdRoute,
  getBalanceAccountsBalanceAccountIdPayoutSchedulesIdExecutionsRoute,
  getBalanceAccountsBalanceAccountIdRecurringTopUpsRoute,
  postBalanceAccountsBalanceAccountIdRecurringTopUpsRoute,
  deleteBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpIdRoute,
  patchBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpIdRoute,
  getBalanceAccountsBalanceAccountIdSweepsSweepIdExecutionsRoute,
  getBalanceAccountsIdTransferLimitsRoute,
  postBalanceAccountsIdTransferLimitsRoute,
  postBalanceAccountsIdTransferLimitsApproveRoute,
  getBalanceAccountsIdTransferLimitsCurrentRoute,
  getBalanceAccountsIdTransferLimitsTransferLimitIdRoute,
  deleteBalanceAccountsIdTransferLimitsTransferLimitIdRoute,
  getBalancePlatformsBalancePlatformIdPayoutSchedulesRoute,
  getBalancePlatformsBalancePlatformIdPayoutSchedulesIdRoute,
  getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsRoute,
  postBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsRoute,
  getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdRoute,
  deleteBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdRoute,
  patchBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdRoute,
  getBalancePlatformsIdTransferLimitsRoute,
  postBalancePlatformsIdTransferLimitsRoute,
  getBalancePlatformsIdTransferLimitsTransferLimitIdRoute,
  deleteBalancePlatformsIdTransferLimitsTransferLimitIdRoute,
  getMandatesRoute,
  getMandatesMandateIdRoute,
  patchMandatesMandateIdRoute,
  postMandatesMandateIdCancelRoute,
  getPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersRoute,
  postPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersRoute,
  deletePaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersRoute,
  patchPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersRoute,
  getScaAssociationsRoute,
  deleteScaAssociationsRoute,
  patchScaAssociationsRoute,
  postScaDevicesRoute,
  deleteScaDevicesDeviceIdRoute,
  patchScaDevicesDeviceIdRoute,
  postScaDevicesDeviceIdScaAssociationsRoute,
} from './routes'
import {
  postAccountHoldersRouteHandler,
  getAccountHoldersIdRouteHandler,
  patchAccountHoldersIdRouteHandler,
  getAccountHoldersIdBalanceAccountsRouteHandler,
  getAccountHoldersIdTaxFormsRouteHandler,
  getAccountHoldersIdTransactionRulesRouteHandler,
  postBalanceAccountsRouteHandler,
  getBalanceAccountsBalanceAccountIdSweepsRouteHandler,
  postBalanceAccountsBalanceAccountIdSweepsRouteHandler,
  getBalanceAccountsBalanceAccountIdSweepsSweepIdRouteHandler,
  deleteBalanceAccountsBalanceAccountIdSweepsSweepIdRouteHandler,
  patchBalanceAccountsBalanceAccountIdSweepsSweepIdRouteHandler,
  getBalanceAccountsIdRouteHandler,
  patchBalanceAccountsIdRouteHandler,
  getBalanceAccountsIdPaymentInstrumentsRouteHandler,
  getBalanceAccountsIdTransactionRulesRouteHandler,
  getBalancePlatformsIdRouteHandler,
  getBalancePlatformsIdAccountHoldersRouteHandler,
  getBalancePlatformsIdTransactionRulesRouteHandler,
  getCardordersRouteHandler,
  getCardordersIdItemsRouteHandler,
  getGrantAccountsIdRouteHandler,
  getGrantOffersRouteHandler,
  getGrantOffersGrantOfferIdRouteHandler,
  getNetworkTokensNetworkTokenIdRouteHandler,
  patchNetworkTokensNetworkTokenIdRouteHandler,
  postPaymentInstrumentGroupsRouteHandler,
  getPaymentInstrumentGroupsIdRouteHandler,
  getPaymentInstrumentGroupsIdTransactionRulesRouteHandler,
  postPaymentInstrumentsRouteHandler,
  postPaymentInstrumentsRevealRouteHandler,
  getPaymentInstrumentsIdRouteHandler,
  patchPaymentInstrumentsIdRouteHandler,
  getPaymentInstrumentsIdNetworkTokenActivationDataRouteHandler,
  postPaymentInstrumentsIdNetworkTokenActivationDataRouteHandler,
  getPaymentInstrumentsIdNetworkTokensRouteHandler,
  getPaymentInstrumentsIdRevealRouteHandler,
  getPaymentInstrumentsIdTransactionRulesRouteHandler,
  postPinsChangeRouteHandler,
  postPinsRevealRouteHandler,
  getPublicKeyRouteHandler,
  getRegisteredDevicesRouteHandler,
  postRegisteredDevicesRouteHandler,
  postRegisteredDevicesDeviceIdAssociationsRouteHandler,
  patchRegisteredDevicesDeviceIdAssociationsRouteHandler,
  deleteRegisteredDevicesIdRouteHandler,
  patchRegisteredDevicesIdRouteHandler,
  postTransactionRulesRouteHandler,
  getTransactionRulesTransactionRuleIdRouteHandler,
  deleteTransactionRulesTransactionRuleIdRouteHandler,
  patchTransactionRulesTransactionRuleIdRouteHandler,
  postTransferRoutesCalculateRouteHandler,
  postValidateBankAccountIdentificationRouteHandler,
  getAccountHoldersIdTaxFormSummaryRouteHandler,
  getBalanceAccountsBalanceAccountIdPayoutSchedulesRouteHandler,
  postBalanceAccountsBalanceAccountIdPayoutSchedulesRouteHandler,
  getBalanceAccountsBalanceAccountIdPayoutSchedulesIdRouteHandler,
  deleteBalanceAccountsBalanceAccountIdPayoutSchedulesIdRouteHandler,
  patchBalanceAccountsBalanceAccountIdPayoutSchedulesIdRouteHandler,
  getBalanceAccountsBalanceAccountIdPayoutSchedulesIdExecutionsRouteHandler,
  getBalanceAccountsBalanceAccountIdRecurringTopUpsRouteHandler,
  postBalanceAccountsBalanceAccountIdRecurringTopUpsRouteHandler,
  deleteBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpIdRouteHandler,
  patchBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpIdRouteHandler,
  getBalanceAccountsBalanceAccountIdSweepsSweepIdExecutionsRouteHandler,
  getBalanceAccountsIdTransferLimitsRouteHandler,
  postBalanceAccountsIdTransferLimitsRouteHandler,
  postBalanceAccountsIdTransferLimitsApproveRouteHandler,
  getBalanceAccountsIdTransferLimitsCurrentRouteHandler,
  getBalanceAccountsIdTransferLimitsTransferLimitIdRouteHandler,
  deleteBalanceAccountsIdTransferLimitsTransferLimitIdRouteHandler,
  getBalancePlatformsBalancePlatformIdPayoutSchedulesRouteHandler,
  getBalancePlatformsBalancePlatformIdPayoutSchedulesIdRouteHandler,
  getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsRouteHandler,
  postBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsRouteHandler,
  getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdRouteHandler,
  deleteBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdRouteHandler,
  patchBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdRouteHandler,
  getBalancePlatformsIdTransferLimitsRouteHandler,
  postBalancePlatformsIdTransferLimitsRouteHandler,
  getBalancePlatformsIdTransferLimitsTransferLimitIdRouteHandler,
  deleteBalancePlatformsIdTransferLimitsTransferLimitIdRouteHandler,
  getMandatesRouteHandler,
  getMandatesMandateIdRouteHandler,
  patchMandatesMandateIdRouteHandler,
  postMandatesMandateIdCancelRouteHandler,
  getPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersRouteHandler,
  postPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersRouteHandler,
  deletePaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersRouteHandler,
  patchPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersRouteHandler,
  getScaAssociationsRouteHandler,
  deleteScaAssociationsRouteHandler,
  patchScaAssociationsRouteHandler,
  postScaDevicesRouteHandler,
  deleteScaDevicesDeviceIdRouteHandler,
  patchScaDevicesDeviceIdRouteHandler,
  postScaDevicesDeviceIdScaAssociationsRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(postAccountHoldersRoute, postAccountHoldersRouteHandler)
  .openapi(getAccountHoldersIdRoute, getAccountHoldersIdRouteHandler)
  .openapi(patchAccountHoldersIdRoute, patchAccountHoldersIdRouteHandler)
  .openapi(getAccountHoldersIdBalanceAccountsRoute, getAccountHoldersIdBalanceAccountsRouteHandler)
  .openapi(getAccountHoldersIdTaxFormsRoute, getAccountHoldersIdTaxFormsRouteHandler)
  .openapi(
    getAccountHoldersIdTransactionRulesRoute,
    getAccountHoldersIdTransactionRulesRouteHandler,
  )
  .openapi(postBalanceAccountsRoute, postBalanceAccountsRouteHandler)
  .openapi(
    getBalanceAccountsBalanceAccountIdSweepsRoute,
    getBalanceAccountsBalanceAccountIdSweepsRouteHandler,
  )
  .openapi(
    postBalanceAccountsBalanceAccountIdSweepsRoute,
    postBalanceAccountsBalanceAccountIdSweepsRouteHandler,
  )
  .openapi(
    getBalanceAccountsBalanceAccountIdSweepsSweepIdRoute,
    getBalanceAccountsBalanceAccountIdSweepsSweepIdRouteHandler,
  )
  .openapi(
    deleteBalanceAccountsBalanceAccountIdSweepsSweepIdRoute,
    deleteBalanceAccountsBalanceAccountIdSweepsSweepIdRouteHandler,
  )
  .openapi(
    patchBalanceAccountsBalanceAccountIdSweepsSweepIdRoute,
    patchBalanceAccountsBalanceAccountIdSweepsSweepIdRouteHandler,
  )
  .openapi(getBalanceAccountsIdRoute, getBalanceAccountsIdRouteHandler)
  .openapi(patchBalanceAccountsIdRoute, patchBalanceAccountsIdRouteHandler)
  .openapi(
    getBalanceAccountsIdPaymentInstrumentsRoute,
    getBalanceAccountsIdPaymentInstrumentsRouteHandler,
  )
  .openapi(
    getBalanceAccountsIdTransactionRulesRoute,
    getBalanceAccountsIdTransactionRulesRouteHandler,
  )
  .openapi(getBalancePlatformsIdRoute, getBalancePlatformsIdRouteHandler)
  .openapi(
    getBalancePlatformsIdAccountHoldersRoute,
    getBalancePlatformsIdAccountHoldersRouteHandler,
  )
  .openapi(
    getBalancePlatformsIdTransactionRulesRoute,
    getBalancePlatformsIdTransactionRulesRouteHandler,
  )
  .openapi(getCardordersRoute, getCardordersRouteHandler)
  .openapi(getCardordersIdItemsRoute, getCardordersIdItemsRouteHandler)
  .openapi(getGrantAccountsIdRoute, getGrantAccountsIdRouteHandler)
  .openapi(getGrantOffersRoute, getGrantOffersRouteHandler)
  .openapi(getGrantOffersGrantOfferIdRoute, getGrantOffersGrantOfferIdRouteHandler)
  .openapi(getNetworkTokensNetworkTokenIdRoute, getNetworkTokensNetworkTokenIdRouteHandler)
  .openapi(patchNetworkTokensNetworkTokenIdRoute, patchNetworkTokensNetworkTokenIdRouteHandler)
  .openapi(postPaymentInstrumentGroupsRoute, postPaymentInstrumentGroupsRouteHandler)
  .openapi(getPaymentInstrumentGroupsIdRoute, getPaymentInstrumentGroupsIdRouteHandler)
  .openapi(
    getPaymentInstrumentGroupsIdTransactionRulesRoute,
    getPaymentInstrumentGroupsIdTransactionRulesRouteHandler,
  )
  .openapi(postPaymentInstrumentsRoute, postPaymentInstrumentsRouteHandler)
  .openapi(postPaymentInstrumentsRevealRoute, postPaymentInstrumentsRevealRouteHandler)
  .openapi(getPaymentInstrumentsIdRoute, getPaymentInstrumentsIdRouteHandler)
  .openapi(patchPaymentInstrumentsIdRoute, patchPaymentInstrumentsIdRouteHandler)
  .openapi(
    getPaymentInstrumentsIdNetworkTokenActivationDataRoute,
    getPaymentInstrumentsIdNetworkTokenActivationDataRouteHandler,
  )
  .openapi(
    postPaymentInstrumentsIdNetworkTokenActivationDataRoute,
    postPaymentInstrumentsIdNetworkTokenActivationDataRouteHandler,
  )
  .openapi(
    getPaymentInstrumentsIdNetworkTokensRoute,
    getPaymentInstrumentsIdNetworkTokensRouteHandler,
  )
  .openapi(getPaymentInstrumentsIdRevealRoute, getPaymentInstrumentsIdRevealRouteHandler)
  .openapi(
    getPaymentInstrumentsIdTransactionRulesRoute,
    getPaymentInstrumentsIdTransactionRulesRouteHandler,
  )
  .openapi(postPinsChangeRoute, postPinsChangeRouteHandler)
  .openapi(postPinsRevealRoute, postPinsRevealRouteHandler)
  .openapi(getPublicKeyRoute, getPublicKeyRouteHandler)
  .openapi(getRegisteredDevicesRoute, getRegisteredDevicesRouteHandler)
  .openapi(postRegisteredDevicesRoute, postRegisteredDevicesRouteHandler)
  .openapi(
    postRegisteredDevicesDeviceIdAssociationsRoute,
    postRegisteredDevicesDeviceIdAssociationsRouteHandler,
  )
  .openapi(
    patchRegisteredDevicesDeviceIdAssociationsRoute,
    patchRegisteredDevicesDeviceIdAssociationsRouteHandler,
  )
  .openapi(deleteRegisteredDevicesIdRoute, deleteRegisteredDevicesIdRouteHandler)
  .openapi(patchRegisteredDevicesIdRoute, patchRegisteredDevicesIdRouteHandler)
  .openapi(postTransactionRulesRoute, postTransactionRulesRouteHandler)
  .openapi(
    getTransactionRulesTransactionRuleIdRoute,
    getTransactionRulesTransactionRuleIdRouteHandler,
  )
  .openapi(
    deleteTransactionRulesTransactionRuleIdRoute,
    deleteTransactionRulesTransactionRuleIdRouteHandler,
  )
  .openapi(
    patchTransactionRulesTransactionRuleIdRoute,
    patchTransactionRulesTransactionRuleIdRouteHandler,
  )
  .openapi(postTransferRoutesCalculateRoute, postTransferRoutesCalculateRouteHandler)
  .openapi(
    postValidateBankAccountIdentificationRoute,
    postValidateBankAccountIdentificationRouteHandler,
  )
  .openapi(getAccountHoldersIdTaxFormSummaryRoute, getAccountHoldersIdTaxFormSummaryRouteHandler)
  .openapi(
    getBalanceAccountsBalanceAccountIdPayoutSchedulesRoute,
    getBalanceAccountsBalanceAccountIdPayoutSchedulesRouteHandler,
  )
  .openapi(
    postBalanceAccountsBalanceAccountIdPayoutSchedulesRoute,
    postBalanceAccountsBalanceAccountIdPayoutSchedulesRouteHandler,
  )
  .openapi(
    getBalanceAccountsBalanceAccountIdPayoutSchedulesIdRoute,
    getBalanceAccountsBalanceAccountIdPayoutSchedulesIdRouteHandler,
  )
  .openapi(
    deleteBalanceAccountsBalanceAccountIdPayoutSchedulesIdRoute,
    deleteBalanceAccountsBalanceAccountIdPayoutSchedulesIdRouteHandler,
  )
  .openapi(
    patchBalanceAccountsBalanceAccountIdPayoutSchedulesIdRoute,
    patchBalanceAccountsBalanceAccountIdPayoutSchedulesIdRouteHandler,
  )
  .openapi(
    getBalanceAccountsBalanceAccountIdPayoutSchedulesIdExecutionsRoute,
    getBalanceAccountsBalanceAccountIdPayoutSchedulesIdExecutionsRouteHandler,
  )
  .openapi(
    getBalanceAccountsBalanceAccountIdRecurringTopUpsRoute,
    getBalanceAccountsBalanceAccountIdRecurringTopUpsRouteHandler,
  )
  .openapi(
    postBalanceAccountsBalanceAccountIdRecurringTopUpsRoute,
    postBalanceAccountsBalanceAccountIdRecurringTopUpsRouteHandler,
  )
  .openapi(
    deleteBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpIdRoute,
    deleteBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpIdRouteHandler,
  )
  .openapi(
    patchBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpIdRoute,
    patchBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpIdRouteHandler,
  )
  .openapi(
    getBalanceAccountsBalanceAccountIdSweepsSweepIdExecutionsRoute,
    getBalanceAccountsBalanceAccountIdSweepsSweepIdExecutionsRouteHandler,
  )
  .openapi(getBalanceAccountsIdTransferLimitsRoute, getBalanceAccountsIdTransferLimitsRouteHandler)
  .openapi(
    postBalanceAccountsIdTransferLimitsRoute,
    postBalanceAccountsIdTransferLimitsRouteHandler,
  )
  .openapi(
    postBalanceAccountsIdTransferLimitsApproveRoute,
    postBalanceAccountsIdTransferLimitsApproveRouteHandler,
  )
  .openapi(
    getBalanceAccountsIdTransferLimitsCurrentRoute,
    getBalanceAccountsIdTransferLimitsCurrentRouteHandler,
  )
  .openapi(
    getBalanceAccountsIdTransferLimitsTransferLimitIdRoute,
    getBalanceAccountsIdTransferLimitsTransferLimitIdRouteHandler,
  )
  .openapi(
    deleteBalanceAccountsIdTransferLimitsTransferLimitIdRoute,
    deleteBalanceAccountsIdTransferLimitsTransferLimitIdRouteHandler,
  )
  .openapi(
    getBalancePlatformsBalancePlatformIdPayoutSchedulesRoute,
    getBalancePlatformsBalancePlatformIdPayoutSchedulesRouteHandler,
  )
  .openapi(
    getBalancePlatformsBalancePlatformIdPayoutSchedulesIdRoute,
    getBalancePlatformsBalancePlatformIdPayoutSchedulesIdRouteHandler,
  )
  .openapi(
    getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsRoute,
    getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsRouteHandler,
  )
  .openapi(
    postBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsRoute,
    postBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsRouteHandler,
  )
  .openapi(
    getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdRoute,
    getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdRouteHandler,
  )
  .openapi(
    deleteBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdRoute,
    deleteBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdRouteHandler,
  )
  .openapi(
    patchBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdRoute,
    patchBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdRouteHandler,
  )
  .openapi(
    getBalancePlatformsIdTransferLimitsRoute,
    getBalancePlatformsIdTransferLimitsRouteHandler,
  )
  .openapi(
    postBalancePlatformsIdTransferLimitsRoute,
    postBalancePlatformsIdTransferLimitsRouteHandler,
  )
  .openapi(
    getBalancePlatformsIdTransferLimitsTransferLimitIdRoute,
    getBalancePlatformsIdTransferLimitsTransferLimitIdRouteHandler,
  )
  .openapi(
    deleteBalancePlatformsIdTransferLimitsTransferLimitIdRoute,
    deleteBalancePlatformsIdTransferLimitsTransferLimitIdRouteHandler,
  )
  .openapi(getMandatesRoute, getMandatesRouteHandler)
  .openapi(getMandatesMandateIdRoute, getMandatesMandateIdRouteHandler)
  .openapi(patchMandatesMandateIdRoute, patchMandatesMandateIdRouteHandler)
  .openapi(postMandatesMandateIdCancelRoute, postMandatesMandateIdCancelRouteHandler)
  .openapi(
    getPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersRoute,
    getPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersRouteHandler,
  )
  .openapi(
    postPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersRoute,
    postPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersRouteHandler,
  )
  .openapi(
    deletePaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersRoute,
    deletePaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersRouteHandler,
  )
  .openapi(
    patchPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersRoute,
    patchPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersRouteHandler,
  )
  .openapi(getScaAssociationsRoute, getScaAssociationsRouteHandler)
  .openapi(deleteScaAssociationsRoute, deleteScaAssociationsRouteHandler)
  .openapi(patchScaAssociationsRoute, patchScaAssociationsRouteHandler)
  .openapi(postScaDevicesRoute, postScaDevicesRouteHandler)
  .openapi(deleteScaDevicesDeviceIdRoute, deleteScaDevicesDeviceIdRouteHandler)
  .openapi(patchScaDevicesDeviceIdRoute, patchScaDevicesDeviceIdRouteHandler)
  .openapi(
    postScaDevicesDeviceIdScaAssociationsRoute,
    postScaDevicesDeviceIdScaAssociationsRouteHandler,
  )

export default app
