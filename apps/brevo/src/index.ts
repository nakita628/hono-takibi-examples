import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getAccountRoute,
  putBrandingAccountWebsiteRoute,
  getBrandingBrandRoute,
  postBrandingBrandRoute,
  postBrandingBrandFetchRoute,
  getBrandingSocialIconsRoute,
  postBrandingSocialIconsRoute,
  postCorporateGroupRoute,
  putCorporateGroupUnlinkGroupIdSubAccountsRoute,
  deleteCorporateGroupIdRoute,
  getCorporateGroupIdRoute,
  putCorporateGroupIdRoute,
  getCorporateGroupsRoute,
  getCorporateInvitedUsersRoute,
  getCorporateIpRoute,
  getCorporateMasterAccountRoute,
  postCorporateSsoTokenRoute,
  getCorporateSubAccountRoute,
  postCorporateSubAccountRoute,
  postCorporateSubAccountIpAssociateRoute,
  putCorporateSubAccountIpDissociateRoute,
  postCorporateSubAccountKeyRoute,
  postCorporateSubAccountSsoTokenRoute,
  deleteCorporateSubAccountIdRoute,
  getCorporateSubAccountIdRoute,
  putCorporateSubAccountIdApplicationsToggleRoute,
  putCorporateSubAccountIdPlanRoute,
  putCorporateSubAccountsPlanRoute,
  postCorporateUserInvitationSendRoute,
  putCorporateUserInvitationActionEmailRoute,
  deleteCorporateUserRevokeEmailRoute,
  getCorporateUserEmailPermissionsRoute,
  putCorporateUserEmailPermissionsRoute,
  getOrganizationActivitiesRoute,
  getOrganizationInvitedUsersRoute,
  getOrganizationRolesRoute,
  postOrganizationRolesRoute,
  getOrganizationRolesRoleIdRoute,
  putOrganizationRolesRoleIdRoute,
  deleteOrganizationRolesRoleIdRoute,
  putOrganizationUserInvitationRevokeEmailRoute,
  postOrganizationUserInvitationSendRoute,
  putOrganizationUserInvitationActionEmailRoute,
  postOrganizationUserUpdatePermissionsRoute,
  getOrganizationUserEmailPermissionsRoute,
  getProcessesRoute,
  getProcessesProcessIdRoute,
  getSendersRoute,
  postSendersRoute,
  getSendersDomainsRoute,
  postSendersDomainsRoute,
  deleteSendersDomainsDomainNameRoute,
  getSendersDomainsDomainNameRoute,
  putSendersDomainsDomainNameAuthenticateRoute,
  getSendersIpsRoute,
  deleteSendersSenderIdRoute,
  putSendersSenderIdRoute,
  getSendersSenderIdIpsRoute,
  putSendersSenderIdValidateRoute,
  getWebhooksRoute,
  postWebhooksRoute,
  postWebhooksExportRoute,
  deleteWebhooksWebhookIdRoute,
  getWebhooksWebhookIdRoute,
  putWebhooksWebhookIdRoute,
  getFeedsRoute,
  postFeedsRoute,
  deleteFeedsUuidRoute,
  getFeedsUuidRoute,
  putFeedsUuidRoute,
  postObjectsObjectTypeBatchUpsertRoute,
  getObjectsObjectTypeRecordsRoute,
  postObjectsObjectTypeBatchDeleteRoute,
  getObjectsObjectTypeAssociatedRecordsRoute,
  getContactsRoute,
  postContactsRoute,
  getContactsAttributesRoute,
  deleteContactsAttributesAttributeCategoryAttributeNameRoute,
  postContactsAttributesAttributeCategoryAttributeNameRoute,
  putContactsAttributesAttributeCategoryAttributeNameRoute,
  deleteContactsAttributesAttributeTypeMultipleChoiceAttributeMultipleChoiceAttributeOptionRoute,
  postContactsBatchRoute,
  postContactsDoubleOptinConfirmationRoute,
  postContactsExportRoute,
  getContactsFoldersRoute,
  postContactsFoldersRoute,
  deleteContactsFoldersFolderIdRoute,
  getContactsFoldersFolderIdRoute,
  putContactsFoldersFolderIdRoute,
  getContactsFoldersFolderIdListsRoute,
  postContactsImportRoute,
  getContactsListsRoute,
  postContactsListsRoute,
  deleteContactsListsListIdRoute,
  getContactsListsListIdRoute,
  putContactsListsListIdRoute,
  getContactsListsListIdContactsRoute,
  postContactsListsListIdContactsAddRoute,
  postContactsListsListIdContactsRemoveRoute,
  getContactsSegmentsRoute,
  getContactsConsentGroupsRoute,
  postContactsConsentGroupsRoute,
  getContactsConsentGroupsIdRoute,
  putContactsConsentGroupsIdRoute,
  deleteContactsConsentGroupsIdRoute,
  deleteContactsIdentifierRoute,
  getContactsIdentifierRoute,
  putContactsIdentifierRoute,
  getContactsIdentifierCampaignStatsRoute,
  postConversationsAgentOnlinePingRoute,
  postConversationsMessagesRoute,
  deleteConversationsMessagesIdRoute,
  getConversationsMessagesIdRoute,
  putConversationsMessagesIdRoute,
  postConversationsPushedMessagesRoute,
  deleteConversationsPushedMessagesIdRoute,
  getConversationsPushedMessagesIdRoute,
  putConversationsPushedMessagesIdRoute,
  putConversationsVisitorGroupRoute,
  getCategoriesRoute,
  postCategoriesRoute,
  postCategoriesBatchRoute,
  getCategoriesIdRoute,
  getCouponCollectionsRoute,
  postCouponCollectionsRoute,
  getCouponCollectionsIdRoute,
  patchCouponCollectionsIdRoute,
  postCouponsRoute,
  postEcommerceActivateRoute,
  getEcommerceAttributionMetricsRoute,
  getEcommerceAttributionMetricsConversionSourceConversionSourceIdRoute,
  getEcommerceAttributionProductsConversionSourceConversionSourceIdRoute,
  getEcommerceConfigDisplayCurrencyRoute,
  postEcommerceConfigDisplayCurrencyRoute,
  getOrdersRoute,
  postOrdersStatusRoute,
  postOrdersStatusBatchRoute,
  postPaymentsRequestsRoute,
  deletePaymentsRequestsIdRoute,
  getPaymentsRequestsIdRoute,
  getProductsRoute,
  postProductsRoute,
  postProductsBatchRoute,
  getProductsIdRoute,
  postProductsIdAlertsTypeRoute,
  getEventsRoute,
  postEventsRoute,
  postEventsBatchRoute,
  getInboundEventsRoute,
  getInboundEventsUuidRoute,
  getInboundAttachmentsDownloadTokenRoute,
  getLoyaltyBalanceProgramsPidActiveBalanceRoute,
  getLoyaltyBalanceProgramsPidBalanceDefinitionsRoute,
  postLoyaltyBalanceProgramsPidBalanceDefinitionsRoute,
  deleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidRoute,
  getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidRoute,
  putLoyaltyBalanceProgramsPidBalanceDefinitionsBdidRoute,
  postLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsRoute,
  deleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidRoute,
  getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidRoute,
  putLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidRoute,
  getLoyaltyBalanceProgramsPidContactBalancesRoute,
  postLoyaltyBalanceProgramsPidCreateOrderRoute,
  getLoyaltyBalanceProgramsPidSubscriptionsCidBalancesRoute,
  postLoyaltyBalanceProgramsPidSubscriptionsCidBalancesRoute,
  getLoyaltyBalanceProgramsPidTransactionHistoryRoute,
  postLoyaltyBalanceProgramsPidTransactionsRoute,
  postLoyaltyBalanceProgramsPidTransactionsTidCancelRoute,
  postLoyaltyBalanceProgramsPidTransactionsTidCompleteRoute,
  getLoyaltyConfigProgramsRoute,
  postLoyaltyConfigProgramsRoute,
  deleteLoyaltyConfigProgramsPidRoute,
  getLoyaltyConfigProgramsPidRoute,
  patchLoyaltyConfigProgramsPidRoute,
  putLoyaltyConfigProgramsPidRoute,
  getLoyaltyConfigProgramsPidAccountInfoRoute,
  deleteLoyaltyConfigProgramsPidContactCidRoute,
  postLoyaltyConfigProgramsPidPublishRoute,
  deleteLoyaltyConfigProgramsPidSubscriptionMembersRoute,
  postLoyaltyConfigProgramsPidSubscriptionMembersRoute,
  postLoyaltyConfigProgramsPidSubscriptionsRoute,
  getLoyaltyOfferProgramsPidCodePoolsCpidCodesCountRoute,
  getLoyaltyOfferProgramsPidOffersRoute,
  postLoyaltyOfferProgramsPidOffersRoute,
  postLoyaltyOfferProgramsPidRewardsAttributeRoute,
  postLoyaltyOfferProgramsPidRewardsRedeemRoute,
  postLoyaltyOfferProgramsPidRewardsRedeemTidCompleteRoute,
  deleteLoyaltyOfferProgramsPidRewardsRevokeRoute,
  postLoyaltyOfferProgramsPidRewardsValidateRoute,
  getLoyaltyOfferProgramsPidRewardsRidRoute,
  getLoyaltyOfferProgramsPidVouchersRoute,
  postLoyaltyTierProgramsPidContactsCidTiersTidRoute,
  getLoyaltyTierProgramsPidTierGroupsRoute,
  postLoyaltyTierProgramsPidTierGroupsRoute,
  deleteLoyaltyTierProgramsPidTierGroupsGidRoute,
  getLoyaltyTierProgramsPidTierGroupsGidRoute,
  putLoyaltyTierProgramsPidTierGroupsGidRoute,
  postLoyaltyTierProgramsPidTierGroupsGidTiersRoute,
  getLoyaltyTierProgramsPidTiersRoute,
  deleteLoyaltyTierProgramsPidTiersTidRoute,
  putLoyaltyTierProgramsPidTiersTidRoute,
  getWalletPassesPassIdInstallUrlContactIdRoute,
  postWalletPassesInstallationIdRedeemRoute,
  getAutomationCatalogRoute,
  getAutomationCatalogTypeSchemaRoute,
  getAutomationWorkflowsRoute,
  postAutomationWorkflowsRoute,
  postAutomationWorkflowsValidateRoute,
  getAutomationWorkflowsWorkflowIdRoute,
  putAutomationWorkflowsWorkflowIdRoute,
  getAutomationWorkflowsWorkflowIdMetricsRoute,
  putAutomationWorkflowsWorkflowIdStatusRoute,
  getEmailCampaignsRoute,
  postEmailCampaignsRoute,
  postEmailCampaignsImagesRoute,
  deleteEmailCampaignsCampaignIdRoute,
  getEmailCampaignsCampaignIdRoute,
  putEmailCampaignsCampaignIdRoute,
  getEmailCampaignsCampaignIdAbTestCampaignResultRoute,
  postEmailCampaignsCampaignIdExportRecipientsRoute,
  postEmailCampaignsCampaignIdSendNowRoute,
  postEmailCampaignsCampaignIdSendReportRoute,
  postEmailCampaignsCampaignIdSendTestRoute,
  getEmailCampaignsCampaignIdSharedUrlRoute,
  putEmailCampaignsCampaignIdStatusRoute,
  getSmsCampaignsRoute,
  postSmsCampaignsRoute,
  deleteSmsCampaignsCampaignIdRoute,
  getSmsCampaignsCampaignIdRoute,
  putSmsCampaignsCampaignIdRoute,
  postSmsCampaignsCampaignIdExportRecipientsRoute,
  postSmsCampaignsCampaignIdSendNowRoute,
  postSmsCampaignsCampaignIdSendReportRoute,
  postSmsCampaignsCampaignIdSendTestRoute,
  putSmsCampaignsCampaignIdStatusRoute,
  getWhatsappCampaignsRoute,
  postWhatsappCampaignsRoute,
  getWhatsappCampaignsConfigRoute,
  postWhatsappCampaignsTemplateRoute,
  getWhatsappCampaignsTemplateListRoute,
  postWhatsappCampaignsTemplateApprovalTemplateIdRoute,
  deleteWhatsappCampaignsCampaignIdRoute,
  getWhatsappCampaignsCampaignIdRoute,
  putWhatsappCampaignsCampaignIdRoute,
  getCompaniesRoute,
  postCompaniesRoute,
  postCompaniesImportRoute,
  patchCompaniesLinkUnlinkIdRoute,
  deleteCompaniesIdRoute,
  getCompaniesIdRoute,
  patchCompaniesIdRoute,
  postCrmAttributesRoute,
  deleteCrmAttributesIdRoute,
  patchCrmAttributesIdRoute,
  getCrmAttributesCompaniesRoute,
  getCrmAttributesDealsRoute,
  getCrmDealsRoute,
  postCrmDealsRoute,
  postCrmDealsImportRoute,
  patchCrmDealsLinkUnlinkIdRoute,
  deleteCrmDealsIdRoute,
  getCrmDealsIdRoute,
  patchCrmDealsIdRoute,
  getCrmFilesRoute,
  postCrmFilesRoute,
  deleteCrmFilesIdRoute,
  getCrmFilesIdRoute,
  getCrmFilesIdDataRoute,
  getCrmNotesRoute,
  postCrmNotesRoute,
  deleteCrmNotesIdRoute,
  getCrmNotesIdRoute,
  patchCrmNotesIdRoute,
  getCrmPipelineDetailsRoute,
  getCrmPipelineDetailsAllRoute,
  getCrmPipelineDetailsPipelineIDRoute,
  getCrmTasksRoute,
  postCrmTasksRoute,
  deleteCrmTasksIdRoute,
  getCrmTasksIdRoute,
  patchCrmTasksIdRoute,
  getCrmTasktypesRoute,
  postWhatsappSendMessageRoute,
  getWhatsappStatisticsEventsRoute,
  getSmtpBlockedContactsRoute,
  deleteSmtpBlockedContactsEmailRoute,
  getSmtpBlockedDomainsRoute,
  postSmtpBlockedDomainsRoute,
  deleteSmtpBlockedDomainsDomainRoute,
  postSmtpDeleteHardbouncesRoute,
  postSmtpEmailRoute,
  deleteSmtpEmailIdentifierRoute,
  getSmtpEmailStatusIdentifierRoute,
  getSmtpEmailsRoute,
  getSmtpEmailsUuidRoute,
  deleteSmtpLogIdentifierRoute,
  getSmtpStatisticsAggregatedReportRoute,
  getSmtpStatisticsEventsRoute,
  getSmtpStatisticsReportsRoute,
  postSmtpTemplateConvertHtmlRoute,
  postSmtpTemplatePreviewRoute,
  postSmtpTemplateUserTemplatesRoute,
  putSmtpTemplateUserTemplatesTemplateIdRoute,
  getSmtpTemplatesRoute,
  postSmtpTemplatesRoute,
  deleteSmtpTemplatesTemplateIdRoute,
  getSmtpTemplatesTemplateIdRoute,
  putSmtpTemplatesTemplateIdRoute,
  postSmtpTemplatesTemplateIdSendTestRoute,
  postTransactionalSMSSendRoute,
  postTransactionalSMSSmsRoute,
  getTransactionalSMSStatisticsAggregatedReportRoute,
  getTransactionalSMSStatisticsEventsRoute,
  getTransactionalSMSStatisticsReportsRoute,
  getTransactionalSMSTemplatesRoute,
} from './routes'
import {
  getAccountRouteHandler,
  putBrandingAccountWebsiteRouteHandler,
  getBrandingBrandRouteHandler,
  postBrandingBrandRouteHandler,
  postBrandingBrandFetchRouteHandler,
  getBrandingSocialIconsRouteHandler,
  postBrandingSocialIconsRouteHandler,
  postCorporateGroupRouteHandler,
  putCorporateGroupUnlinkGroupIdSubAccountsRouteHandler,
  deleteCorporateGroupIdRouteHandler,
  getCorporateGroupIdRouteHandler,
  putCorporateGroupIdRouteHandler,
  getCorporateGroupsRouteHandler,
  getCorporateInvitedUsersRouteHandler,
  getCorporateIpRouteHandler,
  getCorporateMasterAccountRouteHandler,
  postCorporateSsoTokenRouteHandler,
  getCorporateSubAccountRouteHandler,
  postCorporateSubAccountRouteHandler,
  postCorporateSubAccountIpAssociateRouteHandler,
  putCorporateSubAccountIpDissociateRouteHandler,
  postCorporateSubAccountKeyRouteHandler,
  postCorporateSubAccountSsoTokenRouteHandler,
  deleteCorporateSubAccountIdRouteHandler,
  getCorporateSubAccountIdRouteHandler,
  putCorporateSubAccountIdApplicationsToggleRouteHandler,
  putCorporateSubAccountIdPlanRouteHandler,
  putCorporateSubAccountsPlanRouteHandler,
  postCorporateUserInvitationSendRouteHandler,
  putCorporateUserInvitationActionEmailRouteHandler,
  deleteCorporateUserRevokeEmailRouteHandler,
  getCorporateUserEmailPermissionsRouteHandler,
  putCorporateUserEmailPermissionsRouteHandler,
  getOrganizationActivitiesRouteHandler,
  getOrganizationInvitedUsersRouteHandler,
  getOrganizationRolesRouteHandler,
  postOrganizationRolesRouteHandler,
  getOrganizationRolesRoleIdRouteHandler,
  putOrganizationRolesRoleIdRouteHandler,
  deleteOrganizationRolesRoleIdRouteHandler,
  putOrganizationUserInvitationRevokeEmailRouteHandler,
  postOrganizationUserInvitationSendRouteHandler,
  putOrganizationUserInvitationActionEmailRouteHandler,
  postOrganizationUserUpdatePermissionsRouteHandler,
  getOrganizationUserEmailPermissionsRouteHandler,
  getProcessesRouteHandler,
  getProcessesProcessIdRouteHandler,
  getSendersRouteHandler,
  postSendersRouteHandler,
  getSendersDomainsRouteHandler,
  postSendersDomainsRouteHandler,
  deleteSendersDomainsDomainNameRouteHandler,
  getSendersDomainsDomainNameRouteHandler,
  putSendersDomainsDomainNameAuthenticateRouteHandler,
  getSendersIpsRouteHandler,
  deleteSendersSenderIdRouteHandler,
  putSendersSenderIdRouteHandler,
  getSendersSenderIdIpsRouteHandler,
  putSendersSenderIdValidateRouteHandler,
  getWebhooksRouteHandler,
  postWebhooksRouteHandler,
  postWebhooksExportRouteHandler,
  deleteWebhooksWebhookIdRouteHandler,
  getWebhooksWebhookIdRouteHandler,
  putWebhooksWebhookIdRouteHandler,
  getFeedsRouteHandler,
  postFeedsRouteHandler,
  deleteFeedsUuidRouteHandler,
  getFeedsUuidRouteHandler,
  putFeedsUuidRouteHandler,
  postObjectsObjectTypeBatchUpsertRouteHandler,
  getObjectsObjectTypeRecordsRouteHandler,
  postObjectsObjectTypeBatchDeleteRouteHandler,
  getObjectsObjectTypeAssociatedRecordsRouteHandler,
  getContactsRouteHandler,
  postContactsRouteHandler,
  getContactsAttributesRouteHandler,
  deleteContactsAttributesAttributeCategoryAttributeNameRouteHandler,
  postContactsAttributesAttributeCategoryAttributeNameRouteHandler,
  putContactsAttributesAttributeCategoryAttributeNameRouteHandler,
  deleteContactsAttributesAttributeTypeMultipleChoiceAttributeMultipleChoiceAttributeOptionRouteHandler,
  postContactsBatchRouteHandler,
  postContactsDoubleOptinConfirmationRouteHandler,
  postContactsExportRouteHandler,
  getContactsFoldersRouteHandler,
  postContactsFoldersRouteHandler,
  deleteContactsFoldersFolderIdRouteHandler,
  getContactsFoldersFolderIdRouteHandler,
  putContactsFoldersFolderIdRouteHandler,
  getContactsFoldersFolderIdListsRouteHandler,
  postContactsImportRouteHandler,
  getContactsListsRouteHandler,
  postContactsListsRouteHandler,
  deleteContactsListsListIdRouteHandler,
  getContactsListsListIdRouteHandler,
  putContactsListsListIdRouteHandler,
  getContactsListsListIdContactsRouteHandler,
  postContactsListsListIdContactsAddRouteHandler,
  postContactsListsListIdContactsRemoveRouteHandler,
  getContactsSegmentsRouteHandler,
  getContactsConsentGroupsRouteHandler,
  postContactsConsentGroupsRouteHandler,
  getContactsConsentGroupsIdRouteHandler,
  putContactsConsentGroupsIdRouteHandler,
  deleteContactsConsentGroupsIdRouteHandler,
  deleteContactsIdentifierRouteHandler,
  getContactsIdentifierRouteHandler,
  putContactsIdentifierRouteHandler,
  getContactsIdentifierCampaignStatsRouteHandler,
  postConversationsAgentOnlinePingRouteHandler,
  postConversationsMessagesRouteHandler,
  deleteConversationsMessagesIdRouteHandler,
  getConversationsMessagesIdRouteHandler,
  putConversationsMessagesIdRouteHandler,
  postConversationsPushedMessagesRouteHandler,
  deleteConversationsPushedMessagesIdRouteHandler,
  getConversationsPushedMessagesIdRouteHandler,
  putConversationsPushedMessagesIdRouteHandler,
  putConversationsVisitorGroupRouteHandler,
  getCategoriesRouteHandler,
  postCategoriesRouteHandler,
  postCategoriesBatchRouteHandler,
  getCategoriesIdRouteHandler,
  getCouponCollectionsRouteHandler,
  postCouponCollectionsRouteHandler,
  getCouponCollectionsIdRouteHandler,
  patchCouponCollectionsIdRouteHandler,
  postCouponsRouteHandler,
  postEcommerceActivateRouteHandler,
  getEcommerceAttributionMetricsRouteHandler,
  getEcommerceAttributionMetricsConversionSourceConversionSourceIdRouteHandler,
  getEcommerceAttributionProductsConversionSourceConversionSourceIdRouteHandler,
  getEcommerceConfigDisplayCurrencyRouteHandler,
  postEcommerceConfigDisplayCurrencyRouteHandler,
  getOrdersRouteHandler,
  postOrdersStatusRouteHandler,
  postOrdersStatusBatchRouteHandler,
  postPaymentsRequestsRouteHandler,
  deletePaymentsRequestsIdRouteHandler,
  getPaymentsRequestsIdRouteHandler,
  getProductsRouteHandler,
  postProductsRouteHandler,
  postProductsBatchRouteHandler,
  getProductsIdRouteHandler,
  postProductsIdAlertsTypeRouteHandler,
  getEventsRouteHandler,
  postEventsRouteHandler,
  postEventsBatchRouteHandler,
  getInboundEventsRouteHandler,
  getInboundEventsUuidRouteHandler,
  getInboundAttachmentsDownloadTokenRouteHandler,
  getLoyaltyBalanceProgramsPidActiveBalanceRouteHandler,
  getLoyaltyBalanceProgramsPidBalanceDefinitionsRouteHandler,
  postLoyaltyBalanceProgramsPidBalanceDefinitionsRouteHandler,
  deleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidRouteHandler,
  getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidRouteHandler,
  putLoyaltyBalanceProgramsPidBalanceDefinitionsBdidRouteHandler,
  postLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsRouteHandler,
  deleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidRouteHandler,
  getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidRouteHandler,
  putLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidRouteHandler,
  getLoyaltyBalanceProgramsPidContactBalancesRouteHandler,
  postLoyaltyBalanceProgramsPidCreateOrderRouteHandler,
  getLoyaltyBalanceProgramsPidSubscriptionsCidBalancesRouteHandler,
  postLoyaltyBalanceProgramsPidSubscriptionsCidBalancesRouteHandler,
  getLoyaltyBalanceProgramsPidTransactionHistoryRouteHandler,
  postLoyaltyBalanceProgramsPidTransactionsRouteHandler,
  postLoyaltyBalanceProgramsPidTransactionsTidCancelRouteHandler,
  postLoyaltyBalanceProgramsPidTransactionsTidCompleteRouteHandler,
  getLoyaltyConfigProgramsRouteHandler,
  postLoyaltyConfigProgramsRouteHandler,
  deleteLoyaltyConfigProgramsPidRouteHandler,
  getLoyaltyConfigProgramsPidRouteHandler,
  patchLoyaltyConfigProgramsPidRouteHandler,
  putLoyaltyConfigProgramsPidRouteHandler,
  getLoyaltyConfigProgramsPidAccountInfoRouteHandler,
  deleteLoyaltyConfigProgramsPidContactCidRouteHandler,
  postLoyaltyConfigProgramsPidPublishRouteHandler,
  deleteLoyaltyConfigProgramsPidSubscriptionMembersRouteHandler,
  postLoyaltyConfigProgramsPidSubscriptionMembersRouteHandler,
  postLoyaltyConfigProgramsPidSubscriptionsRouteHandler,
  getLoyaltyOfferProgramsPidCodePoolsCpidCodesCountRouteHandler,
  getLoyaltyOfferProgramsPidOffersRouteHandler,
  postLoyaltyOfferProgramsPidOffersRouteHandler,
  postLoyaltyOfferProgramsPidRewardsAttributeRouteHandler,
  postLoyaltyOfferProgramsPidRewardsRedeemRouteHandler,
  postLoyaltyOfferProgramsPidRewardsRedeemTidCompleteRouteHandler,
  deleteLoyaltyOfferProgramsPidRewardsRevokeRouteHandler,
  postLoyaltyOfferProgramsPidRewardsValidateRouteHandler,
  getLoyaltyOfferProgramsPidRewardsRidRouteHandler,
  getLoyaltyOfferProgramsPidVouchersRouteHandler,
  postLoyaltyTierProgramsPidContactsCidTiersTidRouteHandler,
  getLoyaltyTierProgramsPidTierGroupsRouteHandler,
  postLoyaltyTierProgramsPidTierGroupsRouteHandler,
  deleteLoyaltyTierProgramsPidTierGroupsGidRouteHandler,
  getLoyaltyTierProgramsPidTierGroupsGidRouteHandler,
  putLoyaltyTierProgramsPidTierGroupsGidRouteHandler,
  postLoyaltyTierProgramsPidTierGroupsGidTiersRouteHandler,
  getLoyaltyTierProgramsPidTiersRouteHandler,
  deleteLoyaltyTierProgramsPidTiersTidRouteHandler,
  putLoyaltyTierProgramsPidTiersTidRouteHandler,
  getWalletPassesPassIdInstallUrlContactIdRouteHandler,
  postWalletPassesInstallationIdRedeemRouteHandler,
  getAutomationCatalogRouteHandler,
  getAutomationCatalogTypeSchemaRouteHandler,
  getAutomationWorkflowsRouteHandler,
  postAutomationWorkflowsRouteHandler,
  postAutomationWorkflowsValidateRouteHandler,
  getAutomationWorkflowsWorkflowIdRouteHandler,
  putAutomationWorkflowsWorkflowIdRouteHandler,
  getAutomationWorkflowsWorkflowIdMetricsRouteHandler,
  putAutomationWorkflowsWorkflowIdStatusRouteHandler,
  getEmailCampaignsRouteHandler,
  postEmailCampaignsRouteHandler,
  postEmailCampaignsImagesRouteHandler,
  deleteEmailCampaignsCampaignIdRouteHandler,
  getEmailCampaignsCampaignIdRouteHandler,
  putEmailCampaignsCampaignIdRouteHandler,
  getEmailCampaignsCampaignIdAbTestCampaignResultRouteHandler,
  postEmailCampaignsCampaignIdExportRecipientsRouteHandler,
  postEmailCampaignsCampaignIdSendNowRouteHandler,
  postEmailCampaignsCampaignIdSendReportRouteHandler,
  postEmailCampaignsCampaignIdSendTestRouteHandler,
  getEmailCampaignsCampaignIdSharedUrlRouteHandler,
  putEmailCampaignsCampaignIdStatusRouteHandler,
  getSmsCampaignsRouteHandler,
  postSmsCampaignsRouteHandler,
  deleteSmsCampaignsCampaignIdRouteHandler,
  getSmsCampaignsCampaignIdRouteHandler,
  putSmsCampaignsCampaignIdRouteHandler,
  postSmsCampaignsCampaignIdExportRecipientsRouteHandler,
  postSmsCampaignsCampaignIdSendNowRouteHandler,
  postSmsCampaignsCampaignIdSendReportRouteHandler,
  postSmsCampaignsCampaignIdSendTestRouteHandler,
  putSmsCampaignsCampaignIdStatusRouteHandler,
  getWhatsappCampaignsRouteHandler,
  postWhatsappCampaignsRouteHandler,
  getWhatsappCampaignsConfigRouteHandler,
  postWhatsappCampaignsTemplateRouteHandler,
  getWhatsappCampaignsTemplateListRouteHandler,
  postWhatsappCampaignsTemplateApprovalTemplateIdRouteHandler,
  deleteWhatsappCampaignsCampaignIdRouteHandler,
  getWhatsappCampaignsCampaignIdRouteHandler,
  putWhatsappCampaignsCampaignIdRouteHandler,
  getCompaniesRouteHandler,
  postCompaniesRouteHandler,
  postCompaniesImportRouteHandler,
  patchCompaniesLinkUnlinkIdRouteHandler,
  deleteCompaniesIdRouteHandler,
  getCompaniesIdRouteHandler,
  patchCompaniesIdRouteHandler,
  postCrmAttributesRouteHandler,
  deleteCrmAttributesIdRouteHandler,
  patchCrmAttributesIdRouteHandler,
  getCrmAttributesCompaniesRouteHandler,
  getCrmAttributesDealsRouteHandler,
  getCrmDealsRouteHandler,
  postCrmDealsRouteHandler,
  postCrmDealsImportRouteHandler,
  patchCrmDealsLinkUnlinkIdRouteHandler,
  deleteCrmDealsIdRouteHandler,
  getCrmDealsIdRouteHandler,
  patchCrmDealsIdRouteHandler,
  getCrmFilesRouteHandler,
  postCrmFilesRouteHandler,
  deleteCrmFilesIdRouteHandler,
  getCrmFilesIdRouteHandler,
  getCrmFilesIdDataRouteHandler,
  getCrmNotesRouteHandler,
  postCrmNotesRouteHandler,
  deleteCrmNotesIdRouteHandler,
  getCrmNotesIdRouteHandler,
  patchCrmNotesIdRouteHandler,
  getCrmPipelineDetailsRouteHandler,
  getCrmPipelineDetailsAllRouteHandler,
  getCrmPipelineDetailsPipelineIDRouteHandler,
  getCrmTasksRouteHandler,
  postCrmTasksRouteHandler,
  deleteCrmTasksIdRouteHandler,
  getCrmTasksIdRouteHandler,
  patchCrmTasksIdRouteHandler,
  getCrmTasktypesRouteHandler,
  postWhatsappSendMessageRouteHandler,
  getWhatsappStatisticsEventsRouteHandler,
  getSmtpBlockedContactsRouteHandler,
  deleteSmtpBlockedContactsEmailRouteHandler,
  getSmtpBlockedDomainsRouteHandler,
  postSmtpBlockedDomainsRouteHandler,
  deleteSmtpBlockedDomainsDomainRouteHandler,
  postSmtpDeleteHardbouncesRouteHandler,
  postSmtpEmailRouteHandler,
  deleteSmtpEmailIdentifierRouteHandler,
  getSmtpEmailStatusIdentifierRouteHandler,
  getSmtpEmailsRouteHandler,
  getSmtpEmailsUuidRouteHandler,
  deleteSmtpLogIdentifierRouteHandler,
  getSmtpStatisticsAggregatedReportRouteHandler,
  getSmtpStatisticsEventsRouteHandler,
  getSmtpStatisticsReportsRouteHandler,
  postSmtpTemplateConvertHtmlRouteHandler,
  postSmtpTemplatePreviewRouteHandler,
  postSmtpTemplateUserTemplatesRouteHandler,
  putSmtpTemplateUserTemplatesTemplateIdRouteHandler,
  getSmtpTemplatesRouteHandler,
  postSmtpTemplatesRouteHandler,
  deleteSmtpTemplatesTemplateIdRouteHandler,
  getSmtpTemplatesTemplateIdRouteHandler,
  putSmtpTemplatesTemplateIdRouteHandler,
  postSmtpTemplatesTemplateIdSendTestRouteHandler,
  postTransactionalSMSSendRouteHandler,
  postTransactionalSMSSmsRouteHandler,
  getTransactionalSMSStatisticsAggregatedReportRouteHandler,
  getTransactionalSMSStatisticsEventsRouteHandler,
  getTransactionalSMSStatisticsReportsRouteHandler,
  getTransactionalSMSTemplatesRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getAccountRoute, getAccountRouteHandler)
  .openapi(putBrandingAccountWebsiteRoute, putBrandingAccountWebsiteRouteHandler)
  .openapi(getBrandingBrandRoute, getBrandingBrandRouteHandler)
  .openapi(postBrandingBrandRoute, postBrandingBrandRouteHandler)
  .openapi(postBrandingBrandFetchRoute, postBrandingBrandFetchRouteHandler)
  .openapi(getBrandingSocialIconsRoute, getBrandingSocialIconsRouteHandler)
  .openapi(postBrandingSocialIconsRoute, postBrandingSocialIconsRouteHandler)
  .openapi(postCorporateGroupRoute, postCorporateGroupRouteHandler)
  .openapi(
    putCorporateGroupUnlinkGroupIdSubAccountsRoute,
    putCorporateGroupUnlinkGroupIdSubAccountsRouteHandler,
  )
  .openapi(deleteCorporateGroupIdRoute, deleteCorporateGroupIdRouteHandler)
  .openapi(getCorporateGroupIdRoute, getCorporateGroupIdRouteHandler)
  .openapi(putCorporateGroupIdRoute, putCorporateGroupIdRouteHandler)
  .openapi(getCorporateGroupsRoute, getCorporateGroupsRouteHandler)
  .openapi(getCorporateInvitedUsersRoute, getCorporateInvitedUsersRouteHandler)
  .openapi(getCorporateIpRoute, getCorporateIpRouteHandler)
  .openapi(getCorporateMasterAccountRoute, getCorporateMasterAccountRouteHandler)
  .openapi(postCorporateSsoTokenRoute, postCorporateSsoTokenRouteHandler)
  .openapi(getCorporateSubAccountRoute, getCorporateSubAccountRouteHandler)
  .openapi(postCorporateSubAccountRoute, postCorporateSubAccountRouteHandler)
  .openapi(postCorporateSubAccountIpAssociateRoute, postCorporateSubAccountIpAssociateRouteHandler)
  .openapi(putCorporateSubAccountIpDissociateRoute, putCorporateSubAccountIpDissociateRouteHandler)
  .openapi(postCorporateSubAccountKeyRoute, postCorporateSubAccountKeyRouteHandler)
  .openapi(postCorporateSubAccountSsoTokenRoute, postCorporateSubAccountSsoTokenRouteHandler)
  .openapi(deleteCorporateSubAccountIdRoute, deleteCorporateSubAccountIdRouteHandler)
  .openapi(getCorporateSubAccountIdRoute, getCorporateSubAccountIdRouteHandler)
  .openapi(
    putCorporateSubAccountIdApplicationsToggleRoute,
    putCorporateSubAccountIdApplicationsToggleRouteHandler,
  )
  .openapi(putCorporateSubAccountIdPlanRoute, putCorporateSubAccountIdPlanRouteHandler)
  .openapi(putCorporateSubAccountsPlanRoute, putCorporateSubAccountsPlanRouteHandler)
  .openapi(postCorporateUserInvitationSendRoute, postCorporateUserInvitationSendRouteHandler)
  .openapi(
    putCorporateUserInvitationActionEmailRoute,
    putCorporateUserInvitationActionEmailRouteHandler,
  )
  .openapi(deleteCorporateUserRevokeEmailRoute, deleteCorporateUserRevokeEmailRouteHandler)
  .openapi(getCorporateUserEmailPermissionsRoute, getCorporateUserEmailPermissionsRouteHandler)
  .openapi(putCorporateUserEmailPermissionsRoute, putCorporateUserEmailPermissionsRouteHandler)
  .openapi(getOrganizationActivitiesRoute, getOrganizationActivitiesRouteHandler)
  .openapi(getOrganizationInvitedUsersRoute, getOrganizationInvitedUsersRouteHandler)
  .openapi(getOrganizationRolesRoute, getOrganizationRolesRouteHandler)
  .openapi(postOrganizationRolesRoute, postOrganizationRolesRouteHandler)
  .openapi(getOrganizationRolesRoleIdRoute, getOrganizationRolesRoleIdRouteHandler)
  .openapi(putOrganizationRolesRoleIdRoute, putOrganizationRolesRoleIdRouteHandler)
  .openapi(deleteOrganizationRolesRoleIdRoute, deleteOrganizationRolesRoleIdRouteHandler)
  .openapi(
    putOrganizationUserInvitationRevokeEmailRoute,
    putOrganizationUserInvitationRevokeEmailRouteHandler,
  )
  .openapi(postOrganizationUserInvitationSendRoute, postOrganizationUserInvitationSendRouteHandler)
  .openapi(
    putOrganizationUserInvitationActionEmailRoute,
    putOrganizationUserInvitationActionEmailRouteHandler,
  )
  .openapi(
    postOrganizationUserUpdatePermissionsRoute,
    postOrganizationUserUpdatePermissionsRouteHandler,
  )
  .openapi(
    getOrganizationUserEmailPermissionsRoute,
    getOrganizationUserEmailPermissionsRouteHandler,
  )
  .openapi(getProcessesRoute, getProcessesRouteHandler)
  .openapi(getProcessesProcessIdRoute, getProcessesProcessIdRouteHandler)
  .openapi(getSendersRoute, getSendersRouteHandler)
  .openapi(postSendersRoute, postSendersRouteHandler)
  .openapi(getSendersDomainsRoute, getSendersDomainsRouteHandler)
  .openapi(postSendersDomainsRoute, postSendersDomainsRouteHandler)
  .openapi(deleteSendersDomainsDomainNameRoute, deleteSendersDomainsDomainNameRouteHandler)
  .openapi(getSendersDomainsDomainNameRoute, getSendersDomainsDomainNameRouteHandler)
  .openapi(
    putSendersDomainsDomainNameAuthenticateRoute,
    putSendersDomainsDomainNameAuthenticateRouteHandler,
  )
  .openapi(getSendersIpsRoute, getSendersIpsRouteHandler)
  .openapi(deleteSendersSenderIdRoute, deleteSendersSenderIdRouteHandler)
  .openapi(putSendersSenderIdRoute, putSendersSenderIdRouteHandler)
  .openapi(getSendersSenderIdIpsRoute, getSendersSenderIdIpsRouteHandler)
  .openapi(putSendersSenderIdValidateRoute, putSendersSenderIdValidateRouteHandler)
  .openapi(getWebhooksRoute, getWebhooksRouteHandler)
  .openapi(postWebhooksRoute, postWebhooksRouteHandler)
  .openapi(postWebhooksExportRoute, postWebhooksExportRouteHandler)
  .openapi(deleteWebhooksWebhookIdRoute, deleteWebhooksWebhookIdRouteHandler)
  .openapi(getWebhooksWebhookIdRoute, getWebhooksWebhookIdRouteHandler)
  .openapi(putWebhooksWebhookIdRoute, putWebhooksWebhookIdRouteHandler)
  .openapi(getFeedsRoute, getFeedsRouteHandler)
  .openapi(postFeedsRoute, postFeedsRouteHandler)
  .openapi(deleteFeedsUuidRoute, deleteFeedsUuidRouteHandler)
  .openapi(getFeedsUuidRoute, getFeedsUuidRouteHandler)
  .openapi(putFeedsUuidRoute, putFeedsUuidRouteHandler)
  .openapi(postObjectsObjectTypeBatchUpsertRoute, postObjectsObjectTypeBatchUpsertRouteHandler)
  .openapi(getObjectsObjectTypeRecordsRoute, getObjectsObjectTypeRecordsRouteHandler)
  .openapi(postObjectsObjectTypeBatchDeleteRoute, postObjectsObjectTypeBatchDeleteRouteHandler)
  .openapi(
    getObjectsObjectTypeAssociatedRecordsRoute,
    getObjectsObjectTypeAssociatedRecordsRouteHandler,
  )
  .openapi(getContactsRoute, getContactsRouteHandler)
  .openapi(postContactsRoute, postContactsRouteHandler)
  .openapi(getContactsAttributesRoute, getContactsAttributesRouteHandler)
  .openapi(
    deleteContactsAttributesAttributeCategoryAttributeNameRoute,
    deleteContactsAttributesAttributeCategoryAttributeNameRouteHandler,
  )
  .openapi(
    postContactsAttributesAttributeCategoryAttributeNameRoute,
    postContactsAttributesAttributeCategoryAttributeNameRouteHandler,
  )
  .openapi(
    putContactsAttributesAttributeCategoryAttributeNameRoute,
    putContactsAttributesAttributeCategoryAttributeNameRouteHandler,
  )
  .openapi(
    deleteContactsAttributesAttributeTypeMultipleChoiceAttributeMultipleChoiceAttributeOptionRoute,
    deleteContactsAttributesAttributeTypeMultipleChoiceAttributeMultipleChoiceAttributeOptionRouteHandler,
  )
  .openapi(postContactsBatchRoute, postContactsBatchRouteHandler)
  .openapi(
    postContactsDoubleOptinConfirmationRoute,
    postContactsDoubleOptinConfirmationRouteHandler,
  )
  .openapi(postContactsExportRoute, postContactsExportRouteHandler)
  .openapi(getContactsFoldersRoute, getContactsFoldersRouteHandler)
  .openapi(postContactsFoldersRoute, postContactsFoldersRouteHandler)
  .openapi(deleteContactsFoldersFolderIdRoute, deleteContactsFoldersFolderIdRouteHandler)
  .openapi(getContactsFoldersFolderIdRoute, getContactsFoldersFolderIdRouteHandler)
  .openapi(putContactsFoldersFolderIdRoute, putContactsFoldersFolderIdRouteHandler)
  .openapi(getContactsFoldersFolderIdListsRoute, getContactsFoldersFolderIdListsRouteHandler)
  .openapi(postContactsImportRoute, postContactsImportRouteHandler)
  .openapi(getContactsListsRoute, getContactsListsRouteHandler)
  .openapi(postContactsListsRoute, postContactsListsRouteHandler)
  .openapi(deleteContactsListsListIdRoute, deleteContactsListsListIdRouteHandler)
  .openapi(getContactsListsListIdRoute, getContactsListsListIdRouteHandler)
  .openapi(putContactsListsListIdRoute, putContactsListsListIdRouteHandler)
  .openapi(getContactsListsListIdContactsRoute, getContactsListsListIdContactsRouteHandler)
  .openapi(postContactsListsListIdContactsAddRoute, postContactsListsListIdContactsAddRouteHandler)
  .openapi(
    postContactsListsListIdContactsRemoveRoute,
    postContactsListsListIdContactsRemoveRouteHandler,
  )
  .openapi(getContactsSegmentsRoute, getContactsSegmentsRouteHandler)
  .openapi(getContactsConsentGroupsRoute, getContactsConsentGroupsRouteHandler)
  .openapi(postContactsConsentGroupsRoute, postContactsConsentGroupsRouteHandler)
  .openapi(getContactsConsentGroupsIdRoute, getContactsConsentGroupsIdRouteHandler)
  .openapi(putContactsConsentGroupsIdRoute, putContactsConsentGroupsIdRouteHandler)
  .openapi(deleteContactsConsentGroupsIdRoute, deleteContactsConsentGroupsIdRouteHandler)
  .openapi(deleteContactsIdentifierRoute, deleteContactsIdentifierRouteHandler)
  .openapi(getContactsIdentifierRoute, getContactsIdentifierRouteHandler)
  .openapi(putContactsIdentifierRoute, putContactsIdentifierRouteHandler)
  .openapi(getContactsIdentifierCampaignStatsRoute, getContactsIdentifierCampaignStatsRouteHandler)
  .openapi(postConversationsAgentOnlinePingRoute, postConversationsAgentOnlinePingRouteHandler)
  .openapi(postConversationsMessagesRoute, postConversationsMessagesRouteHandler)
  .openapi(deleteConversationsMessagesIdRoute, deleteConversationsMessagesIdRouteHandler)
  .openapi(getConversationsMessagesIdRoute, getConversationsMessagesIdRouteHandler)
  .openapi(putConversationsMessagesIdRoute, putConversationsMessagesIdRouteHandler)
  .openapi(postConversationsPushedMessagesRoute, postConversationsPushedMessagesRouteHandler)
  .openapi(
    deleteConversationsPushedMessagesIdRoute,
    deleteConversationsPushedMessagesIdRouteHandler,
  )
  .openapi(getConversationsPushedMessagesIdRoute, getConversationsPushedMessagesIdRouteHandler)
  .openapi(putConversationsPushedMessagesIdRoute, putConversationsPushedMessagesIdRouteHandler)
  .openapi(putConversationsVisitorGroupRoute, putConversationsVisitorGroupRouteHandler)
  .openapi(getCategoriesRoute, getCategoriesRouteHandler)
  .openapi(postCategoriesRoute, postCategoriesRouteHandler)
  .openapi(postCategoriesBatchRoute, postCategoriesBatchRouteHandler)
  .openapi(getCategoriesIdRoute, getCategoriesIdRouteHandler)
  .openapi(getCouponCollectionsRoute, getCouponCollectionsRouteHandler)
  .openapi(postCouponCollectionsRoute, postCouponCollectionsRouteHandler)
  .openapi(getCouponCollectionsIdRoute, getCouponCollectionsIdRouteHandler)
  .openapi(patchCouponCollectionsIdRoute, patchCouponCollectionsIdRouteHandler)
  .openapi(postCouponsRoute, postCouponsRouteHandler)
  .openapi(postEcommerceActivateRoute, postEcommerceActivateRouteHandler)
  .openapi(getEcommerceAttributionMetricsRoute, getEcommerceAttributionMetricsRouteHandler)
  .openapi(
    getEcommerceAttributionMetricsConversionSourceConversionSourceIdRoute,
    getEcommerceAttributionMetricsConversionSourceConversionSourceIdRouteHandler,
  )
  .openapi(
    getEcommerceAttributionProductsConversionSourceConversionSourceIdRoute,
    getEcommerceAttributionProductsConversionSourceConversionSourceIdRouteHandler,
  )
  .openapi(getEcommerceConfigDisplayCurrencyRoute, getEcommerceConfigDisplayCurrencyRouteHandler)
  .openapi(postEcommerceConfigDisplayCurrencyRoute, postEcommerceConfigDisplayCurrencyRouteHandler)
  .openapi(getOrdersRoute, getOrdersRouteHandler)
  .openapi(postOrdersStatusRoute, postOrdersStatusRouteHandler)
  .openapi(postOrdersStatusBatchRoute, postOrdersStatusBatchRouteHandler)
  .openapi(postPaymentsRequestsRoute, postPaymentsRequestsRouteHandler)
  .openapi(deletePaymentsRequestsIdRoute, deletePaymentsRequestsIdRouteHandler)
  .openapi(getPaymentsRequestsIdRoute, getPaymentsRequestsIdRouteHandler)
  .openapi(getProductsRoute, getProductsRouteHandler)
  .openapi(postProductsRoute, postProductsRouteHandler)
  .openapi(postProductsBatchRoute, postProductsBatchRouteHandler)
  .openapi(getProductsIdRoute, getProductsIdRouteHandler)
  .openapi(postProductsIdAlertsTypeRoute, postProductsIdAlertsTypeRouteHandler)
  .openapi(getEventsRoute, getEventsRouteHandler)
  .openapi(postEventsRoute, postEventsRouteHandler)
  .openapi(postEventsBatchRoute, postEventsBatchRouteHandler)
  .openapi(getInboundEventsRoute, getInboundEventsRouteHandler)
  .openapi(getInboundEventsUuidRoute, getInboundEventsUuidRouteHandler)
  .openapi(getInboundAttachmentsDownloadTokenRoute, getInboundAttachmentsDownloadTokenRouteHandler)
  .openapi(
    getLoyaltyBalanceProgramsPidActiveBalanceRoute,
    getLoyaltyBalanceProgramsPidActiveBalanceRouteHandler,
  )
  .openapi(
    getLoyaltyBalanceProgramsPidBalanceDefinitionsRoute,
    getLoyaltyBalanceProgramsPidBalanceDefinitionsRouteHandler,
  )
  .openapi(
    postLoyaltyBalanceProgramsPidBalanceDefinitionsRoute,
    postLoyaltyBalanceProgramsPidBalanceDefinitionsRouteHandler,
  )
  .openapi(
    deleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidRoute,
    deleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidRouteHandler,
  )
  .openapi(
    getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidRoute,
    getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidRouteHandler,
  )
  .openapi(
    putLoyaltyBalanceProgramsPidBalanceDefinitionsBdidRoute,
    putLoyaltyBalanceProgramsPidBalanceDefinitionsBdidRouteHandler,
  )
  .openapi(
    postLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsRoute,
    postLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsRouteHandler,
  )
  .openapi(
    deleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidRoute,
    deleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidRouteHandler,
  )
  .openapi(
    getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidRoute,
    getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidRouteHandler,
  )
  .openapi(
    putLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidRoute,
    putLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidRouteHandler,
  )
  .openapi(
    getLoyaltyBalanceProgramsPidContactBalancesRoute,
    getLoyaltyBalanceProgramsPidContactBalancesRouteHandler,
  )
  .openapi(
    postLoyaltyBalanceProgramsPidCreateOrderRoute,
    postLoyaltyBalanceProgramsPidCreateOrderRouteHandler,
  )
  .openapi(
    getLoyaltyBalanceProgramsPidSubscriptionsCidBalancesRoute,
    getLoyaltyBalanceProgramsPidSubscriptionsCidBalancesRouteHandler,
  )
  .openapi(
    postLoyaltyBalanceProgramsPidSubscriptionsCidBalancesRoute,
    postLoyaltyBalanceProgramsPidSubscriptionsCidBalancesRouteHandler,
  )
  .openapi(
    getLoyaltyBalanceProgramsPidTransactionHistoryRoute,
    getLoyaltyBalanceProgramsPidTransactionHistoryRouteHandler,
  )
  .openapi(
    postLoyaltyBalanceProgramsPidTransactionsRoute,
    postLoyaltyBalanceProgramsPidTransactionsRouteHandler,
  )
  .openapi(
    postLoyaltyBalanceProgramsPidTransactionsTidCancelRoute,
    postLoyaltyBalanceProgramsPidTransactionsTidCancelRouteHandler,
  )
  .openapi(
    postLoyaltyBalanceProgramsPidTransactionsTidCompleteRoute,
    postLoyaltyBalanceProgramsPidTransactionsTidCompleteRouteHandler,
  )
  .openapi(getLoyaltyConfigProgramsRoute, getLoyaltyConfigProgramsRouteHandler)
  .openapi(postLoyaltyConfigProgramsRoute, postLoyaltyConfigProgramsRouteHandler)
  .openapi(deleteLoyaltyConfigProgramsPidRoute, deleteLoyaltyConfigProgramsPidRouteHandler)
  .openapi(getLoyaltyConfigProgramsPidRoute, getLoyaltyConfigProgramsPidRouteHandler)
  .openapi(patchLoyaltyConfigProgramsPidRoute, patchLoyaltyConfigProgramsPidRouteHandler)
  .openapi(putLoyaltyConfigProgramsPidRoute, putLoyaltyConfigProgramsPidRouteHandler)
  .openapi(
    getLoyaltyConfigProgramsPidAccountInfoRoute,
    getLoyaltyConfigProgramsPidAccountInfoRouteHandler,
  )
  .openapi(
    deleteLoyaltyConfigProgramsPidContactCidRoute,
    deleteLoyaltyConfigProgramsPidContactCidRouteHandler,
  )
  .openapi(
    postLoyaltyConfigProgramsPidPublishRoute,
    postLoyaltyConfigProgramsPidPublishRouteHandler,
  )
  .openapi(
    deleteLoyaltyConfigProgramsPidSubscriptionMembersRoute,
    deleteLoyaltyConfigProgramsPidSubscriptionMembersRouteHandler,
  )
  .openapi(
    postLoyaltyConfigProgramsPidSubscriptionMembersRoute,
    postLoyaltyConfigProgramsPidSubscriptionMembersRouteHandler,
  )
  .openapi(
    postLoyaltyConfigProgramsPidSubscriptionsRoute,
    postLoyaltyConfigProgramsPidSubscriptionsRouteHandler,
  )
  .openapi(
    getLoyaltyOfferProgramsPidCodePoolsCpidCodesCountRoute,
    getLoyaltyOfferProgramsPidCodePoolsCpidCodesCountRouteHandler,
  )
  .openapi(getLoyaltyOfferProgramsPidOffersRoute, getLoyaltyOfferProgramsPidOffersRouteHandler)
  .openapi(postLoyaltyOfferProgramsPidOffersRoute, postLoyaltyOfferProgramsPidOffersRouteHandler)
  .openapi(
    postLoyaltyOfferProgramsPidRewardsAttributeRoute,
    postLoyaltyOfferProgramsPidRewardsAttributeRouteHandler,
  )
  .openapi(
    postLoyaltyOfferProgramsPidRewardsRedeemRoute,
    postLoyaltyOfferProgramsPidRewardsRedeemRouteHandler,
  )
  .openapi(
    postLoyaltyOfferProgramsPidRewardsRedeemTidCompleteRoute,
    postLoyaltyOfferProgramsPidRewardsRedeemTidCompleteRouteHandler,
  )
  .openapi(
    deleteLoyaltyOfferProgramsPidRewardsRevokeRoute,
    deleteLoyaltyOfferProgramsPidRewardsRevokeRouteHandler,
  )
  .openapi(
    postLoyaltyOfferProgramsPidRewardsValidateRoute,
    postLoyaltyOfferProgramsPidRewardsValidateRouteHandler,
  )
  .openapi(
    getLoyaltyOfferProgramsPidRewardsRidRoute,
    getLoyaltyOfferProgramsPidRewardsRidRouteHandler,
  )
  .openapi(getLoyaltyOfferProgramsPidVouchersRoute, getLoyaltyOfferProgramsPidVouchersRouteHandler)
  .openapi(
    postLoyaltyTierProgramsPidContactsCidTiersTidRoute,
    postLoyaltyTierProgramsPidContactsCidTiersTidRouteHandler,
  )
  .openapi(
    getLoyaltyTierProgramsPidTierGroupsRoute,
    getLoyaltyTierProgramsPidTierGroupsRouteHandler,
  )
  .openapi(
    postLoyaltyTierProgramsPidTierGroupsRoute,
    postLoyaltyTierProgramsPidTierGroupsRouteHandler,
  )
  .openapi(
    deleteLoyaltyTierProgramsPidTierGroupsGidRoute,
    deleteLoyaltyTierProgramsPidTierGroupsGidRouteHandler,
  )
  .openapi(
    getLoyaltyTierProgramsPidTierGroupsGidRoute,
    getLoyaltyTierProgramsPidTierGroupsGidRouteHandler,
  )
  .openapi(
    putLoyaltyTierProgramsPidTierGroupsGidRoute,
    putLoyaltyTierProgramsPidTierGroupsGidRouteHandler,
  )
  .openapi(
    postLoyaltyTierProgramsPidTierGroupsGidTiersRoute,
    postLoyaltyTierProgramsPidTierGroupsGidTiersRouteHandler,
  )
  .openapi(getLoyaltyTierProgramsPidTiersRoute, getLoyaltyTierProgramsPidTiersRouteHandler)
  .openapi(
    deleteLoyaltyTierProgramsPidTiersTidRoute,
    deleteLoyaltyTierProgramsPidTiersTidRouteHandler,
  )
  .openapi(putLoyaltyTierProgramsPidTiersTidRoute, putLoyaltyTierProgramsPidTiersTidRouteHandler)
  .openapi(
    getWalletPassesPassIdInstallUrlContactIdRoute,
    getWalletPassesPassIdInstallUrlContactIdRouteHandler,
  )
  .openapi(
    postWalletPassesInstallationIdRedeemRoute,
    postWalletPassesInstallationIdRedeemRouteHandler,
  )
  .openapi(getAutomationCatalogRoute, getAutomationCatalogRouteHandler)
  .openapi(getAutomationCatalogTypeSchemaRoute, getAutomationCatalogTypeSchemaRouteHandler)
  .openapi(getAutomationWorkflowsRoute, getAutomationWorkflowsRouteHandler)
  .openapi(postAutomationWorkflowsRoute, postAutomationWorkflowsRouteHandler)
  .openapi(postAutomationWorkflowsValidateRoute, postAutomationWorkflowsValidateRouteHandler)
  .openapi(getAutomationWorkflowsWorkflowIdRoute, getAutomationWorkflowsWorkflowIdRouteHandler)
  .openapi(putAutomationWorkflowsWorkflowIdRoute, putAutomationWorkflowsWorkflowIdRouteHandler)
  .openapi(
    getAutomationWorkflowsWorkflowIdMetricsRoute,
    getAutomationWorkflowsWorkflowIdMetricsRouteHandler,
  )
  .openapi(
    putAutomationWorkflowsWorkflowIdStatusRoute,
    putAutomationWorkflowsWorkflowIdStatusRouteHandler,
  )
  .openapi(getEmailCampaignsRoute, getEmailCampaignsRouteHandler)
  .openapi(postEmailCampaignsRoute, postEmailCampaignsRouteHandler)
  .openapi(postEmailCampaignsImagesRoute, postEmailCampaignsImagesRouteHandler)
  .openapi(deleteEmailCampaignsCampaignIdRoute, deleteEmailCampaignsCampaignIdRouteHandler)
  .openapi(getEmailCampaignsCampaignIdRoute, getEmailCampaignsCampaignIdRouteHandler)
  .openapi(putEmailCampaignsCampaignIdRoute, putEmailCampaignsCampaignIdRouteHandler)
  .openapi(
    getEmailCampaignsCampaignIdAbTestCampaignResultRoute,
    getEmailCampaignsCampaignIdAbTestCampaignResultRouteHandler,
  )
  .openapi(
    postEmailCampaignsCampaignIdExportRecipientsRoute,
    postEmailCampaignsCampaignIdExportRecipientsRouteHandler,
  )
  .openapi(
    postEmailCampaignsCampaignIdSendNowRoute,
    postEmailCampaignsCampaignIdSendNowRouteHandler,
  )
  .openapi(
    postEmailCampaignsCampaignIdSendReportRoute,
    postEmailCampaignsCampaignIdSendReportRouteHandler,
  )
  .openapi(
    postEmailCampaignsCampaignIdSendTestRoute,
    postEmailCampaignsCampaignIdSendTestRouteHandler,
  )
  .openapi(
    getEmailCampaignsCampaignIdSharedUrlRoute,
    getEmailCampaignsCampaignIdSharedUrlRouteHandler,
  )
  .openapi(putEmailCampaignsCampaignIdStatusRoute, putEmailCampaignsCampaignIdStatusRouteHandler)
  .openapi(getSmsCampaignsRoute, getSmsCampaignsRouteHandler)
  .openapi(postSmsCampaignsRoute, postSmsCampaignsRouteHandler)
  .openapi(deleteSmsCampaignsCampaignIdRoute, deleteSmsCampaignsCampaignIdRouteHandler)
  .openapi(getSmsCampaignsCampaignIdRoute, getSmsCampaignsCampaignIdRouteHandler)
  .openapi(putSmsCampaignsCampaignIdRoute, putSmsCampaignsCampaignIdRouteHandler)
  .openapi(
    postSmsCampaignsCampaignIdExportRecipientsRoute,
    postSmsCampaignsCampaignIdExportRecipientsRouteHandler,
  )
  .openapi(postSmsCampaignsCampaignIdSendNowRoute, postSmsCampaignsCampaignIdSendNowRouteHandler)
  .openapi(
    postSmsCampaignsCampaignIdSendReportRoute,
    postSmsCampaignsCampaignIdSendReportRouteHandler,
  )
  .openapi(postSmsCampaignsCampaignIdSendTestRoute, postSmsCampaignsCampaignIdSendTestRouteHandler)
  .openapi(putSmsCampaignsCampaignIdStatusRoute, putSmsCampaignsCampaignIdStatusRouteHandler)
  .openapi(getWhatsappCampaignsRoute, getWhatsappCampaignsRouteHandler)
  .openapi(postWhatsappCampaignsRoute, postWhatsappCampaignsRouteHandler)
  .openapi(getWhatsappCampaignsConfigRoute, getWhatsappCampaignsConfigRouteHandler)
  .openapi(postWhatsappCampaignsTemplateRoute, postWhatsappCampaignsTemplateRouteHandler)
  .openapi(getWhatsappCampaignsTemplateListRoute, getWhatsappCampaignsTemplateListRouteHandler)
  .openapi(
    postWhatsappCampaignsTemplateApprovalTemplateIdRoute,
    postWhatsappCampaignsTemplateApprovalTemplateIdRouteHandler,
  )
  .openapi(deleteWhatsappCampaignsCampaignIdRoute, deleteWhatsappCampaignsCampaignIdRouteHandler)
  .openapi(getWhatsappCampaignsCampaignIdRoute, getWhatsappCampaignsCampaignIdRouteHandler)
  .openapi(putWhatsappCampaignsCampaignIdRoute, putWhatsappCampaignsCampaignIdRouteHandler)
  .openapi(getCompaniesRoute, getCompaniesRouteHandler)
  .openapi(postCompaniesRoute, postCompaniesRouteHandler)
  .openapi(postCompaniesImportRoute, postCompaniesImportRouteHandler)
  .openapi(patchCompaniesLinkUnlinkIdRoute, patchCompaniesLinkUnlinkIdRouteHandler)
  .openapi(deleteCompaniesIdRoute, deleteCompaniesIdRouteHandler)
  .openapi(getCompaniesIdRoute, getCompaniesIdRouteHandler)
  .openapi(patchCompaniesIdRoute, patchCompaniesIdRouteHandler)
  .openapi(postCrmAttributesRoute, postCrmAttributesRouteHandler)
  .openapi(deleteCrmAttributesIdRoute, deleteCrmAttributesIdRouteHandler)
  .openapi(patchCrmAttributesIdRoute, patchCrmAttributesIdRouteHandler)
  .openapi(getCrmAttributesCompaniesRoute, getCrmAttributesCompaniesRouteHandler)
  .openapi(getCrmAttributesDealsRoute, getCrmAttributesDealsRouteHandler)
  .openapi(getCrmDealsRoute, getCrmDealsRouteHandler)
  .openapi(postCrmDealsRoute, postCrmDealsRouteHandler)
  .openapi(postCrmDealsImportRoute, postCrmDealsImportRouteHandler)
  .openapi(patchCrmDealsLinkUnlinkIdRoute, patchCrmDealsLinkUnlinkIdRouteHandler)
  .openapi(deleteCrmDealsIdRoute, deleteCrmDealsIdRouteHandler)
  .openapi(getCrmDealsIdRoute, getCrmDealsIdRouteHandler)
  .openapi(patchCrmDealsIdRoute, patchCrmDealsIdRouteHandler)
  .openapi(getCrmFilesRoute, getCrmFilesRouteHandler)
  .openapi(postCrmFilesRoute, postCrmFilesRouteHandler)
  .openapi(deleteCrmFilesIdRoute, deleteCrmFilesIdRouteHandler)
  .openapi(getCrmFilesIdRoute, getCrmFilesIdRouteHandler)
  .openapi(getCrmFilesIdDataRoute, getCrmFilesIdDataRouteHandler)
  .openapi(getCrmNotesRoute, getCrmNotesRouteHandler)
  .openapi(postCrmNotesRoute, postCrmNotesRouteHandler)
  .openapi(deleteCrmNotesIdRoute, deleteCrmNotesIdRouteHandler)
  .openapi(getCrmNotesIdRoute, getCrmNotesIdRouteHandler)
  .openapi(patchCrmNotesIdRoute, patchCrmNotesIdRouteHandler)
  .openapi(getCrmPipelineDetailsRoute, getCrmPipelineDetailsRouteHandler)
  .openapi(getCrmPipelineDetailsAllRoute, getCrmPipelineDetailsAllRouteHandler)
  .openapi(getCrmPipelineDetailsPipelineIDRoute, getCrmPipelineDetailsPipelineIDRouteHandler)
  .openapi(getCrmTasksRoute, getCrmTasksRouteHandler)
  .openapi(postCrmTasksRoute, postCrmTasksRouteHandler)
  .openapi(deleteCrmTasksIdRoute, deleteCrmTasksIdRouteHandler)
  .openapi(getCrmTasksIdRoute, getCrmTasksIdRouteHandler)
  .openapi(patchCrmTasksIdRoute, patchCrmTasksIdRouteHandler)
  .openapi(getCrmTasktypesRoute, getCrmTasktypesRouteHandler)
  .openapi(postWhatsappSendMessageRoute, postWhatsappSendMessageRouteHandler)
  .openapi(getWhatsappStatisticsEventsRoute, getWhatsappStatisticsEventsRouteHandler)
  .openapi(getSmtpBlockedContactsRoute, getSmtpBlockedContactsRouteHandler)
  .openapi(deleteSmtpBlockedContactsEmailRoute, deleteSmtpBlockedContactsEmailRouteHandler)
  .openapi(getSmtpBlockedDomainsRoute, getSmtpBlockedDomainsRouteHandler)
  .openapi(postSmtpBlockedDomainsRoute, postSmtpBlockedDomainsRouteHandler)
  .openapi(deleteSmtpBlockedDomainsDomainRoute, deleteSmtpBlockedDomainsDomainRouteHandler)
  .openapi(postSmtpDeleteHardbouncesRoute, postSmtpDeleteHardbouncesRouteHandler)
  .openapi(postSmtpEmailRoute, postSmtpEmailRouteHandler)
  .openapi(deleteSmtpEmailIdentifierRoute, deleteSmtpEmailIdentifierRouteHandler)
  .openapi(getSmtpEmailStatusIdentifierRoute, getSmtpEmailStatusIdentifierRouteHandler)
  .openapi(getSmtpEmailsRoute, getSmtpEmailsRouteHandler)
  .openapi(getSmtpEmailsUuidRoute, getSmtpEmailsUuidRouteHandler)
  .openapi(deleteSmtpLogIdentifierRoute, deleteSmtpLogIdentifierRouteHandler)
  .openapi(getSmtpStatisticsAggregatedReportRoute, getSmtpStatisticsAggregatedReportRouteHandler)
  .openapi(getSmtpStatisticsEventsRoute, getSmtpStatisticsEventsRouteHandler)
  .openapi(getSmtpStatisticsReportsRoute, getSmtpStatisticsReportsRouteHandler)
  .openapi(postSmtpTemplateConvertHtmlRoute, postSmtpTemplateConvertHtmlRouteHandler)
  .openapi(postSmtpTemplatePreviewRoute, postSmtpTemplatePreviewRouteHandler)
  .openapi(postSmtpTemplateUserTemplatesRoute, postSmtpTemplateUserTemplatesRouteHandler)
  .openapi(
    putSmtpTemplateUserTemplatesTemplateIdRoute,
    putSmtpTemplateUserTemplatesTemplateIdRouteHandler,
  )
  .openapi(getSmtpTemplatesRoute, getSmtpTemplatesRouteHandler)
  .openapi(postSmtpTemplatesRoute, postSmtpTemplatesRouteHandler)
  .openapi(deleteSmtpTemplatesTemplateIdRoute, deleteSmtpTemplatesTemplateIdRouteHandler)
  .openapi(getSmtpTemplatesTemplateIdRoute, getSmtpTemplatesTemplateIdRouteHandler)
  .openapi(putSmtpTemplatesTemplateIdRoute, putSmtpTemplatesTemplateIdRouteHandler)
  .openapi(
    postSmtpTemplatesTemplateIdSendTestRoute,
    postSmtpTemplatesTemplateIdSendTestRouteHandler,
  )
  .openapi(postTransactionalSMSSendRoute, postTransactionalSMSSendRouteHandler)
  .openapi(postTransactionalSMSSmsRoute, postTransactionalSMSSmsRouteHandler)
  .openapi(
    getTransactionalSMSStatisticsAggregatedReportRoute,
    getTransactionalSMSStatisticsAggregatedReportRouteHandler,
  )
  .openapi(
    getTransactionalSMSStatisticsEventsRoute,
    getTransactionalSMSStatisticsEventsRouteHandler,
  )
  .openapi(
    getTransactionalSMSStatisticsReportsRoute,
    getTransactionalSMSStatisticsReportsRouteHandler,
  )
  .openapi(getTransactionalSMSTemplatesRoute, getTransactionalSMSTemplatesRouteHandler)

export default app
