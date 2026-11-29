import { OpenAPIHono } from '@hono/zod-openapi'
import {
  postAuthorizeRoute,
  postAuthorizeTokenRoute,
  postAuthLogoutRoute,
  getItemGetRoute,
  getItemInFoldersRoute,
  getItemFindByUrlRoute,
  getItemGetOtpRoute,
  getItemChangesRoute,
  getItemAllTagsRoute,
  postItemCreateRoute,
  putItemUpdateRoute,
  deleteItemDeleteRoute,
  getFolderListFoldersRoute,
  getFolderWritableFoldersRoute,
  postFolderCreateRoute,
  putFolderUpdateRoute,
  deleteFolderDeleteRoute,
  getUserListRoute,
  getMiscRefreshExtensionSettingsRoute,
  postMiscRefreshExtensionSettingsRoute,
  postWebauthnCreateRoute,
  getWebauthnListRoute,
  postWebauthnAssertRoute,
  deleteWebauthnDeleteRoute,
  getOfflineVaultPolicyRoute,
  getSecureSendPolicyRoute,
  postSecureSendCreateRoute,
  getSecureSendListRoute,
  deleteSecureSendRevokeRoute,
  getOpenapiJsonRoute,
  getDevicePairingCapabilitiesRoute,
  postDevicePairingCredentialStatusRoute,
  postDevicePairingClaimRoute,
  postDevicePairingStatusRoute,
  postDevicePairingConsumeRoute,
} from './routes'
import {
  postAuthorizeRouteHandler,
  postAuthorizeTokenRouteHandler,
  postAuthLogoutRouteHandler,
  getItemGetRouteHandler,
  getItemInFoldersRouteHandler,
  getItemFindByUrlRouteHandler,
  getItemGetOtpRouteHandler,
  getItemChangesRouteHandler,
  getItemAllTagsRouteHandler,
  postItemCreateRouteHandler,
  putItemUpdateRouteHandler,
  deleteItemDeleteRouteHandler,
  getFolderListFoldersRouteHandler,
  getFolderWritableFoldersRouteHandler,
  postFolderCreateRouteHandler,
  putFolderUpdateRouteHandler,
  deleteFolderDeleteRouteHandler,
  getUserListRouteHandler,
  getMiscRefreshExtensionSettingsRouteHandler,
  postMiscRefreshExtensionSettingsRouteHandler,
  postWebauthnCreateRouteHandler,
  getWebauthnListRouteHandler,
  postWebauthnAssertRouteHandler,
  deleteWebauthnDeleteRouteHandler,
  getOfflineVaultPolicyRouteHandler,
  getSecureSendPolicyRouteHandler,
  postSecureSendCreateRouteHandler,
  getSecureSendListRouteHandler,
  deleteSecureSendRevokeRouteHandler,
  getOpenapiJsonRouteHandler,
  getDevicePairingCapabilitiesRouteHandler,
  postDevicePairingCredentialStatusRouteHandler,
  postDevicePairingClaimRouteHandler,
  postDevicePairingStatusRouteHandler,
  postDevicePairingConsumeRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(postAuthorizeRoute, postAuthorizeRouteHandler)
  .openapi(postAuthorizeTokenRoute, postAuthorizeTokenRouteHandler)
  .openapi(postAuthLogoutRoute, postAuthLogoutRouteHandler)
  .openapi(getItemGetRoute, getItemGetRouteHandler)
  .openapi(getItemInFoldersRoute, getItemInFoldersRouteHandler)
  .openapi(getItemFindByUrlRoute, getItemFindByUrlRouteHandler)
  .openapi(getItemGetOtpRoute, getItemGetOtpRouteHandler)
  .openapi(getItemChangesRoute, getItemChangesRouteHandler)
  .openapi(getItemAllTagsRoute, getItemAllTagsRouteHandler)
  .openapi(postItemCreateRoute, postItemCreateRouteHandler)
  .openapi(putItemUpdateRoute, putItemUpdateRouteHandler)
  .openapi(deleteItemDeleteRoute, deleteItemDeleteRouteHandler)
  .openapi(getFolderListFoldersRoute, getFolderListFoldersRouteHandler)
  .openapi(getFolderWritableFoldersRoute, getFolderWritableFoldersRouteHandler)
  .openapi(postFolderCreateRoute, postFolderCreateRouteHandler)
  .openapi(putFolderUpdateRoute, putFolderUpdateRouteHandler)
  .openapi(deleteFolderDeleteRoute, deleteFolderDeleteRouteHandler)
  .openapi(getUserListRoute, getUserListRouteHandler)
  .openapi(getMiscRefreshExtensionSettingsRoute, getMiscRefreshExtensionSettingsRouteHandler)
  .openapi(postMiscRefreshExtensionSettingsRoute, postMiscRefreshExtensionSettingsRouteHandler)
  .openapi(postWebauthnCreateRoute, postWebauthnCreateRouteHandler)
  .openapi(getWebauthnListRoute, getWebauthnListRouteHandler)
  .openapi(postWebauthnAssertRoute, postWebauthnAssertRouteHandler)
  .openapi(deleteWebauthnDeleteRoute, deleteWebauthnDeleteRouteHandler)
  .openapi(getOfflineVaultPolicyRoute, getOfflineVaultPolicyRouteHandler)
  .openapi(getSecureSendPolicyRoute, getSecureSendPolicyRouteHandler)
  .openapi(postSecureSendCreateRoute, postSecureSendCreateRouteHandler)
  .openapi(getSecureSendListRoute, getSecureSendListRouteHandler)
  .openapi(deleteSecureSendRevokeRoute, deleteSecureSendRevokeRouteHandler)
  .openapi(getOpenapiJsonRoute, getOpenapiJsonRouteHandler)
  .openapi(getDevicePairingCapabilitiesRoute, getDevicePairingCapabilitiesRouteHandler)
  .openapi(postDevicePairingCredentialStatusRoute, postDevicePairingCredentialStatusRouteHandler)
  .openapi(postDevicePairingClaimRoute, postDevicePairingClaimRouteHandler)
  .openapi(postDevicePairingStatusRoute, postDevicePairingStatusRouteHandler)
  .openapi(postDevicePairingConsumeRoute, postDevicePairingConsumeRouteHandler)

export default app
