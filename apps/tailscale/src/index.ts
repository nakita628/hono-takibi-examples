import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getTailnetTailnetDevicesRoute,
  deleteTailnetTailnetRoute,
  patchTailnetTailnetDeviceAttributesRoute,
  getDeviceDeviceIdRoute,
  deleteDeviceDeviceIdRoute,
  postDeviceDeviceIdExpireRoute,
  getDeviceDeviceIdRoutesRoute,
  postDeviceDeviceIdRoutesRoute,
  postDeviceDeviceIdAuthorizedRoute,
  postDeviceDeviceIdNameRoute,
  postDeviceDeviceIdTagsRoute,
  postDeviceDeviceIdKeyRoute,
  postDeviceDeviceIdIpRoute,
  getDeviceDeviceIdAttributesRoute,
  postDeviceDeviceIdAttributesAttributeKeyRoute,
  deleteDeviceDeviceIdAttributesAttributeKeyRoute,
  getDeviceDeviceIdDeviceInvitesRoute,
  postDeviceDeviceIdDeviceInvitesRoute,
  getTailnetTailnetUserInvitesRoute,
  postTailnetTailnetUserInvitesRoute,
  getUserInvitesUserInviteIdRoute,
  deleteUserInvitesUserInviteIdRoute,
  postUserInvitesUserInviteIdResendRoute,
  getDeviceInvitesDeviceInviteIdRoute,
  deleteDeviceInvitesDeviceInviteIdRoute,
  postDeviceInvitesDeviceInviteIdResendRoute,
  postDeviceInvitesDashAcceptRoute,
  getTailnetTailnetLoggingConfigurationRoute,
  getTailnetTailnetLoggingNetworkRoute,
  getTailnetTailnetLoggingLogTypeStreamStatusRoute,
  getTailnetTailnetLoggingLogTypeStreamRoute,
  putTailnetTailnetLoggingLogTypeStreamRoute,
  deleteTailnetTailnetLoggingLogTypeStreamRoute,
  postTailnetTailnetAwsExternalIdRoute,
  postTailnetTailnetAwsExternalIdIdValidateAwsTrustPolicyRoute,
  getTailnetTailnetDnsNameserversRoute,
  postTailnetTailnetDnsNameserversRoute,
  getTailnetTailnetDnsPreferencesRoute,
  postTailnetTailnetDnsPreferencesRoute,
  getTailnetTailnetDnsSearchpathsRoute,
  postTailnetTailnetDnsSearchpathsRoute,
  getTailnetTailnetDnsSplitDnsRoute,
  patchTailnetTailnetDnsSplitDnsRoute,
  putTailnetTailnetDnsSplitDnsRoute,
  getTailnetTailnetDnsConfigurationRoute,
  postTailnetTailnetDnsConfigurationRoute,
  getTailnetTailnetKeysRoute,
  postTailnetTailnetKeysRoute,
  getTailnetTailnetKeysKeyIdRoute,
  deleteTailnetTailnetKeysKeyIdRoute,
  putTailnetTailnetKeysKeyIdRoute,
  getTailnetTailnetAclRoute,
  postTailnetTailnetAclRoute,
  postTailnetTailnetAclPreviewRoute,
  postTailnetTailnetAclValidateRoute,
  getTailnetTailnetPostureIntegrationsRoute,
  postTailnetTailnetPostureIntegrationsRoute,
  getPostureIntegrationsIdRoute,
  patchPostureIntegrationsIdRoute,
  deletePostureIntegrationsIdRoute,
  getTailnetTailnetUsersRoute,
  getUsersUserIdRoute,
  postUsersUserIdRoleRoute,
  postUsersUserIdApproveRoute,
  postUsersUserIdSuspendRoute,
  postUsersUserIdRestoreRoute,
  postUsersUserIdDeleteRoute,
  getTailnetTailnetContactsRoute,
  patchTailnetTailnetContactsContactTypeRoute,
  postTailnetTailnetContactsContactTypeResendVerificationEmailRoute,
  getTailnetTailnetWebhooksRoute,
  postTailnetTailnetWebhooksRoute,
  getWebhooksEndpointIdRoute,
  patchWebhooksEndpointIdRoute,
  deleteWebhooksEndpointIdRoute,
  postWebhooksEndpointIdTestRoute,
  postWebhooksEndpointIdRotateRoute,
  getTailnetTailnetSettingsRoute,
  patchTailnetTailnetSettingsRoute,
  getTailnetTailnetServicesRoute,
  getTailnetTailnetServicesServiceNameRoute,
  putTailnetTailnetServicesServiceNameRoute,
  deleteTailnetTailnetServicesServiceNameRoute,
  getTailnetTailnetServicesServiceNameDevicesRoute,
  getTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedRoute,
  postTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedRoute,
  getTailnetTailnetOauthAppsRoute,
  postTailnetTailnetOauthAppsRoute,
  getTailnetTailnetOauthAppsAppIdRoute,
  putTailnetTailnetOauthAppsAppIdRoute,
  deleteTailnetTailnetOauthAppsAppIdRoute,
  getOrganizationsOrganizationTailnetsRoute,
  postOrganizationsOrganizationTailnetsRoute,
} from './routes'
import {
  getTailnetTailnetDevicesRouteHandler,
  deleteTailnetTailnetRouteHandler,
  patchTailnetTailnetDeviceAttributesRouteHandler,
  getDeviceDeviceIdRouteHandler,
  deleteDeviceDeviceIdRouteHandler,
  postDeviceDeviceIdExpireRouteHandler,
  getDeviceDeviceIdRoutesRouteHandler,
  postDeviceDeviceIdRoutesRouteHandler,
  postDeviceDeviceIdAuthorizedRouteHandler,
  postDeviceDeviceIdNameRouteHandler,
  postDeviceDeviceIdTagsRouteHandler,
  postDeviceDeviceIdKeyRouteHandler,
  postDeviceDeviceIdIpRouteHandler,
  getDeviceDeviceIdAttributesRouteHandler,
  postDeviceDeviceIdAttributesAttributeKeyRouteHandler,
  deleteDeviceDeviceIdAttributesAttributeKeyRouteHandler,
  getDeviceDeviceIdDeviceInvitesRouteHandler,
  postDeviceDeviceIdDeviceInvitesRouteHandler,
  getTailnetTailnetUserInvitesRouteHandler,
  postTailnetTailnetUserInvitesRouteHandler,
  getUserInvitesUserInviteIdRouteHandler,
  deleteUserInvitesUserInviteIdRouteHandler,
  postUserInvitesUserInviteIdResendRouteHandler,
  getDeviceInvitesDeviceInviteIdRouteHandler,
  deleteDeviceInvitesDeviceInviteIdRouteHandler,
  postDeviceInvitesDeviceInviteIdResendRouteHandler,
  postDeviceInvitesDashAcceptRouteHandler,
  getTailnetTailnetLoggingConfigurationRouteHandler,
  getTailnetTailnetLoggingNetworkRouteHandler,
  getTailnetTailnetLoggingLogTypeStreamStatusRouteHandler,
  getTailnetTailnetLoggingLogTypeStreamRouteHandler,
  putTailnetTailnetLoggingLogTypeStreamRouteHandler,
  deleteTailnetTailnetLoggingLogTypeStreamRouteHandler,
  postTailnetTailnetAwsExternalIdRouteHandler,
  postTailnetTailnetAwsExternalIdIdValidateAwsTrustPolicyRouteHandler,
  getTailnetTailnetDnsNameserversRouteHandler,
  postTailnetTailnetDnsNameserversRouteHandler,
  getTailnetTailnetDnsPreferencesRouteHandler,
  postTailnetTailnetDnsPreferencesRouteHandler,
  getTailnetTailnetDnsSearchpathsRouteHandler,
  postTailnetTailnetDnsSearchpathsRouteHandler,
  getTailnetTailnetDnsSplitDnsRouteHandler,
  patchTailnetTailnetDnsSplitDnsRouteHandler,
  putTailnetTailnetDnsSplitDnsRouteHandler,
  getTailnetTailnetDnsConfigurationRouteHandler,
  postTailnetTailnetDnsConfigurationRouteHandler,
  getTailnetTailnetKeysRouteHandler,
  postTailnetTailnetKeysRouteHandler,
  getTailnetTailnetKeysKeyIdRouteHandler,
  deleteTailnetTailnetKeysKeyIdRouteHandler,
  putTailnetTailnetKeysKeyIdRouteHandler,
  getTailnetTailnetAclRouteHandler,
  postTailnetTailnetAclRouteHandler,
  postTailnetTailnetAclPreviewRouteHandler,
  postTailnetTailnetAclValidateRouteHandler,
  getTailnetTailnetPostureIntegrationsRouteHandler,
  postTailnetTailnetPostureIntegrationsRouteHandler,
  getPostureIntegrationsIdRouteHandler,
  patchPostureIntegrationsIdRouteHandler,
  deletePostureIntegrationsIdRouteHandler,
  getTailnetTailnetUsersRouteHandler,
  getUsersUserIdRouteHandler,
  postUsersUserIdRoleRouteHandler,
  postUsersUserIdApproveRouteHandler,
  postUsersUserIdSuspendRouteHandler,
  postUsersUserIdRestoreRouteHandler,
  postUsersUserIdDeleteRouteHandler,
  getTailnetTailnetContactsRouteHandler,
  patchTailnetTailnetContactsContactTypeRouteHandler,
  postTailnetTailnetContactsContactTypeResendVerificationEmailRouteHandler,
  getTailnetTailnetWebhooksRouteHandler,
  postTailnetTailnetWebhooksRouteHandler,
  getWebhooksEndpointIdRouteHandler,
  patchWebhooksEndpointIdRouteHandler,
  deleteWebhooksEndpointIdRouteHandler,
  postWebhooksEndpointIdTestRouteHandler,
  postWebhooksEndpointIdRotateRouteHandler,
  getTailnetTailnetSettingsRouteHandler,
  patchTailnetTailnetSettingsRouteHandler,
  getTailnetTailnetServicesRouteHandler,
  getTailnetTailnetServicesServiceNameRouteHandler,
  putTailnetTailnetServicesServiceNameRouteHandler,
  deleteTailnetTailnetServicesServiceNameRouteHandler,
  getTailnetTailnetServicesServiceNameDevicesRouteHandler,
  getTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedRouteHandler,
  postTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedRouteHandler,
  getTailnetTailnetOauthAppsRouteHandler,
  postTailnetTailnetOauthAppsRouteHandler,
  getTailnetTailnetOauthAppsAppIdRouteHandler,
  putTailnetTailnetOauthAppsAppIdRouteHandler,
  deleteTailnetTailnetOauthAppsAppIdRouteHandler,
  getOrganizationsOrganizationTailnetsRouteHandler,
  postOrganizationsOrganizationTailnetsRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getTailnetTailnetDevicesRoute, getTailnetTailnetDevicesRouteHandler)
  .openapi(deleteTailnetTailnetRoute, deleteTailnetTailnetRouteHandler)
  .openapi(
    patchTailnetTailnetDeviceAttributesRoute,
    patchTailnetTailnetDeviceAttributesRouteHandler,
  )
  .openapi(getDeviceDeviceIdRoute, getDeviceDeviceIdRouteHandler)
  .openapi(deleteDeviceDeviceIdRoute, deleteDeviceDeviceIdRouteHandler)
  .openapi(postDeviceDeviceIdExpireRoute, postDeviceDeviceIdExpireRouteHandler)
  .openapi(getDeviceDeviceIdRoutesRoute, getDeviceDeviceIdRoutesRouteHandler)
  .openapi(postDeviceDeviceIdRoutesRoute, postDeviceDeviceIdRoutesRouteHandler)
  .openapi(postDeviceDeviceIdAuthorizedRoute, postDeviceDeviceIdAuthorizedRouteHandler)
  .openapi(postDeviceDeviceIdNameRoute, postDeviceDeviceIdNameRouteHandler)
  .openapi(postDeviceDeviceIdTagsRoute, postDeviceDeviceIdTagsRouteHandler)
  .openapi(postDeviceDeviceIdKeyRoute, postDeviceDeviceIdKeyRouteHandler)
  .openapi(postDeviceDeviceIdIpRoute, postDeviceDeviceIdIpRouteHandler)
  .openapi(getDeviceDeviceIdAttributesRoute, getDeviceDeviceIdAttributesRouteHandler)
  .openapi(
    postDeviceDeviceIdAttributesAttributeKeyRoute,
    postDeviceDeviceIdAttributesAttributeKeyRouteHandler,
  )
  .openapi(
    deleteDeviceDeviceIdAttributesAttributeKeyRoute,
    deleteDeviceDeviceIdAttributesAttributeKeyRouteHandler,
  )
  .openapi(getDeviceDeviceIdDeviceInvitesRoute, getDeviceDeviceIdDeviceInvitesRouteHandler)
  .openapi(postDeviceDeviceIdDeviceInvitesRoute, postDeviceDeviceIdDeviceInvitesRouteHandler)
  .openapi(getTailnetTailnetUserInvitesRoute, getTailnetTailnetUserInvitesRouteHandler)
  .openapi(postTailnetTailnetUserInvitesRoute, postTailnetTailnetUserInvitesRouteHandler)
  .openapi(getUserInvitesUserInviteIdRoute, getUserInvitesUserInviteIdRouteHandler)
  .openapi(deleteUserInvitesUserInviteIdRoute, deleteUserInvitesUserInviteIdRouteHandler)
  .openapi(postUserInvitesUserInviteIdResendRoute, postUserInvitesUserInviteIdResendRouteHandler)
  .openapi(getDeviceInvitesDeviceInviteIdRoute, getDeviceInvitesDeviceInviteIdRouteHandler)
  .openapi(deleteDeviceInvitesDeviceInviteIdRoute, deleteDeviceInvitesDeviceInviteIdRouteHandler)
  .openapi(
    postDeviceInvitesDeviceInviteIdResendRoute,
    postDeviceInvitesDeviceInviteIdResendRouteHandler,
  )
  .openapi(postDeviceInvitesDashAcceptRoute, postDeviceInvitesDashAcceptRouteHandler)
  .openapi(
    getTailnetTailnetLoggingConfigurationRoute,
    getTailnetTailnetLoggingConfigurationRouteHandler,
  )
  .openapi(getTailnetTailnetLoggingNetworkRoute, getTailnetTailnetLoggingNetworkRouteHandler)
  .openapi(
    getTailnetTailnetLoggingLogTypeStreamStatusRoute,
    getTailnetTailnetLoggingLogTypeStreamStatusRouteHandler,
  )
  .openapi(
    getTailnetTailnetLoggingLogTypeStreamRoute,
    getTailnetTailnetLoggingLogTypeStreamRouteHandler,
  )
  .openapi(
    putTailnetTailnetLoggingLogTypeStreamRoute,
    putTailnetTailnetLoggingLogTypeStreamRouteHandler,
  )
  .openapi(
    deleteTailnetTailnetLoggingLogTypeStreamRoute,
    deleteTailnetTailnetLoggingLogTypeStreamRouteHandler,
  )
  .openapi(postTailnetTailnetAwsExternalIdRoute, postTailnetTailnetAwsExternalIdRouteHandler)
  .openapi(
    postTailnetTailnetAwsExternalIdIdValidateAwsTrustPolicyRoute,
    postTailnetTailnetAwsExternalIdIdValidateAwsTrustPolicyRouteHandler,
  )
  .openapi(getTailnetTailnetDnsNameserversRoute, getTailnetTailnetDnsNameserversRouteHandler)
  .openapi(postTailnetTailnetDnsNameserversRoute, postTailnetTailnetDnsNameserversRouteHandler)
  .openapi(getTailnetTailnetDnsPreferencesRoute, getTailnetTailnetDnsPreferencesRouteHandler)
  .openapi(postTailnetTailnetDnsPreferencesRoute, postTailnetTailnetDnsPreferencesRouteHandler)
  .openapi(getTailnetTailnetDnsSearchpathsRoute, getTailnetTailnetDnsSearchpathsRouteHandler)
  .openapi(postTailnetTailnetDnsSearchpathsRoute, postTailnetTailnetDnsSearchpathsRouteHandler)
  .openapi(getTailnetTailnetDnsSplitDnsRoute, getTailnetTailnetDnsSplitDnsRouteHandler)
  .openapi(patchTailnetTailnetDnsSplitDnsRoute, patchTailnetTailnetDnsSplitDnsRouteHandler)
  .openapi(putTailnetTailnetDnsSplitDnsRoute, putTailnetTailnetDnsSplitDnsRouteHandler)
  .openapi(getTailnetTailnetDnsConfigurationRoute, getTailnetTailnetDnsConfigurationRouteHandler)
  .openapi(postTailnetTailnetDnsConfigurationRoute, postTailnetTailnetDnsConfigurationRouteHandler)
  .openapi(getTailnetTailnetKeysRoute, getTailnetTailnetKeysRouteHandler)
  .openapi(postTailnetTailnetKeysRoute, postTailnetTailnetKeysRouteHandler)
  .openapi(getTailnetTailnetKeysKeyIdRoute, getTailnetTailnetKeysKeyIdRouteHandler)
  .openapi(deleteTailnetTailnetKeysKeyIdRoute, deleteTailnetTailnetKeysKeyIdRouteHandler)
  .openapi(putTailnetTailnetKeysKeyIdRoute, putTailnetTailnetKeysKeyIdRouteHandler)
  .openapi(getTailnetTailnetAclRoute, getTailnetTailnetAclRouteHandler)
  .openapi(postTailnetTailnetAclRoute, postTailnetTailnetAclRouteHandler)
  .openapi(postTailnetTailnetAclPreviewRoute, postTailnetTailnetAclPreviewRouteHandler)
  .openapi(postTailnetTailnetAclValidateRoute, postTailnetTailnetAclValidateRouteHandler)
  .openapi(
    getTailnetTailnetPostureIntegrationsRoute,
    getTailnetTailnetPostureIntegrationsRouteHandler,
  )
  .openapi(
    postTailnetTailnetPostureIntegrationsRoute,
    postTailnetTailnetPostureIntegrationsRouteHandler,
  )
  .openapi(getPostureIntegrationsIdRoute, getPostureIntegrationsIdRouteHandler)
  .openapi(patchPostureIntegrationsIdRoute, patchPostureIntegrationsIdRouteHandler)
  .openapi(deletePostureIntegrationsIdRoute, deletePostureIntegrationsIdRouteHandler)
  .openapi(getTailnetTailnetUsersRoute, getTailnetTailnetUsersRouteHandler)
  .openapi(getUsersUserIdRoute, getUsersUserIdRouteHandler)
  .openapi(postUsersUserIdRoleRoute, postUsersUserIdRoleRouteHandler)
  .openapi(postUsersUserIdApproveRoute, postUsersUserIdApproveRouteHandler)
  .openapi(postUsersUserIdSuspendRoute, postUsersUserIdSuspendRouteHandler)
  .openapi(postUsersUserIdRestoreRoute, postUsersUserIdRestoreRouteHandler)
  .openapi(postUsersUserIdDeleteRoute, postUsersUserIdDeleteRouteHandler)
  .openapi(getTailnetTailnetContactsRoute, getTailnetTailnetContactsRouteHandler)
  .openapi(
    patchTailnetTailnetContactsContactTypeRoute,
    patchTailnetTailnetContactsContactTypeRouteHandler,
  )
  .openapi(
    postTailnetTailnetContactsContactTypeResendVerificationEmailRoute,
    postTailnetTailnetContactsContactTypeResendVerificationEmailRouteHandler,
  )
  .openapi(getTailnetTailnetWebhooksRoute, getTailnetTailnetWebhooksRouteHandler)
  .openapi(postTailnetTailnetWebhooksRoute, postTailnetTailnetWebhooksRouteHandler)
  .openapi(getWebhooksEndpointIdRoute, getWebhooksEndpointIdRouteHandler)
  .openapi(patchWebhooksEndpointIdRoute, patchWebhooksEndpointIdRouteHandler)
  .openapi(deleteWebhooksEndpointIdRoute, deleteWebhooksEndpointIdRouteHandler)
  .openapi(postWebhooksEndpointIdTestRoute, postWebhooksEndpointIdTestRouteHandler)
  .openapi(postWebhooksEndpointIdRotateRoute, postWebhooksEndpointIdRotateRouteHandler)
  .openapi(getTailnetTailnetSettingsRoute, getTailnetTailnetSettingsRouteHandler)
  .openapi(patchTailnetTailnetSettingsRoute, patchTailnetTailnetSettingsRouteHandler)
  .openapi(getTailnetTailnetServicesRoute, getTailnetTailnetServicesRouteHandler)
  .openapi(
    getTailnetTailnetServicesServiceNameRoute,
    getTailnetTailnetServicesServiceNameRouteHandler,
  )
  .openapi(
    putTailnetTailnetServicesServiceNameRoute,
    putTailnetTailnetServicesServiceNameRouteHandler,
  )
  .openapi(
    deleteTailnetTailnetServicesServiceNameRoute,
    deleteTailnetTailnetServicesServiceNameRouteHandler,
  )
  .openapi(
    getTailnetTailnetServicesServiceNameDevicesRoute,
    getTailnetTailnetServicesServiceNameDevicesRouteHandler,
  )
  .openapi(
    getTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedRoute,
    getTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedRouteHandler,
  )
  .openapi(
    postTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedRoute,
    postTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedRouteHandler,
  )
  .openapi(getTailnetTailnetOauthAppsRoute, getTailnetTailnetOauthAppsRouteHandler)
  .openapi(postTailnetTailnetOauthAppsRoute, postTailnetTailnetOauthAppsRouteHandler)
  .openapi(getTailnetTailnetOauthAppsAppIdRoute, getTailnetTailnetOauthAppsAppIdRouteHandler)
  .openapi(putTailnetTailnetOauthAppsAppIdRoute, putTailnetTailnetOauthAppsAppIdRouteHandler)
  .openapi(deleteTailnetTailnetOauthAppsAppIdRoute, deleteTailnetTailnetOauthAppsAppIdRouteHandler)
  .openapi(
    getOrganizationsOrganizationTailnetsRoute,
    getOrganizationsOrganizationTailnetsRouteHandler,
  )
  .openapi(
    postOrganizationsOrganizationTailnetsRoute,
    postOrganizationsOrganizationTailnetsRouteHandler,
  )

export default app
