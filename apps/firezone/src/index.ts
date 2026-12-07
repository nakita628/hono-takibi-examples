import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getGroupsRoute,
  postGroupsRoute,
  getActorsActorIdExternalIdentitiesRoute,
  deleteClientsIdRoute,
  getClientsIdRoute,
  patchClientsIdRoute,
  putClientsIdRoute,
  deleteSitesSiteIdGatewaysIdRoute,
  getSitesSiteIdGatewaysIdRoute,
  patchSitesSiteIdGatewaysIdRoute,
  putSitesSiteIdGatewaysIdRoute,
  getSantaPostureProvidersRoute,
  getGithubAuthProvidersIdRoute,
  getPostureFieldsRoute,
  getOidcAuthProvidersRoute,
  deleteSitesSiteIdGatewayTokensIdRoute,
  getSentinelonePostureProvidersRoute,
  deleteActorsIdRoute,
  getActorsIdRoute,
  patchActorsIdRoute,
  putActorsIdRoute,
  putClientsIdVerifyRoute,
  deleteActorsActorIdClientTokensRoute,
  getActorsActorIdClientTokensRoute,
  postActorsActorIdClientTokensRoute,
  deleteActorsActorIdClientTokensIdRoute,
  getActorsActorIdClientTokensIdRoute,
  getEmailOtpAuthProvidersRoute,
  getEntraAuthProvidersRoute,
  deleteIruPostureProvidersIdRoute,
  getIruPostureProvidersIdRoute,
  patchIruPostureProvidersIdRoute,
  putIruPostureProvidersIdRoute,
  getSitesRoute,
  postSitesRoute,
  deleteSitesIdRoute,
  getSitesIdRoute,
  patchSitesIdRoute,
  putSitesIdRoute,
  getGoogleAuthProvidersRoute,
  deletePoliciesIdRoute,
  getPoliciesIdRoute,
  patchPoliciesIdRoute,
  putPoliciesIdRoute,
  deleteIntunePostureProvidersIdRoute,
  getIntunePostureProvidersIdRoute,
  patchIntunePostureProvidersIdRoute,
  putIntunePostureProvidersIdRoute,
  getResourcesRoute,
  postResourcesRoute,
  deleteActorsActorIdExternalIdentitiesIdRoute,
  getActorsActorIdExternalIdentitiesIdRoute,
  getSentineloneDevicesRoute,
  getOktaAuthProvidersRoute,
  getIntuneDevicesIdRoute,
  getSophosPostureProvidersRoute,
  deleteDefenderPostureProvidersIdRoute,
  getDefenderPostureProvidersIdRoute,
  patchDefenderPostureProvidersIdRoute,
  putDefenderPostureProvidersIdRoute,
  getIntunePostureProvidersRoute,
  getGroupsGroupIdMembershipsRoute,
  patchGroupsGroupIdMembershipsRoute,
  putGroupsGroupIdMembershipsRoute,
  getGoogleDirectoriesRoute,
  getSentineloneDevicesSentineloneAgentRoute,
  deleteSantaPostureProvidersIdRoute,
  getSantaPostureProvidersIdRoute,
  patchSantaPostureProvidersIdRoute,
  putSantaPostureProvidersIdRoute,
  getGoogleDirectoriesIdRoute,
  getSantaDevicesRoute,
  putClientsIdUnverifyRoute,
  deleteResourcesIdRoute,
  getResourcesIdRoute,
  patchResourcesIdRoute,
  putResourcesIdRoute,
  getEntraDirectoriesRoute,
  getEntraAuthProvidersIdRoute,
  getClientsRoute,
  getAccountRoute,
  getSophosDevicesIdRoute,
  deleteSitesSiteIdGatewayTokensRoute,
  postSitesSiteIdGatewayTokensRoute,
  getIruDevicesIdRoute,
  getIntuneDevicesRoute,
  getResourcesResourceIdPoolMembersRoute,
  patchResourcesResourceIdPoolMembersRoute,
  putResourcesResourceIdPoolMembersRoute,
  getGithubAuthProvidersRoute,
  getEntraDirectoriesIdRoute,
  deleteSentinelonePostureProvidersIdRoute,
  getSentinelonePostureProvidersIdRoute,
  patchSentinelonePostureProvidersIdRoute,
  putSentinelonePostureProvidersIdRoute,
  getEmailOtpAuthProvidersIdRoute,
  getOktaDirectoriesIdRoute,
  getIruDevicesRoute,
  deleteGroupsIdRoute,
  getGroupsIdRoute,
  patchGroupsIdRoute,
  putGroupsIdRoute,
  getLogsLogIdRoute,
  getOidcAuthProvidersIdRoute,
  getSitesSiteIdGatewaysRoute,
  postSitesSiteIdGatewaysRoute,
  getDefenderDevicesRoute,
  getPoliciesRoute,
  postPoliciesRoute,
  getLogsRoute,
  getSophosDevicesRoute,
  getActorsRoute,
  postActorsRoute,
  getOktaDirectoriesRoute,
  getSantaDevicesIdRoute,
  getIruPostureProvidersRoute,
  getOktaAuthProvidersIdRoute,
  getDefenderDevicesDefenderDeviceRoute,
  deleteSophosPostureProvidersIdRoute,
  getSophosPostureProvidersIdRoute,
  patchSophosPostureProvidersIdRoute,
  putSophosPostureProvidersIdRoute,
  postSitesSiteIdGatewaysGatewayIdTokenRotateRoute,
  postSitesSiteIdGatewaysGatewayIdTokenRoute,
  getDefenderPostureProvidersRoute,
  getGoogleAuthProvidersIdRoute,
} from './routes'
import {
  getGroupsRouteHandler,
  postGroupsRouteHandler,
  getActorsActorIdExternalIdentitiesRouteHandler,
  deleteClientsIdRouteHandler,
  getClientsIdRouteHandler,
  patchClientsIdRouteHandler,
  putClientsIdRouteHandler,
  deleteSitesSiteIdGatewaysIdRouteHandler,
  getSitesSiteIdGatewaysIdRouteHandler,
  patchSitesSiteIdGatewaysIdRouteHandler,
  putSitesSiteIdGatewaysIdRouteHandler,
  getSantaPostureProvidersRouteHandler,
  getGithubAuthProvidersIdRouteHandler,
  getPostureFieldsRouteHandler,
  getOidcAuthProvidersRouteHandler,
  deleteSitesSiteIdGatewayTokensIdRouteHandler,
  getSentinelonePostureProvidersRouteHandler,
  deleteActorsIdRouteHandler,
  getActorsIdRouteHandler,
  patchActorsIdRouteHandler,
  putActorsIdRouteHandler,
  putClientsIdVerifyRouteHandler,
  deleteActorsActorIdClientTokensRouteHandler,
  getActorsActorIdClientTokensRouteHandler,
  postActorsActorIdClientTokensRouteHandler,
  deleteActorsActorIdClientTokensIdRouteHandler,
  getActorsActorIdClientTokensIdRouteHandler,
  getEmailOtpAuthProvidersRouteHandler,
  getEntraAuthProvidersRouteHandler,
  deleteIruPostureProvidersIdRouteHandler,
  getIruPostureProvidersIdRouteHandler,
  patchIruPostureProvidersIdRouteHandler,
  putIruPostureProvidersIdRouteHandler,
  getSitesRouteHandler,
  postSitesRouteHandler,
  deleteSitesIdRouteHandler,
  getSitesIdRouteHandler,
  patchSitesIdRouteHandler,
  putSitesIdRouteHandler,
  getGoogleAuthProvidersRouteHandler,
  deletePoliciesIdRouteHandler,
  getPoliciesIdRouteHandler,
  patchPoliciesIdRouteHandler,
  putPoliciesIdRouteHandler,
  deleteIntunePostureProvidersIdRouteHandler,
  getIntunePostureProvidersIdRouteHandler,
  patchIntunePostureProvidersIdRouteHandler,
  putIntunePostureProvidersIdRouteHandler,
  getResourcesRouteHandler,
  postResourcesRouteHandler,
  deleteActorsActorIdExternalIdentitiesIdRouteHandler,
  getActorsActorIdExternalIdentitiesIdRouteHandler,
  getSentineloneDevicesRouteHandler,
  getOktaAuthProvidersRouteHandler,
  getIntuneDevicesIdRouteHandler,
  getSophosPostureProvidersRouteHandler,
  deleteDefenderPostureProvidersIdRouteHandler,
  getDefenderPostureProvidersIdRouteHandler,
  patchDefenderPostureProvidersIdRouteHandler,
  putDefenderPostureProvidersIdRouteHandler,
  getIntunePostureProvidersRouteHandler,
  getGroupsGroupIdMembershipsRouteHandler,
  patchGroupsGroupIdMembershipsRouteHandler,
  putGroupsGroupIdMembershipsRouteHandler,
  getGoogleDirectoriesRouteHandler,
  getSentineloneDevicesSentineloneAgentRouteHandler,
  deleteSantaPostureProvidersIdRouteHandler,
  getSantaPostureProvidersIdRouteHandler,
  patchSantaPostureProvidersIdRouteHandler,
  putSantaPostureProvidersIdRouteHandler,
  getGoogleDirectoriesIdRouteHandler,
  getSantaDevicesRouteHandler,
  putClientsIdUnverifyRouteHandler,
  deleteResourcesIdRouteHandler,
  getResourcesIdRouteHandler,
  patchResourcesIdRouteHandler,
  putResourcesIdRouteHandler,
  getEntraDirectoriesRouteHandler,
  getEntraAuthProvidersIdRouteHandler,
  getClientsRouteHandler,
  getAccountRouteHandler,
  getSophosDevicesIdRouteHandler,
  deleteSitesSiteIdGatewayTokensRouteHandler,
  postSitesSiteIdGatewayTokensRouteHandler,
  getIruDevicesIdRouteHandler,
  getIntuneDevicesRouteHandler,
  getResourcesResourceIdPoolMembersRouteHandler,
  patchResourcesResourceIdPoolMembersRouteHandler,
  putResourcesResourceIdPoolMembersRouteHandler,
  getGithubAuthProvidersRouteHandler,
  getEntraDirectoriesIdRouteHandler,
  deleteSentinelonePostureProvidersIdRouteHandler,
  getSentinelonePostureProvidersIdRouteHandler,
  patchSentinelonePostureProvidersIdRouteHandler,
  putSentinelonePostureProvidersIdRouteHandler,
  getEmailOtpAuthProvidersIdRouteHandler,
  getOktaDirectoriesIdRouteHandler,
  getIruDevicesRouteHandler,
  deleteGroupsIdRouteHandler,
  getGroupsIdRouteHandler,
  patchGroupsIdRouteHandler,
  putGroupsIdRouteHandler,
  getLogsLogIdRouteHandler,
  getOidcAuthProvidersIdRouteHandler,
  getSitesSiteIdGatewaysRouteHandler,
  postSitesSiteIdGatewaysRouteHandler,
  getDefenderDevicesRouteHandler,
  getPoliciesRouteHandler,
  postPoliciesRouteHandler,
  getLogsRouteHandler,
  getSophosDevicesRouteHandler,
  getActorsRouteHandler,
  postActorsRouteHandler,
  getOktaDirectoriesRouteHandler,
  getSantaDevicesIdRouteHandler,
  getIruPostureProvidersRouteHandler,
  getOktaAuthProvidersIdRouteHandler,
  getDefenderDevicesDefenderDeviceRouteHandler,
  deleteSophosPostureProvidersIdRouteHandler,
  getSophosPostureProvidersIdRouteHandler,
  patchSophosPostureProvidersIdRouteHandler,
  putSophosPostureProvidersIdRouteHandler,
  postSitesSiteIdGatewaysGatewayIdTokenRotateRouteHandler,
  postSitesSiteIdGatewaysGatewayIdTokenRouteHandler,
  getDefenderPostureProvidersRouteHandler,
  getGoogleAuthProvidersIdRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getGroupsRoute, getGroupsRouteHandler)
  .openapi(postGroupsRoute, postGroupsRouteHandler)
  .openapi(getActorsActorIdExternalIdentitiesRoute, getActorsActorIdExternalIdentitiesRouteHandler)
  .openapi(deleteClientsIdRoute, deleteClientsIdRouteHandler)
  .openapi(getClientsIdRoute, getClientsIdRouteHandler)
  .openapi(patchClientsIdRoute, patchClientsIdRouteHandler)
  .openapi(putClientsIdRoute, putClientsIdRouteHandler)
  .openapi(deleteSitesSiteIdGatewaysIdRoute, deleteSitesSiteIdGatewaysIdRouteHandler)
  .openapi(getSitesSiteIdGatewaysIdRoute, getSitesSiteIdGatewaysIdRouteHandler)
  .openapi(patchSitesSiteIdGatewaysIdRoute, patchSitesSiteIdGatewaysIdRouteHandler)
  .openapi(putSitesSiteIdGatewaysIdRoute, putSitesSiteIdGatewaysIdRouteHandler)
  .openapi(getSantaPostureProvidersRoute, getSantaPostureProvidersRouteHandler)
  .openapi(getGithubAuthProvidersIdRoute, getGithubAuthProvidersIdRouteHandler)
  .openapi(getPostureFieldsRoute, getPostureFieldsRouteHandler)
  .openapi(getOidcAuthProvidersRoute, getOidcAuthProvidersRouteHandler)
  .openapi(deleteSitesSiteIdGatewayTokensIdRoute, deleteSitesSiteIdGatewayTokensIdRouteHandler)
  .openapi(getSentinelonePostureProvidersRoute, getSentinelonePostureProvidersRouteHandler)
  .openapi(deleteActorsIdRoute, deleteActorsIdRouteHandler)
  .openapi(getActorsIdRoute, getActorsIdRouteHandler)
  .openapi(patchActorsIdRoute, patchActorsIdRouteHandler)
  .openapi(putActorsIdRoute, putActorsIdRouteHandler)
  .openapi(putClientsIdVerifyRoute, putClientsIdVerifyRouteHandler)
  .openapi(deleteActorsActorIdClientTokensRoute, deleteActorsActorIdClientTokensRouteHandler)
  .openapi(getActorsActorIdClientTokensRoute, getActorsActorIdClientTokensRouteHandler)
  .openapi(postActorsActorIdClientTokensRoute, postActorsActorIdClientTokensRouteHandler)
  .openapi(deleteActorsActorIdClientTokensIdRoute, deleteActorsActorIdClientTokensIdRouteHandler)
  .openapi(getActorsActorIdClientTokensIdRoute, getActorsActorIdClientTokensIdRouteHandler)
  .openapi(getEmailOtpAuthProvidersRoute, getEmailOtpAuthProvidersRouteHandler)
  .openapi(getEntraAuthProvidersRoute, getEntraAuthProvidersRouteHandler)
  .openapi(deleteIruPostureProvidersIdRoute, deleteIruPostureProvidersIdRouteHandler)
  .openapi(getIruPostureProvidersIdRoute, getIruPostureProvidersIdRouteHandler)
  .openapi(patchIruPostureProvidersIdRoute, patchIruPostureProvidersIdRouteHandler)
  .openapi(putIruPostureProvidersIdRoute, putIruPostureProvidersIdRouteHandler)
  .openapi(getSitesRoute, getSitesRouteHandler)
  .openapi(postSitesRoute, postSitesRouteHandler)
  .openapi(deleteSitesIdRoute, deleteSitesIdRouteHandler)
  .openapi(getSitesIdRoute, getSitesIdRouteHandler)
  .openapi(patchSitesIdRoute, patchSitesIdRouteHandler)
  .openapi(putSitesIdRoute, putSitesIdRouteHandler)
  .openapi(getGoogleAuthProvidersRoute, getGoogleAuthProvidersRouteHandler)
  .openapi(deletePoliciesIdRoute, deletePoliciesIdRouteHandler)
  .openapi(getPoliciesIdRoute, getPoliciesIdRouteHandler)
  .openapi(patchPoliciesIdRoute, patchPoliciesIdRouteHandler)
  .openapi(putPoliciesIdRoute, putPoliciesIdRouteHandler)
  .openapi(deleteIntunePostureProvidersIdRoute, deleteIntunePostureProvidersIdRouteHandler)
  .openapi(getIntunePostureProvidersIdRoute, getIntunePostureProvidersIdRouteHandler)
  .openapi(patchIntunePostureProvidersIdRoute, patchIntunePostureProvidersIdRouteHandler)
  .openapi(putIntunePostureProvidersIdRoute, putIntunePostureProvidersIdRouteHandler)
  .openapi(getResourcesRoute, getResourcesRouteHandler)
  .openapi(postResourcesRoute, postResourcesRouteHandler)
  .openapi(
    deleteActorsActorIdExternalIdentitiesIdRoute,
    deleteActorsActorIdExternalIdentitiesIdRouteHandler,
  )
  .openapi(
    getActorsActorIdExternalIdentitiesIdRoute,
    getActorsActorIdExternalIdentitiesIdRouteHandler,
  )
  .openapi(getSentineloneDevicesRoute, getSentineloneDevicesRouteHandler)
  .openapi(getOktaAuthProvidersRoute, getOktaAuthProvidersRouteHandler)
  .openapi(getIntuneDevicesIdRoute, getIntuneDevicesIdRouteHandler)
  .openapi(getSophosPostureProvidersRoute, getSophosPostureProvidersRouteHandler)
  .openapi(deleteDefenderPostureProvidersIdRoute, deleteDefenderPostureProvidersIdRouteHandler)
  .openapi(getDefenderPostureProvidersIdRoute, getDefenderPostureProvidersIdRouteHandler)
  .openapi(patchDefenderPostureProvidersIdRoute, patchDefenderPostureProvidersIdRouteHandler)
  .openapi(putDefenderPostureProvidersIdRoute, putDefenderPostureProvidersIdRouteHandler)
  .openapi(getIntunePostureProvidersRoute, getIntunePostureProvidersRouteHandler)
  .openapi(getGroupsGroupIdMembershipsRoute, getGroupsGroupIdMembershipsRouteHandler)
  .openapi(patchGroupsGroupIdMembershipsRoute, patchGroupsGroupIdMembershipsRouteHandler)
  .openapi(putGroupsGroupIdMembershipsRoute, putGroupsGroupIdMembershipsRouteHandler)
  .openapi(getGoogleDirectoriesRoute, getGoogleDirectoriesRouteHandler)
  .openapi(
    getSentineloneDevicesSentineloneAgentRoute,
    getSentineloneDevicesSentineloneAgentRouteHandler,
  )
  .openapi(deleteSantaPostureProvidersIdRoute, deleteSantaPostureProvidersIdRouteHandler)
  .openapi(getSantaPostureProvidersIdRoute, getSantaPostureProvidersIdRouteHandler)
  .openapi(patchSantaPostureProvidersIdRoute, patchSantaPostureProvidersIdRouteHandler)
  .openapi(putSantaPostureProvidersIdRoute, putSantaPostureProvidersIdRouteHandler)
  .openapi(getGoogleDirectoriesIdRoute, getGoogleDirectoriesIdRouteHandler)
  .openapi(getSantaDevicesRoute, getSantaDevicesRouteHandler)
  .openapi(putClientsIdUnverifyRoute, putClientsIdUnverifyRouteHandler)
  .openapi(deleteResourcesIdRoute, deleteResourcesIdRouteHandler)
  .openapi(getResourcesIdRoute, getResourcesIdRouteHandler)
  .openapi(patchResourcesIdRoute, patchResourcesIdRouteHandler)
  .openapi(putResourcesIdRoute, putResourcesIdRouteHandler)
  .openapi(getEntraDirectoriesRoute, getEntraDirectoriesRouteHandler)
  .openapi(getEntraAuthProvidersIdRoute, getEntraAuthProvidersIdRouteHandler)
  .openapi(getClientsRoute, getClientsRouteHandler)
  .openapi(getAccountRoute, getAccountRouteHandler)
  .openapi(getSophosDevicesIdRoute, getSophosDevicesIdRouteHandler)
  .openapi(deleteSitesSiteIdGatewayTokensRoute, deleteSitesSiteIdGatewayTokensRouteHandler)
  .openapi(postSitesSiteIdGatewayTokensRoute, postSitesSiteIdGatewayTokensRouteHandler)
  .openapi(getIruDevicesIdRoute, getIruDevicesIdRouteHandler)
  .openapi(getIntuneDevicesRoute, getIntuneDevicesRouteHandler)
  .openapi(getResourcesResourceIdPoolMembersRoute, getResourcesResourceIdPoolMembersRouteHandler)
  .openapi(
    patchResourcesResourceIdPoolMembersRoute,
    patchResourcesResourceIdPoolMembersRouteHandler,
  )
  .openapi(putResourcesResourceIdPoolMembersRoute, putResourcesResourceIdPoolMembersRouteHandler)
  .openapi(getGithubAuthProvidersRoute, getGithubAuthProvidersRouteHandler)
  .openapi(getEntraDirectoriesIdRoute, getEntraDirectoriesIdRouteHandler)
  .openapi(
    deleteSentinelonePostureProvidersIdRoute,
    deleteSentinelonePostureProvidersIdRouteHandler,
  )
  .openapi(getSentinelonePostureProvidersIdRoute, getSentinelonePostureProvidersIdRouteHandler)
  .openapi(patchSentinelonePostureProvidersIdRoute, patchSentinelonePostureProvidersIdRouteHandler)
  .openapi(putSentinelonePostureProvidersIdRoute, putSentinelonePostureProvidersIdRouteHandler)
  .openapi(getEmailOtpAuthProvidersIdRoute, getEmailOtpAuthProvidersIdRouteHandler)
  .openapi(getOktaDirectoriesIdRoute, getOktaDirectoriesIdRouteHandler)
  .openapi(getIruDevicesRoute, getIruDevicesRouteHandler)
  .openapi(deleteGroupsIdRoute, deleteGroupsIdRouteHandler)
  .openapi(getGroupsIdRoute, getGroupsIdRouteHandler)
  .openapi(patchGroupsIdRoute, patchGroupsIdRouteHandler)
  .openapi(putGroupsIdRoute, putGroupsIdRouteHandler)
  .openapi(getLogsLogIdRoute, getLogsLogIdRouteHandler)
  .openapi(getOidcAuthProvidersIdRoute, getOidcAuthProvidersIdRouteHandler)
  .openapi(getSitesSiteIdGatewaysRoute, getSitesSiteIdGatewaysRouteHandler)
  .openapi(postSitesSiteIdGatewaysRoute, postSitesSiteIdGatewaysRouteHandler)
  .openapi(getDefenderDevicesRoute, getDefenderDevicesRouteHandler)
  .openapi(getPoliciesRoute, getPoliciesRouteHandler)
  .openapi(postPoliciesRoute, postPoliciesRouteHandler)
  .openapi(getLogsRoute, getLogsRouteHandler)
  .openapi(getSophosDevicesRoute, getSophosDevicesRouteHandler)
  .openapi(getActorsRoute, getActorsRouteHandler)
  .openapi(postActorsRoute, postActorsRouteHandler)
  .openapi(getOktaDirectoriesRoute, getOktaDirectoriesRouteHandler)
  .openapi(getSantaDevicesIdRoute, getSantaDevicesIdRouteHandler)
  .openapi(getIruPostureProvidersRoute, getIruPostureProvidersRouteHandler)
  .openapi(getOktaAuthProvidersIdRoute, getOktaAuthProvidersIdRouteHandler)
  .openapi(getDefenderDevicesDefenderDeviceRoute, getDefenderDevicesDefenderDeviceRouteHandler)
  .openapi(deleteSophosPostureProvidersIdRoute, deleteSophosPostureProvidersIdRouteHandler)
  .openapi(getSophosPostureProvidersIdRoute, getSophosPostureProvidersIdRouteHandler)
  .openapi(patchSophosPostureProvidersIdRoute, patchSophosPostureProvidersIdRouteHandler)
  .openapi(putSophosPostureProvidersIdRoute, putSophosPostureProvidersIdRouteHandler)
  .openapi(
    postSitesSiteIdGatewaysGatewayIdTokenRotateRoute,
    postSitesSiteIdGatewaysGatewayIdTokenRotateRouteHandler,
  )
  .openapi(
    postSitesSiteIdGatewaysGatewayIdTokenRoute,
    postSitesSiteIdGatewaysGatewayIdTokenRouteHandler,
  )
  .openapi(getDefenderPostureProvidersRoute, getDefenderPostureProvidersRouteHandler)
  .openapi(getGoogleAuthProvidersIdRoute, getGoogleAuthProvidersIdRouteHandler)

export default app
