import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getWellKnownJwksJsonRoute,
  getWellKnownOpenidConfigurationRoute,
  postApiApiKeyRoute,
  postApiApiKeyKeyIdRoute,
  deleteApiApiKeyKeyIdRoute,
  patchApiApiKeyKeyIdRoute,
  getApiApiKeyKeyIdRoute,
  putApiApiKeyKeyIdRoute,
  postApiApplicationRoute,
  getApiApplicationRoute,
  postApiApplicationSearchRoute,
  postApiApplicationApplicationIdRoute,
  deleteApiApplicationApplicationIdRoute,
  patchApiApplicationApplicationIdRoute,
  putApiApplicationApplicationIdRoute,
  getApiApplicationApplicationIdRoute,
  getApiApplicationApplicationIdOauthConfigurationRoute,
  postApiApplicationApplicationIdRoleRoute,
  postApiApplicationApplicationIdRoleRoleIdRoute,
  deleteApiApplicationApplicationIdRoleRoleIdRoute,
  patchApiApplicationApplicationIdRoleRoleIdRoute,
  putApiApplicationApplicationIdRoleRoleIdRoute,
  postApiApplicationApplicationIdScopeRoute,
  postApiApplicationApplicationIdScopeScopeIdRoute,
  deleteApiApplicationApplicationIdScopeScopeIdRoute,
  patchApiApplicationApplicationIdScopeScopeIdRoute,
  getApiApplicationApplicationIdScopeScopeIdRoute,
  putApiApplicationApplicationIdScopeScopeIdRoute,
  postApiCimdDomainRoute,
  getApiCimdDomainRoute,
  postApiCimdDomainSearchRoute,
  postApiCimdDomainDomainIdRoute,
  deleteApiCimdDomainDomainIdRoute,
  patchApiCimdDomainDomainIdRoute,
  getApiCimdDomainDomainIdRoute,
  putApiCimdDomainDomainIdRoute,
  postApiCimdDomainDomainIdScopeRoute,
  postApiCimdDomainDomainIdScopeScopeIdRoute,
  deleteApiCimdDomainDomainIdScopeScopeIdRoute,
  patchApiCimdDomainDomainIdScopeScopeIdRoute,
  getApiCimdDomainDomainIdScopeScopeIdRoute,
  putApiCimdDomainDomainIdScopeScopeIdRoute,
  postApiCimdRegistrationSearchRoute,
  deleteApiCimdRegistrationRegistrationIdRoute,
  getApiCimdRegistrationRegistrationIdRoute,
  postApiConnectorRoute,
  getApiConnectorRoute,
  postApiConnectorConnectorIdRoute,
  deleteApiConnectorConnectorIdRoute,
  patchApiConnectorConnectorIdRoute,
  getApiConnectorConnectorIdRoute,
  putApiConnectorConnectorIdRoute,
  postApiConsentRoute,
  getApiConsentRoute,
  postApiConsentSearchRoute,
  getApiConsentSearchRoute,
  postApiConsentConsentIdRoute,
  deleteApiConsentConsentIdRoute,
  patchApiConsentConsentIdRoute,
  getApiConsentConsentIdRoute,
  putApiConsentConsentIdRoute,
  postApiEmailSendEmailTemplateIdRoute,
  postApiEmailTemplateRoute,
  getApiEmailTemplateRoute,
  postApiEmailTemplatePreviewRoute,
  postApiEmailTemplateSearchRoute,
  postApiEmailTemplateEmailTemplateIdRoute,
  deleteApiEmailTemplateEmailTemplateIdRoute,
  patchApiEmailTemplateEmailTemplateIdRoute,
  getApiEmailTemplateEmailTemplateIdRoute,
  putApiEmailTemplateEmailTemplateIdRoute,
  postApiEntityRoute,
  postApiEntityGrantSearchRoute,
  getApiEntityGrantSearchRoute,
  postApiEntitySearchRoute,
  getApiEntitySearchRoute,
  putApiEntitySearchRoute,
  postApiEntityTypeRoute,
  getApiEntityTypeRoute,
  postApiEntityTypeSearchRoute,
  getApiEntityTypeSearchRoute,
  postApiEntityTypeEntityTypeIdRoute,
  deleteApiEntityTypeEntityTypeIdRoute,
  patchApiEntityTypeEntityTypeIdRoute,
  getApiEntityTypeEntityTypeIdRoute,
  putApiEntityTypeEntityTypeIdRoute,
  postApiEntityTypeEntityTypeIdPermissionRoute,
  postApiEntityTypeEntityTypeIdPermissionPermissionIdRoute,
  deleteApiEntityTypeEntityTypeIdPermissionPermissionIdRoute,
  patchApiEntityTypeEntityTypeIdPermissionPermissionIdRoute,
  putApiEntityTypeEntityTypeIdPermissionPermissionIdRoute,
  postApiEntityEntityIdRoute,
  deleteApiEntityEntityIdRoute,
  patchApiEntityEntityIdRoute,
  getApiEntityEntityIdRoute,
  putApiEntityEntityIdRoute,
  deleteApiEntityEntityIdGrantRoute,
  getApiEntityEntityIdGrantRoute,
  postApiEntityEntityIdGrantRoute,
  postApiFormRoute,
  getApiFormRoute,
  postApiFormFieldRoute,
  getApiFormFieldRoute,
  postApiFormFieldFieldIdRoute,
  deleteApiFormFieldFieldIdRoute,
  patchApiFormFieldFieldIdRoute,
  getApiFormFieldFieldIdRoute,
  putApiFormFieldFieldIdRoute,
  postApiFormFormIdRoute,
  deleteApiFormFormIdRoute,
  patchApiFormFormIdRoute,
  getApiFormFormIdRoute,
  putApiFormFormIdRoute,
  postApiGroupRoute,
  getApiGroupRoute,
  postApiGroupMemberRoute,
  deleteApiGroupMemberRoute,
  putApiGroupMemberRoute,
  postApiGroupMemberSearchRoute,
  postApiGroupSearchRoute,
  postApiGroupGroupIdRoute,
  deleteApiGroupGroupIdRoute,
  patchApiGroupGroupIdRoute,
  getApiGroupGroupIdRoute,
  putApiGroupGroupIdRoute,
  getApiHealthRoute,
  postApiIdentityProviderRoute,
  getApiIdentityProviderRoute,
  postApiIdentityProviderLinkRoute,
  deleteApiIdentityProviderLinkRoute,
  getApiIdentityProviderLinkRoute,
  getApiIdentityProviderLinkPendingPendingLinkIdRoute,
  postApiIdentityProviderLoginRoute,
  getApiIdentityProviderLookupRoute,
  postApiIdentityProviderSearchRoute,
  getApiIdentityProviderSearchRoute,
  postApiIdentityProviderStartRoute,
  getApiIdentityProviderTestRoute,
  postApiIdentityProviderTestRoute,
  postApiIdentityProviderIdentityProviderIdRoute,
  deleteApiIdentityProviderIdentityProviderIdRoute,
  patchApiIdentityProviderIdentityProviderIdRoute,
  getApiIdentityProviderIdentityProviderIdRoute,
  putApiIdentityProviderIdentityProviderIdRoute,
  postApiIdentityVerifyRoute,
  postApiIdentityVerifyCompleteRoute,
  postApiIdentityVerifySendRoute,
  postApiIdentityVerifyStartRoute,
  patchApiIntegrationRoute,
  putApiIntegrationRoute,
  getApiIntegrationRoute,
  postApiIpAclRoute,
  postApiIpAclSearchRoute,
  getApiIpAclSearchRoute,
  postApiIpAclAccessControlListIdRoute,
  patchApiIpAclAccessControlListIdRoute,
  putApiIpAclAccessControlListIdRoute,
  deleteApiIpAclIpAccessControlListIdRoute,
  getApiIpAclIpAccessControlListIdRoute,
  getApiJwtIssueRoute,
  getApiJwtPublicKeyRoute,
  postApiJwtReconcileRoute,
  postApiJwtRefreshRoute,
  getApiJwtRefreshRoute,
  deleteApiJwtRefreshRoute,
  getApiJwtRefreshTokenIdRoute,
  deleteApiJwtRefreshTokenIdRoute,
  getApiJwtValidateRoute,
  postApiJwtVendRoute,
  getApiKeyRoute,
  postApiKeyGenerateRoute,
  postApiKeyGenerateKeyIdRoute,
  postApiKeyImportRoute,
  postApiKeyImportKeyIdRoute,
  postApiKeySearchRoute,
  getApiKeySearchRoute,
  deleteApiKeyKeyIdRoute,
  getApiKeyKeyIdRoute,
  putApiKeyKeyIdRoute,
  postApiLambdaRoute,
  getApiLambdaRoute,
  postApiLambdaSearchRoute,
  postApiLambdaLambdaIdRoute,
  deleteApiLambdaLambdaIdRoute,
  patchApiLambdaLambdaIdRoute,
  getApiLambdaLambdaIdRoute,
  putApiLambdaLambdaIdRoute,
  postApiLoginRoute,
  putApiLoginRoute,
  putApiLoginUserIdApplicationIdRoute,
  postApiLogoutRoute,
  postApiMessageTemplateRoute,
  getApiMessageTemplateRoute,
  postApiMessageTemplatePreviewRoute,
  postApiMessageTemplateMessageTemplateIdRoute,
  deleteApiMessageTemplateMessageTemplateIdRoute,
  patchApiMessageTemplateMessageTemplateIdRoute,
  getApiMessageTemplateMessageTemplateIdRoute,
  putApiMessageTemplateMessageTemplateIdRoute,
  postApiMessengerRoute,
  getApiMessengerRoute,
  postApiMessengerMessengerIdRoute,
  deleteApiMessengerMessengerIdRoute,
  patchApiMessengerMessengerIdRoute,
  getApiMessengerMessengerIdRoute,
  putApiMessengerMessengerIdRoute,
  postApiPasswordlessLoginRoute,
  postApiPasswordlessSendRoute,
  postApiPasswordlessStartRoute,
  postApiReactorRoute,
  deleteApiReactorRoute,
  putApiReactorRoute,
  getApiReactorRoute,
  getApiReactorMetricsRoute,
  getApiReportDailyActiveUserRoute,
  getApiReportLoginRoute,
  getApiReportMonthlyActiveUserRoute,
  getApiReportRegistrationRoute,
  getApiReportTotalsRoute,
  getApiStatusRoute,
  patchApiSystemConfigurationRoute,
  putApiSystemConfigurationRoute,
  getApiSystemConfigurationRoute,
  postApiSystemAuditLogRoute,
  postApiSystemAuditLogSearchRoute,
  getApiSystemAuditLogAuditLogIdRoute,
  postApiSystemEventLogSearchRoute,
  getApiSystemEventLogEventLogIdRoute,
  postApiSystemLoginRecordSearchRoute,
  postApiSystemReindexRoute,
  getApiSystemReindexRoute,
  getApiSystemVersionRoute,
  getApiSystemWebhookAttemptLogWebhookAttemptLogIdRoute,
  postApiSystemWebhookEventLogSearchRoute,
  getApiSystemWebhookEventLogWebhookEventLogIdRoute,
  postApiTenantRoute,
  getApiTenantRoute,
  patchApiTenantManagerRoute,
  putApiTenantManagerRoute,
  getApiTenantManagerRoute,
  postApiTenantManagerIdentityProviderTypeRoute,
  deleteApiTenantManagerIdentityProviderTypeRoute,
  patchApiTenantManagerIdentityProviderTypeRoute,
  putApiTenantManagerIdentityProviderTypeRoute,
  getApiTenantPasswordValidationRulesRoute,
  getApiTenantPasswordValidationRulesTenantIdRoute,
  postApiTenantSearchRoute,
  postApiTenantTenantIdRoute,
  deleteApiTenantTenantIdRoute,
  patchApiTenantTenantIdRoute,
  getApiTenantTenantIdRoute,
  putApiTenantTenantIdRoute,
  postApiThemeRoute,
  getApiThemeRoute,
  postApiThemeSearchRoute,
  postApiThemeThemeIdRoute,
  deleteApiThemeThemeIdRoute,
  patchApiThemeThemeIdRoute,
  getApiThemeThemeIdRoute,
  putApiThemeThemeIdRoute,
  postApiTwoFactorLoginRoute,
  getApiTwoFactorSecretRoute,
  postApiTwoFactorSendRoute,
  postApiTwoFactorSendTwoFactorIdRoute,
  postApiTwoFactorStartRoute,
  postApiTwoFactorStatusRoute,
  getApiTwoFactorStatusTwoFactorTrustIdRoute,
  postApiUserRoute,
  getApiUserRoute,
  postApiUserActionRoute,
  getApiUserActionRoute,
  postApiUserActionReasonRoute,
  getApiUserActionReasonRoute,
  postApiUserActionReasonUserActionReasonIdRoute,
  deleteApiUserActionReasonUserActionReasonIdRoute,
  patchApiUserActionReasonUserActionReasonIdRoute,
  getApiUserActionReasonUserActionReasonIdRoute,
  putApiUserActionReasonUserActionReasonIdRoute,
  postApiUserActionUserActionIdRoute,
  deleteApiUserActionUserActionIdRoute,
  patchApiUserActionUserActionIdRoute,
  putApiUserActionUserActionIdRoute,
  getApiUserActionUserActionIdRoute,
  postApiUserAction2Route,
  getApiUserAction2Route,
  deleteApiUserActionActionIdRoute,
  putApiUserActionActionIdRoute,
  getApiUserActionActionIdRoute,
  deleteApiUserBulkRoute,
  postApiUserChangePasswordRoute,
  getApiUserChangePasswordRoute,
  postApiUserChangePasswordChangePasswordIdRoute,
  getApiUserChangePasswordChangePasswordIdRoute,
  postApiUserCommentRoute,
  postApiUserCommentSearchRoute,
  getApiUserCommentUserIdRoute,
  postApiUserConsentRoute,
  getApiUserConsentRoute,
  postApiUserConsentUserConsentIdRoute,
  patchApiUserConsentUserConsentIdRoute,
  getApiUserConsentUserConsentIdRoute,
  deleteApiUserConsentUserConsentIdRoute,
  putApiUserConsentUserConsentIdRoute,
  postApiUserFamilyRoute,
  getApiUserFamilyRoute,
  getApiUserFamilyPendingRoute,
  postApiUserFamilyRequestRoute,
  putApiUserFamilyFamilyIdRoute,
  postApiUserFamilyFamilyIdRoute,
  getApiUserFamilyFamilyIdRoute,
  deleteApiUserFamilyFamilyIdUserIdRoute,
  postApiUserForgotPasswordRoute,
  postApiUserImportRoute,
  getApiUserRecentLoginRoute,
  postApiUserRefreshTokenImportRoute,
  postApiUserRegistrationRoute,
  patchApiUserRegistrationUserIdRoute,
  postApiUserRegistrationUserIdRoute,
  putApiUserRegistrationUserIdRoute,
  deleteApiUserRegistrationUserIdApplicationIdRoute,
  getApiUserRegistrationUserIdApplicationIdRoute,
  getApiUserSearchRoute,
  postApiUserSearchRoute,
  putApiUserSearchRoute,
  postApiUserTwoFactorRecoveryCodeUserIdRoute,
  getApiUserTwoFactorRecoveryCodeUserIdRoute,
  deleteApiUserTwoFactorUserIdRoute,
  postApiUserTwoFactorUserIdRoute,
  putApiUserTwoFactorUserIdRoute,
  putApiUserVerifyEmailRoute,
  postApiUserVerifyEmailRoute,
  putApiUserVerifyRegistrationRoute,
  postApiUserVerifyRegistrationRoute,
  postApiUserUserIdRoute,
  deleteApiUserUserIdRoute,
  patchApiUserUserIdRoute,
  putApiUserUserIdRoute,
  getApiUserUserIdRoute,
  deleteApiWebauthnRoute,
  getApiWebauthnRoute,
  postApiWebauthnAssertRoute,
  postApiWebauthnImportRoute,
  postApiWebauthnLoginRoute,
  postApiWebauthnRegisterCompleteRoute,
  postApiWebauthnRegisterStartRoute,
  postApiWebauthnStartRoute,
  deleteApiWebauthnIdRoute,
  getApiWebauthnIdRoute,
  postApiWebhookRoute,
  getApiWebhookRoute,
  postApiWebhookSearchRoute,
  getApiWebhookSearchRoute,
  postApiWebhookWebhookIdRoute,
  deleteApiWebhookWebhookIdRoute,
  patchApiWebhookWebhookIdRoute,
  getApiWebhookWebhookIdRoute,
  putApiWebhookWebhookIdRoute,
  postOauth2DeviceApproveRoute,
  postOauth2DeviceUserCodeRoute,
  getOauth2DeviceValidateRoute,
  postOauth2DeviceAuthorizeRoute,
  postOauth2IntrospectRoute,
  postOauth2TokenRoute,
  getOauth2UserinfoRoute,
} from './routes'
import {
  getWellKnownJwksJsonRouteHandler,
  getWellKnownOpenidConfigurationRouteHandler,
  postApiApiKeyRouteHandler,
  postApiApiKeyKeyIdRouteHandler,
  deleteApiApiKeyKeyIdRouteHandler,
  patchApiApiKeyKeyIdRouteHandler,
  getApiApiKeyKeyIdRouteHandler,
  putApiApiKeyKeyIdRouteHandler,
  postApiApplicationRouteHandler,
  getApiApplicationRouteHandler,
  postApiApplicationSearchRouteHandler,
  postApiApplicationApplicationIdRouteHandler,
  deleteApiApplicationApplicationIdRouteHandler,
  patchApiApplicationApplicationIdRouteHandler,
  putApiApplicationApplicationIdRouteHandler,
  getApiApplicationApplicationIdRouteHandler,
  getApiApplicationApplicationIdOauthConfigurationRouteHandler,
  postApiApplicationApplicationIdRoleRouteHandler,
  postApiApplicationApplicationIdRoleRoleIdRouteHandler,
  deleteApiApplicationApplicationIdRoleRoleIdRouteHandler,
  patchApiApplicationApplicationIdRoleRoleIdRouteHandler,
  putApiApplicationApplicationIdRoleRoleIdRouteHandler,
  postApiApplicationApplicationIdScopeRouteHandler,
  postApiApplicationApplicationIdScopeScopeIdRouteHandler,
  deleteApiApplicationApplicationIdScopeScopeIdRouteHandler,
  patchApiApplicationApplicationIdScopeScopeIdRouteHandler,
  getApiApplicationApplicationIdScopeScopeIdRouteHandler,
  putApiApplicationApplicationIdScopeScopeIdRouteHandler,
  postApiCimdDomainRouteHandler,
  getApiCimdDomainRouteHandler,
  postApiCimdDomainSearchRouteHandler,
  postApiCimdDomainDomainIdRouteHandler,
  deleteApiCimdDomainDomainIdRouteHandler,
  patchApiCimdDomainDomainIdRouteHandler,
  getApiCimdDomainDomainIdRouteHandler,
  putApiCimdDomainDomainIdRouteHandler,
  postApiCimdDomainDomainIdScopeRouteHandler,
  postApiCimdDomainDomainIdScopeScopeIdRouteHandler,
  deleteApiCimdDomainDomainIdScopeScopeIdRouteHandler,
  patchApiCimdDomainDomainIdScopeScopeIdRouteHandler,
  getApiCimdDomainDomainIdScopeScopeIdRouteHandler,
  putApiCimdDomainDomainIdScopeScopeIdRouteHandler,
  postApiCimdRegistrationSearchRouteHandler,
  deleteApiCimdRegistrationRegistrationIdRouteHandler,
  getApiCimdRegistrationRegistrationIdRouteHandler,
  postApiConnectorRouteHandler,
  getApiConnectorRouteHandler,
  postApiConnectorConnectorIdRouteHandler,
  deleteApiConnectorConnectorIdRouteHandler,
  patchApiConnectorConnectorIdRouteHandler,
  getApiConnectorConnectorIdRouteHandler,
  putApiConnectorConnectorIdRouteHandler,
  postApiConsentRouteHandler,
  getApiConsentRouteHandler,
  postApiConsentSearchRouteHandler,
  getApiConsentSearchRouteHandler,
  postApiConsentConsentIdRouteHandler,
  deleteApiConsentConsentIdRouteHandler,
  patchApiConsentConsentIdRouteHandler,
  getApiConsentConsentIdRouteHandler,
  putApiConsentConsentIdRouteHandler,
  postApiEmailSendEmailTemplateIdRouteHandler,
  postApiEmailTemplateRouteHandler,
  getApiEmailTemplateRouteHandler,
  postApiEmailTemplatePreviewRouteHandler,
  postApiEmailTemplateSearchRouteHandler,
  postApiEmailTemplateEmailTemplateIdRouteHandler,
  deleteApiEmailTemplateEmailTemplateIdRouteHandler,
  patchApiEmailTemplateEmailTemplateIdRouteHandler,
  getApiEmailTemplateEmailTemplateIdRouteHandler,
  putApiEmailTemplateEmailTemplateIdRouteHandler,
  postApiEntityRouteHandler,
  postApiEntityGrantSearchRouteHandler,
  getApiEntityGrantSearchRouteHandler,
  postApiEntitySearchRouteHandler,
  getApiEntitySearchRouteHandler,
  putApiEntitySearchRouteHandler,
  postApiEntityTypeRouteHandler,
  getApiEntityTypeRouteHandler,
  postApiEntityTypeSearchRouteHandler,
  getApiEntityTypeSearchRouteHandler,
  postApiEntityTypeEntityTypeIdRouteHandler,
  deleteApiEntityTypeEntityTypeIdRouteHandler,
  patchApiEntityTypeEntityTypeIdRouteHandler,
  getApiEntityTypeEntityTypeIdRouteHandler,
  putApiEntityTypeEntityTypeIdRouteHandler,
  postApiEntityTypeEntityTypeIdPermissionRouteHandler,
  postApiEntityTypeEntityTypeIdPermissionPermissionIdRouteHandler,
  deleteApiEntityTypeEntityTypeIdPermissionPermissionIdRouteHandler,
  patchApiEntityTypeEntityTypeIdPermissionPermissionIdRouteHandler,
  putApiEntityTypeEntityTypeIdPermissionPermissionIdRouteHandler,
  postApiEntityEntityIdRouteHandler,
  deleteApiEntityEntityIdRouteHandler,
  patchApiEntityEntityIdRouteHandler,
  getApiEntityEntityIdRouteHandler,
  putApiEntityEntityIdRouteHandler,
  deleteApiEntityEntityIdGrantRouteHandler,
  getApiEntityEntityIdGrantRouteHandler,
  postApiEntityEntityIdGrantRouteHandler,
  postApiFormRouteHandler,
  getApiFormRouteHandler,
  postApiFormFieldRouteHandler,
  getApiFormFieldRouteHandler,
  postApiFormFieldFieldIdRouteHandler,
  deleteApiFormFieldFieldIdRouteHandler,
  patchApiFormFieldFieldIdRouteHandler,
  getApiFormFieldFieldIdRouteHandler,
  putApiFormFieldFieldIdRouteHandler,
  postApiFormFormIdRouteHandler,
  deleteApiFormFormIdRouteHandler,
  patchApiFormFormIdRouteHandler,
  getApiFormFormIdRouteHandler,
  putApiFormFormIdRouteHandler,
  postApiGroupRouteHandler,
  getApiGroupRouteHandler,
  postApiGroupMemberRouteHandler,
  deleteApiGroupMemberRouteHandler,
  putApiGroupMemberRouteHandler,
  postApiGroupMemberSearchRouteHandler,
  postApiGroupSearchRouteHandler,
  postApiGroupGroupIdRouteHandler,
  deleteApiGroupGroupIdRouteHandler,
  patchApiGroupGroupIdRouteHandler,
  getApiGroupGroupIdRouteHandler,
  putApiGroupGroupIdRouteHandler,
  getApiHealthRouteHandler,
  postApiIdentityProviderRouteHandler,
  getApiIdentityProviderRouteHandler,
  postApiIdentityProviderLinkRouteHandler,
  deleteApiIdentityProviderLinkRouteHandler,
  getApiIdentityProviderLinkRouteHandler,
  getApiIdentityProviderLinkPendingPendingLinkIdRouteHandler,
  postApiIdentityProviderLoginRouteHandler,
  getApiIdentityProviderLookupRouteHandler,
  postApiIdentityProviderSearchRouteHandler,
  getApiIdentityProviderSearchRouteHandler,
  postApiIdentityProviderStartRouteHandler,
  getApiIdentityProviderTestRouteHandler,
  postApiIdentityProviderTestRouteHandler,
  postApiIdentityProviderIdentityProviderIdRouteHandler,
  deleteApiIdentityProviderIdentityProviderIdRouteHandler,
  patchApiIdentityProviderIdentityProviderIdRouteHandler,
  getApiIdentityProviderIdentityProviderIdRouteHandler,
  putApiIdentityProviderIdentityProviderIdRouteHandler,
  postApiIdentityVerifyRouteHandler,
  postApiIdentityVerifyCompleteRouteHandler,
  postApiIdentityVerifySendRouteHandler,
  postApiIdentityVerifyStartRouteHandler,
  patchApiIntegrationRouteHandler,
  putApiIntegrationRouteHandler,
  getApiIntegrationRouteHandler,
  postApiIpAclRouteHandler,
  postApiIpAclSearchRouteHandler,
  getApiIpAclSearchRouteHandler,
  postApiIpAclAccessControlListIdRouteHandler,
  patchApiIpAclAccessControlListIdRouteHandler,
  putApiIpAclAccessControlListIdRouteHandler,
  deleteApiIpAclIpAccessControlListIdRouteHandler,
  getApiIpAclIpAccessControlListIdRouteHandler,
  getApiJwtIssueRouteHandler,
  getApiJwtPublicKeyRouteHandler,
  postApiJwtReconcileRouteHandler,
  postApiJwtRefreshRouteHandler,
  getApiJwtRefreshRouteHandler,
  deleteApiJwtRefreshRouteHandler,
  getApiJwtRefreshTokenIdRouteHandler,
  deleteApiJwtRefreshTokenIdRouteHandler,
  getApiJwtValidateRouteHandler,
  postApiJwtVendRouteHandler,
  getApiKeyRouteHandler,
  postApiKeyGenerateRouteHandler,
  postApiKeyGenerateKeyIdRouteHandler,
  postApiKeyImportRouteHandler,
  postApiKeyImportKeyIdRouteHandler,
  postApiKeySearchRouteHandler,
  getApiKeySearchRouteHandler,
  deleteApiKeyKeyIdRouteHandler,
  getApiKeyKeyIdRouteHandler,
  putApiKeyKeyIdRouteHandler,
  postApiLambdaRouteHandler,
  getApiLambdaRouteHandler,
  postApiLambdaSearchRouteHandler,
  postApiLambdaLambdaIdRouteHandler,
  deleteApiLambdaLambdaIdRouteHandler,
  patchApiLambdaLambdaIdRouteHandler,
  getApiLambdaLambdaIdRouteHandler,
  putApiLambdaLambdaIdRouteHandler,
  postApiLoginRouteHandler,
  putApiLoginRouteHandler,
  putApiLoginUserIdApplicationIdRouteHandler,
  postApiLogoutRouteHandler,
  postApiMessageTemplateRouteHandler,
  getApiMessageTemplateRouteHandler,
  postApiMessageTemplatePreviewRouteHandler,
  postApiMessageTemplateMessageTemplateIdRouteHandler,
  deleteApiMessageTemplateMessageTemplateIdRouteHandler,
  patchApiMessageTemplateMessageTemplateIdRouteHandler,
  getApiMessageTemplateMessageTemplateIdRouteHandler,
  putApiMessageTemplateMessageTemplateIdRouteHandler,
  postApiMessengerRouteHandler,
  getApiMessengerRouteHandler,
  postApiMessengerMessengerIdRouteHandler,
  deleteApiMessengerMessengerIdRouteHandler,
  patchApiMessengerMessengerIdRouteHandler,
  getApiMessengerMessengerIdRouteHandler,
  putApiMessengerMessengerIdRouteHandler,
  postApiPasswordlessLoginRouteHandler,
  postApiPasswordlessSendRouteHandler,
  postApiPasswordlessStartRouteHandler,
  postApiReactorRouteHandler,
  deleteApiReactorRouteHandler,
  putApiReactorRouteHandler,
  getApiReactorRouteHandler,
  getApiReactorMetricsRouteHandler,
  getApiReportDailyActiveUserRouteHandler,
  getApiReportLoginRouteHandler,
  getApiReportMonthlyActiveUserRouteHandler,
  getApiReportRegistrationRouteHandler,
  getApiReportTotalsRouteHandler,
  getApiStatusRouteHandler,
  patchApiSystemConfigurationRouteHandler,
  putApiSystemConfigurationRouteHandler,
  getApiSystemConfigurationRouteHandler,
  postApiSystemAuditLogRouteHandler,
  postApiSystemAuditLogSearchRouteHandler,
  getApiSystemAuditLogAuditLogIdRouteHandler,
  postApiSystemEventLogSearchRouteHandler,
  getApiSystemEventLogEventLogIdRouteHandler,
  postApiSystemLoginRecordSearchRouteHandler,
  postApiSystemReindexRouteHandler,
  getApiSystemReindexRouteHandler,
  getApiSystemVersionRouteHandler,
  getApiSystemWebhookAttemptLogWebhookAttemptLogIdRouteHandler,
  postApiSystemWebhookEventLogSearchRouteHandler,
  getApiSystemWebhookEventLogWebhookEventLogIdRouteHandler,
  postApiTenantRouteHandler,
  getApiTenantRouteHandler,
  patchApiTenantManagerRouteHandler,
  putApiTenantManagerRouteHandler,
  getApiTenantManagerRouteHandler,
  postApiTenantManagerIdentityProviderTypeRouteHandler,
  deleteApiTenantManagerIdentityProviderTypeRouteHandler,
  patchApiTenantManagerIdentityProviderTypeRouteHandler,
  putApiTenantManagerIdentityProviderTypeRouteHandler,
  getApiTenantPasswordValidationRulesRouteHandler,
  getApiTenantPasswordValidationRulesTenantIdRouteHandler,
  postApiTenantSearchRouteHandler,
  postApiTenantTenantIdRouteHandler,
  deleteApiTenantTenantIdRouteHandler,
  patchApiTenantTenantIdRouteHandler,
  getApiTenantTenantIdRouteHandler,
  putApiTenantTenantIdRouteHandler,
  postApiThemeRouteHandler,
  getApiThemeRouteHandler,
  postApiThemeSearchRouteHandler,
  postApiThemeThemeIdRouteHandler,
  deleteApiThemeThemeIdRouteHandler,
  patchApiThemeThemeIdRouteHandler,
  getApiThemeThemeIdRouteHandler,
  putApiThemeThemeIdRouteHandler,
  postApiTwoFactorLoginRouteHandler,
  getApiTwoFactorSecretRouteHandler,
  postApiTwoFactorSendRouteHandler,
  postApiTwoFactorSendTwoFactorIdRouteHandler,
  postApiTwoFactorStartRouteHandler,
  postApiTwoFactorStatusRouteHandler,
  getApiTwoFactorStatusTwoFactorTrustIdRouteHandler,
  postApiUserRouteHandler,
  getApiUserRouteHandler,
  postApiUserActionRouteHandler,
  getApiUserActionRouteHandler,
  postApiUserActionReasonRouteHandler,
  getApiUserActionReasonRouteHandler,
  postApiUserActionReasonUserActionReasonIdRouteHandler,
  deleteApiUserActionReasonUserActionReasonIdRouteHandler,
  patchApiUserActionReasonUserActionReasonIdRouteHandler,
  getApiUserActionReasonUserActionReasonIdRouteHandler,
  putApiUserActionReasonUserActionReasonIdRouteHandler,
  postApiUserActionUserActionIdRouteHandler,
  deleteApiUserActionUserActionIdRouteHandler,
  patchApiUserActionUserActionIdRouteHandler,
  putApiUserActionUserActionIdRouteHandler,
  getApiUserActionUserActionIdRouteHandler,
  postApiUserAction2RouteHandler,
  getApiUserAction2RouteHandler,
  deleteApiUserActionActionIdRouteHandler,
  putApiUserActionActionIdRouteHandler,
  getApiUserActionActionIdRouteHandler,
  deleteApiUserBulkRouteHandler,
  postApiUserChangePasswordRouteHandler,
  getApiUserChangePasswordRouteHandler,
  postApiUserChangePasswordChangePasswordIdRouteHandler,
  getApiUserChangePasswordChangePasswordIdRouteHandler,
  postApiUserCommentRouteHandler,
  postApiUserCommentSearchRouteHandler,
  getApiUserCommentUserIdRouteHandler,
  postApiUserConsentRouteHandler,
  getApiUserConsentRouteHandler,
  postApiUserConsentUserConsentIdRouteHandler,
  patchApiUserConsentUserConsentIdRouteHandler,
  getApiUserConsentUserConsentIdRouteHandler,
  deleteApiUserConsentUserConsentIdRouteHandler,
  putApiUserConsentUserConsentIdRouteHandler,
  postApiUserFamilyRouteHandler,
  getApiUserFamilyRouteHandler,
  getApiUserFamilyPendingRouteHandler,
  postApiUserFamilyRequestRouteHandler,
  putApiUserFamilyFamilyIdRouteHandler,
  postApiUserFamilyFamilyIdRouteHandler,
  getApiUserFamilyFamilyIdRouteHandler,
  deleteApiUserFamilyFamilyIdUserIdRouteHandler,
  postApiUserForgotPasswordRouteHandler,
  postApiUserImportRouteHandler,
  getApiUserRecentLoginRouteHandler,
  postApiUserRefreshTokenImportRouteHandler,
  postApiUserRegistrationRouteHandler,
  patchApiUserRegistrationUserIdRouteHandler,
  postApiUserRegistrationUserIdRouteHandler,
  putApiUserRegistrationUserIdRouteHandler,
  deleteApiUserRegistrationUserIdApplicationIdRouteHandler,
  getApiUserRegistrationUserIdApplicationIdRouteHandler,
  getApiUserSearchRouteHandler,
  postApiUserSearchRouteHandler,
  putApiUserSearchRouteHandler,
  postApiUserTwoFactorRecoveryCodeUserIdRouteHandler,
  getApiUserTwoFactorRecoveryCodeUserIdRouteHandler,
  deleteApiUserTwoFactorUserIdRouteHandler,
  postApiUserTwoFactorUserIdRouteHandler,
  putApiUserTwoFactorUserIdRouteHandler,
  putApiUserVerifyEmailRouteHandler,
  postApiUserVerifyEmailRouteHandler,
  putApiUserVerifyRegistrationRouteHandler,
  postApiUserVerifyRegistrationRouteHandler,
  postApiUserUserIdRouteHandler,
  deleteApiUserUserIdRouteHandler,
  patchApiUserUserIdRouteHandler,
  putApiUserUserIdRouteHandler,
  getApiUserUserIdRouteHandler,
  deleteApiWebauthnRouteHandler,
  getApiWebauthnRouteHandler,
  postApiWebauthnAssertRouteHandler,
  postApiWebauthnImportRouteHandler,
  postApiWebauthnLoginRouteHandler,
  postApiWebauthnRegisterCompleteRouteHandler,
  postApiWebauthnRegisterStartRouteHandler,
  postApiWebauthnStartRouteHandler,
  deleteApiWebauthnIdRouteHandler,
  getApiWebauthnIdRouteHandler,
  postApiWebhookRouteHandler,
  getApiWebhookRouteHandler,
  postApiWebhookSearchRouteHandler,
  getApiWebhookSearchRouteHandler,
  postApiWebhookWebhookIdRouteHandler,
  deleteApiWebhookWebhookIdRouteHandler,
  patchApiWebhookWebhookIdRouteHandler,
  getApiWebhookWebhookIdRouteHandler,
  putApiWebhookWebhookIdRouteHandler,
  postOauth2DeviceApproveRouteHandler,
  postOauth2DeviceUserCodeRouteHandler,
  getOauth2DeviceValidateRouteHandler,
  postOauth2DeviceAuthorizeRouteHandler,
  postOauth2IntrospectRouteHandler,
  postOauth2TokenRouteHandler,
  getOauth2UserinfoRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getWellKnownJwksJsonRoute, getWellKnownJwksJsonRouteHandler)
  .openapi(getWellKnownOpenidConfigurationRoute, getWellKnownOpenidConfigurationRouteHandler)
  .openapi(postApiApiKeyRoute, postApiApiKeyRouteHandler)
  .openapi(postApiApiKeyKeyIdRoute, postApiApiKeyKeyIdRouteHandler)
  .openapi(deleteApiApiKeyKeyIdRoute, deleteApiApiKeyKeyIdRouteHandler)
  .openapi(patchApiApiKeyKeyIdRoute, patchApiApiKeyKeyIdRouteHandler)
  .openapi(getApiApiKeyKeyIdRoute, getApiApiKeyKeyIdRouteHandler)
  .openapi(putApiApiKeyKeyIdRoute, putApiApiKeyKeyIdRouteHandler)
  .openapi(postApiApplicationRoute, postApiApplicationRouteHandler)
  .openapi(getApiApplicationRoute, getApiApplicationRouteHandler)
  .openapi(postApiApplicationSearchRoute, postApiApplicationSearchRouteHandler)
  .openapi(postApiApplicationApplicationIdRoute, postApiApplicationApplicationIdRouteHandler)
  .openapi(deleteApiApplicationApplicationIdRoute, deleteApiApplicationApplicationIdRouteHandler)
  .openapi(patchApiApplicationApplicationIdRoute, patchApiApplicationApplicationIdRouteHandler)
  .openapi(putApiApplicationApplicationIdRoute, putApiApplicationApplicationIdRouteHandler)
  .openapi(getApiApplicationApplicationIdRoute, getApiApplicationApplicationIdRouteHandler)
  .openapi(
    getApiApplicationApplicationIdOauthConfigurationRoute,
    getApiApplicationApplicationIdOauthConfigurationRouteHandler,
  )
  .openapi(
    postApiApplicationApplicationIdRoleRoute,
    postApiApplicationApplicationIdRoleRouteHandler,
  )
  .openapi(
    postApiApplicationApplicationIdRoleRoleIdRoute,
    postApiApplicationApplicationIdRoleRoleIdRouteHandler,
  )
  .openapi(
    deleteApiApplicationApplicationIdRoleRoleIdRoute,
    deleteApiApplicationApplicationIdRoleRoleIdRouteHandler,
  )
  .openapi(
    patchApiApplicationApplicationIdRoleRoleIdRoute,
    patchApiApplicationApplicationIdRoleRoleIdRouteHandler,
  )
  .openapi(
    putApiApplicationApplicationIdRoleRoleIdRoute,
    putApiApplicationApplicationIdRoleRoleIdRouteHandler,
  )
  .openapi(
    postApiApplicationApplicationIdScopeRoute,
    postApiApplicationApplicationIdScopeRouteHandler,
  )
  .openapi(
    postApiApplicationApplicationIdScopeScopeIdRoute,
    postApiApplicationApplicationIdScopeScopeIdRouteHandler,
  )
  .openapi(
    deleteApiApplicationApplicationIdScopeScopeIdRoute,
    deleteApiApplicationApplicationIdScopeScopeIdRouteHandler,
  )
  .openapi(
    patchApiApplicationApplicationIdScopeScopeIdRoute,
    patchApiApplicationApplicationIdScopeScopeIdRouteHandler,
  )
  .openapi(
    getApiApplicationApplicationIdScopeScopeIdRoute,
    getApiApplicationApplicationIdScopeScopeIdRouteHandler,
  )
  .openapi(
    putApiApplicationApplicationIdScopeScopeIdRoute,
    putApiApplicationApplicationIdScopeScopeIdRouteHandler,
  )
  .openapi(postApiCimdDomainRoute, postApiCimdDomainRouteHandler)
  .openapi(getApiCimdDomainRoute, getApiCimdDomainRouteHandler)
  .openapi(postApiCimdDomainSearchRoute, postApiCimdDomainSearchRouteHandler)
  .openapi(postApiCimdDomainDomainIdRoute, postApiCimdDomainDomainIdRouteHandler)
  .openapi(deleteApiCimdDomainDomainIdRoute, deleteApiCimdDomainDomainIdRouteHandler)
  .openapi(patchApiCimdDomainDomainIdRoute, patchApiCimdDomainDomainIdRouteHandler)
  .openapi(getApiCimdDomainDomainIdRoute, getApiCimdDomainDomainIdRouteHandler)
  .openapi(putApiCimdDomainDomainIdRoute, putApiCimdDomainDomainIdRouteHandler)
  .openapi(postApiCimdDomainDomainIdScopeRoute, postApiCimdDomainDomainIdScopeRouteHandler)
  .openapi(
    postApiCimdDomainDomainIdScopeScopeIdRoute,
    postApiCimdDomainDomainIdScopeScopeIdRouteHandler,
  )
  .openapi(
    deleteApiCimdDomainDomainIdScopeScopeIdRoute,
    deleteApiCimdDomainDomainIdScopeScopeIdRouteHandler,
  )
  .openapi(
    patchApiCimdDomainDomainIdScopeScopeIdRoute,
    patchApiCimdDomainDomainIdScopeScopeIdRouteHandler,
  )
  .openapi(
    getApiCimdDomainDomainIdScopeScopeIdRoute,
    getApiCimdDomainDomainIdScopeScopeIdRouteHandler,
  )
  .openapi(
    putApiCimdDomainDomainIdScopeScopeIdRoute,
    putApiCimdDomainDomainIdScopeScopeIdRouteHandler,
  )
  .openapi(postApiCimdRegistrationSearchRoute, postApiCimdRegistrationSearchRouteHandler)
  .openapi(
    deleteApiCimdRegistrationRegistrationIdRoute,
    deleteApiCimdRegistrationRegistrationIdRouteHandler,
  )
  .openapi(
    getApiCimdRegistrationRegistrationIdRoute,
    getApiCimdRegistrationRegistrationIdRouteHandler,
  )
  .openapi(postApiConnectorRoute, postApiConnectorRouteHandler)
  .openapi(getApiConnectorRoute, getApiConnectorRouteHandler)
  .openapi(postApiConnectorConnectorIdRoute, postApiConnectorConnectorIdRouteHandler)
  .openapi(deleteApiConnectorConnectorIdRoute, deleteApiConnectorConnectorIdRouteHandler)
  .openapi(patchApiConnectorConnectorIdRoute, patchApiConnectorConnectorIdRouteHandler)
  .openapi(getApiConnectorConnectorIdRoute, getApiConnectorConnectorIdRouteHandler)
  .openapi(putApiConnectorConnectorIdRoute, putApiConnectorConnectorIdRouteHandler)
  .openapi(postApiConsentRoute, postApiConsentRouteHandler)
  .openapi(getApiConsentRoute, getApiConsentRouteHandler)
  .openapi(postApiConsentSearchRoute, postApiConsentSearchRouteHandler)
  .openapi(getApiConsentSearchRoute, getApiConsentSearchRouteHandler)
  .openapi(postApiConsentConsentIdRoute, postApiConsentConsentIdRouteHandler)
  .openapi(deleteApiConsentConsentIdRoute, deleteApiConsentConsentIdRouteHandler)
  .openapi(patchApiConsentConsentIdRoute, patchApiConsentConsentIdRouteHandler)
  .openapi(getApiConsentConsentIdRoute, getApiConsentConsentIdRouteHandler)
  .openapi(putApiConsentConsentIdRoute, putApiConsentConsentIdRouteHandler)
  .openapi(postApiEmailSendEmailTemplateIdRoute, postApiEmailSendEmailTemplateIdRouteHandler)
  .openapi(postApiEmailTemplateRoute, postApiEmailTemplateRouteHandler)
  .openapi(getApiEmailTemplateRoute, getApiEmailTemplateRouteHandler)
  .openapi(postApiEmailTemplatePreviewRoute, postApiEmailTemplatePreviewRouteHandler)
  .openapi(postApiEmailTemplateSearchRoute, postApiEmailTemplateSearchRouteHandler)
  .openapi(
    postApiEmailTemplateEmailTemplateIdRoute,
    postApiEmailTemplateEmailTemplateIdRouteHandler,
  )
  .openapi(
    deleteApiEmailTemplateEmailTemplateIdRoute,
    deleteApiEmailTemplateEmailTemplateIdRouteHandler,
  )
  .openapi(
    patchApiEmailTemplateEmailTemplateIdRoute,
    patchApiEmailTemplateEmailTemplateIdRouteHandler,
  )
  .openapi(getApiEmailTemplateEmailTemplateIdRoute, getApiEmailTemplateEmailTemplateIdRouteHandler)
  .openapi(putApiEmailTemplateEmailTemplateIdRoute, putApiEmailTemplateEmailTemplateIdRouteHandler)
  .openapi(postApiEntityRoute, postApiEntityRouteHandler)
  .openapi(postApiEntityGrantSearchRoute, postApiEntityGrantSearchRouteHandler)
  .openapi(getApiEntityGrantSearchRoute, getApiEntityGrantSearchRouteHandler)
  .openapi(postApiEntitySearchRoute, postApiEntitySearchRouteHandler)
  .openapi(getApiEntitySearchRoute, getApiEntitySearchRouteHandler)
  .openapi(putApiEntitySearchRoute, putApiEntitySearchRouteHandler)
  .openapi(postApiEntityTypeRoute, postApiEntityTypeRouteHandler)
  .openapi(getApiEntityTypeRoute, getApiEntityTypeRouteHandler)
  .openapi(postApiEntityTypeSearchRoute, postApiEntityTypeSearchRouteHandler)
  .openapi(getApiEntityTypeSearchRoute, getApiEntityTypeSearchRouteHandler)
  .openapi(postApiEntityTypeEntityTypeIdRoute, postApiEntityTypeEntityTypeIdRouteHandler)
  .openapi(deleteApiEntityTypeEntityTypeIdRoute, deleteApiEntityTypeEntityTypeIdRouteHandler)
  .openapi(patchApiEntityTypeEntityTypeIdRoute, patchApiEntityTypeEntityTypeIdRouteHandler)
  .openapi(getApiEntityTypeEntityTypeIdRoute, getApiEntityTypeEntityTypeIdRouteHandler)
  .openapi(putApiEntityTypeEntityTypeIdRoute, putApiEntityTypeEntityTypeIdRouteHandler)
  .openapi(
    postApiEntityTypeEntityTypeIdPermissionRoute,
    postApiEntityTypeEntityTypeIdPermissionRouteHandler,
  )
  .openapi(
    postApiEntityTypeEntityTypeIdPermissionPermissionIdRoute,
    postApiEntityTypeEntityTypeIdPermissionPermissionIdRouteHandler,
  )
  .openapi(
    deleteApiEntityTypeEntityTypeIdPermissionPermissionIdRoute,
    deleteApiEntityTypeEntityTypeIdPermissionPermissionIdRouteHandler,
  )
  .openapi(
    patchApiEntityTypeEntityTypeIdPermissionPermissionIdRoute,
    patchApiEntityTypeEntityTypeIdPermissionPermissionIdRouteHandler,
  )
  .openapi(
    putApiEntityTypeEntityTypeIdPermissionPermissionIdRoute,
    putApiEntityTypeEntityTypeIdPermissionPermissionIdRouteHandler,
  )
  .openapi(postApiEntityEntityIdRoute, postApiEntityEntityIdRouteHandler)
  .openapi(deleteApiEntityEntityIdRoute, deleteApiEntityEntityIdRouteHandler)
  .openapi(patchApiEntityEntityIdRoute, patchApiEntityEntityIdRouteHandler)
  .openapi(getApiEntityEntityIdRoute, getApiEntityEntityIdRouteHandler)
  .openapi(putApiEntityEntityIdRoute, putApiEntityEntityIdRouteHandler)
  .openapi(deleteApiEntityEntityIdGrantRoute, deleteApiEntityEntityIdGrantRouteHandler)
  .openapi(getApiEntityEntityIdGrantRoute, getApiEntityEntityIdGrantRouteHandler)
  .openapi(postApiEntityEntityIdGrantRoute, postApiEntityEntityIdGrantRouteHandler)
  .openapi(postApiFormRoute, postApiFormRouteHandler)
  .openapi(getApiFormRoute, getApiFormRouteHandler)
  .openapi(postApiFormFieldRoute, postApiFormFieldRouteHandler)
  .openapi(getApiFormFieldRoute, getApiFormFieldRouteHandler)
  .openapi(postApiFormFieldFieldIdRoute, postApiFormFieldFieldIdRouteHandler)
  .openapi(deleteApiFormFieldFieldIdRoute, deleteApiFormFieldFieldIdRouteHandler)
  .openapi(patchApiFormFieldFieldIdRoute, patchApiFormFieldFieldIdRouteHandler)
  .openapi(getApiFormFieldFieldIdRoute, getApiFormFieldFieldIdRouteHandler)
  .openapi(putApiFormFieldFieldIdRoute, putApiFormFieldFieldIdRouteHandler)
  .openapi(postApiFormFormIdRoute, postApiFormFormIdRouteHandler)
  .openapi(deleteApiFormFormIdRoute, deleteApiFormFormIdRouteHandler)
  .openapi(patchApiFormFormIdRoute, patchApiFormFormIdRouteHandler)
  .openapi(getApiFormFormIdRoute, getApiFormFormIdRouteHandler)
  .openapi(putApiFormFormIdRoute, putApiFormFormIdRouteHandler)
  .openapi(postApiGroupRoute, postApiGroupRouteHandler)
  .openapi(getApiGroupRoute, getApiGroupRouteHandler)
  .openapi(postApiGroupMemberRoute, postApiGroupMemberRouteHandler)
  .openapi(deleteApiGroupMemberRoute, deleteApiGroupMemberRouteHandler)
  .openapi(putApiGroupMemberRoute, putApiGroupMemberRouteHandler)
  .openapi(postApiGroupMemberSearchRoute, postApiGroupMemberSearchRouteHandler)
  .openapi(postApiGroupSearchRoute, postApiGroupSearchRouteHandler)
  .openapi(postApiGroupGroupIdRoute, postApiGroupGroupIdRouteHandler)
  .openapi(deleteApiGroupGroupIdRoute, deleteApiGroupGroupIdRouteHandler)
  .openapi(patchApiGroupGroupIdRoute, patchApiGroupGroupIdRouteHandler)
  .openapi(getApiGroupGroupIdRoute, getApiGroupGroupIdRouteHandler)
  .openapi(putApiGroupGroupIdRoute, putApiGroupGroupIdRouteHandler)
  .openapi(getApiHealthRoute, getApiHealthRouteHandler)
  .openapi(postApiIdentityProviderRoute, postApiIdentityProviderRouteHandler)
  .openapi(getApiIdentityProviderRoute, getApiIdentityProviderRouteHandler)
  .openapi(postApiIdentityProviderLinkRoute, postApiIdentityProviderLinkRouteHandler)
  .openapi(deleteApiIdentityProviderLinkRoute, deleteApiIdentityProviderLinkRouteHandler)
  .openapi(getApiIdentityProviderLinkRoute, getApiIdentityProviderLinkRouteHandler)
  .openapi(
    getApiIdentityProviderLinkPendingPendingLinkIdRoute,
    getApiIdentityProviderLinkPendingPendingLinkIdRouteHandler,
  )
  .openapi(postApiIdentityProviderLoginRoute, postApiIdentityProviderLoginRouteHandler)
  .openapi(getApiIdentityProviderLookupRoute, getApiIdentityProviderLookupRouteHandler)
  .openapi(postApiIdentityProviderSearchRoute, postApiIdentityProviderSearchRouteHandler)
  .openapi(getApiIdentityProviderSearchRoute, getApiIdentityProviderSearchRouteHandler)
  .openapi(postApiIdentityProviderStartRoute, postApiIdentityProviderStartRouteHandler)
  .openapi(getApiIdentityProviderTestRoute, getApiIdentityProviderTestRouteHandler)
  .openapi(postApiIdentityProviderTestRoute, postApiIdentityProviderTestRouteHandler)
  .openapi(
    postApiIdentityProviderIdentityProviderIdRoute,
    postApiIdentityProviderIdentityProviderIdRouteHandler,
  )
  .openapi(
    deleteApiIdentityProviderIdentityProviderIdRoute,
    deleteApiIdentityProviderIdentityProviderIdRouteHandler,
  )
  .openapi(
    patchApiIdentityProviderIdentityProviderIdRoute,
    patchApiIdentityProviderIdentityProviderIdRouteHandler,
  )
  .openapi(
    getApiIdentityProviderIdentityProviderIdRoute,
    getApiIdentityProviderIdentityProviderIdRouteHandler,
  )
  .openapi(
    putApiIdentityProviderIdentityProviderIdRoute,
    putApiIdentityProviderIdentityProviderIdRouteHandler,
  )
  .openapi(postApiIdentityVerifyRoute, postApiIdentityVerifyRouteHandler)
  .openapi(postApiIdentityVerifyCompleteRoute, postApiIdentityVerifyCompleteRouteHandler)
  .openapi(postApiIdentityVerifySendRoute, postApiIdentityVerifySendRouteHandler)
  .openapi(postApiIdentityVerifyStartRoute, postApiIdentityVerifyStartRouteHandler)
  .openapi(patchApiIntegrationRoute, patchApiIntegrationRouteHandler)
  .openapi(putApiIntegrationRoute, putApiIntegrationRouteHandler)
  .openapi(getApiIntegrationRoute, getApiIntegrationRouteHandler)
  .openapi(postApiIpAclRoute, postApiIpAclRouteHandler)
  .openapi(postApiIpAclSearchRoute, postApiIpAclSearchRouteHandler)
  .openapi(getApiIpAclSearchRoute, getApiIpAclSearchRouteHandler)
  .openapi(postApiIpAclAccessControlListIdRoute, postApiIpAclAccessControlListIdRouteHandler)
  .openapi(patchApiIpAclAccessControlListIdRoute, patchApiIpAclAccessControlListIdRouteHandler)
  .openapi(putApiIpAclAccessControlListIdRoute, putApiIpAclAccessControlListIdRouteHandler)
  .openapi(
    deleteApiIpAclIpAccessControlListIdRoute,
    deleteApiIpAclIpAccessControlListIdRouteHandler,
  )
  .openapi(getApiIpAclIpAccessControlListIdRoute, getApiIpAclIpAccessControlListIdRouteHandler)
  .openapi(getApiJwtIssueRoute, getApiJwtIssueRouteHandler)
  .openapi(getApiJwtPublicKeyRoute, getApiJwtPublicKeyRouteHandler)
  .openapi(postApiJwtReconcileRoute, postApiJwtReconcileRouteHandler)
  .openapi(postApiJwtRefreshRoute, postApiJwtRefreshRouteHandler)
  .openapi(getApiJwtRefreshRoute, getApiJwtRefreshRouteHandler)
  .openapi(deleteApiJwtRefreshRoute, deleteApiJwtRefreshRouteHandler)
  .openapi(getApiJwtRefreshTokenIdRoute, getApiJwtRefreshTokenIdRouteHandler)
  .openapi(deleteApiJwtRefreshTokenIdRoute, deleteApiJwtRefreshTokenIdRouteHandler)
  .openapi(getApiJwtValidateRoute, getApiJwtValidateRouteHandler)
  .openapi(postApiJwtVendRoute, postApiJwtVendRouteHandler)
  .openapi(getApiKeyRoute, getApiKeyRouteHandler)
  .openapi(postApiKeyGenerateRoute, postApiKeyGenerateRouteHandler)
  .openapi(postApiKeyGenerateKeyIdRoute, postApiKeyGenerateKeyIdRouteHandler)
  .openapi(postApiKeyImportRoute, postApiKeyImportRouteHandler)
  .openapi(postApiKeyImportKeyIdRoute, postApiKeyImportKeyIdRouteHandler)
  .openapi(postApiKeySearchRoute, postApiKeySearchRouteHandler)
  .openapi(getApiKeySearchRoute, getApiKeySearchRouteHandler)
  .openapi(deleteApiKeyKeyIdRoute, deleteApiKeyKeyIdRouteHandler)
  .openapi(getApiKeyKeyIdRoute, getApiKeyKeyIdRouteHandler)
  .openapi(putApiKeyKeyIdRoute, putApiKeyKeyIdRouteHandler)
  .openapi(postApiLambdaRoute, postApiLambdaRouteHandler)
  .openapi(getApiLambdaRoute, getApiLambdaRouteHandler)
  .openapi(postApiLambdaSearchRoute, postApiLambdaSearchRouteHandler)
  .openapi(postApiLambdaLambdaIdRoute, postApiLambdaLambdaIdRouteHandler)
  .openapi(deleteApiLambdaLambdaIdRoute, deleteApiLambdaLambdaIdRouteHandler)
  .openapi(patchApiLambdaLambdaIdRoute, patchApiLambdaLambdaIdRouteHandler)
  .openapi(getApiLambdaLambdaIdRoute, getApiLambdaLambdaIdRouteHandler)
  .openapi(putApiLambdaLambdaIdRoute, putApiLambdaLambdaIdRouteHandler)
  .openapi(postApiLoginRoute, postApiLoginRouteHandler)
  .openapi(putApiLoginRoute, putApiLoginRouteHandler)
  .openapi(putApiLoginUserIdApplicationIdRoute, putApiLoginUserIdApplicationIdRouteHandler)
  .openapi(postApiLogoutRoute, postApiLogoutRouteHandler)
  .openapi(postApiMessageTemplateRoute, postApiMessageTemplateRouteHandler)
  .openapi(getApiMessageTemplateRoute, getApiMessageTemplateRouteHandler)
  .openapi(postApiMessageTemplatePreviewRoute, postApiMessageTemplatePreviewRouteHandler)
  .openapi(
    postApiMessageTemplateMessageTemplateIdRoute,
    postApiMessageTemplateMessageTemplateIdRouteHandler,
  )
  .openapi(
    deleteApiMessageTemplateMessageTemplateIdRoute,
    deleteApiMessageTemplateMessageTemplateIdRouteHandler,
  )
  .openapi(
    patchApiMessageTemplateMessageTemplateIdRoute,
    patchApiMessageTemplateMessageTemplateIdRouteHandler,
  )
  .openapi(
    getApiMessageTemplateMessageTemplateIdRoute,
    getApiMessageTemplateMessageTemplateIdRouteHandler,
  )
  .openapi(
    putApiMessageTemplateMessageTemplateIdRoute,
    putApiMessageTemplateMessageTemplateIdRouteHandler,
  )
  .openapi(postApiMessengerRoute, postApiMessengerRouteHandler)
  .openapi(getApiMessengerRoute, getApiMessengerRouteHandler)
  .openapi(postApiMessengerMessengerIdRoute, postApiMessengerMessengerIdRouteHandler)
  .openapi(deleteApiMessengerMessengerIdRoute, deleteApiMessengerMessengerIdRouteHandler)
  .openapi(patchApiMessengerMessengerIdRoute, patchApiMessengerMessengerIdRouteHandler)
  .openapi(getApiMessengerMessengerIdRoute, getApiMessengerMessengerIdRouteHandler)
  .openapi(putApiMessengerMessengerIdRoute, putApiMessengerMessengerIdRouteHandler)
  .openapi(postApiPasswordlessLoginRoute, postApiPasswordlessLoginRouteHandler)
  .openapi(postApiPasswordlessSendRoute, postApiPasswordlessSendRouteHandler)
  .openapi(postApiPasswordlessStartRoute, postApiPasswordlessStartRouteHandler)
  .openapi(postApiReactorRoute, postApiReactorRouteHandler)
  .openapi(deleteApiReactorRoute, deleteApiReactorRouteHandler)
  .openapi(putApiReactorRoute, putApiReactorRouteHandler)
  .openapi(getApiReactorRoute, getApiReactorRouteHandler)
  .openapi(getApiReactorMetricsRoute, getApiReactorMetricsRouteHandler)
  .openapi(getApiReportDailyActiveUserRoute, getApiReportDailyActiveUserRouteHandler)
  .openapi(getApiReportLoginRoute, getApiReportLoginRouteHandler)
  .openapi(getApiReportMonthlyActiveUserRoute, getApiReportMonthlyActiveUserRouteHandler)
  .openapi(getApiReportRegistrationRoute, getApiReportRegistrationRouteHandler)
  .openapi(getApiReportTotalsRoute, getApiReportTotalsRouteHandler)
  .openapi(getApiStatusRoute, getApiStatusRouteHandler)
  .openapi(patchApiSystemConfigurationRoute, patchApiSystemConfigurationRouteHandler)
  .openapi(putApiSystemConfigurationRoute, putApiSystemConfigurationRouteHandler)
  .openapi(getApiSystemConfigurationRoute, getApiSystemConfigurationRouteHandler)
  .openapi(postApiSystemAuditLogRoute, postApiSystemAuditLogRouteHandler)
  .openapi(postApiSystemAuditLogSearchRoute, postApiSystemAuditLogSearchRouteHandler)
  .openapi(getApiSystemAuditLogAuditLogIdRoute, getApiSystemAuditLogAuditLogIdRouteHandler)
  .openapi(postApiSystemEventLogSearchRoute, postApiSystemEventLogSearchRouteHandler)
  .openapi(getApiSystemEventLogEventLogIdRoute, getApiSystemEventLogEventLogIdRouteHandler)
  .openapi(postApiSystemLoginRecordSearchRoute, postApiSystemLoginRecordSearchRouteHandler)
  .openapi(postApiSystemReindexRoute, postApiSystemReindexRouteHandler)
  .openapi(getApiSystemReindexRoute, getApiSystemReindexRouteHandler)
  .openapi(getApiSystemVersionRoute, getApiSystemVersionRouteHandler)
  .openapi(
    getApiSystemWebhookAttemptLogWebhookAttemptLogIdRoute,
    getApiSystemWebhookAttemptLogWebhookAttemptLogIdRouteHandler,
  )
  .openapi(postApiSystemWebhookEventLogSearchRoute, postApiSystemWebhookEventLogSearchRouteHandler)
  .openapi(
    getApiSystemWebhookEventLogWebhookEventLogIdRoute,
    getApiSystemWebhookEventLogWebhookEventLogIdRouteHandler,
  )
  .openapi(postApiTenantRoute, postApiTenantRouteHandler)
  .openapi(getApiTenantRoute, getApiTenantRouteHandler)
  .openapi(patchApiTenantManagerRoute, patchApiTenantManagerRouteHandler)
  .openapi(putApiTenantManagerRoute, putApiTenantManagerRouteHandler)
  .openapi(getApiTenantManagerRoute, getApiTenantManagerRouteHandler)
  .openapi(
    postApiTenantManagerIdentityProviderTypeRoute,
    postApiTenantManagerIdentityProviderTypeRouteHandler,
  )
  .openapi(
    deleteApiTenantManagerIdentityProviderTypeRoute,
    deleteApiTenantManagerIdentityProviderTypeRouteHandler,
  )
  .openapi(
    patchApiTenantManagerIdentityProviderTypeRoute,
    patchApiTenantManagerIdentityProviderTypeRouteHandler,
  )
  .openapi(
    putApiTenantManagerIdentityProviderTypeRoute,
    putApiTenantManagerIdentityProviderTypeRouteHandler,
  )
  .openapi(
    getApiTenantPasswordValidationRulesRoute,
    getApiTenantPasswordValidationRulesRouteHandler,
  )
  .openapi(
    getApiTenantPasswordValidationRulesTenantIdRoute,
    getApiTenantPasswordValidationRulesTenantIdRouteHandler,
  )
  .openapi(postApiTenantSearchRoute, postApiTenantSearchRouteHandler)
  .openapi(postApiTenantTenantIdRoute, postApiTenantTenantIdRouteHandler)
  .openapi(deleteApiTenantTenantIdRoute, deleteApiTenantTenantIdRouteHandler)
  .openapi(patchApiTenantTenantIdRoute, patchApiTenantTenantIdRouteHandler)
  .openapi(getApiTenantTenantIdRoute, getApiTenantTenantIdRouteHandler)
  .openapi(putApiTenantTenantIdRoute, putApiTenantTenantIdRouteHandler)
  .openapi(postApiThemeRoute, postApiThemeRouteHandler)
  .openapi(getApiThemeRoute, getApiThemeRouteHandler)
  .openapi(postApiThemeSearchRoute, postApiThemeSearchRouteHandler)
  .openapi(postApiThemeThemeIdRoute, postApiThemeThemeIdRouteHandler)
  .openapi(deleteApiThemeThemeIdRoute, deleteApiThemeThemeIdRouteHandler)
  .openapi(patchApiThemeThemeIdRoute, patchApiThemeThemeIdRouteHandler)
  .openapi(getApiThemeThemeIdRoute, getApiThemeThemeIdRouteHandler)
  .openapi(putApiThemeThemeIdRoute, putApiThemeThemeIdRouteHandler)
  .openapi(postApiTwoFactorLoginRoute, postApiTwoFactorLoginRouteHandler)
  .openapi(getApiTwoFactorSecretRoute, getApiTwoFactorSecretRouteHandler)
  .openapi(postApiTwoFactorSendRoute, postApiTwoFactorSendRouteHandler)
  .openapi(postApiTwoFactorSendTwoFactorIdRoute, postApiTwoFactorSendTwoFactorIdRouteHandler)
  .openapi(postApiTwoFactorStartRoute, postApiTwoFactorStartRouteHandler)
  .openapi(postApiTwoFactorStatusRoute, postApiTwoFactorStatusRouteHandler)
  .openapi(
    getApiTwoFactorStatusTwoFactorTrustIdRoute,
    getApiTwoFactorStatusTwoFactorTrustIdRouteHandler,
  )
  .openapi(postApiUserRoute, postApiUserRouteHandler)
  .openapi(getApiUserRoute, getApiUserRouteHandler)
  .openapi(postApiUserActionRoute, postApiUserActionRouteHandler)
  .openapi(getApiUserActionRoute, getApiUserActionRouteHandler)
  .openapi(postApiUserActionReasonRoute, postApiUserActionReasonRouteHandler)
  .openapi(getApiUserActionReasonRoute, getApiUserActionReasonRouteHandler)
  .openapi(
    postApiUserActionReasonUserActionReasonIdRoute,
    postApiUserActionReasonUserActionReasonIdRouteHandler,
  )
  .openapi(
    deleteApiUserActionReasonUserActionReasonIdRoute,
    deleteApiUserActionReasonUserActionReasonIdRouteHandler,
  )
  .openapi(
    patchApiUserActionReasonUserActionReasonIdRoute,
    patchApiUserActionReasonUserActionReasonIdRouteHandler,
  )
  .openapi(
    getApiUserActionReasonUserActionReasonIdRoute,
    getApiUserActionReasonUserActionReasonIdRouteHandler,
  )
  .openapi(
    putApiUserActionReasonUserActionReasonIdRoute,
    putApiUserActionReasonUserActionReasonIdRouteHandler,
  )
  .openapi(postApiUserActionUserActionIdRoute, postApiUserActionUserActionIdRouteHandler)
  .openapi(deleteApiUserActionUserActionIdRoute, deleteApiUserActionUserActionIdRouteHandler)
  .openapi(patchApiUserActionUserActionIdRoute, patchApiUserActionUserActionIdRouteHandler)
  .openapi(putApiUserActionUserActionIdRoute, putApiUserActionUserActionIdRouteHandler)
  .openapi(getApiUserActionUserActionIdRoute, getApiUserActionUserActionIdRouteHandler)
  .openapi(postApiUserAction2Route, postApiUserAction2RouteHandler)
  .openapi(getApiUserAction2Route, getApiUserAction2RouteHandler)
  .openapi(deleteApiUserActionActionIdRoute, deleteApiUserActionActionIdRouteHandler)
  .openapi(putApiUserActionActionIdRoute, putApiUserActionActionIdRouteHandler)
  .openapi(getApiUserActionActionIdRoute, getApiUserActionActionIdRouteHandler)
  .openapi(deleteApiUserBulkRoute, deleteApiUserBulkRouteHandler)
  .openapi(postApiUserChangePasswordRoute, postApiUserChangePasswordRouteHandler)
  .openapi(getApiUserChangePasswordRoute, getApiUserChangePasswordRouteHandler)
  .openapi(
    postApiUserChangePasswordChangePasswordIdRoute,
    postApiUserChangePasswordChangePasswordIdRouteHandler,
  )
  .openapi(
    getApiUserChangePasswordChangePasswordIdRoute,
    getApiUserChangePasswordChangePasswordIdRouteHandler,
  )
  .openapi(postApiUserCommentRoute, postApiUserCommentRouteHandler)
  .openapi(postApiUserCommentSearchRoute, postApiUserCommentSearchRouteHandler)
  .openapi(getApiUserCommentUserIdRoute, getApiUserCommentUserIdRouteHandler)
  .openapi(postApiUserConsentRoute, postApiUserConsentRouteHandler)
  .openapi(getApiUserConsentRoute, getApiUserConsentRouteHandler)
  .openapi(postApiUserConsentUserConsentIdRoute, postApiUserConsentUserConsentIdRouteHandler)
  .openapi(patchApiUserConsentUserConsentIdRoute, patchApiUserConsentUserConsentIdRouteHandler)
  .openapi(getApiUserConsentUserConsentIdRoute, getApiUserConsentUserConsentIdRouteHandler)
  .openapi(deleteApiUserConsentUserConsentIdRoute, deleteApiUserConsentUserConsentIdRouteHandler)
  .openapi(putApiUserConsentUserConsentIdRoute, putApiUserConsentUserConsentIdRouteHandler)
  .openapi(postApiUserFamilyRoute, postApiUserFamilyRouteHandler)
  .openapi(getApiUserFamilyRoute, getApiUserFamilyRouteHandler)
  .openapi(getApiUserFamilyPendingRoute, getApiUserFamilyPendingRouteHandler)
  .openapi(postApiUserFamilyRequestRoute, postApiUserFamilyRequestRouteHandler)
  .openapi(putApiUserFamilyFamilyIdRoute, putApiUserFamilyFamilyIdRouteHandler)
  .openapi(postApiUserFamilyFamilyIdRoute, postApiUserFamilyFamilyIdRouteHandler)
  .openapi(getApiUserFamilyFamilyIdRoute, getApiUserFamilyFamilyIdRouteHandler)
  .openapi(deleteApiUserFamilyFamilyIdUserIdRoute, deleteApiUserFamilyFamilyIdUserIdRouteHandler)
  .openapi(postApiUserForgotPasswordRoute, postApiUserForgotPasswordRouteHandler)
  .openapi(postApiUserImportRoute, postApiUserImportRouteHandler)
  .openapi(getApiUserRecentLoginRoute, getApiUserRecentLoginRouteHandler)
  .openapi(postApiUserRefreshTokenImportRoute, postApiUserRefreshTokenImportRouteHandler)
  .openapi(postApiUserRegistrationRoute, postApiUserRegistrationRouteHandler)
  .openapi(patchApiUserRegistrationUserIdRoute, patchApiUserRegistrationUserIdRouteHandler)
  .openapi(postApiUserRegistrationUserIdRoute, postApiUserRegistrationUserIdRouteHandler)
  .openapi(putApiUserRegistrationUserIdRoute, putApiUserRegistrationUserIdRouteHandler)
  .openapi(
    deleteApiUserRegistrationUserIdApplicationIdRoute,
    deleteApiUserRegistrationUserIdApplicationIdRouteHandler,
  )
  .openapi(
    getApiUserRegistrationUserIdApplicationIdRoute,
    getApiUserRegistrationUserIdApplicationIdRouteHandler,
  )
  .openapi(getApiUserSearchRoute, getApiUserSearchRouteHandler)
  .openapi(postApiUserSearchRoute, postApiUserSearchRouteHandler)
  .openapi(putApiUserSearchRoute, putApiUserSearchRouteHandler)
  .openapi(
    postApiUserTwoFactorRecoveryCodeUserIdRoute,
    postApiUserTwoFactorRecoveryCodeUserIdRouteHandler,
  )
  .openapi(
    getApiUserTwoFactorRecoveryCodeUserIdRoute,
    getApiUserTwoFactorRecoveryCodeUserIdRouteHandler,
  )
  .openapi(deleteApiUserTwoFactorUserIdRoute, deleteApiUserTwoFactorUserIdRouteHandler)
  .openapi(postApiUserTwoFactorUserIdRoute, postApiUserTwoFactorUserIdRouteHandler)
  .openapi(putApiUserTwoFactorUserIdRoute, putApiUserTwoFactorUserIdRouteHandler)
  .openapi(putApiUserVerifyEmailRoute, putApiUserVerifyEmailRouteHandler)
  .openapi(postApiUserVerifyEmailRoute, postApiUserVerifyEmailRouteHandler)
  .openapi(putApiUserVerifyRegistrationRoute, putApiUserVerifyRegistrationRouteHandler)
  .openapi(postApiUserVerifyRegistrationRoute, postApiUserVerifyRegistrationRouteHandler)
  .openapi(postApiUserUserIdRoute, postApiUserUserIdRouteHandler)
  .openapi(deleteApiUserUserIdRoute, deleteApiUserUserIdRouteHandler)
  .openapi(patchApiUserUserIdRoute, patchApiUserUserIdRouteHandler)
  .openapi(putApiUserUserIdRoute, putApiUserUserIdRouteHandler)
  .openapi(getApiUserUserIdRoute, getApiUserUserIdRouteHandler)
  .openapi(deleteApiWebauthnRoute, deleteApiWebauthnRouteHandler)
  .openapi(getApiWebauthnRoute, getApiWebauthnRouteHandler)
  .openapi(postApiWebauthnAssertRoute, postApiWebauthnAssertRouteHandler)
  .openapi(postApiWebauthnImportRoute, postApiWebauthnImportRouteHandler)
  .openapi(postApiWebauthnLoginRoute, postApiWebauthnLoginRouteHandler)
  .openapi(postApiWebauthnRegisterCompleteRoute, postApiWebauthnRegisterCompleteRouteHandler)
  .openapi(postApiWebauthnRegisterStartRoute, postApiWebauthnRegisterStartRouteHandler)
  .openapi(postApiWebauthnStartRoute, postApiWebauthnStartRouteHandler)
  .openapi(deleteApiWebauthnIdRoute, deleteApiWebauthnIdRouteHandler)
  .openapi(getApiWebauthnIdRoute, getApiWebauthnIdRouteHandler)
  .openapi(postApiWebhookRoute, postApiWebhookRouteHandler)
  .openapi(getApiWebhookRoute, getApiWebhookRouteHandler)
  .openapi(postApiWebhookSearchRoute, postApiWebhookSearchRouteHandler)
  .openapi(getApiWebhookSearchRoute, getApiWebhookSearchRouteHandler)
  .openapi(postApiWebhookWebhookIdRoute, postApiWebhookWebhookIdRouteHandler)
  .openapi(deleteApiWebhookWebhookIdRoute, deleteApiWebhookWebhookIdRouteHandler)
  .openapi(patchApiWebhookWebhookIdRoute, patchApiWebhookWebhookIdRouteHandler)
  .openapi(getApiWebhookWebhookIdRoute, getApiWebhookWebhookIdRouteHandler)
  .openapi(putApiWebhookWebhookIdRoute, putApiWebhookWebhookIdRouteHandler)
  .openapi(postOauth2DeviceApproveRoute, postOauth2DeviceApproveRouteHandler)
  .openapi(postOauth2DeviceUserCodeRoute, postOauth2DeviceUserCodeRouteHandler)
  .openapi(getOauth2DeviceValidateRoute, getOauth2DeviceValidateRouteHandler)
  .openapi(postOauth2DeviceAuthorizeRoute, postOauth2DeviceAuthorizeRouteHandler)
  .openapi(postOauth2IntrospectRoute, postOauth2IntrospectRouteHandler)
  .openapi(postOauth2TokenRoute, postOauth2TokenRouteHandler)
  .openapi(getOauth2UserinfoRoute, getOauth2UserinfoRouteHandler)

export default app
