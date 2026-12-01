import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getV1betaAccountsAccountIdFundingWalletRoute,
  postV1betaAccountsAccountIdFundingWalletRoute,
  getV1betaAccountsAccountIdFundingWalletFundingDetailsRoute,
  deleteV1betaAccountsAccountIdFundingWalletRecipientBankRoute,
  getV1betaAccountsAccountIdFundingWalletRecipientBankRoute,
  postV1betaAccountsAccountIdFundingWalletRecipientBankRoute,
  getV1betaAccountsAccountIdFundingWalletTransfersRoute,
  getV1betaAccountsAccountIdFundingWalletTransfersTransferIdRoute,
  postV1betaAccountsAccountIdFundingWalletWithdrawalRoute,
  postV1betaAccountsFundingWalletRoute,
  postV1betaDemoBankingFundingRoute,
  getV1beta1AcatsRoute,
  getV1beta1AcatsAccountIdRoute,
  postV1beta1AcatsAccountIdRoute,
  getV1beta1AcatsAccountIdAcatsIdRoute,
  getV1beta1AcatsAccountIdAcatsIdAssetsRoute,
  getV1beta1AcatsContrabrokersRoute,
  getV1beta1LogosSymbolRoute,
  getV1AccountsRoute,
  postV1AccountsRoute,
  getV1AccountsAccountIdRoute,
  patchV1AccountsAccountIdRoute,
  getV1AccountsAccountIdAchRelationshipsRoute,
  postV1AccountsAccountIdAchRelationshipsRoute,
  deleteV1AccountsAccountIdAchRelationshipsAchRelationshipIdRoute,
  postV1AccountsAccountIdActionsCloseRoute,
  getV1AccountsAccountIdCipRoute,
  postV1AccountsAccountIdCipRoute,
  getV1AccountsAccountIdDocumentsRoute,
  getV1AccountsAccountIdDocumentsDocumentIdDownloadRoute,
  postV1AccountsAccountIdDocumentsUploadRoute,
  getV1AccountsAccountIdDocumentsW8benDocumentIdDownloadRoute,
  patchV1AccountsAccountIdOnfidoSdkRoute,
  getV1AccountsAccountIdOnfidoSdkTokensRoute,
  postV1AccountsAccountIdOptionsApprovalRoute,
  getV1AccountsAccountIdRecipientBanksRoute,
  postV1AccountsAccountIdRecipientBanksRoute,
  deleteV1AccountsAccountIdRecipientBanksBankIdRoute,
  postV1AccountsAccountIdTokenizationCallbackMintRoute,
  postV1AccountsAccountIdTokenizationCallbackRedeemRoute,
  postV1AccountsAccountIdTokenizationMintRoute,
  getV1AccountsAccountIdTokenizationRequestsRoute,
  getV1AccountsAccountIdTokenizationRequestsTokenizationRequestIdRoute,
  getV1AccountsAccountIdTokenizationRequestsByClientRequestIdRoute,
  getV1AccountsAccountIdTokenizationRequestsByIssuerRequestIdRoute,
  getV1AccountsAccountIdTransfersRoute,
  postV1AccountsAccountIdTransfersRoute,
  deleteV1AccountsAccountIdTransfersTransferIdRoute,
  getV1AccountsAccountIdWalletsRoute,
  getV1AccountsAccountIdWalletsTransfersRoute,
  postV1AccountsAccountIdWalletsTransfersRoute,
  getV1AccountsAccountIdWalletsTransfersTransferIdRoute,
  getV1AccountsAccountIdWalletsWhitelistsRoute,
  postV1AccountsAccountIdWalletsWhitelistsRoute,
  deleteV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdRoute,
  patchV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdTravelRuleInfoRoute,
  getV1AccountsActivitiesRoute,
  getV1AccountsActivitiesActivityTypeRoute,
  getV1AccountsIraExcessContributionsRoute,
  getV1AccountsOptionsApprovalsRoute,
  getV1AccountsPositionsRoute,
  postV1AgreementsRoute,
  getV1AssetsRoute,
  getV1AssetsSymbolOrAssetIdRoute,
  getV1AssetsEntryRequirementsRoute,
  getV1AssetsFixedIncomeUsCorporatesRoute,
  getV1AssetsFixedIncomeUsTreasuriesRoute,
  getV1CalendarRoute,
  getV1CashInterestAprTiersRoute,
  getV1ClockRoute,
  getV1CorporateActionsAnnouncementsRoute,
  getV1CorporateActionsAnnouncementsIdRoute,
  getV1CountryInfoRoute,
  getV1EventsAccountsStatusRoute,
  getV1EventsJournalsStatusRoute,
  getV1EventsNtaRoute,
  getV1EventsTransfersStatusRoute,
  getV1FpslAnalyticsAccountIdLoansRoute,
  getV1FpslLoansRoute,
  getV1FpslTiersRoute,
  getV1InstantFundingRoute,
  postV1InstantFundingRoute,
  deleteV1InstantFundingInstantFundingIdRoute,
  getV1InstantFundingInstantFundingIdRoute,
  getV1InstantFundingLimitsRoute,
  getV1InstantFundingLimitsAccountsRoute,
  getV1InstantFundingReportsRoute,
  getV1InstantFundingSettlementsRoute,
  postV1InstantFundingSettlementsRoute,
  getV1InstantFundingSettlementsSettlementIdRoute,
  getV1IposRoute,
  getV1IposOfferingReferenceRoute,
  getV1JitSettlementsRoute,
  postV1JitSettlementsRoute,
  getV1JitSettlementsSettlementIdRoute,
  getV1JournalsRoute,
  postV1JournalsRoute,
  deleteV1JournalsJournalIdRoute,
  getV1JournalsJournalIdRoute,
  postV1JournalsBatchRoute,
  postV1JournalsReverseBatchRoute,
  postV1OauthAuthorizeRoute,
  getV1OauthClientsClientIdRoute,
  postV1OauthTokenRoute,
  getV1OptionsContractsRoute,
  getV1OptionsContractsSymbolOrIdRoute,
  getV1RebalancingPortfoliosRoute,
  postV1RebalancingPortfoliosRoute,
  deleteV1RebalancingPortfoliosPortfolioIdRoute,
  getV1RebalancingPortfoliosPortfolioIdRoute,
  patchV1RebalancingPortfoliosPortfolioIdRoute,
  getV1RebalancingRunsRoute,
  postV1RebalancingRunsRoute,
  deleteV1RebalancingRunsRunIdRoute,
  getV1RebalancingRunsRunIdRoute,
  getV1RebalancingSubscriptionsRoute,
  postV1RebalancingSubscriptionsRoute,
  deleteV1RebalancingSubscriptionsSubscriptionIdRoute,
  getV1RebalancingSubscriptionsSubscriptionIdRoute,
  getV1ReportingEodAggregatePositionsRoute,
  getV1ReportingEodCashInterestRoute,
  getV1ReportingEodPositionsRoute,
  postV1TestingIncomingWiresRoute,
  getV1TradingAccountsAccountIdAccountRoute,
  patchV1TradingAccountsAccountIdAccountConfigurationsRoute,
  getV1TradingAccountsAccountIdAccountPortfolioHistoryRoute,
  getV1TradingAccountsAccountIdLimitsRoute,
  deleteV1TradingAccountsAccountIdOrdersRoute,
  getV1TradingAccountsAccountIdOrdersRoute,
  postV1TradingAccountsAccountIdOrdersRoute,
  deleteV1TradingAccountsAccountIdOrdersOrderIdRoute,
  getV1TradingAccountsAccountIdOrdersOrderIdRoute,
  patchV1TradingAccountsAccountIdOrdersOrderIdRoute,
  postV1TradingAccountsAccountIdOrdersEstimationRoute,
  getV1TradingAccountsAccountIdOrdersByClientOrderIdRoute,
  deleteV1TradingAccountsAccountIdPositionsRoute,
  getV1TradingAccountsAccountIdPositionsRoute,
  deleteV1TradingAccountsAccountIdPositionsSymbolOrAssetIdRoute,
  getV1TradingAccountsAccountIdPositionsSymbolOrAssetIdRoute,
  postV1TradingAccountsAccountIdPositionsSymbolOrContractIdDoNotExerciseRoute,
  postV1TradingAccountsAccountIdPositionsSymbolOrContractIdExerciseRoute,
  getV1TradingAccountsAccountIdWatchlistsRoute,
  postV1TradingAccountsAccountIdWatchlistsRoute,
  deleteV1TradingAccountsAccountIdWatchlistsWatchlistIdRoute,
  getV1TradingAccountsAccountIdWatchlistsWatchlistIdRoute,
  postV1TradingAccountsAccountIdWatchlistsWatchlistIdRoute,
  putV1TradingAccountsAccountIdWatchlistsWatchlistIdRoute,
  deleteV1TradingAccountsAccountIdWatchlistsWatchlistIdSymbolRoute,
  getV1TransfersJitLedgerIdBalancesRoute,
  getV1TransfersJitLedgersRoute,
  getV1TransfersJitLimitsRoute,
  getV1TransfersJitReportsRoute,
  getV1WalletsFeesEstimateRoute,
  getV1WalletsTravelRuleVaspsRoute,
  getV2beta1AccountsAccountIdEventsActivitiesEventIdRoute,
  getV2beta1EventsActivitiesRoute,
  getV2CalendarMarketRoute,
  getV2ClockRoute,
  getV2EventsAdminActionsRoute,
  getV2EventsFundingStatusRoute,
  getV2EventsIposRoute,
  getV2EventsJournalsStatusRoute,
  getV2EventsRebalancerRoute,
  getV2EventsSystemRoute,
  getV2EventsTradesRoute,
} from './routes'
import {
  getV1betaAccountsAccountIdFundingWalletRouteHandler,
  postV1betaAccountsAccountIdFundingWalletRouteHandler,
  getV1betaAccountsAccountIdFundingWalletFundingDetailsRouteHandler,
  deleteV1betaAccountsAccountIdFundingWalletRecipientBankRouteHandler,
  getV1betaAccountsAccountIdFundingWalletRecipientBankRouteHandler,
  postV1betaAccountsAccountIdFundingWalletRecipientBankRouteHandler,
  getV1betaAccountsAccountIdFundingWalletTransfersRouteHandler,
  getV1betaAccountsAccountIdFundingWalletTransfersTransferIdRouteHandler,
  postV1betaAccountsAccountIdFundingWalletWithdrawalRouteHandler,
  postV1betaAccountsFundingWalletRouteHandler,
  postV1betaDemoBankingFundingRouteHandler,
  getV1beta1AcatsRouteHandler,
  getV1beta1AcatsAccountIdRouteHandler,
  postV1beta1AcatsAccountIdRouteHandler,
  getV1beta1AcatsAccountIdAcatsIdRouteHandler,
  getV1beta1AcatsAccountIdAcatsIdAssetsRouteHandler,
  getV1beta1AcatsContrabrokersRouteHandler,
  getV1beta1LogosSymbolRouteHandler,
  getV1AccountsRouteHandler,
  postV1AccountsRouteHandler,
  getV1AccountsAccountIdRouteHandler,
  patchV1AccountsAccountIdRouteHandler,
  getV1AccountsAccountIdAchRelationshipsRouteHandler,
  postV1AccountsAccountIdAchRelationshipsRouteHandler,
  deleteV1AccountsAccountIdAchRelationshipsAchRelationshipIdRouteHandler,
  postV1AccountsAccountIdActionsCloseRouteHandler,
  getV1AccountsAccountIdCipRouteHandler,
  postV1AccountsAccountIdCipRouteHandler,
  getV1AccountsAccountIdDocumentsRouteHandler,
  getV1AccountsAccountIdDocumentsDocumentIdDownloadRouteHandler,
  postV1AccountsAccountIdDocumentsUploadRouteHandler,
  getV1AccountsAccountIdDocumentsW8benDocumentIdDownloadRouteHandler,
  patchV1AccountsAccountIdOnfidoSdkRouteHandler,
  getV1AccountsAccountIdOnfidoSdkTokensRouteHandler,
  postV1AccountsAccountIdOptionsApprovalRouteHandler,
  getV1AccountsAccountIdRecipientBanksRouteHandler,
  postV1AccountsAccountIdRecipientBanksRouteHandler,
  deleteV1AccountsAccountIdRecipientBanksBankIdRouteHandler,
  postV1AccountsAccountIdTokenizationCallbackMintRouteHandler,
  postV1AccountsAccountIdTokenizationCallbackRedeemRouteHandler,
  postV1AccountsAccountIdTokenizationMintRouteHandler,
  getV1AccountsAccountIdTokenizationRequestsRouteHandler,
  getV1AccountsAccountIdTokenizationRequestsTokenizationRequestIdRouteHandler,
  getV1AccountsAccountIdTokenizationRequestsByClientRequestIdRouteHandler,
  getV1AccountsAccountIdTokenizationRequestsByIssuerRequestIdRouteHandler,
  getV1AccountsAccountIdTransfersRouteHandler,
  postV1AccountsAccountIdTransfersRouteHandler,
  deleteV1AccountsAccountIdTransfersTransferIdRouteHandler,
  getV1AccountsAccountIdWalletsRouteHandler,
  getV1AccountsAccountIdWalletsTransfersRouteHandler,
  postV1AccountsAccountIdWalletsTransfersRouteHandler,
  getV1AccountsAccountIdWalletsTransfersTransferIdRouteHandler,
  getV1AccountsAccountIdWalletsWhitelistsRouteHandler,
  postV1AccountsAccountIdWalletsWhitelistsRouteHandler,
  deleteV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdRouteHandler,
  patchV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdTravelRuleInfoRouteHandler,
  getV1AccountsActivitiesRouteHandler,
  getV1AccountsActivitiesActivityTypeRouteHandler,
  getV1AccountsIraExcessContributionsRouteHandler,
  getV1AccountsOptionsApprovalsRouteHandler,
  getV1AccountsPositionsRouteHandler,
  postV1AgreementsRouteHandler,
  getV1AssetsRouteHandler,
  getV1AssetsSymbolOrAssetIdRouteHandler,
  getV1AssetsEntryRequirementsRouteHandler,
  getV1AssetsFixedIncomeUsCorporatesRouteHandler,
  getV1AssetsFixedIncomeUsTreasuriesRouteHandler,
  getV1CalendarRouteHandler,
  getV1CashInterestAprTiersRouteHandler,
  getV1ClockRouteHandler,
  getV1CorporateActionsAnnouncementsRouteHandler,
  getV1CorporateActionsAnnouncementsIdRouteHandler,
  getV1CountryInfoRouteHandler,
  getV1EventsAccountsStatusRouteHandler,
  getV1EventsJournalsStatusRouteHandler,
  getV1EventsNtaRouteHandler,
  getV1EventsTransfersStatusRouteHandler,
  getV1FpslAnalyticsAccountIdLoansRouteHandler,
  getV1FpslLoansRouteHandler,
  getV1FpslTiersRouteHandler,
  getV1InstantFundingRouteHandler,
  postV1InstantFundingRouteHandler,
  deleteV1InstantFundingInstantFundingIdRouteHandler,
  getV1InstantFundingInstantFundingIdRouteHandler,
  getV1InstantFundingLimitsRouteHandler,
  getV1InstantFundingLimitsAccountsRouteHandler,
  getV1InstantFundingReportsRouteHandler,
  getV1InstantFundingSettlementsRouteHandler,
  postV1InstantFundingSettlementsRouteHandler,
  getV1InstantFundingSettlementsSettlementIdRouteHandler,
  getV1IposRouteHandler,
  getV1IposOfferingReferenceRouteHandler,
  getV1JitSettlementsRouteHandler,
  postV1JitSettlementsRouteHandler,
  getV1JitSettlementsSettlementIdRouteHandler,
  getV1JournalsRouteHandler,
  postV1JournalsRouteHandler,
  deleteV1JournalsJournalIdRouteHandler,
  getV1JournalsJournalIdRouteHandler,
  postV1JournalsBatchRouteHandler,
  postV1JournalsReverseBatchRouteHandler,
  postV1OauthAuthorizeRouteHandler,
  getV1OauthClientsClientIdRouteHandler,
  postV1OauthTokenRouteHandler,
  getV1OptionsContractsRouteHandler,
  getV1OptionsContractsSymbolOrIdRouteHandler,
  getV1RebalancingPortfoliosRouteHandler,
  postV1RebalancingPortfoliosRouteHandler,
  deleteV1RebalancingPortfoliosPortfolioIdRouteHandler,
  getV1RebalancingPortfoliosPortfolioIdRouteHandler,
  patchV1RebalancingPortfoliosPortfolioIdRouteHandler,
  getV1RebalancingRunsRouteHandler,
  postV1RebalancingRunsRouteHandler,
  deleteV1RebalancingRunsRunIdRouteHandler,
  getV1RebalancingRunsRunIdRouteHandler,
  getV1RebalancingSubscriptionsRouteHandler,
  postV1RebalancingSubscriptionsRouteHandler,
  deleteV1RebalancingSubscriptionsSubscriptionIdRouteHandler,
  getV1RebalancingSubscriptionsSubscriptionIdRouteHandler,
  getV1ReportingEodAggregatePositionsRouteHandler,
  getV1ReportingEodCashInterestRouteHandler,
  getV1ReportingEodPositionsRouteHandler,
  postV1TestingIncomingWiresRouteHandler,
  getV1TradingAccountsAccountIdAccountRouteHandler,
  patchV1TradingAccountsAccountIdAccountConfigurationsRouteHandler,
  getV1TradingAccountsAccountIdAccountPortfolioHistoryRouteHandler,
  getV1TradingAccountsAccountIdLimitsRouteHandler,
  deleteV1TradingAccountsAccountIdOrdersRouteHandler,
  getV1TradingAccountsAccountIdOrdersRouteHandler,
  postV1TradingAccountsAccountIdOrdersRouteHandler,
  deleteV1TradingAccountsAccountIdOrdersOrderIdRouteHandler,
  getV1TradingAccountsAccountIdOrdersOrderIdRouteHandler,
  patchV1TradingAccountsAccountIdOrdersOrderIdRouteHandler,
  postV1TradingAccountsAccountIdOrdersEstimationRouteHandler,
  getV1TradingAccountsAccountIdOrdersByClientOrderIdRouteHandler,
  deleteV1TradingAccountsAccountIdPositionsRouteHandler,
  getV1TradingAccountsAccountIdPositionsRouteHandler,
  deleteV1TradingAccountsAccountIdPositionsSymbolOrAssetIdRouteHandler,
  getV1TradingAccountsAccountIdPositionsSymbolOrAssetIdRouteHandler,
  postV1TradingAccountsAccountIdPositionsSymbolOrContractIdDoNotExerciseRouteHandler,
  postV1TradingAccountsAccountIdPositionsSymbolOrContractIdExerciseRouteHandler,
  getV1TradingAccountsAccountIdWatchlistsRouteHandler,
  postV1TradingAccountsAccountIdWatchlistsRouteHandler,
  deleteV1TradingAccountsAccountIdWatchlistsWatchlistIdRouteHandler,
  getV1TradingAccountsAccountIdWatchlistsWatchlistIdRouteHandler,
  postV1TradingAccountsAccountIdWatchlistsWatchlistIdRouteHandler,
  putV1TradingAccountsAccountIdWatchlistsWatchlistIdRouteHandler,
  deleteV1TradingAccountsAccountIdWatchlistsWatchlistIdSymbolRouteHandler,
  getV1TransfersJitLedgerIdBalancesRouteHandler,
  getV1TransfersJitLedgersRouteHandler,
  getV1TransfersJitLimitsRouteHandler,
  getV1TransfersJitReportsRouteHandler,
  getV1WalletsFeesEstimateRouteHandler,
  getV1WalletsTravelRuleVaspsRouteHandler,
  getV2beta1AccountsAccountIdEventsActivitiesEventIdRouteHandler,
  getV2beta1EventsActivitiesRouteHandler,
  getV2CalendarMarketRouteHandler,
  getV2ClockRouteHandler,
  getV2EventsAdminActionsRouteHandler,
  getV2EventsFundingStatusRouteHandler,
  getV2EventsIposRouteHandler,
  getV2EventsJournalsStatusRouteHandler,
  getV2EventsRebalancerRouteHandler,
  getV2EventsSystemRouteHandler,
  getV2EventsTradesRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(
    getV1betaAccountsAccountIdFundingWalletRoute,
    getV1betaAccountsAccountIdFundingWalletRouteHandler,
  )
  .openapi(
    postV1betaAccountsAccountIdFundingWalletRoute,
    postV1betaAccountsAccountIdFundingWalletRouteHandler,
  )
  .openapi(
    getV1betaAccountsAccountIdFundingWalletFundingDetailsRoute,
    getV1betaAccountsAccountIdFundingWalletFundingDetailsRouteHandler,
  )
  .openapi(
    deleteV1betaAccountsAccountIdFundingWalletRecipientBankRoute,
    deleteV1betaAccountsAccountIdFundingWalletRecipientBankRouteHandler,
  )
  .openapi(
    getV1betaAccountsAccountIdFundingWalletRecipientBankRoute,
    getV1betaAccountsAccountIdFundingWalletRecipientBankRouteHandler,
  )
  .openapi(
    postV1betaAccountsAccountIdFundingWalletRecipientBankRoute,
    postV1betaAccountsAccountIdFundingWalletRecipientBankRouteHandler,
  )
  .openapi(
    getV1betaAccountsAccountIdFundingWalletTransfersRoute,
    getV1betaAccountsAccountIdFundingWalletTransfersRouteHandler,
  )
  .openapi(
    getV1betaAccountsAccountIdFundingWalletTransfersTransferIdRoute,
    getV1betaAccountsAccountIdFundingWalletTransfersTransferIdRouteHandler,
  )
  .openapi(
    postV1betaAccountsAccountIdFundingWalletWithdrawalRoute,
    postV1betaAccountsAccountIdFundingWalletWithdrawalRouteHandler,
  )
  .openapi(postV1betaAccountsFundingWalletRoute, postV1betaAccountsFundingWalletRouteHandler)
  .openapi(postV1betaDemoBankingFundingRoute, postV1betaDemoBankingFundingRouteHandler)
  .openapi(getV1beta1AcatsRoute, getV1beta1AcatsRouteHandler)
  .openapi(getV1beta1AcatsAccountIdRoute, getV1beta1AcatsAccountIdRouteHandler)
  .openapi(postV1beta1AcatsAccountIdRoute, postV1beta1AcatsAccountIdRouteHandler)
  .openapi(getV1beta1AcatsAccountIdAcatsIdRoute, getV1beta1AcatsAccountIdAcatsIdRouteHandler)
  .openapi(
    getV1beta1AcatsAccountIdAcatsIdAssetsRoute,
    getV1beta1AcatsAccountIdAcatsIdAssetsRouteHandler,
  )
  .openapi(getV1beta1AcatsContrabrokersRoute, getV1beta1AcatsContrabrokersRouteHandler)
  .openapi(getV1beta1LogosSymbolRoute, getV1beta1LogosSymbolRouteHandler)
  .openapi(getV1AccountsRoute, getV1AccountsRouteHandler)
  .openapi(postV1AccountsRoute, postV1AccountsRouteHandler)
  .openapi(getV1AccountsAccountIdRoute, getV1AccountsAccountIdRouteHandler)
  .openapi(patchV1AccountsAccountIdRoute, patchV1AccountsAccountIdRouteHandler)
  .openapi(
    getV1AccountsAccountIdAchRelationshipsRoute,
    getV1AccountsAccountIdAchRelationshipsRouteHandler,
  )
  .openapi(
    postV1AccountsAccountIdAchRelationshipsRoute,
    postV1AccountsAccountIdAchRelationshipsRouteHandler,
  )
  .openapi(
    deleteV1AccountsAccountIdAchRelationshipsAchRelationshipIdRoute,
    deleteV1AccountsAccountIdAchRelationshipsAchRelationshipIdRouteHandler,
  )
  .openapi(
    postV1AccountsAccountIdActionsCloseRoute,
    postV1AccountsAccountIdActionsCloseRouteHandler,
  )
  .openapi(getV1AccountsAccountIdCipRoute, getV1AccountsAccountIdCipRouteHandler)
  .openapi(postV1AccountsAccountIdCipRoute, postV1AccountsAccountIdCipRouteHandler)
  .openapi(getV1AccountsAccountIdDocumentsRoute, getV1AccountsAccountIdDocumentsRouteHandler)
  .openapi(
    getV1AccountsAccountIdDocumentsDocumentIdDownloadRoute,
    getV1AccountsAccountIdDocumentsDocumentIdDownloadRouteHandler,
  )
  .openapi(
    postV1AccountsAccountIdDocumentsUploadRoute,
    postV1AccountsAccountIdDocumentsUploadRouteHandler,
  )
  .openapi(
    getV1AccountsAccountIdDocumentsW8benDocumentIdDownloadRoute,
    getV1AccountsAccountIdDocumentsW8benDocumentIdDownloadRouteHandler,
  )
  .openapi(patchV1AccountsAccountIdOnfidoSdkRoute, patchV1AccountsAccountIdOnfidoSdkRouteHandler)
  .openapi(
    getV1AccountsAccountIdOnfidoSdkTokensRoute,
    getV1AccountsAccountIdOnfidoSdkTokensRouteHandler,
  )
  .openapi(
    postV1AccountsAccountIdOptionsApprovalRoute,
    postV1AccountsAccountIdOptionsApprovalRouteHandler,
  )
  .openapi(
    getV1AccountsAccountIdRecipientBanksRoute,
    getV1AccountsAccountIdRecipientBanksRouteHandler,
  )
  .openapi(
    postV1AccountsAccountIdRecipientBanksRoute,
    postV1AccountsAccountIdRecipientBanksRouteHandler,
  )
  .openapi(
    deleteV1AccountsAccountIdRecipientBanksBankIdRoute,
    deleteV1AccountsAccountIdRecipientBanksBankIdRouteHandler,
  )
  .openapi(
    postV1AccountsAccountIdTokenizationCallbackMintRoute,
    postV1AccountsAccountIdTokenizationCallbackMintRouteHandler,
  )
  .openapi(
    postV1AccountsAccountIdTokenizationCallbackRedeemRoute,
    postV1AccountsAccountIdTokenizationCallbackRedeemRouteHandler,
  )
  .openapi(
    postV1AccountsAccountIdTokenizationMintRoute,
    postV1AccountsAccountIdTokenizationMintRouteHandler,
  )
  .openapi(
    getV1AccountsAccountIdTokenizationRequestsRoute,
    getV1AccountsAccountIdTokenizationRequestsRouteHandler,
  )
  .openapi(
    getV1AccountsAccountIdTokenizationRequestsTokenizationRequestIdRoute,
    getV1AccountsAccountIdTokenizationRequestsTokenizationRequestIdRouteHandler,
  )
  .openapi(
    getV1AccountsAccountIdTokenizationRequestsByClientRequestIdRoute,
    getV1AccountsAccountIdTokenizationRequestsByClientRequestIdRouteHandler,
  )
  .openapi(
    getV1AccountsAccountIdTokenizationRequestsByIssuerRequestIdRoute,
    getV1AccountsAccountIdTokenizationRequestsByIssuerRequestIdRouteHandler,
  )
  .openapi(getV1AccountsAccountIdTransfersRoute, getV1AccountsAccountIdTransfersRouteHandler)
  .openapi(postV1AccountsAccountIdTransfersRoute, postV1AccountsAccountIdTransfersRouteHandler)
  .openapi(
    deleteV1AccountsAccountIdTransfersTransferIdRoute,
    deleteV1AccountsAccountIdTransfersTransferIdRouteHandler,
  )
  .openapi(getV1AccountsAccountIdWalletsRoute, getV1AccountsAccountIdWalletsRouteHandler)
  .openapi(
    getV1AccountsAccountIdWalletsTransfersRoute,
    getV1AccountsAccountIdWalletsTransfersRouteHandler,
  )
  .openapi(
    postV1AccountsAccountIdWalletsTransfersRoute,
    postV1AccountsAccountIdWalletsTransfersRouteHandler,
  )
  .openapi(
    getV1AccountsAccountIdWalletsTransfersTransferIdRoute,
    getV1AccountsAccountIdWalletsTransfersTransferIdRouteHandler,
  )
  .openapi(
    getV1AccountsAccountIdWalletsWhitelistsRoute,
    getV1AccountsAccountIdWalletsWhitelistsRouteHandler,
  )
  .openapi(
    postV1AccountsAccountIdWalletsWhitelistsRoute,
    postV1AccountsAccountIdWalletsWhitelistsRouteHandler,
  )
  .openapi(
    deleteV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdRoute,
    deleteV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdRouteHandler,
  )
  .openapi(
    patchV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdTravelRuleInfoRoute,
    patchV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdTravelRuleInfoRouteHandler,
  )
  .openapi(getV1AccountsActivitiesRoute, getV1AccountsActivitiesRouteHandler)
  .openapi(
    getV1AccountsActivitiesActivityTypeRoute,
    getV1AccountsActivitiesActivityTypeRouteHandler,
  )
  .openapi(
    getV1AccountsIraExcessContributionsRoute,
    getV1AccountsIraExcessContributionsRouteHandler,
  )
  .openapi(getV1AccountsOptionsApprovalsRoute, getV1AccountsOptionsApprovalsRouteHandler)
  .openapi(getV1AccountsPositionsRoute, getV1AccountsPositionsRouteHandler)
  .openapi(postV1AgreementsRoute, postV1AgreementsRouteHandler)
  .openapi(getV1AssetsRoute, getV1AssetsRouteHandler)
  .openapi(getV1AssetsSymbolOrAssetIdRoute, getV1AssetsSymbolOrAssetIdRouteHandler)
  .openapi(getV1AssetsEntryRequirementsRoute, getV1AssetsEntryRequirementsRouteHandler)
  .openapi(getV1AssetsFixedIncomeUsCorporatesRoute, getV1AssetsFixedIncomeUsCorporatesRouteHandler)
  .openapi(getV1AssetsFixedIncomeUsTreasuriesRoute, getV1AssetsFixedIncomeUsTreasuriesRouteHandler)
  .openapi(getV1CalendarRoute, getV1CalendarRouteHandler)
  .openapi(getV1CashInterestAprTiersRoute, getV1CashInterestAprTiersRouteHandler)
  .openapi(getV1ClockRoute, getV1ClockRouteHandler)
  .openapi(getV1CorporateActionsAnnouncementsRoute, getV1CorporateActionsAnnouncementsRouteHandler)
  .openapi(
    getV1CorporateActionsAnnouncementsIdRoute,
    getV1CorporateActionsAnnouncementsIdRouteHandler,
  )
  .openapi(getV1CountryInfoRoute, getV1CountryInfoRouteHandler)
  .openapi(getV1EventsAccountsStatusRoute, getV1EventsAccountsStatusRouteHandler)
  .openapi(getV1EventsJournalsStatusRoute, getV1EventsJournalsStatusRouteHandler)
  .openapi(getV1EventsNtaRoute, getV1EventsNtaRouteHandler)
  .openapi(getV1EventsTransfersStatusRoute, getV1EventsTransfersStatusRouteHandler)
  .openapi(getV1FpslAnalyticsAccountIdLoansRoute, getV1FpslAnalyticsAccountIdLoansRouteHandler)
  .openapi(getV1FpslLoansRoute, getV1FpslLoansRouteHandler)
  .openapi(getV1FpslTiersRoute, getV1FpslTiersRouteHandler)
  .openapi(getV1InstantFundingRoute, getV1InstantFundingRouteHandler)
  .openapi(postV1InstantFundingRoute, postV1InstantFundingRouteHandler)
  .openapi(
    deleteV1InstantFundingInstantFundingIdRoute,
    deleteV1InstantFundingInstantFundingIdRouteHandler,
  )
  .openapi(
    getV1InstantFundingInstantFundingIdRoute,
    getV1InstantFundingInstantFundingIdRouteHandler,
  )
  .openapi(getV1InstantFundingLimitsRoute, getV1InstantFundingLimitsRouteHandler)
  .openapi(getV1InstantFundingLimitsAccountsRoute, getV1InstantFundingLimitsAccountsRouteHandler)
  .openapi(getV1InstantFundingReportsRoute, getV1InstantFundingReportsRouteHandler)
  .openapi(getV1InstantFundingSettlementsRoute, getV1InstantFundingSettlementsRouteHandler)
  .openapi(postV1InstantFundingSettlementsRoute, postV1InstantFundingSettlementsRouteHandler)
  .openapi(
    getV1InstantFundingSettlementsSettlementIdRoute,
    getV1InstantFundingSettlementsSettlementIdRouteHandler,
  )
  .openapi(getV1IposRoute, getV1IposRouteHandler)
  .openapi(getV1IposOfferingReferenceRoute, getV1IposOfferingReferenceRouteHandler)
  .openapi(getV1JitSettlementsRoute, getV1JitSettlementsRouteHandler)
  .openapi(postV1JitSettlementsRoute, postV1JitSettlementsRouteHandler)
  .openapi(getV1JitSettlementsSettlementIdRoute, getV1JitSettlementsSettlementIdRouteHandler)
  .openapi(getV1JournalsRoute, getV1JournalsRouteHandler)
  .openapi(postV1JournalsRoute, postV1JournalsRouteHandler)
  .openapi(deleteV1JournalsJournalIdRoute, deleteV1JournalsJournalIdRouteHandler)
  .openapi(getV1JournalsJournalIdRoute, getV1JournalsJournalIdRouteHandler)
  .openapi(postV1JournalsBatchRoute, postV1JournalsBatchRouteHandler)
  .openapi(postV1JournalsReverseBatchRoute, postV1JournalsReverseBatchRouteHandler)
  .openapi(postV1OauthAuthorizeRoute, postV1OauthAuthorizeRouteHandler)
  .openapi(getV1OauthClientsClientIdRoute, getV1OauthClientsClientIdRouteHandler)
  .openapi(postV1OauthTokenRoute, postV1OauthTokenRouteHandler)
  .openapi(getV1OptionsContractsRoute, getV1OptionsContractsRouteHandler)
  .openapi(getV1OptionsContractsSymbolOrIdRoute, getV1OptionsContractsSymbolOrIdRouteHandler)
  .openapi(getV1RebalancingPortfoliosRoute, getV1RebalancingPortfoliosRouteHandler)
  .openapi(postV1RebalancingPortfoliosRoute, postV1RebalancingPortfoliosRouteHandler)
  .openapi(
    deleteV1RebalancingPortfoliosPortfolioIdRoute,
    deleteV1RebalancingPortfoliosPortfolioIdRouteHandler,
  )
  .openapi(
    getV1RebalancingPortfoliosPortfolioIdRoute,
    getV1RebalancingPortfoliosPortfolioIdRouteHandler,
  )
  .openapi(
    patchV1RebalancingPortfoliosPortfolioIdRoute,
    patchV1RebalancingPortfoliosPortfolioIdRouteHandler,
  )
  .openapi(getV1RebalancingRunsRoute, getV1RebalancingRunsRouteHandler)
  .openapi(postV1RebalancingRunsRoute, postV1RebalancingRunsRouteHandler)
  .openapi(deleteV1RebalancingRunsRunIdRoute, deleteV1RebalancingRunsRunIdRouteHandler)
  .openapi(getV1RebalancingRunsRunIdRoute, getV1RebalancingRunsRunIdRouteHandler)
  .openapi(getV1RebalancingSubscriptionsRoute, getV1RebalancingSubscriptionsRouteHandler)
  .openapi(postV1RebalancingSubscriptionsRoute, postV1RebalancingSubscriptionsRouteHandler)
  .openapi(
    deleteV1RebalancingSubscriptionsSubscriptionIdRoute,
    deleteV1RebalancingSubscriptionsSubscriptionIdRouteHandler,
  )
  .openapi(
    getV1RebalancingSubscriptionsSubscriptionIdRoute,
    getV1RebalancingSubscriptionsSubscriptionIdRouteHandler,
  )
  .openapi(
    getV1ReportingEodAggregatePositionsRoute,
    getV1ReportingEodAggregatePositionsRouteHandler,
  )
  .openapi(getV1ReportingEodCashInterestRoute, getV1ReportingEodCashInterestRouteHandler)
  .openapi(getV1ReportingEodPositionsRoute, getV1ReportingEodPositionsRouteHandler)
  .openapi(postV1TestingIncomingWiresRoute, postV1TestingIncomingWiresRouteHandler)
  .openapi(
    getV1TradingAccountsAccountIdAccountRoute,
    getV1TradingAccountsAccountIdAccountRouteHandler,
  )
  .openapi(
    patchV1TradingAccountsAccountIdAccountConfigurationsRoute,
    patchV1TradingAccountsAccountIdAccountConfigurationsRouteHandler,
  )
  .openapi(
    getV1TradingAccountsAccountIdAccountPortfolioHistoryRoute,
    getV1TradingAccountsAccountIdAccountPortfolioHistoryRouteHandler,
  )
  .openapi(
    getV1TradingAccountsAccountIdLimitsRoute,
    getV1TradingAccountsAccountIdLimitsRouteHandler,
  )
  .openapi(
    deleteV1TradingAccountsAccountIdOrdersRoute,
    deleteV1TradingAccountsAccountIdOrdersRouteHandler,
  )
  .openapi(
    getV1TradingAccountsAccountIdOrdersRoute,
    getV1TradingAccountsAccountIdOrdersRouteHandler,
  )
  .openapi(
    postV1TradingAccountsAccountIdOrdersRoute,
    postV1TradingAccountsAccountIdOrdersRouteHandler,
  )
  .openapi(
    deleteV1TradingAccountsAccountIdOrdersOrderIdRoute,
    deleteV1TradingAccountsAccountIdOrdersOrderIdRouteHandler,
  )
  .openapi(
    getV1TradingAccountsAccountIdOrdersOrderIdRoute,
    getV1TradingAccountsAccountIdOrdersOrderIdRouteHandler,
  )
  .openapi(
    patchV1TradingAccountsAccountIdOrdersOrderIdRoute,
    patchV1TradingAccountsAccountIdOrdersOrderIdRouteHandler,
  )
  .openapi(
    postV1TradingAccountsAccountIdOrdersEstimationRoute,
    postV1TradingAccountsAccountIdOrdersEstimationRouteHandler,
  )
  .openapi(
    getV1TradingAccountsAccountIdOrdersByClientOrderIdRoute,
    getV1TradingAccountsAccountIdOrdersByClientOrderIdRouteHandler,
  )
  .openapi(
    deleteV1TradingAccountsAccountIdPositionsRoute,
    deleteV1TradingAccountsAccountIdPositionsRouteHandler,
  )
  .openapi(
    getV1TradingAccountsAccountIdPositionsRoute,
    getV1TradingAccountsAccountIdPositionsRouteHandler,
  )
  .openapi(
    deleteV1TradingAccountsAccountIdPositionsSymbolOrAssetIdRoute,
    deleteV1TradingAccountsAccountIdPositionsSymbolOrAssetIdRouteHandler,
  )
  .openapi(
    getV1TradingAccountsAccountIdPositionsSymbolOrAssetIdRoute,
    getV1TradingAccountsAccountIdPositionsSymbolOrAssetIdRouteHandler,
  )
  .openapi(
    postV1TradingAccountsAccountIdPositionsSymbolOrContractIdDoNotExerciseRoute,
    postV1TradingAccountsAccountIdPositionsSymbolOrContractIdDoNotExerciseRouteHandler,
  )
  .openapi(
    postV1TradingAccountsAccountIdPositionsSymbolOrContractIdExerciseRoute,
    postV1TradingAccountsAccountIdPositionsSymbolOrContractIdExerciseRouteHandler,
  )
  .openapi(
    getV1TradingAccountsAccountIdWatchlistsRoute,
    getV1TradingAccountsAccountIdWatchlistsRouteHandler,
  )
  .openapi(
    postV1TradingAccountsAccountIdWatchlistsRoute,
    postV1TradingAccountsAccountIdWatchlistsRouteHandler,
  )
  .openapi(
    deleteV1TradingAccountsAccountIdWatchlistsWatchlistIdRoute,
    deleteV1TradingAccountsAccountIdWatchlistsWatchlistIdRouteHandler,
  )
  .openapi(
    getV1TradingAccountsAccountIdWatchlistsWatchlistIdRoute,
    getV1TradingAccountsAccountIdWatchlistsWatchlistIdRouteHandler,
  )
  .openapi(
    postV1TradingAccountsAccountIdWatchlistsWatchlistIdRoute,
    postV1TradingAccountsAccountIdWatchlistsWatchlistIdRouteHandler,
  )
  .openapi(
    putV1TradingAccountsAccountIdWatchlistsWatchlistIdRoute,
    putV1TradingAccountsAccountIdWatchlistsWatchlistIdRouteHandler,
  )
  .openapi(
    deleteV1TradingAccountsAccountIdWatchlistsWatchlistIdSymbolRoute,
    deleteV1TradingAccountsAccountIdWatchlistsWatchlistIdSymbolRouteHandler,
  )
  .openapi(getV1TransfersJitLedgerIdBalancesRoute, getV1TransfersJitLedgerIdBalancesRouteHandler)
  .openapi(getV1TransfersJitLedgersRoute, getV1TransfersJitLedgersRouteHandler)
  .openapi(getV1TransfersJitLimitsRoute, getV1TransfersJitLimitsRouteHandler)
  .openapi(getV1TransfersJitReportsRoute, getV1TransfersJitReportsRouteHandler)
  .openapi(getV1WalletsFeesEstimateRoute, getV1WalletsFeesEstimateRouteHandler)
  .openapi(getV1WalletsTravelRuleVaspsRoute, getV1WalletsTravelRuleVaspsRouteHandler)
  .openapi(
    getV2beta1AccountsAccountIdEventsActivitiesEventIdRoute,
    getV2beta1AccountsAccountIdEventsActivitiesEventIdRouteHandler,
  )
  .openapi(getV2beta1EventsActivitiesRoute, getV2beta1EventsActivitiesRouteHandler)
  .openapi(getV2CalendarMarketRoute, getV2CalendarMarketRouteHandler)
  .openapi(getV2ClockRoute, getV2ClockRouteHandler)
  .openapi(getV2EventsAdminActionsRoute, getV2EventsAdminActionsRouteHandler)
  .openapi(getV2EventsFundingStatusRoute, getV2EventsFundingStatusRouteHandler)
  .openapi(getV2EventsIposRoute, getV2EventsIposRouteHandler)
  .openapi(getV2EventsJournalsStatusRoute, getV2EventsJournalsStatusRouteHandler)
  .openapi(getV2EventsRebalancerRoute, getV2EventsRebalancerRouteHandler)
  .openapi(getV2EventsSystemRoute, getV2EventsSystemRouteHandler)
  .openapi(getV2EventsTradesRoute, getV2EventsTradesRouteHandler)

export default app
