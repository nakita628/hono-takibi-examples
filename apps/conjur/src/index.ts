import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getAuthnAccountLoginRoute,
  postAuthnK8sServiceIdInjectClientCertRoute,
  getAuthnLdapServiceIdAccountLoginRoute,
  postAuthnAccountLoginAuthenticateRoute,
  postAuthnIamServiceIdAccountLoginAuthenticateRoute,
  postAuthnAzureServiceIdAccountLoginAuthenticateRoute,
  postAuthnGcpAccountAuthenticateRoute,
  postAuthnK8sServiceIdAccountLoginAuthenticateRoute,
  postAuthnLdapServiceIdAccountLoginAuthenticateRoute,
  postAuthnOidcServiceIdAccountAuthenticateRoute,
  postAuthnJwtServiceIdAccountAuthenticateRoute,
  postAuthnJwtServiceIdAccountIdAuthenticateRoute,
  putAuthnAccountPasswordRoute,
  putAuthnAccountApiKeyRoute,
  patchAuthenticatorAccountRoute,
  patchAuthenticatorServiceIdAccountRoute,
  getWhoamiRoute,
  getAuthenticatorServiceIdAccountStatusRoute,
  getAuthnGcpAccountStatusRoute,
  getAuthenticatorsRoute,
  getHealthRoute,
  getRemoteHealthRemoteRoute,
  getInfoRoute,
  postSecretsAccountKindIdentifierRoute,
  getSecretsAccountKindIdentifierRoute,
  getSecretsRoute,
  putPoliciesAccountPolicyIdentifierRoute,
  postPoliciesAccountPolicyIdentifierRoute,
  patchPoliciesAccountPolicyIdentifierRoute,
  getRolesAccountKindIdentifierRoute,
  postRolesAccountKindIdentifierRoute,
  deleteRolesAccountKindIdentifierRoute,
  getResourcesRoute,
  getResourcesAccountRoute,
  getResourcesAccountKindRoute,
  getResourcesAccountKindIdentifierRoute,
  postHostFactoryTokensRoute,
  deleteHostFactoryTokensTokenRoute,
  postHostFactoriesHostsRoute,
  getPublicKeysAccountKindIdentifierRoute,
  postCaAccountServiceIdSignRoute,
} from './routes'
import {
  getAuthnAccountLoginRouteHandler,
  postAuthnK8sServiceIdInjectClientCertRouteHandler,
  getAuthnLdapServiceIdAccountLoginRouteHandler,
  postAuthnAccountLoginAuthenticateRouteHandler,
  postAuthnIamServiceIdAccountLoginAuthenticateRouteHandler,
  postAuthnAzureServiceIdAccountLoginAuthenticateRouteHandler,
  postAuthnGcpAccountAuthenticateRouteHandler,
  postAuthnK8sServiceIdAccountLoginAuthenticateRouteHandler,
  postAuthnLdapServiceIdAccountLoginAuthenticateRouteHandler,
  postAuthnOidcServiceIdAccountAuthenticateRouteHandler,
  postAuthnJwtServiceIdAccountAuthenticateRouteHandler,
  postAuthnJwtServiceIdAccountIdAuthenticateRouteHandler,
  putAuthnAccountPasswordRouteHandler,
  putAuthnAccountApiKeyRouteHandler,
  patchAuthenticatorAccountRouteHandler,
  patchAuthenticatorServiceIdAccountRouteHandler,
  getWhoamiRouteHandler,
  getAuthenticatorServiceIdAccountStatusRouteHandler,
  getAuthnGcpAccountStatusRouteHandler,
  getAuthenticatorsRouteHandler,
  getHealthRouteHandler,
  getRemoteHealthRemoteRouteHandler,
  getInfoRouteHandler,
  postSecretsAccountKindIdentifierRouteHandler,
  getSecretsAccountKindIdentifierRouteHandler,
  getSecretsRouteHandler,
  putPoliciesAccountPolicyIdentifierRouteHandler,
  postPoliciesAccountPolicyIdentifierRouteHandler,
  patchPoliciesAccountPolicyIdentifierRouteHandler,
  getRolesAccountKindIdentifierRouteHandler,
  postRolesAccountKindIdentifierRouteHandler,
  deleteRolesAccountKindIdentifierRouteHandler,
  getResourcesRouteHandler,
  getResourcesAccountRouteHandler,
  getResourcesAccountKindRouteHandler,
  getResourcesAccountKindIdentifierRouteHandler,
  postHostFactoryTokensRouteHandler,
  deleteHostFactoryTokensTokenRouteHandler,
  postHostFactoriesHostsRouteHandler,
  getPublicKeysAccountKindIdentifierRouteHandler,
  postCaAccountServiceIdSignRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getAuthnAccountLoginRoute, getAuthnAccountLoginRouteHandler)
  .openapi(
    postAuthnK8sServiceIdInjectClientCertRoute,
    postAuthnK8sServiceIdInjectClientCertRouteHandler,
  )
  .openapi(getAuthnLdapServiceIdAccountLoginRoute, getAuthnLdapServiceIdAccountLoginRouteHandler)
  .openapi(postAuthnAccountLoginAuthenticateRoute, postAuthnAccountLoginAuthenticateRouteHandler)
  .openapi(
    postAuthnIamServiceIdAccountLoginAuthenticateRoute,
    postAuthnIamServiceIdAccountLoginAuthenticateRouteHandler,
  )
  .openapi(
    postAuthnAzureServiceIdAccountLoginAuthenticateRoute,
    postAuthnAzureServiceIdAccountLoginAuthenticateRouteHandler,
  )
  .openapi(postAuthnGcpAccountAuthenticateRoute, postAuthnGcpAccountAuthenticateRouteHandler)
  .openapi(
    postAuthnK8sServiceIdAccountLoginAuthenticateRoute,
    postAuthnK8sServiceIdAccountLoginAuthenticateRouteHandler,
  )
  .openapi(
    postAuthnLdapServiceIdAccountLoginAuthenticateRoute,
    postAuthnLdapServiceIdAccountLoginAuthenticateRouteHandler,
  )
  .openapi(
    postAuthnOidcServiceIdAccountAuthenticateRoute,
    postAuthnOidcServiceIdAccountAuthenticateRouteHandler,
  )
  .openapi(
    postAuthnJwtServiceIdAccountAuthenticateRoute,
    postAuthnJwtServiceIdAccountAuthenticateRouteHandler,
  )
  .openapi(
    postAuthnJwtServiceIdAccountIdAuthenticateRoute,
    postAuthnJwtServiceIdAccountIdAuthenticateRouteHandler,
  )
  .openapi(putAuthnAccountPasswordRoute, putAuthnAccountPasswordRouteHandler)
  .openapi(putAuthnAccountApiKeyRoute, putAuthnAccountApiKeyRouteHandler)
  .openapi(patchAuthenticatorAccountRoute, patchAuthenticatorAccountRouteHandler)
  .openapi(patchAuthenticatorServiceIdAccountRoute, patchAuthenticatorServiceIdAccountRouteHandler)
  .openapi(getWhoamiRoute, getWhoamiRouteHandler)
  .openapi(
    getAuthenticatorServiceIdAccountStatusRoute,
    getAuthenticatorServiceIdAccountStatusRouteHandler,
  )
  .openapi(getAuthnGcpAccountStatusRoute, getAuthnGcpAccountStatusRouteHandler)
  .openapi(getAuthenticatorsRoute, getAuthenticatorsRouteHandler)
  .openapi(getHealthRoute, getHealthRouteHandler)
  .openapi(getRemoteHealthRemoteRoute, getRemoteHealthRemoteRouteHandler)
  .openapi(getInfoRoute, getInfoRouteHandler)
  .openapi(postSecretsAccountKindIdentifierRoute, postSecretsAccountKindIdentifierRouteHandler)
  .openapi(getSecretsAccountKindIdentifierRoute, getSecretsAccountKindIdentifierRouteHandler)
  .openapi(getSecretsRoute, getSecretsRouteHandler)
  .openapi(putPoliciesAccountPolicyIdentifierRoute, putPoliciesAccountPolicyIdentifierRouteHandler)
  .openapi(
    postPoliciesAccountPolicyIdentifierRoute,
    postPoliciesAccountPolicyIdentifierRouteHandler,
  )
  .openapi(
    patchPoliciesAccountPolicyIdentifierRoute,
    patchPoliciesAccountPolicyIdentifierRouteHandler,
  )
  .openapi(getRolesAccountKindIdentifierRoute, getRolesAccountKindIdentifierRouteHandler)
  .openapi(postRolesAccountKindIdentifierRoute, postRolesAccountKindIdentifierRouteHandler)
  .openapi(deleteRolesAccountKindIdentifierRoute, deleteRolesAccountKindIdentifierRouteHandler)
  .openapi(getResourcesRoute, getResourcesRouteHandler)
  .openapi(getResourcesAccountRoute, getResourcesAccountRouteHandler)
  .openapi(getResourcesAccountKindRoute, getResourcesAccountKindRouteHandler)
  .openapi(getResourcesAccountKindIdentifierRoute, getResourcesAccountKindIdentifierRouteHandler)
  .openapi(postHostFactoryTokensRoute, postHostFactoryTokensRouteHandler)
  .openapi(deleteHostFactoryTokensTokenRoute, deleteHostFactoryTokensTokenRouteHandler)
  .openapi(postHostFactoriesHostsRoute, postHostFactoriesHostsRouteHandler)
  .openapi(getPublicKeysAccountKindIdentifierRoute, getPublicKeysAccountKindIdentifierRouteHandler)
  .openapi(postCaAccountServiceIdSignRoute, postCaAccountServiceIdSignRouteHandler)

export default app
