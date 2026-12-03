import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getV2AccountsRoute,
  postV2AccountsRoute,
  getV2AccountsAccountIdRoute,
  getV2AccountsAccountIdPolicyRoute,
  putV2AccountsAccountIdPolicyRoute,
  deleteV2AccountsAccountIdPolicyRoute,
  getV2AccountsAccountIdBalancesRoute,
  getV2AccountsAccountIdBalancesAssetRoute,
  postV2CustomersRoute,
  getV2CustomersRoute,
  getV2CustomersRequirementsRoute,
  getV2CustomersCustomerIdRoute,
  deleteV2CustomersCustomerIdRoute,
  putV2CustomersCustomerIdRoute,
  getV2DepositDestinationsRoute,
  postV2DepositDestinationsRoute,
  getV2DepositDestinationsDepositDestinationIdRoute,
  postV2TransfersRoute,
  getV2TransfersRoute,
  getV2TransfersTransferIdRoute,
  postV2TransfersTransferIdExecuteRoute,
  postV2TransfersTransferIdTravelRuleRoute,
  postV2PaymentSessionsRoute,
  getV2PaymentSessionsRoute,
  getV2PaymentSessionsPaymentSessionIdRoute,
  postV2PaymentSessionsPaymentSessionIdCancelRoute,
  getV2PaymentSessionsPaymentSessionIdAuthorizationsWalletOptionsRoute,
  postV2PaymentSessionsPaymentSessionIdAuthorizationsWalletRoute,
  postV2PaymentSessionsPaymentSessionIdAuthorizationsX402Route,
  postV2PaymentSessionsPaymentSessionIdAuthorizationsCoinbaseRoute,
  postV2PaymentSessionsPaymentSessionIdAuthorizationsMandateRoute,
  getV2PaymentSessionsPaymentSessionIdAuthorizationsRoute,
  getV2PaymentSessionsPaymentSessionIdAuthorizationsAuthorizationIdRoute,
  postV2PaymentSessionsPaymentSessionIdCapturesRoute,
  getV2PaymentSessionsPaymentSessionIdCapturesRoute,
  getV2PaymentSessionsPaymentSessionIdCapturesCaptureIdRoute,
  postV2PaymentSessionsPaymentSessionIdVoidsRoute,
  getV2PaymentSessionsPaymentSessionIdVoidsRoute,
  getV2PaymentSessionsPaymentSessionIdVoidsVoidIdRoute,
  postV2PaymentSessionsPaymentSessionIdRefundsRoute,
  getV2PaymentSessionsPaymentSessionIdRefundsRoute,
  getV2PaymentSessionsPaymentSessionIdRefundsRefundIdRoute,
  postV2MandatesRoute,
  getV2MandatesRoute,
  getV2MandatesMandateIdRoute,
  postV2MandatesMandateIdCancelRoute,
  getV2MandatesMandateIdRevocationsRoute,
  getV2MandatesMandateIdRevocationsRevocationIdRoute,
  postV2MandatesMandateIdRevocationsWalletRoute,
  getV2MandatesMandateIdRevocationsWalletOptionsRoute,
  getV2MandatesMandateIdApprovalsRoute,
  getV2MandatesMandateIdApprovalsApprovalIdRoute,
  postV2MandatesMandateIdApprovalsWalletRoute,
  getV2MandatesMandateIdApprovalsWalletOptionsRoute,
  postV2AcceptanceTopUpLinksRoute,
  postV2DisbursementsRoute,
  getV2DisbursementsRoute,
  getV2DisbursementsDisbursementIdRoute,
  postV2EndUsersRoute,
  getV2EndUsersRoute,
  postV2EndUsersAuthValidateTokenRoute,
  getV2EndUsersUserIdRoute,
  getV2EndUsersLookupRoute,
  postV2EndUsersUserIdEvmRoute,
  postV2EndUsersUserIdEvmSmartAccountRoute,
  postV2EndUsersUserIdSolanaRoute,
  postV2EndUsersImportRoute,
  getV2EmbeddedWalletApiEvmBorrowProductsRoute,
  getV2EmbeddedWalletApiEvmBorrowProductsBorrowProductIdRoute,
  postV2EmbeddedWalletApiEndUsersUserIdEvmSignTransactionRoute,
  postV2EmbeddedWalletApiEndUsersUserIdEvmSendTransactionRoute,
  postV2EmbeddedWalletApiEndUsersUserIdEvmAddressSendAssetRoute,
  getV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendPositionsRoute,
  postV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendDepositRoute,
  postV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendWithdrawRoute,
  postV2EmbeddedWalletApiEndUsersUserIdEvmSignMessageRoute,
  postV2EmbeddedWalletApiEndUsersUserIdEvmSignTypedDataRoute,
  getV2EmbeddedWalletApiEndUsersUserIdDelegationRoute,
  deleteV2EmbeddedWalletApiEndUsersUserIdDelegationRoute,
  postV2EmbeddedWalletApiEndUsersUserIdDelegationRevokeRoute,
  postV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRoute,
  getV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRoute,
  deleteV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRoute,
  postV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRevokeRoute,
  postV2EmbeddedWalletApiEndUsersUserIdEvmEip7702DelegationRoute,
  getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressUserOperationsUserOpHashRoute,
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressSendRoute,
  getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsRoute,
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsRoute,
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsAdjustRoute,
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsCloseRoute,
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendDepositRoute,
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendWithdrawRoute,
  postV2EmbeddedWalletApiEndUsersUserIdSolanaSignMessageRoute,
  postV2EmbeddedWalletApiEndUsersUserIdSolanaSignTransactionRoute,
  postV2EmbeddedWalletApiEndUsersUserIdSolanaSignX402PaymentRoute,
  postV2EmbeddedWalletApiEndUsersUserIdSolanaSendTransactionRoute,
  postV2EmbeddedWalletApiEndUsersUserIdSolanaAddressSendAssetRoute,
  getV2EvmAccountsRoute,
  postV2EvmAccountsRoute,
  getV2EvmAccountsAddressRoute,
  putV2EvmAccountsAddressRoute,
  getV2EvmAccountsByNameNameRoute,
  postV2EvmAccountsAddressSendTransactionRoute,
  postV2EvmAccountsAddressSignTransactionRoute,
  postV2EvmAccountsAddressSignRoute,
  postV2EvmAccountsAddressSignMessageRoute,
  postV2EvmAccountsAddressSignTypedDataRoute,
  postV2EvmAccountsAddressEip7702DelegationRoute,
  getV2EvmEip7702DelegationOperationsDelegationOperationIdRoute,
  getV2EvmSmartAccountsRoute,
  postV2EvmSmartAccountsRoute,
  getV2EvmSmartAccountsByNameNameRoute,
  postV2EvmAccountsImportRoute,
  postV2EvmAccountsAddressExportRoute,
  postV2EvmAccountsExportByNameNameRoute,
  getV2EvmSmartAccountsAddressRoute,
  putV2EvmSmartAccountsAddressRoute,
  postV2EvmSmartAccountsAddressUserOperationsRoute,
  postV2EvmSmartAccountsAddressUserOperationsPrepareAndSendRoute,
  getV2EvmSmartAccountsAddressUserOperationsUserOpHashRoute,
  postV2EvmSmartAccountsAddressUserOperationsUserOpHashSendRoute,
  postV2EvmSmartAccountsAddressSpendPermissionsRoute,
  getV2EvmSmartAccountsAddressSpendPermissionsListRoute,
  postV2EvmSmartAccountsAddressSpendPermissionsRevokeRoute,
  getV2LendVaultsRoute,
  getV2LendVaultsVaultIdRoute,
  getV2LendPositionsRoute,
  postV2EvmAccountsAddressLendRedeemFeesRoute,
  postV2EvmSmartAccountsAddressLendRedeemFeesRoute,
  postV2EvmAccountsAddressLendDepositRoute,
  postV2EvmSmartAccountsAddressLendDepositRoute,
  postV2EvmAccountsAddressLendWithdrawRoute,
  postV2EvmSmartAccountsAddressLendWithdrawRoute,
  getV2EvmSwapsQuoteRoute,
  postV2EvmSwapsRoute,
  getV2EvmTokenBalancesNetworkAddressRoute,
  postV2EvmFaucetRoute,
  getV2PolicyEnginePoliciesRoute,
  postV2PolicyEnginePoliciesRoute,
  postV2PolicyEngineSimulateRoute,
  getV2PolicyEnginePoliciesPolicyIdRoute,
  deleteV2PolicyEnginePoliciesPolicyIdRoute,
  putV2PolicyEnginePoliciesPolicyIdRoute,
  postV2PolicyEnginePoliciesPolicyIdPauseRoute,
  postV2PolicyEnginePoliciesPolicyIdResumeRoute,
  getV2SolanaAccountsRoute,
  postV2SolanaAccountsRoute,
  getV2SolanaAccountsAddressRoute,
  putV2SolanaAccountsAddressRoute,
  getV2SolanaAccountsByNameNameRoute,
  postV2SolanaAccountsImportRoute,
  postV2SolanaAccountsAddressExportRoute,
  postV2SolanaAccountsExportByNameNameRoute,
  postV2SolanaAccountsAddressSignTransactionRoute,
  postV2SolanaAccountsAddressSignMessageRoute,
  postV2SolanaAccountsSendTransactionRoute,
  postV2SolanaFaucetRoute,
  getV2SolanaTokenBalancesNetworkAddressRoute,
  postV2DataQueryRunRoute,
  getV2DataQueryGrammarRoute,
  getV2DataQuerySchemaRoute,
  getV2DataEvmTokenOwnershipNetworkAddressRoute,
  getV2DataEvmTokenBalancesNetworkAddressRoute,
  getV2DataWebhooksSubscriptionsRoute,
  postV2DataWebhooksSubscriptionsRoute,
  getV2DataWebhooksSubscriptionsSubscriptionIdRoute,
  putV2DataWebhooksSubscriptionsSubscriptionIdRoute,
  deleteV2DataWebhooksSubscriptionsSubscriptionIdRoute,
  getV2DataWebhooksSubscriptionsSubscriptionIdEventsRoute,
  getV2DataWebhooksSubscriptionsSubscriptionIdMatchesRoute,
  getV2DataWebhooksSubscriptionsSubscriptionIdMatchesMatchIdRoute,
  getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesRoute,
  getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesDeliveryIdRoute,
  postV2X402VerifyRoute,
  postV2X402SettleRoute,
  getV2X402SupportedRoute,
  getV2X402DiscoveryResourcesRoute,
  getV2X402DiscoveryMerchantRoute,
  getV2X402DiscoverySearchRoute,
  postV2X402DiscoveryMcpRoute,
  getV2X402DiscoveryBundlesRoute,
  getV2X402DiscoveryBundlesBundleSlugRoute,
  postV2X402ValidateRoute,
  postV2OnrampVerificationsRoute,
  postV2OnrampVerificationsVerificationIdSubmitRoute,
  postV2OnrampOrdersRoute,
  getV2OnrampOrdersOrderIdRoute,
  postV2OnrampSessionsRoute,
  postV2OnrampMobileSessionsChallengesRoute,
  postV2OnrampMobileSessionsRoute,
  postV2OnrampMobileAttestationChallengesRoute,
  postV2OnrampMobileAttestationRegistrationsRoute,
  postV2OnrampLimitsRoute,
  postV2OnrampLimitsUpgradeRoute,
  getV2PaymentMethodsRoute,
  getV2PaymentMethodsPaymentMethodIdRoute,
} from './routes'
import {
  getV2AccountsRouteHandler,
  postV2AccountsRouteHandler,
  getV2AccountsAccountIdRouteHandler,
  getV2AccountsAccountIdPolicyRouteHandler,
  putV2AccountsAccountIdPolicyRouteHandler,
  deleteV2AccountsAccountIdPolicyRouteHandler,
  getV2AccountsAccountIdBalancesRouteHandler,
  getV2AccountsAccountIdBalancesAssetRouteHandler,
  postV2CustomersRouteHandler,
  getV2CustomersRouteHandler,
  getV2CustomersRequirementsRouteHandler,
  getV2CustomersCustomerIdRouteHandler,
  deleteV2CustomersCustomerIdRouteHandler,
  putV2CustomersCustomerIdRouteHandler,
  getV2DepositDestinationsRouteHandler,
  postV2DepositDestinationsRouteHandler,
  getV2DepositDestinationsDepositDestinationIdRouteHandler,
  postV2TransfersRouteHandler,
  getV2TransfersRouteHandler,
  getV2TransfersTransferIdRouteHandler,
  postV2TransfersTransferIdExecuteRouteHandler,
  postV2TransfersTransferIdTravelRuleRouteHandler,
  postV2PaymentSessionsRouteHandler,
  getV2PaymentSessionsRouteHandler,
  getV2PaymentSessionsPaymentSessionIdRouteHandler,
  postV2PaymentSessionsPaymentSessionIdCancelRouteHandler,
  getV2PaymentSessionsPaymentSessionIdAuthorizationsWalletOptionsRouteHandler,
  postV2PaymentSessionsPaymentSessionIdAuthorizationsWalletRouteHandler,
  postV2PaymentSessionsPaymentSessionIdAuthorizationsX402RouteHandler,
  postV2PaymentSessionsPaymentSessionIdAuthorizationsCoinbaseRouteHandler,
  postV2PaymentSessionsPaymentSessionIdAuthorizationsMandateRouteHandler,
  getV2PaymentSessionsPaymentSessionIdAuthorizationsRouteHandler,
  getV2PaymentSessionsPaymentSessionIdAuthorizationsAuthorizationIdRouteHandler,
  postV2PaymentSessionsPaymentSessionIdCapturesRouteHandler,
  getV2PaymentSessionsPaymentSessionIdCapturesRouteHandler,
  getV2PaymentSessionsPaymentSessionIdCapturesCaptureIdRouteHandler,
  postV2PaymentSessionsPaymentSessionIdVoidsRouteHandler,
  getV2PaymentSessionsPaymentSessionIdVoidsRouteHandler,
  getV2PaymentSessionsPaymentSessionIdVoidsVoidIdRouteHandler,
  postV2PaymentSessionsPaymentSessionIdRefundsRouteHandler,
  getV2PaymentSessionsPaymentSessionIdRefundsRouteHandler,
  getV2PaymentSessionsPaymentSessionIdRefundsRefundIdRouteHandler,
  postV2MandatesRouteHandler,
  getV2MandatesRouteHandler,
  getV2MandatesMandateIdRouteHandler,
  postV2MandatesMandateIdCancelRouteHandler,
  getV2MandatesMandateIdRevocationsRouteHandler,
  getV2MandatesMandateIdRevocationsRevocationIdRouteHandler,
  postV2MandatesMandateIdRevocationsWalletRouteHandler,
  getV2MandatesMandateIdRevocationsWalletOptionsRouteHandler,
  getV2MandatesMandateIdApprovalsRouteHandler,
  getV2MandatesMandateIdApprovalsApprovalIdRouteHandler,
  postV2MandatesMandateIdApprovalsWalletRouteHandler,
  getV2MandatesMandateIdApprovalsWalletOptionsRouteHandler,
  postV2AcceptanceTopUpLinksRouteHandler,
  postV2DisbursementsRouteHandler,
  getV2DisbursementsRouteHandler,
  getV2DisbursementsDisbursementIdRouteHandler,
  postV2EndUsersRouteHandler,
  getV2EndUsersRouteHandler,
  postV2EndUsersAuthValidateTokenRouteHandler,
  getV2EndUsersUserIdRouteHandler,
  getV2EndUsersLookupRouteHandler,
  postV2EndUsersUserIdEvmRouteHandler,
  postV2EndUsersUserIdEvmSmartAccountRouteHandler,
  postV2EndUsersUserIdSolanaRouteHandler,
  postV2EndUsersImportRouteHandler,
  getV2EmbeddedWalletApiEvmBorrowProductsRouteHandler,
  getV2EmbeddedWalletApiEvmBorrowProductsBorrowProductIdRouteHandler,
  postV2EmbeddedWalletApiEndUsersUserIdEvmSignTransactionRouteHandler,
  postV2EmbeddedWalletApiEndUsersUserIdEvmSendTransactionRouteHandler,
  postV2EmbeddedWalletApiEndUsersUserIdEvmAddressSendAssetRouteHandler,
  getV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendPositionsRouteHandler,
  postV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendDepositRouteHandler,
  postV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendWithdrawRouteHandler,
  postV2EmbeddedWalletApiEndUsersUserIdEvmSignMessageRouteHandler,
  postV2EmbeddedWalletApiEndUsersUserIdEvmSignTypedDataRouteHandler,
  getV2EmbeddedWalletApiEndUsersUserIdDelegationRouteHandler,
  deleteV2EmbeddedWalletApiEndUsersUserIdDelegationRouteHandler,
  postV2EmbeddedWalletApiEndUsersUserIdDelegationRevokeRouteHandler,
  postV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRouteHandler,
  getV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRouteHandler,
  deleteV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRouteHandler,
  postV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRevokeRouteHandler,
  postV2EmbeddedWalletApiEndUsersUserIdEvmEip7702DelegationRouteHandler,
  getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressUserOperationsUserOpHashRouteHandler,
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressSendRouteHandler,
  getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsRouteHandler,
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsRouteHandler,
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsAdjustRouteHandler,
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsCloseRouteHandler,
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendDepositRouteHandler,
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendWithdrawRouteHandler,
  postV2EmbeddedWalletApiEndUsersUserIdSolanaSignMessageRouteHandler,
  postV2EmbeddedWalletApiEndUsersUserIdSolanaSignTransactionRouteHandler,
  postV2EmbeddedWalletApiEndUsersUserIdSolanaSignX402PaymentRouteHandler,
  postV2EmbeddedWalletApiEndUsersUserIdSolanaSendTransactionRouteHandler,
  postV2EmbeddedWalletApiEndUsersUserIdSolanaAddressSendAssetRouteHandler,
  getV2EvmAccountsRouteHandler,
  postV2EvmAccountsRouteHandler,
  getV2EvmAccountsAddressRouteHandler,
  putV2EvmAccountsAddressRouteHandler,
  getV2EvmAccountsByNameNameRouteHandler,
  postV2EvmAccountsAddressSendTransactionRouteHandler,
  postV2EvmAccountsAddressSignTransactionRouteHandler,
  postV2EvmAccountsAddressSignRouteHandler,
  postV2EvmAccountsAddressSignMessageRouteHandler,
  postV2EvmAccountsAddressSignTypedDataRouteHandler,
  postV2EvmAccountsAddressEip7702DelegationRouteHandler,
  getV2EvmEip7702DelegationOperationsDelegationOperationIdRouteHandler,
  getV2EvmSmartAccountsRouteHandler,
  postV2EvmSmartAccountsRouteHandler,
  getV2EvmSmartAccountsByNameNameRouteHandler,
  postV2EvmAccountsImportRouteHandler,
  postV2EvmAccountsAddressExportRouteHandler,
  postV2EvmAccountsExportByNameNameRouteHandler,
  getV2EvmSmartAccountsAddressRouteHandler,
  putV2EvmSmartAccountsAddressRouteHandler,
  postV2EvmSmartAccountsAddressUserOperationsRouteHandler,
  postV2EvmSmartAccountsAddressUserOperationsPrepareAndSendRouteHandler,
  getV2EvmSmartAccountsAddressUserOperationsUserOpHashRouteHandler,
  postV2EvmSmartAccountsAddressUserOperationsUserOpHashSendRouteHandler,
  postV2EvmSmartAccountsAddressSpendPermissionsRouteHandler,
  getV2EvmSmartAccountsAddressSpendPermissionsListRouteHandler,
  postV2EvmSmartAccountsAddressSpendPermissionsRevokeRouteHandler,
  getV2LendVaultsRouteHandler,
  getV2LendVaultsVaultIdRouteHandler,
  getV2LendPositionsRouteHandler,
  postV2EvmAccountsAddressLendRedeemFeesRouteHandler,
  postV2EvmSmartAccountsAddressLendRedeemFeesRouteHandler,
  postV2EvmAccountsAddressLendDepositRouteHandler,
  postV2EvmSmartAccountsAddressLendDepositRouteHandler,
  postV2EvmAccountsAddressLendWithdrawRouteHandler,
  postV2EvmSmartAccountsAddressLendWithdrawRouteHandler,
  getV2EvmSwapsQuoteRouteHandler,
  postV2EvmSwapsRouteHandler,
  getV2EvmTokenBalancesNetworkAddressRouteHandler,
  postV2EvmFaucetRouteHandler,
  getV2PolicyEnginePoliciesRouteHandler,
  postV2PolicyEnginePoliciesRouteHandler,
  postV2PolicyEngineSimulateRouteHandler,
  getV2PolicyEnginePoliciesPolicyIdRouteHandler,
  deleteV2PolicyEnginePoliciesPolicyIdRouteHandler,
  putV2PolicyEnginePoliciesPolicyIdRouteHandler,
  postV2PolicyEnginePoliciesPolicyIdPauseRouteHandler,
  postV2PolicyEnginePoliciesPolicyIdResumeRouteHandler,
  getV2SolanaAccountsRouteHandler,
  postV2SolanaAccountsRouteHandler,
  getV2SolanaAccountsAddressRouteHandler,
  putV2SolanaAccountsAddressRouteHandler,
  getV2SolanaAccountsByNameNameRouteHandler,
  postV2SolanaAccountsImportRouteHandler,
  postV2SolanaAccountsAddressExportRouteHandler,
  postV2SolanaAccountsExportByNameNameRouteHandler,
  postV2SolanaAccountsAddressSignTransactionRouteHandler,
  postV2SolanaAccountsAddressSignMessageRouteHandler,
  postV2SolanaAccountsSendTransactionRouteHandler,
  postV2SolanaFaucetRouteHandler,
  getV2SolanaTokenBalancesNetworkAddressRouteHandler,
  postV2DataQueryRunRouteHandler,
  getV2DataQueryGrammarRouteHandler,
  getV2DataQuerySchemaRouteHandler,
  getV2DataEvmTokenOwnershipNetworkAddressRouteHandler,
  getV2DataEvmTokenBalancesNetworkAddressRouteHandler,
  getV2DataWebhooksSubscriptionsRouteHandler,
  postV2DataWebhooksSubscriptionsRouteHandler,
  getV2DataWebhooksSubscriptionsSubscriptionIdRouteHandler,
  putV2DataWebhooksSubscriptionsSubscriptionIdRouteHandler,
  deleteV2DataWebhooksSubscriptionsSubscriptionIdRouteHandler,
  getV2DataWebhooksSubscriptionsSubscriptionIdEventsRouteHandler,
  getV2DataWebhooksSubscriptionsSubscriptionIdMatchesRouteHandler,
  getV2DataWebhooksSubscriptionsSubscriptionIdMatchesMatchIdRouteHandler,
  getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesRouteHandler,
  getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesDeliveryIdRouteHandler,
  postV2X402VerifyRouteHandler,
  postV2X402SettleRouteHandler,
  getV2X402SupportedRouteHandler,
  getV2X402DiscoveryResourcesRouteHandler,
  getV2X402DiscoveryMerchantRouteHandler,
  getV2X402DiscoverySearchRouteHandler,
  postV2X402DiscoveryMcpRouteHandler,
  getV2X402DiscoveryBundlesRouteHandler,
  getV2X402DiscoveryBundlesBundleSlugRouteHandler,
  postV2X402ValidateRouteHandler,
  postV2OnrampVerificationsRouteHandler,
  postV2OnrampVerificationsVerificationIdSubmitRouteHandler,
  postV2OnrampOrdersRouteHandler,
  getV2OnrampOrdersOrderIdRouteHandler,
  postV2OnrampSessionsRouteHandler,
  postV2OnrampMobileSessionsChallengesRouteHandler,
  postV2OnrampMobileSessionsRouteHandler,
  postV2OnrampMobileAttestationChallengesRouteHandler,
  postV2OnrampMobileAttestationRegistrationsRouteHandler,
  postV2OnrampLimitsRouteHandler,
  postV2OnrampLimitsUpgradeRouteHandler,
  getV2PaymentMethodsRouteHandler,
  getV2PaymentMethodsPaymentMethodIdRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getV2AccountsRoute, getV2AccountsRouteHandler)
  .openapi(postV2AccountsRoute, postV2AccountsRouteHandler)
  .openapi(getV2AccountsAccountIdRoute, getV2AccountsAccountIdRouteHandler)
  .openapi(getV2AccountsAccountIdPolicyRoute, getV2AccountsAccountIdPolicyRouteHandler)
  .openapi(putV2AccountsAccountIdPolicyRoute, putV2AccountsAccountIdPolicyRouteHandler)
  .openapi(deleteV2AccountsAccountIdPolicyRoute, deleteV2AccountsAccountIdPolicyRouteHandler)
  .openapi(getV2AccountsAccountIdBalancesRoute, getV2AccountsAccountIdBalancesRouteHandler)
  .openapi(
    getV2AccountsAccountIdBalancesAssetRoute,
    getV2AccountsAccountIdBalancesAssetRouteHandler,
  )
  .openapi(postV2CustomersRoute, postV2CustomersRouteHandler)
  .openapi(getV2CustomersRoute, getV2CustomersRouteHandler)
  .openapi(getV2CustomersRequirementsRoute, getV2CustomersRequirementsRouteHandler)
  .openapi(getV2CustomersCustomerIdRoute, getV2CustomersCustomerIdRouteHandler)
  .openapi(deleteV2CustomersCustomerIdRoute, deleteV2CustomersCustomerIdRouteHandler)
  .openapi(putV2CustomersCustomerIdRoute, putV2CustomersCustomerIdRouteHandler)
  .openapi(getV2DepositDestinationsRoute, getV2DepositDestinationsRouteHandler)
  .openapi(postV2DepositDestinationsRoute, postV2DepositDestinationsRouteHandler)
  .openapi(
    getV2DepositDestinationsDepositDestinationIdRoute,
    getV2DepositDestinationsDepositDestinationIdRouteHandler,
  )
  .openapi(postV2TransfersRoute, postV2TransfersRouteHandler)
  .openapi(getV2TransfersRoute, getV2TransfersRouteHandler)
  .openapi(getV2TransfersTransferIdRoute, getV2TransfersTransferIdRouteHandler)
  .openapi(postV2TransfersTransferIdExecuteRoute, postV2TransfersTransferIdExecuteRouteHandler)
  .openapi(
    postV2TransfersTransferIdTravelRuleRoute,
    postV2TransfersTransferIdTravelRuleRouteHandler,
  )
  .openapi(postV2PaymentSessionsRoute, postV2PaymentSessionsRouteHandler)
  .openapi(getV2PaymentSessionsRoute, getV2PaymentSessionsRouteHandler)
  .openapi(
    getV2PaymentSessionsPaymentSessionIdRoute,
    getV2PaymentSessionsPaymentSessionIdRouteHandler,
  )
  .openapi(
    postV2PaymentSessionsPaymentSessionIdCancelRoute,
    postV2PaymentSessionsPaymentSessionIdCancelRouteHandler,
  )
  .openapi(
    getV2PaymentSessionsPaymentSessionIdAuthorizationsWalletOptionsRoute,
    getV2PaymentSessionsPaymentSessionIdAuthorizationsWalletOptionsRouteHandler,
  )
  .openapi(
    postV2PaymentSessionsPaymentSessionIdAuthorizationsWalletRoute,
    postV2PaymentSessionsPaymentSessionIdAuthorizationsWalletRouteHandler,
  )
  .openapi(
    postV2PaymentSessionsPaymentSessionIdAuthorizationsX402Route,
    postV2PaymentSessionsPaymentSessionIdAuthorizationsX402RouteHandler,
  )
  .openapi(
    postV2PaymentSessionsPaymentSessionIdAuthorizationsCoinbaseRoute,
    postV2PaymentSessionsPaymentSessionIdAuthorizationsCoinbaseRouteHandler,
  )
  .openapi(
    postV2PaymentSessionsPaymentSessionIdAuthorizationsMandateRoute,
    postV2PaymentSessionsPaymentSessionIdAuthorizationsMandateRouteHandler,
  )
  .openapi(
    getV2PaymentSessionsPaymentSessionIdAuthorizationsRoute,
    getV2PaymentSessionsPaymentSessionIdAuthorizationsRouteHandler,
  )
  .openapi(
    getV2PaymentSessionsPaymentSessionIdAuthorizationsAuthorizationIdRoute,
    getV2PaymentSessionsPaymentSessionIdAuthorizationsAuthorizationIdRouteHandler,
  )
  .openapi(
    postV2PaymentSessionsPaymentSessionIdCapturesRoute,
    postV2PaymentSessionsPaymentSessionIdCapturesRouteHandler,
  )
  .openapi(
    getV2PaymentSessionsPaymentSessionIdCapturesRoute,
    getV2PaymentSessionsPaymentSessionIdCapturesRouteHandler,
  )
  .openapi(
    getV2PaymentSessionsPaymentSessionIdCapturesCaptureIdRoute,
    getV2PaymentSessionsPaymentSessionIdCapturesCaptureIdRouteHandler,
  )
  .openapi(
    postV2PaymentSessionsPaymentSessionIdVoidsRoute,
    postV2PaymentSessionsPaymentSessionIdVoidsRouteHandler,
  )
  .openapi(
    getV2PaymentSessionsPaymentSessionIdVoidsRoute,
    getV2PaymentSessionsPaymentSessionIdVoidsRouteHandler,
  )
  .openapi(
    getV2PaymentSessionsPaymentSessionIdVoidsVoidIdRoute,
    getV2PaymentSessionsPaymentSessionIdVoidsVoidIdRouteHandler,
  )
  .openapi(
    postV2PaymentSessionsPaymentSessionIdRefundsRoute,
    postV2PaymentSessionsPaymentSessionIdRefundsRouteHandler,
  )
  .openapi(
    getV2PaymentSessionsPaymentSessionIdRefundsRoute,
    getV2PaymentSessionsPaymentSessionIdRefundsRouteHandler,
  )
  .openapi(
    getV2PaymentSessionsPaymentSessionIdRefundsRefundIdRoute,
    getV2PaymentSessionsPaymentSessionIdRefundsRefundIdRouteHandler,
  )
  .openapi(postV2MandatesRoute, postV2MandatesRouteHandler)
  .openapi(getV2MandatesRoute, getV2MandatesRouteHandler)
  .openapi(getV2MandatesMandateIdRoute, getV2MandatesMandateIdRouteHandler)
  .openapi(postV2MandatesMandateIdCancelRoute, postV2MandatesMandateIdCancelRouteHandler)
  .openapi(getV2MandatesMandateIdRevocationsRoute, getV2MandatesMandateIdRevocationsRouteHandler)
  .openapi(
    getV2MandatesMandateIdRevocationsRevocationIdRoute,
    getV2MandatesMandateIdRevocationsRevocationIdRouteHandler,
  )
  .openapi(
    postV2MandatesMandateIdRevocationsWalletRoute,
    postV2MandatesMandateIdRevocationsWalletRouteHandler,
  )
  .openapi(
    getV2MandatesMandateIdRevocationsWalletOptionsRoute,
    getV2MandatesMandateIdRevocationsWalletOptionsRouteHandler,
  )
  .openapi(getV2MandatesMandateIdApprovalsRoute, getV2MandatesMandateIdApprovalsRouteHandler)
  .openapi(
    getV2MandatesMandateIdApprovalsApprovalIdRoute,
    getV2MandatesMandateIdApprovalsApprovalIdRouteHandler,
  )
  .openapi(
    postV2MandatesMandateIdApprovalsWalletRoute,
    postV2MandatesMandateIdApprovalsWalletRouteHandler,
  )
  .openapi(
    getV2MandatesMandateIdApprovalsWalletOptionsRoute,
    getV2MandatesMandateIdApprovalsWalletOptionsRouteHandler,
  )
  .openapi(postV2AcceptanceTopUpLinksRoute, postV2AcceptanceTopUpLinksRouteHandler)
  .openapi(postV2DisbursementsRoute, postV2DisbursementsRouteHandler)
  .openapi(getV2DisbursementsRoute, getV2DisbursementsRouteHandler)
  .openapi(getV2DisbursementsDisbursementIdRoute, getV2DisbursementsDisbursementIdRouteHandler)
  .openapi(postV2EndUsersRoute, postV2EndUsersRouteHandler)
  .openapi(getV2EndUsersRoute, getV2EndUsersRouteHandler)
  .openapi(postV2EndUsersAuthValidateTokenRoute, postV2EndUsersAuthValidateTokenRouteHandler)
  .openapi(getV2EndUsersUserIdRoute, getV2EndUsersUserIdRouteHandler)
  .openapi(getV2EndUsersLookupRoute, getV2EndUsersLookupRouteHandler)
  .openapi(postV2EndUsersUserIdEvmRoute, postV2EndUsersUserIdEvmRouteHandler)
  .openapi(
    postV2EndUsersUserIdEvmSmartAccountRoute,
    postV2EndUsersUserIdEvmSmartAccountRouteHandler,
  )
  .openapi(postV2EndUsersUserIdSolanaRoute, postV2EndUsersUserIdSolanaRouteHandler)
  .openapi(postV2EndUsersImportRoute, postV2EndUsersImportRouteHandler)
  .openapi(
    getV2EmbeddedWalletApiEvmBorrowProductsRoute,
    getV2EmbeddedWalletApiEvmBorrowProductsRouteHandler,
  )
  .openapi(
    getV2EmbeddedWalletApiEvmBorrowProductsBorrowProductIdRoute,
    getV2EmbeddedWalletApiEvmBorrowProductsBorrowProductIdRouteHandler,
  )
  .openapi(
    postV2EmbeddedWalletApiEndUsersUserIdEvmSignTransactionRoute,
    postV2EmbeddedWalletApiEndUsersUserIdEvmSignTransactionRouteHandler,
  )
  .openapi(
    postV2EmbeddedWalletApiEndUsersUserIdEvmSendTransactionRoute,
    postV2EmbeddedWalletApiEndUsersUserIdEvmSendTransactionRouteHandler,
  )
  .openapi(
    postV2EmbeddedWalletApiEndUsersUserIdEvmAddressSendAssetRoute,
    postV2EmbeddedWalletApiEndUsersUserIdEvmAddressSendAssetRouteHandler,
  )
  .openapi(
    getV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendPositionsRoute,
    getV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendPositionsRouteHandler,
  )
  .openapi(
    postV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendDepositRoute,
    postV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendDepositRouteHandler,
  )
  .openapi(
    postV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendWithdrawRoute,
    postV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendWithdrawRouteHandler,
  )
  .openapi(
    postV2EmbeddedWalletApiEndUsersUserIdEvmSignMessageRoute,
    postV2EmbeddedWalletApiEndUsersUserIdEvmSignMessageRouteHandler,
  )
  .openapi(
    postV2EmbeddedWalletApiEndUsersUserIdEvmSignTypedDataRoute,
    postV2EmbeddedWalletApiEndUsersUserIdEvmSignTypedDataRouteHandler,
  )
  .openapi(
    getV2EmbeddedWalletApiEndUsersUserIdDelegationRoute,
    getV2EmbeddedWalletApiEndUsersUserIdDelegationRouteHandler,
  )
  .openapi(
    deleteV2EmbeddedWalletApiEndUsersUserIdDelegationRoute,
    deleteV2EmbeddedWalletApiEndUsersUserIdDelegationRouteHandler,
  )
  .openapi(
    postV2EmbeddedWalletApiEndUsersUserIdDelegationRevokeRoute,
    postV2EmbeddedWalletApiEndUsersUserIdDelegationRevokeRouteHandler,
  )
  .openapi(
    postV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRoute,
    postV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRouteHandler,
  )
  .openapi(
    getV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRoute,
    getV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRouteHandler,
  )
  .openapi(
    deleteV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRoute,
    deleteV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRouteHandler,
  )
  .openapi(
    postV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRevokeRoute,
    postV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRevokeRouteHandler,
  )
  .openapi(
    postV2EmbeddedWalletApiEndUsersUserIdEvmEip7702DelegationRoute,
    postV2EmbeddedWalletApiEndUsersUserIdEvmEip7702DelegationRouteHandler,
  )
  .openapi(
    getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressUserOperationsUserOpHashRoute,
    getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressUserOperationsUserOpHashRouteHandler,
  )
  .openapi(
    postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressSendRoute,
    postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressSendRouteHandler,
  )
  .openapi(
    getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsRoute,
    getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsRouteHandler,
  )
  .openapi(
    postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsRoute,
    postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsRouteHandler,
  )
  .openapi(
    postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsAdjustRoute,
    postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsAdjustRouteHandler,
  )
  .openapi(
    postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsCloseRoute,
    postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsCloseRouteHandler,
  )
  .openapi(
    postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendDepositRoute,
    postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendDepositRouteHandler,
  )
  .openapi(
    postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendWithdrawRoute,
    postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendWithdrawRouteHandler,
  )
  .openapi(
    postV2EmbeddedWalletApiEndUsersUserIdSolanaSignMessageRoute,
    postV2EmbeddedWalletApiEndUsersUserIdSolanaSignMessageRouteHandler,
  )
  .openapi(
    postV2EmbeddedWalletApiEndUsersUserIdSolanaSignTransactionRoute,
    postV2EmbeddedWalletApiEndUsersUserIdSolanaSignTransactionRouteHandler,
  )
  .openapi(
    postV2EmbeddedWalletApiEndUsersUserIdSolanaSignX402PaymentRoute,
    postV2EmbeddedWalletApiEndUsersUserIdSolanaSignX402PaymentRouteHandler,
  )
  .openapi(
    postV2EmbeddedWalletApiEndUsersUserIdSolanaSendTransactionRoute,
    postV2EmbeddedWalletApiEndUsersUserIdSolanaSendTransactionRouteHandler,
  )
  .openapi(
    postV2EmbeddedWalletApiEndUsersUserIdSolanaAddressSendAssetRoute,
    postV2EmbeddedWalletApiEndUsersUserIdSolanaAddressSendAssetRouteHandler,
  )
  .openapi(getV2EvmAccountsRoute, getV2EvmAccountsRouteHandler)
  .openapi(postV2EvmAccountsRoute, postV2EvmAccountsRouteHandler)
  .openapi(getV2EvmAccountsAddressRoute, getV2EvmAccountsAddressRouteHandler)
  .openapi(putV2EvmAccountsAddressRoute, putV2EvmAccountsAddressRouteHandler)
  .openapi(getV2EvmAccountsByNameNameRoute, getV2EvmAccountsByNameNameRouteHandler)
  .openapi(
    postV2EvmAccountsAddressSendTransactionRoute,
    postV2EvmAccountsAddressSendTransactionRouteHandler,
  )
  .openapi(
    postV2EvmAccountsAddressSignTransactionRoute,
    postV2EvmAccountsAddressSignTransactionRouteHandler,
  )
  .openapi(postV2EvmAccountsAddressSignRoute, postV2EvmAccountsAddressSignRouteHandler)
  .openapi(
    postV2EvmAccountsAddressSignMessageRoute,
    postV2EvmAccountsAddressSignMessageRouteHandler,
  )
  .openapi(
    postV2EvmAccountsAddressSignTypedDataRoute,
    postV2EvmAccountsAddressSignTypedDataRouteHandler,
  )
  .openapi(
    postV2EvmAccountsAddressEip7702DelegationRoute,
    postV2EvmAccountsAddressEip7702DelegationRouteHandler,
  )
  .openapi(
    getV2EvmEip7702DelegationOperationsDelegationOperationIdRoute,
    getV2EvmEip7702DelegationOperationsDelegationOperationIdRouteHandler,
  )
  .openapi(getV2EvmSmartAccountsRoute, getV2EvmSmartAccountsRouteHandler)
  .openapi(postV2EvmSmartAccountsRoute, postV2EvmSmartAccountsRouteHandler)
  .openapi(getV2EvmSmartAccountsByNameNameRoute, getV2EvmSmartAccountsByNameNameRouteHandler)
  .openapi(postV2EvmAccountsImportRoute, postV2EvmAccountsImportRouteHandler)
  .openapi(postV2EvmAccountsAddressExportRoute, postV2EvmAccountsAddressExportRouteHandler)
  .openapi(postV2EvmAccountsExportByNameNameRoute, postV2EvmAccountsExportByNameNameRouteHandler)
  .openapi(getV2EvmSmartAccountsAddressRoute, getV2EvmSmartAccountsAddressRouteHandler)
  .openapi(putV2EvmSmartAccountsAddressRoute, putV2EvmSmartAccountsAddressRouteHandler)
  .openapi(
    postV2EvmSmartAccountsAddressUserOperationsRoute,
    postV2EvmSmartAccountsAddressUserOperationsRouteHandler,
  )
  .openapi(
    postV2EvmSmartAccountsAddressUserOperationsPrepareAndSendRoute,
    postV2EvmSmartAccountsAddressUserOperationsPrepareAndSendRouteHandler,
  )
  .openapi(
    getV2EvmSmartAccountsAddressUserOperationsUserOpHashRoute,
    getV2EvmSmartAccountsAddressUserOperationsUserOpHashRouteHandler,
  )
  .openapi(
    postV2EvmSmartAccountsAddressUserOperationsUserOpHashSendRoute,
    postV2EvmSmartAccountsAddressUserOperationsUserOpHashSendRouteHandler,
  )
  .openapi(
    postV2EvmSmartAccountsAddressSpendPermissionsRoute,
    postV2EvmSmartAccountsAddressSpendPermissionsRouteHandler,
  )
  .openapi(
    getV2EvmSmartAccountsAddressSpendPermissionsListRoute,
    getV2EvmSmartAccountsAddressSpendPermissionsListRouteHandler,
  )
  .openapi(
    postV2EvmSmartAccountsAddressSpendPermissionsRevokeRoute,
    postV2EvmSmartAccountsAddressSpendPermissionsRevokeRouteHandler,
  )
  .openapi(getV2LendVaultsRoute, getV2LendVaultsRouteHandler)
  .openapi(getV2LendVaultsVaultIdRoute, getV2LendVaultsVaultIdRouteHandler)
  .openapi(getV2LendPositionsRoute, getV2LendPositionsRouteHandler)
  .openapi(
    postV2EvmAccountsAddressLendRedeemFeesRoute,
    postV2EvmAccountsAddressLendRedeemFeesRouteHandler,
  )
  .openapi(
    postV2EvmSmartAccountsAddressLendRedeemFeesRoute,
    postV2EvmSmartAccountsAddressLendRedeemFeesRouteHandler,
  )
  .openapi(
    postV2EvmAccountsAddressLendDepositRoute,
    postV2EvmAccountsAddressLendDepositRouteHandler,
  )
  .openapi(
    postV2EvmSmartAccountsAddressLendDepositRoute,
    postV2EvmSmartAccountsAddressLendDepositRouteHandler,
  )
  .openapi(
    postV2EvmAccountsAddressLendWithdrawRoute,
    postV2EvmAccountsAddressLendWithdrawRouteHandler,
  )
  .openapi(
    postV2EvmSmartAccountsAddressLendWithdrawRoute,
    postV2EvmSmartAccountsAddressLendWithdrawRouteHandler,
  )
  .openapi(getV2EvmSwapsQuoteRoute, getV2EvmSwapsQuoteRouteHandler)
  .openapi(postV2EvmSwapsRoute, postV2EvmSwapsRouteHandler)
  .openapi(
    getV2EvmTokenBalancesNetworkAddressRoute,
    getV2EvmTokenBalancesNetworkAddressRouteHandler,
  )
  .openapi(postV2EvmFaucetRoute, postV2EvmFaucetRouteHandler)
  .openapi(getV2PolicyEnginePoliciesRoute, getV2PolicyEnginePoliciesRouteHandler)
  .openapi(postV2PolicyEnginePoliciesRoute, postV2PolicyEnginePoliciesRouteHandler)
  .openapi(postV2PolicyEngineSimulateRoute, postV2PolicyEngineSimulateRouteHandler)
  .openapi(getV2PolicyEnginePoliciesPolicyIdRoute, getV2PolicyEnginePoliciesPolicyIdRouteHandler)
  .openapi(
    deleteV2PolicyEnginePoliciesPolicyIdRoute,
    deleteV2PolicyEnginePoliciesPolicyIdRouteHandler,
  )
  .openapi(putV2PolicyEnginePoliciesPolicyIdRoute, putV2PolicyEnginePoliciesPolicyIdRouteHandler)
  .openapi(
    postV2PolicyEnginePoliciesPolicyIdPauseRoute,
    postV2PolicyEnginePoliciesPolicyIdPauseRouteHandler,
  )
  .openapi(
    postV2PolicyEnginePoliciesPolicyIdResumeRoute,
    postV2PolicyEnginePoliciesPolicyIdResumeRouteHandler,
  )
  .openapi(getV2SolanaAccountsRoute, getV2SolanaAccountsRouteHandler)
  .openapi(postV2SolanaAccountsRoute, postV2SolanaAccountsRouteHandler)
  .openapi(getV2SolanaAccountsAddressRoute, getV2SolanaAccountsAddressRouteHandler)
  .openapi(putV2SolanaAccountsAddressRoute, putV2SolanaAccountsAddressRouteHandler)
  .openapi(getV2SolanaAccountsByNameNameRoute, getV2SolanaAccountsByNameNameRouteHandler)
  .openapi(postV2SolanaAccountsImportRoute, postV2SolanaAccountsImportRouteHandler)
  .openapi(postV2SolanaAccountsAddressExportRoute, postV2SolanaAccountsAddressExportRouteHandler)
  .openapi(
    postV2SolanaAccountsExportByNameNameRoute,
    postV2SolanaAccountsExportByNameNameRouteHandler,
  )
  .openapi(
    postV2SolanaAccountsAddressSignTransactionRoute,
    postV2SolanaAccountsAddressSignTransactionRouteHandler,
  )
  .openapi(
    postV2SolanaAccountsAddressSignMessageRoute,
    postV2SolanaAccountsAddressSignMessageRouteHandler,
  )
  .openapi(
    postV2SolanaAccountsSendTransactionRoute,
    postV2SolanaAccountsSendTransactionRouteHandler,
  )
  .openapi(postV2SolanaFaucetRoute, postV2SolanaFaucetRouteHandler)
  .openapi(
    getV2SolanaTokenBalancesNetworkAddressRoute,
    getV2SolanaTokenBalancesNetworkAddressRouteHandler,
  )
  .openapi(postV2DataQueryRunRoute, postV2DataQueryRunRouteHandler)
  .openapi(getV2DataQueryGrammarRoute, getV2DataQueryGrammarRouteHandler)
  .openapi(getV2DataQuerySchemaRoute, getV2DataQuerySchemaRouteHandler)
  .openapi(
    getV2DataEvmTokenOwnershipNetworkAddressRoute,
    getV2DataEvmTokenOwnershipNetworkAddressRouteHandler,
  )
  .openapi(
    getV2DataEvmTokenBalancesNetworkAddressRoute,
    getV2DataEvmTokenBalancesNetworkAddressRouteHandler,
  )
  .openapi(getV2DataWebhooksSubscriptionsRoute, getV2DataWebhooksSubscriptionsRouteHandler)
  .openapi(postV2DataWebhooksSubscriptionsRoute, postV2DataWebhooksSubscriptionsRouteHandler)
  .openapi(
    getV2DataWebhooksSubscriptionsSubscriptionIdRoute,
    getV2DataWebhooksSubscriptionsSubscriptionIdRouteHandler,
  )
  .openapi(
    putV2DataWebhooksSubscriptionsSubscriptionIdRoute,
    putV2DataWebhooksSubscriptionsSubscriptionIdRouteHandler,
  )
  .openapi(
    deleteV2DataWebhooksSubscriptionsSubscriptionIdRoute,
    deleteV2DataWebhooksSubscriptionsSubscriptionIdRouteHandler,
  )
  .openapi(
    getV2DataWebhooksSubscriptionsSubscriptionIdEventsRoute,
    getV2DataWebhooksSubscriptionsSubscriptionIdEventsRouteHandler,
  )
  .openapi(
    getV2DataWebhooksSubscriptionsSubscriptionIdMatchesRoute,
    getV2DataWebhooksSubscriptionsSubscriptionIdMatchesRouteHandler,
  )
  .openapi(
    getV2DataWebhooksSubscriptionsSubscriptionIdMatchesMatchIdRoute,
    getV2DataWebhooksSubscriptionsSubscriptionIdMatchesMatchIdRouteHandler,
  )
  .openapi(
    getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesRoute,
    getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesRouteHandler,
  )
  .openapi(
    getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesDeliveryIdRoute,
    getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesDeliveryIdRouteHandler,
  )
  .openapi(postV2X402VerifyRoute, postV2X402VerifyRouteHandler)
  .openapi(postV2X402SettleRoute, postV2X402SettleRouteHandler)
  .openapi(getV2X402SupportedRoute, getV2X402SupportedRouteHandler)
  .openapi(getV2X402DiscoveryResourcesRoute, getV2X402DiscoveryResourcesRouteHandler)
  .openapi(getV2X402DiscoveryMerchantRoute, getV2X402DiscoveryMerchantRouteHandler)
  .openapi(getV2X402DiscoverySearchRoute, getV2X402DiscoverySearchRouteHandler)
  .openapi(postV2X402DiscoveryMcpRoute, postV2X402DiscoveryMcpRouteHandler)
  .openapi(getV2X402DiscoveryBundlesRoute, getV2X402DiscoveryBundlesRouteHandler)
  .openapi(
    getV2X402DiscoveryBundlesBundleSlugRoute,
    getV2X402DiscoveryBundlesBundleSlugRouteHandler,
  )
  .openapi(postV2X402ValidateRoute, postV2X402ValidateRouteHandler)
  .openapi(postV2OnrampVerificationsRoute, postV2OnrampVerificationsRouteHandler)
  .openapi(
    postV2OnrampVerificationsVerificationIdSubmitRoute,
    postV2OnrampVerificationsVerificationIdSubmitRouteHandler,
  )
  .openapi(postV2OnrampOrdersRoute, postV2OnrampOrdersRouteHandler)
  .openapi(getV2OnrampOrdersOrderIdRoute, getV2OnrampOrdersOrderIdRouteHandler)
  .openapi(postV2OnrampSessionsRoute, postV2OnrampSessionsRouteHandler)
  .openapi(
    postV2OnrampMobileSessionsChallengesRoute,
    postV2OnrampMobileSessionsChallengesRouteHandler,
  )
  .openapi(postV2OnrampMobileSessionsRoute, postV2OnrampMobileSessionsRouteHandler)
  .openapi(
    postV2OnrampMobileAttestationChallengesRoute,
    postV2OnrampMobileAttestationChallengesRouteHandler,
  )
  .openapi(
    postV2OnrampMobileAttestationRegistrationsRoute,
    postV2OnrampMobileAttestationRegistrationsRouteHandler,
  )
  .openapi(postV2OnrampLimitsRoute, postV2OnrampLimitsRouteHandler)
  .openapi(postV2OnrampLimitsUpgradeRoute, postV2OnrampLimitsUpgradeRouteHandler)
  .openapi(getV2PaymentMethodsRoute, getV2PaymentMethodsRouteHandler)
  .openapi(getV2PaymentMethodsPaymentMethodIdRoute, getV2PaymentMethodsPaymentMethodIdRouteHandler)

export default app
