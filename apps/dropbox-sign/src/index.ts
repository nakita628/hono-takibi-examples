import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getApiKeyRoute,
  postApiKeyRoute,
  getApiKeyApiKeyIdRoute,
  putApiKeyApiKeyIdRoute,
  deleteApiKeyApiKeyIdRoute,
  postAccountCreateRoute,
  getAccountRoute,
  putAccountRoute,
  getAccountSettingsRoute,
  postAccountSettingsRoute,
  postAccountVerifyRoute,
  postApiAppRoute,
  getApiAppClientIdRoute,
  putApiAppClientIdRoute,
  deleteApiAppClientIdRoute,
  getApiAppListRoute,
  getBulkSendJobBulkSendJobIdRoute,
  getBulkSendJobListRoute,
  postDocumentDetectFieldsRoute,
  postEmbeddedEditUrlTemplateIdRoute,
  getEmbeddedSignUrlSignatureIdRoute,
  getFaxFaxIdRoute,
  deleteFaxFaxIdRoute,
  getFaxFilesFaxIdRoute,
  putFaxLineAddUserRoute,
  getFaxLineAreaCodesRoute,
  postFaxLineCreateRoute,
  getFaxLineRoute,
  deleteFaxLineRoute,
  getFaxLineListRoute,
  putFaxLineRemoveUserRoute,
  getFaxListRoute,
  postFaxSendRoute,
  postOauthTokenRoute,
  postOauthTokenRefreshRoute,
  postReportCreateRoute,
  postSignatureRequestBulkCreateEmbeddedWithTemplateRoute,
  postSignatureRequestBulkSendWithTemplateRoute,
  postSignatureRequestCancelSignatureRequestIdRoute,
  postSignatureRequestCreateEmbeddedRoute,
  postSignatureRequestCreateEmbeddedWithTemplateRoute,
  putSignatureRequestEditSignatureRequestIdRoute,
  putSignatureRequestEditEmbeddedSignatureRequestIdRoute,
  putSignatureRequestEditEmbeddedWithTemplateSignatureRequestIdRoute,
  putSignatureRequestEditWithTemplateSignatureRequestIdRoute,
  getSignatureRequestFilesSignatureRequestIdRoute,
  getSignatureRequestFilesAsDataUriSignatureRequestIdRoute,
  getSignatureRequestFilesAsFileUrlSignatureRequestIdRoute,
  getSignatureRequestSignatureRequestIdRoute,
  getSignatureRequestListRoute,
  postSignatureRequestReleaseHoldSignatureRequestIdRoute,
  postSignatureRequestRemindSignatureRequestIdRoute,
  postSignatureRequestRemoveSignatureRequestIdRoute,
  postSignatureRequestSendRoute,
  postSignatureRequestSendWithTemplateRoute,
  postSignatureRequestUpdateSignatureRequestIdRoute,
  putTeamAddMemberRoute,
  postTeamCreateRoute,
  deleteTeamDestroyRoute,
  getTeamRoute,
  putTeamRoute,
  getTeamInfoRoute,
  getTeamInvitesRoute,
  getTeamMembersTeamIdRoute,
  postTeamRemoveMemberRoute,
  getTeamSettingsRoute,
  postTeamSettingsRoute,
  getTeamSubTeamsTeamIdRoute,
  postTemplateAddUserTemplateIdRoute,
  postTemplateCreateRoute,
  postTemplateCreateEmbeddedDraftRoute,
  postTemplateDeleteTemplateIdRoute,
  getTemplateFilesTemplateIdRoute,
  getTemplateFilesAsDataUriTemplateIdRoute,
  getTemplateFilesAsFileUrlTemplateIdRoute,
  getTemplateTemplateIdRoute,
  getTemplateListRoute,
  postTemplateRemoveUserTemplateIdRoute,
  postTemplateUpdateFilesTemplateIdRoute,
  postUnclaimedDraftCreateRoute,
  postUnclaimedDraftCreateEmbeddedRoute,
  postUnclaimedDraftCreateEmbeddedWithTemplateRoute,
  postUnclaimedDraftEditAndResendSignatureRequestIdRoute,
} from './routes'
import {
  getApiKeyRouteHandler,
  postApiKeyRouteHandler,
  getApiKeyApiKeyIdRouteHandler,
  putApiKeyApiKeyIdRouteHandler,
  deleteApiKeyApiKeyIdRouteHandler,
  postAccountCreateRouteHandler,
  getAccountRouteHandler,
  putAccountRouteHandler,
  getAccountSettingsRouteHandler,
  postAccountSettingsRouteHandler,
  postAccountVerifyRouteHandler,
  postApiAppRouteHandler,
  getApiAppClientIdRouteHandler,
  putApiAppClientIdRouteHandler,
  deleteApiAppClientIdRouteHandler,
  getApiAppListRouteHandler,
  getBulkSendJobBulkSendJobIdRouteHandler,
  getBulkSendJobListRouteHandler,
  postDocumentDetectFieldsRouteHandler,
  postEmbeddedEditUrlTemplateIdRouteHandler,
  getEmbeddedSignUrlSignatureIdRouteHandler,
  getFaxFaxIdRouteHandler,
  deleteFaxFaxIdRouteHandler,
  getFaxFilesFaxIdRouteHandler,
  putFaxLineAddUserRouteHandler,
  getFaxLineAreaCodesRouteHandler,
  postFaxLineCreateRouteHandler,
  getFaxLineRouteHandler,
  deleteFaxLineRouteHandler,
  getFaxLineListRouteHandler,
  putFaxLineRemoveUserRouteHandler,
  getFaxListRouteHandler,
  postFaxSendRouteHandler,
  postOauthTokenRouteHandler,
  postOauthTokenRefreshRouteHandler,
  postReportCreateRouteHandler,
  postSignatureRequestBulkCreateEmbeddedWithTemplateRouteHandler,
  postSignatureRequestBulkSendWithTemplateRouteHandler,
  postSignatureRequestCancelSignatureRequestIdRouteHandler,
  postSignatureRequestCreateEmbeddedRouteHandler,
  postSignatureRequestCreateEmbeddedWithTemplateRouteHandler,
  putSignatureRequestEditSignatureRequestIdRouteHandler,
  putSignatureRequestEditEmbeddedSignatureRequestIdRouteHandler,
  putSignatureRequestEditEmbeddedWithTemplateSignatureRequestIdRouteHandler,
  putSignatureRequestEditWithTemplateSignatureRequestIdRouteHandler,
  getSignatureRequestFilesSignatureRequestIdRouteHandler,
  getSignatureRequestFilesAsDataUriSignatureRequestIdRouteHandler,
  getSignatureRequestFilesAsFileUrlSignatureRequestIdRouteHandler,
  getSignatureRequestSignatureRequestIdRouteHandler,
  getSignatureRequestListRouteHandler,
  postSignatureRequestReleaseHoldSignatureRequestIdRouteHandler,
  postSignatureRequestRemindSignatureRequestIdRouteHandler,
  postSignatureRequestRemoveSignatureRequestIdRouteHandler,
  postSignatureRequestSendRouteHandler,
  postSignatureRequestSendWithTemplateRouteHandler,
  postSignatureRequestUpdateSignatureRequestIdRouteHandler,
  putTeamAddMemberRouteHandler,
  postTeamCreateRouteHandler,
  deleteTeamDestroyRouteHandler,
  getTeamRouteHandler,
  putTeamRouteHandler,
  getTeamInfoRouteHandler,
  getTeamInvitesRouteHandler,
  getTeamMembersTeamIdRouteHandler,
  postTeamRemoveMemberRouteHandler,
  getTeamSettingsRouteHandler,
  postTeamSettingsRouteHandler,
  getTeamSubTeamsTeamIdRouteHandler,
  postTemplateAddUserTemplateIdRouteHandler,
  postTemplateCreateRouteHandler,
  postTemplateCreateEmbeddedDraftRouteHandler,
  postTemplateDeleteTemplateIdRouteHandler,
  getTemplateFilesTemplateIdRouteHandler,
  getTemplateFilesAsDataUriTemplateIdRouteHandler,
  getTemplateFilesAsFileUrlTemplateIdRouteHandler,
  getTemplateTemplateIdRouteHandler,
  getTemplateListRouteHandler,
  postTemplateRemoveUserTemplateIdRouteHandler,
  postTemplateUpdateFilesTemplateIdRouteHandler,
  postUnclaimedDraftCreateRouteHandler,
  postUnclaimedDraftCreateEmbeddedRouteHandler,
  postUnclaimedDraftCreateEmbeddedWithTemplateRouteHandler,
  postUnclaimedDraftEditAndResendSignatureRequestIdRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getApiKeyRoute, getApiKeyRouteHandler)
  .openapi(postApiKeyRoute, postApiKeyRouteHandler)
  .openapi(getApiKeyApiKeyIdRoute, getApiKeyApiKeyIdRouteHandler)
  .openapi(putApiKeyApiKeyIdRoute, putApiKeyApiKeyIdRouteHandler)
  .openapi(deleteApiKeyApiKeyIdRoute, deleteApiKeyApiKeyIdRouteHandler)
  .openapi(postAccountCreateRoute, postAccountCreateRouteHandler)
  .openapi(getAccountRoute, getAccountRouteHandler)
  .openapi(putAccountRoute, putAccountRouteHandler)
  .openapi(getAccountSettingsRoute, getAccountSettingsRouteHandler)
  .openapi(postAccountSettingsRoute, postAccountSettingsRouteHandler)
  .openapi(postAccountVerifyRoute, postAccountVerifyRouteHandler)
  .openapi(postApiAppRoute, postApiAppRouteHandler)
  .openapi(getApiAppClientIdRoute, getApiAppClientIdRouteHandler)
  .openapi(putApiAppClientIdRoute, putApiAppClientIdRouteHandler)
  .openapi(deleteApiAppClientIdRoute, deleteApiAppClientIdRouteHandler)
  .openapi(getApiAppListRoute, getApiAppListRouteHandler)
  .openapi(getBulkSendJobBulkSendJobIdRoute, getBulkSendJobBulkSendJobIdRouteHandler)
  .openapi(getBulkSendJobListRoute, getBulkSendJobListRouteHandler)
  .openapi(postDocumentDetectFieldsRoute, postDocumentDetectFieldsRouteHandler)
  .openapi(postEmbeddedEditUrlTemplateIdRoute, postEmbeddedEditUrlTemplateIdRouteHandler)
  .openapi(getEmbeddedSignUrlSignatureIdRoute, getEmbeddedSignUrlSignatureIdRouteHandler)
  .openapi(getFaxFaxIdRoute, getFaxFaxIdRouteHandler)
  .openapi(deleteFaxFaxIdRoute, deleteFaxFaxIdRouteHandler)
  .openapi(getFaxFilesFaxIdRoute, getFaxFilesFaxIdRouteHandler)
  .openapi(putFaxLineAddUserRoute, putFaxLineAddUserRouteHandler)
  .openapi(getFaxLineAreaCodesRoute, getFaxLineAreaCodesRouteHandler)
  .openapi(postFaxLineCreateRoute, postFaxLineCreateRouteHandler)
  .openapi(getFaxLineRoute, getFaxLineRouteHandler)
  .openapi(deleteFaxLineRoute, deleteFaxLineRouteHandler)
  .openapi(getFaxLineListRoute, getFaxLineListRouteHandler)
  .openapi(putFaxLineRemoveUserRoute, putFaxLineRemoveUserRouteHandler)
  .openapi(getFaxListRoute, getFaxListRouteHandler)
  .openapi(postFaxSendRoute, postFaxSendRouteHandler)
  .openapi(postOauthTokenRoute, postOauthTokenRouteHandler)
  .openapi(postOauthTokenRefreshRoute, postOauthTokenRefreshRouteHandler)
  .openapi(postReportCreateRoute, postReportCreateRouteHandler)
  .openapi(
    postSignatureRequestBulkCreateEmbeddedWithTemplateRoute,
    postSignatureRequestBulkCreateEmbeddedWithTemplateRouteHandler,
  )
  .openapi(
    postSignatureRequestBulkSendWithTemplateRoute,
    postSignatureRequestBulkSendWithTemplateRouteHandler,
  )
  .openapi(
    postSignatureRequestCancelSignatureRequestIdRoute,
    postSignatureRequestCancelSignatureRequestIdRouteHandler,
  )
  .openapi(postSignatureRequestCreateEmbeddedRoute, postSignatureRequestCreateEmbeddedRouteHandler)
  .openapi(
    postSignatureRequestCreateEmbeddedWithTemplateRoute,
    postSignatureRequestCreateEmbeddedWithTemplateRouteHandler,
  )
  .openapi(
    putSignatureRequestEditSignatureRequestIdRoute,
    putSignatureRequestEditSignatureRequestIdRouteHandler,
  )
  .openapi(
    putSignatureRequestEditEmbeddedSignatureRequestIdRoute,
    putSignatureRequestEditEmbeddedSignatureRequestIdRouteHandler,
  )
  .openapi(
    putSignatureRequestEditEmbeddedWithTemplateSignatureRequestIdRoute,
    putSignatureRequestEditEmbeddedWithTemplateSignatureRequestIdRouteHandler,
  )
  .openapi(
    putSignatureRequestEditWithTemplateSignatureRequestIdRoute,
    putSignatureRequestEditWithTemplateSignatureRequestIdRouteHandler,
  )
  .openapi(
    getSignatureRequestFilesSignatureRequestIdRoute,
    getSignatureRequestFilesSignatureRequestIdRouteHandler,
  )
  .openapi(
    getSignatureRequestFilesAsDataUriSignatureRequestIdRoute,
    getSignatureRequestFilesAsDataUriSignatureRequestIdRouteHandler,
  )
  .openapi(
    getSignatureRequestFilesAsFileUrlSignatureRequestIdRoute,
    getSignatureRequestFilesAsFileUrlSignatureRequestIdRouteHandler,
  )
  .openapi(
    getSignatureRequestSignatureRequestIdRoute,
    getSignatureRequestSignatureRequestIdRouteHandler,
  )
  .openapi(getSignatureRequestListRoute, getSignatureRequestListRouteHandler)
  .openapi(
    postSignatureRequestReleaseHoldSignatureRequestIdRoute,
    postSignatureRequestReleaseHoldSignatureRequestIdRouteHandler,
  )
  .openapi(
    postSignatureRequestRemindSignatureRequestIdRoute,
    postSignatureRequestRemindSignatureRequestIdRouteHandler,
  )
  .openapi(
    postSignatureRequestRemoveSignatureRequestIdRoute,
    postSignatureRequestRemoveSignatureRequestIdRouteHandler,
  )
  .openapi(postSignatureRequestSendRoute, postSignatureRequestSendRouteHandler)
  .openapi(
    postSignatureRequestSendWithTemplateRoute,
    postSignatureRequestSendWithTemplateRouteHandler,
  )
  .openapi(
    postSignatureRequestUpdateSignatureRequestIdRoute,
    postSignatureRequestUpdateSignatureRequestIdRouteHandler,
  )
  .openapi(putTeamAddMemberRoute, putTeamAddMemberRouteHandler)
  .openapi(postTeamCreateRoute, postTeamCreateRouteHandler)
  .openapi(deleteTeamDestroyRoute, deleteTeamDestroyRouteHandler)
  .openapi(getTeamRoute, getTeamRouteHandler)
  .openapi(putTeamRoute, putTeamRouteHandler)
  .openapi(getTeamInfoRoute, getTeamInfoRouteHandler)
  .openapi(getTeamInvitesRoute, getTeamInvitesRouteHandler)
  .openapi(getTeamMembersTeamIdRoute, getTeamMembersTeamIdRouteHandler)
  .openapi(postTeamRemoveMemberRoute, postTeamRemoveMemberRouteHandler)
  .openapi(getTeamSettingsRoute, getTeamSettingsRouteHandler)
  .openapi(postTeamSettingsRoute, postTeamSettingsRouteHandler)
  .openapi(getTeamSubTeamsTeamIdRoute, getTeamSubTeamsTeamIdRouteHandler)
  .openapi(postTemplateAddUserTemplateIdRoute, postTemplateAddUserTemplateIdRouteHandler)
  .openapi(postTemplateCreateRoute, postTemplateCreateRouteHandler)
  .openapi(postTemplateCreateEmbeddedDraftRoute, postTemplateCreateEmbeddedDraftRouteHandler)
  .openapi(postTemplateDeleteTemplateIdRoute, postTemplateDeleteTemplateIdRouteHandler)
  .openapi(getTemplateFilesTemplateIdRoute, getTemplateFilesTemplateIdRouteHandler)
  .openapi(
    getTemplateFilesAsDataUriTemplateIdRoute,
    getTemplateFilesAsDataUriTemplateIdRouteHandler,
  )
  .openapi(
    getTemplateFilesAsFileUrlTemplateIdRoute,
    getTemplateFilesAsFileUrlTemplateIdRouteHandler,
  )
  .openapi(getTemplateTemplateIdRoute, getTemplateTemplateIdRouteHandler)
  .openapi(getTemplateListRoute, getTemplateListRouteHandler)
  .openapi(postTemplateRemoveUserTemplateIdRoute, postTemplateRemoveUserTemplateIdRouteHandler)
  .openapi(postTemplateUpdateFilesTemplateIdRoute, postTemplateUpdateFilesTemplateIdRouteHandler)
  .openapi(postUnclaimedDraftCreateRoute, postUnclaimedDraftCreateRouteHandler)
  .openapi(postUnclaimedDraftCreateEmbeddedRoute, postUnclaimedDraftCreateEmbeddedRouteHandler)
  .openapi(
    postUnclaimedDraftCreateEmbeddedWithTemplateRoute,
    postUnclaimedDraftCreateEmbeddedWithTemplateRouteHandler,
  )
  .openapi(
    postUnclaimedDraftEditAndResendSignatureRequestIdRoute,
    postUnclaimedDraftEditAndResendSignatureRequestIdRouteHandler,
  )

export default app
