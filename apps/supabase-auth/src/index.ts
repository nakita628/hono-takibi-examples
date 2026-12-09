import { OpenAPIHono } from '@hono/zod-openapi'
import {
  postTokenRoute,
  postLogoutRoute,
  getVerifyRoute,
  postVerifyRoute,
  getAuthorizeRoute,
  postSignupRoute,
  postRecoverRoute,
  postResendRoute,
  postMagiclinkRoute,
  postOtpRoute,
  getUserRoute,
  putUserRoute,
  getUserIdentitiesAuthorizeRoute,
  deleteUserIdentitiesIdentityIdRoute,
  getUserOauthGrantsRoute,
  deleteUserOauthGrantsRoute,
  postReauthenticateRoute,
  postFactorsRoute,
  postFactorsFactorIdChallengeRoute,
  postFactorsFactorIdVerifyRoute,
  deleteFactorsFactorIdRoute,
  getFactorsRecoveryCodesRoute,
  postFactorsRecoveryCodesRoute,
  deleteFactorsRecoveryCodesRoute,
  postFactorsRecoveryCodesVerifyRoute,
  postFactorsRecoveryCodesRegenerateRoute,
  getCallbackRoute,
  postCallbackRoute,
  postSsoRoute,
  getSamlMetadataRoute,
  postSamlAcsRoute,
  postInviteRoute,
  postAdminGenerateLinkRoute,
  getAdminAuditRoute,
  getAdminUsersRoute,
  getAdminUsersUserIdRoute,
  putAdminUsersUserIdRoute,
  deleteAdminUsersUserIdRoute,
  getAdminUsersUserIdFactorsRoute,
  putAdminUsersUserIdFactorsFactorIdRoute,
  deleteAdminUsersUserIdFactorsFactorIdRoute,
  getAdminSsoProvidersRoute,
  postAdminSsoProvidersRoute,
  getAdminSsoProvidersSsoProviderIdRoute,
  putAdminSsoProvidersSsoProviderIdRoute,
  deleteAdminSsoProvidersSsoProviderIdRoute,
  getAdminOauthClientsRoute,
  postAdminOauthClientsRoute,
  getAdminOauthClientsClientIdRoute,
  putAdminOauthClientsClientIdRoute,
  deleteAdminOauthClientsClientIdRoute,
  postAdminOauthClientsClientIdRegenerateSecretRoute,
  getAdminCustomProvidersRoute,
  postAdminCustomProvidersRoute,
  getAdminCustomProvidersIdentifierRoute,
  putAdminCustomProvidersIdentifierRoute,
  deleteAdminCustomProvidersIdentifierRoute,
  postOauthClientsRegisterRoute,
  postOauthTokenRoute,
  getOauthAuthorizeRoute,
  getOauthAuthorizationsAuthorizationIdRoute,
  postOauthAuthorizationsAuthorizationIdConsentRoute,
  getHealthRoute,
  getSettingsRoute,
} from './routes'
import {
  postTokenRouteHandler,
  postLogoutRouteHandler,
  getVerifyRouteHandler,
  postVerifyRouteHandler,
  getAuthorizeRouteHandler,
  postSignupRouteHandler,
  postRecoverRouteHandler,
  postResendRouteHandler,
  postMagiclinkRouteHandler,
  postOtpRouteHandler,
  getUserRouteHandler,
  putUserRouteHandler,
  getUserIdentitiesAuthorizeRouteHandler,
  deleteUserIdentitiesIdentityIdRouteHandler,
  getUserOauthGrantsRouteHandler,
  deleteUserOauthGrantsRouteHandler,
  postReauthenticateRouteHandler,
  postFactorsRouteHandler,
  postFactorsFactorIdChallengeRouteHandler,
  postFactorsFactorIdVerifyRouteHandler,
  deleteFactorsFactorIdRouteHandler,
  getFactorsRecoveryCodesRouteHandler,
  postFactorsRecoveryCodesRouteHandler,
  deleteFactorsRecoveryCodesRouteHandler,
  postFactorsRecoveryCodesVerifyRouteHandler,
  postFactorsRecoveryCodesRegenerateRouteHandler,
  getCallbackRouteHandler,
  postCallbackRouteHandler,
  postSsoRouteHandler,
  getSamlMetadataRouteHandler,
  postSamlAcsRouteHandler,
  postInviteRouteHandler,
  postAdminGenerateLinkRouteHandler,
  getAdminAuditRouteHandler,
  getAdminUsersRouteHandler,
  getAdminUsersUserIdRouteHandler,
  putAdminUsersUserIdRouteHandler,
  deleteAdminUsersUserIdRouteHandler,
  getAdminUsersUserIdFactorsRouteHandler,
  putAdminUsersUserIdFactorsFactorIdRouteHandler,
  deleteAdminUsersUserIdFactorsFactorIdRouteHandler,
  getAdminSsoProvidersRouteHandler,
  postAdminSsoProvidersRouteHandler,
  getAdminSsoProvidersSsoProviderIdRouteHandler,
  putAdminSsoProvidersSsoProviderIdRouteHandler,
  deleteAdminSsoProvidersSsoProviderIdRouteHandler,
  getAdminOauthClientsRouteHandler,
  postAdminOauthClientsRouteHandler,
  getAdminOauthClientsClientIdRouteHandler,
  putAdminOauthClientsClientIdRouteHandler,
  deleteAdminOauthClientsClientIdRouteHandler,
  postAdminOauthClientsClientIdRegenerateSecretRouteHandler,
  getAdminCustomProvidersRouteHandler,
  postAdminCustomProvidersRouteHandler,
  getAdminCustomProvidersIdentifierRouteHandler,
  putAdminCustomProvidersIdentifierRouteHandler,
  deleteAdminCustomProvidersIdentifierRouteHandler,
  postOauthClientsRegisterRouteHandler,
  postOauthTokenRouteHandler,
  getOauthAuthorizeRouteHandler,
  getOauthAuthorizationsAuthorizationIdRouteHandler,
  postOauthAuthorizationsAuthorizationIdConsentRouteHandler,
  getHealthRouteHandler,
  getSettingsRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(postTokenRoute, postTokenRouteHandler)
  .openapi(postLogoutRoute, postLogoutRouteHandler)
  .openapi(getVerifyRoute, getVerifyRouteHandler)
  .openapi(postVerifyRoute, postVerifyRouteHandler)
  .openapi(getAuthorizeRoute, getAuthorizeRouteHandler)
  .openapi(postSignupRoute, postSignupRouteHandler)
  .openapi(postRecoverRoute, postRecoverRouteHandler)
  .openapi(postResendRoute, postResendRouteHandler)
  .openapi(postMagiclinkRoute, postMagiclinkRouteHandler)
  .openapi(postOtpRoute, postOtpRouteHandler)
  .openapi(getUserRoute, getUserRouteHandler)
  .openapi(putUserRoute, putUserRouteHandler)
  .openapi(getUserIdentitiesAuthorizeRoute, getUserIdentitiesAuthorizeRouteHandler)
  .openapi(deleteUserIdentitiesIdentityIdRoute, deleteUserIdentitiesIdentityIdRouteHandler)
  .openapi(getUserOauthGrantsRoute, getUserOauthGrantsRouteHandler)
  .openapi(deleteUserOauthGrantsRoute, deleteUserOauthGrantsRouteHandler)
  .openapi(postReauthenticateRoute, postReauthenticateRouteHandler)
  .openapi(postFactorsRoute, postFactorsRouteHandler)
  .openapi(postFactorsFactorIdChallengeRoute, postFactorsFactorIdChallengeRouteHandler)
  .openapi(postFactorsFactorIdVerifyRoute, postFactorsFactorIdVerifyRouteHandler)
  .openapi(deleteFactorsFactorIdRoute, deleteFactorsFactorIdRouteHandler)
  .openapi(getFactorsRecoveryCodesRoute, getFactorsRecoveryCodesRouteHandler)
  .openapi(postFactorsRecoveryCodesRoute, postFactorsRecoveryCodesRouteHandler)
  .openapi(deleteFactorsRecoveryCodesRoute, deleteFactorsRecoveryCodesRouteHandler)
  .openapi(postFactorsRecoveryCodesVerifyRoute, postFactorsRecoveryCodesVerifyRouteHandler)
  .openapi(postFactorsRecoveryCodesRegenerateRoute, postFactorsRecoveryCodesRegenerateRouteHandler)
  .openapi(getCallbackRoute, getCallbackRouteHandler)
  .openapi(postCallbackRoute, postCallbackRouteHandler)
  .openapi(postSsoRoute, postSsoRouteHandler)
  .openapi(getSamlMetadataRoute, getSamlMetadataRouteHandler)
  .openapi(postSamlAcsRoute, postSamlAcsRouteHandler)
  .openapi(postInviteRoute, postInviteRouteHandler)
  .openapi(postAdminGenerateLinkRoute, postAdminGenerateLinkRouteHandler)
  .openapi(getAdminAuditRoute, getAdminAuditRouteHandler)
  .openapi(getAdminUsersRoute, getAdminUsersRouteHandler)
  .openapi(getAdminUsersUserIdRoute, getAdminUsersUserIdRouteHandler)
  .openapi(putAdminUsersUserIdRoute, putAdminUsersUserIdRouteHandler)
  .openapi(deleteAdminUsersUserIdRoute, deleteAdminUsersUserIdRouteHandler)
  .openapi(getAdminUsersUserIdFactorsRoute, getAdminUsersUserIdFactorsRouteHandler)
  .openapi(putAdminUsersUserIdFactorsFactorIdRoute, putAdminUsersUserIdFactorsFactorIdRouteHandler)
  .openapi(
    deleteAdminUsersUserIdFactorsFactorIdRoute,
    deleteAdminUsersUserIdFactorsFactorIdRouteHandler,
  )
  .openapi(getAdminSsoProvidersRoute, getAdminSsoProvidersRouteHandler)
  .openapi(postAdminSsoProvidersRoute, postAdminSsoProvidersRouteHandler)
  .openapi(getAdminSsoProvidersSsoProviderIdRoute, getAdminSsoProvidersSsoProviderIdRouteHandler)
  .openapi(putAdminSsoProvidersSsoProviderIdRoute, putAdminSsoProvidersSsoProviderIdRouteHandler)
  .openapi(
    deleteAdminSsoProvidersSsoProviderIdRoute,
    deleteAdminSsoProvidersSsoProviderIdRouteHandler,
  )
  .openapi(getAdminOauthClientsRoute, getAdminOauthClientsRouteHandler)
  .openapi(postAdminOauthClientsRoute, postAdminOauthClientsRouteHandler)
  .openapi(getAdminOauthClientsClientIdRoute, getAdminOauthClientsClientIdRouteHandler)
  .openapi(putAdminOauthClientsClientIdRoute, putAdminOauthClientsClientIdRouteHandler)
  .openapi(deleteAdminOauthClientsClientIdRoute, deleteAdminOauthClientsClientIdRouteHandler)
  .openapi(
    postAdminOauthClientsClientIdRegenerateSecretRoute,
    postAdminOauthClientsClientIdRegenerateSecretRouteHandler,
  )
  .openapi(getAdminCustomProvidersRoute, getAdminCustomProvidersRouteHandler)
  .openapi(postAdminCustomProvidersRoute, postAdminCustomProvidersRouteHandler)
  .openapi(getAdminCustomProvidersIdentifierRoute, getAdminCustomProvidersIdentifierRouteHandler)
  .openapi(putAdminCustomProvidersIdentifierRoute, putAdminCustomProvidersIdentifierRouteHandler)
  .openapi(
    deleteAdminCustomProvidersIdentifierRoute,
    deleteAdminCustomProvidersIdentifierRouteHandler,
  )
  .openapi(postOauthClientsRegisterRoute, postOauthClientsRegisterRouteHandler)
  .openapi(postOauthTokenRoute, postOauthTokenRouteHandler)
  .openapi(getOauthAuthorizeRoute, getOauthAuthorizeRouteHandler)
  .openapi(
    getOauthAuthorizationsAuthorizationIdRoute,
    getOauthAuthorizationsAuthorizationIdRouteHandler,
  )
  .openapi(
    postOauthAuthorizationsAuthorizationIdConsentRoute,
    postOauthAuthorizationsAuthorizationIdConsentRouteHandler,
  )
  .openapi(getHealthRoute, getHealthRouteHandler)
  .openapi(getSettingsRoute, getSettingsRouteHandler)

export default app
