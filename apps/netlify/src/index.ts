import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getSitesRoute,
  postSitesRoute,
  getSitesSiteIdRoute,
  patchSitesSiteIdRoute,
  deleteSitesSiteIdRoute,
  postSitesSiteIdSslRoute,
  getSitesSiteIdSslRoute,
  getSitesSiteIdSslCertificatesRoute,
  getAccountsAccountIdEnvRoute,
  postAccountsAccountIdEnvRoute,
  getApiV1SitesSiteIdEnvRoute,
  getAccountsAccountIdEnvKeyRoute,
  putAccountsAccountIdEnvKeyRoute,
  patchAccountsAccountIdEnvKeyRoute,
  deleteAccountsAccountIdEnvKeyRoute,
  deleteAccountsAccountIdEnvKeyValueIdRoute,
  getSitesSiteIdFunctionsRoute,
  getSitesSiteIdFormsRoute,
  deleteSitesSiteIdFormsFormIdRoute,
  getSitesSiteIdSubmissionsRoute,
  getSitesSiteIdFilesRoute,
  getSitesSiteIdAssetsRoute,
  postSitesSiteIdAssetsRoute,
  getSitesSiteIdAssetsAssetIdRoute,
  putSitesSiteIdAssetsAssetIdRoute,
  deleteSitesSiteIdAssetsAssetIdRoute,
  getSitesSiteIdAssetsAssetIdPublicSignatureRoute,
  getSitesSiteIdFilesFilePathRoute,
  postPurgeRoute,
  getSitesSiteIdSnippetsRoute,
  postSitesSiteIdSnippetsRoute,
  getSitesSiteIdSnippetsSnippetIdRoute,
  putSitesSiteIdSnippetsSnippetIdRoute,
  deleteSitesSiteIdSnippetsSnippetIdRoute,
  getSitesSiteIdMetadataRoute,
  putSitesSiteIdMetadataRoute,
  getSitesSiteIdBuildHooksRoute,
  postSitesSiteIdBuildHooksRoute,
  getSitesSiteIdBuildHooksIdRoute,
  putSitesSiteIdBuildHooksIdRoute,
  deleteSitesSiteIdBuildHooksIdRoute,
  getSitesSiteIdDeploysRoute,
  postSitesSiteIdDeploysRoute,
  getSitesSiteIdDeploysDeployIdRoute,
  putSitesSiteIdDeploysDeployIdRoute,
  deleteSitesSiteIdDeploysDeployIdRoute,
  postDeploysDeployIdCancelRoute,
  postSitesSiteIdDeploysDeployIdRestoreRoute,
  getSitesSiteIdBuildsRoute,
  postSitesSiteIdBuildsRoute,
  getSitesSiteIdDeployedBranchesRoute,
  putSitesSiteIdUnlinkRepoRoute,
  putSitesSiteIdEnableRoute,
  putSitesSiteIdDisableRoute,
  getBuildsBuildIdRoute,
  postBuildsBuildIdLogRoute,
  postBuildsBuildIdStartRoute,
  getAccountIdBuildsStatusRoute,
  getSitesSiteIdDnsRoute,
  putSitesSiteIdDnsRoute,
  putSitesSiteIdRollbackRoute,
  getDeploysDeployIdRoute,
  deleteDeploysDeployIdRoute,
  postDeploysDeployIdLockRoute,
  postDeploysDeployIdUnlockRoute,
  putDeploysDeployIdFilesPathRoute,
  putDeploysDeployIdFunctionsNameRoute,
  putDeploysDeployIdServerCodeShaRoute,
  putDeploysDeployIdEdgeFunctionsCodeShaRoute,
  getFormsFormIdSubmissionsRoute,
  getHooksRoute,
  postHooksRoute,
  getHooksHookIdRoute,
  putHooksHookIdRoute,
  deleteHooksHookIdRoute,
  postHooksHookIdEnableRoute,
  getHooksTypesRoute,
  postOauthTicketsRoute,
  getOauthTicketsTicketIdRoute,
  postOauthTicketsTicketIdExchangeRoute,
  getDeployKeysRoute,
  postDeployKeysRoute,
  getDeployKeysKeyIdRoute,
  deleteDeployKeysKeyIdRoute,
  postAccountSlugSitesRoute,
  getAccountSlugSitesRoute,
  getAccountSlugMembersRoute,
  postAccountSlugMembersRoute,
  getAccountSlugMembersMemberIdRoute,
  putAccountSlugMembersMemberIdRoute,
  deleteAccountSlugMembersMemberIdRoute,
  getBillingPaymentMethodsRoute,
  getAccountsTypesRoute,
  getAccountsRoute,
  postAccountsRoute,
  getAccountsAccountIdRoute,
  putAccountsAccountIdRoute,
  deleteAccountsAccountIdRoute,
  getAccountsAccountIdAuditRoute,
  getAgentRunnersRoute,
  postAgentRunnersRoute,
  postSitesSiteIdAgentRunnersRoute,
  getAgentRunnersAgentRunnerIdRoute,
  patchAgentRunnersAgentRunnerIdRoute,
  deleteAgentRunnersAgentRunnerIdRoute,
  postAgentRunnersAgentRunnerIdStopRoute,
  getAgentRunnersAgentRunnerIdDiffRoute,
  postAgentRunnersAgentRunnerIdArchiveRoute,
  getAgentRunnersAgentRunnerIdSessionsRoute,
  postAgentRunnersAgentRunnerIdSessionsRoute,
  getAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdRoute,
  patchAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdRoute,
  deleteAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdRoute,
  postAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdStopRoute,
  postAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdAnswersRoute,
  getSubmissionsSubmissionIdRoute,
  deleteSubmissionsSubmissionIdRoute,
  getSitesSiteIdServiceInstancesRoute,
  postSitesSiteIdServicesAddonInstancesRoute,
  getSitesSiteIdServicesAddonInstancesInstanceIdRoute,
  putSitesSiteIdServicesAddonInstancesInstanceIdRoute,
  deleteSitesSiteIdServicesAddonInstancesInstanceIdRoute,
  getSitesSiteIdIdentityIdentityIdUsersUserIdRoute,
  postSitesSiteIdIdentityIdentityIdUsersLookupRoute,
  getServicesIndexRoute,
  getServicesAddonNameRoute,
  getServicesAddonNameManifestRoute,
  getUserRoute,
  postSitesSiteIdTrafficSplitsRoute,
  getSitesSiteIdTrafficSplitsRoute,
  putSitesSiteIdTrafficSplitsSplitTestIdRoute,
  getSitesSiteIdTrafficSplitsSplitTestIdRoute,
  postSitesSiteIdTrafficSplitsSplitTestIdPublishRoute,
  postSitesSiteIdTrafficSplitsSplitTestIdUnpublishRoute,
  postDnsZonesRoute,
  getDnsZonesRoute,
  getDnsZonesZoneIdRoute,
  deleteDnsZonesZoneIdRoute,
  putDnsZonesZoneIdTransferRoute,
  getDnsZonesZoneIdDnsRecordsRoute,
  postDnsZonesZoneIdDnsRecordsRoute,
  getDnsZonesZoneIdDnsRecordsDnsRecordIdRoute,
  deleteDnsZonesZoneIdDnsRecordsDnsRecordIdRoute,
  getSitesSiteIdDevServersRoute,
  postSitesSiteIdDevServersRoute,
  deleteSitesSiteIdDevServersRoute,
  getSitesSiteIdDevServersDevServerIdRoute,
  postSitesSiteIdDevServersDevServerIdStateRoute,
  getSitesSiteIdDevServerHooksRoute,
  postSitesSiteIdDevServerHooksRoute,
  getSitesSiteIdDevServerHooksIdRoute,
  putSitesSiteIdDevServerHooksIdRoute,
  deleteSitesSiteIdDevServerHooksIdRoute,
  getAiGatewayProvidersRoute,
  getSitesSiteIdAiGatewayTokenRoute,
  getAccountsAccountIdAiGatewayTokenRoute,
  postSitesSiteIdDatabaseRoute,
  getSitesSiteIdDatabaseRoute,
  deleteSitesSiteIdDatabaseRoute,
  postSitesSiteIdDatabaseBranchRoute,
  getSitesSiteIdDatabaseBranchesRoute,
  getSitesSiteIdDatabaseBranchBranchIdRoute,
  deleteSitesSiteIdDatabaseBranchBranchIdRoute,
  postSitesSiteIdDatabaseBranchBranchIdResetRoute,
  putSitesSiteIdDatabaseBranchBranchIdComputeSettingsRoute,
  putSitesSiteIdDatabaseComputeSettingsRoute,
  getSitesSiteIdDatabaseComputeSettingsRoute,
  deleteSitesSiteIdDatabaseComputeSettingsRoute,
  getSitesSiteIdDatabaseMigrationsRoute,
  getSitesSiteIdDatabaseMigrationsNameRoute,
  postSitesSiteIdDatabaseMigrationsDeployIdRoute,
  postSitesSiteIdDatabaseSnapshotRoute,
  getSitesSiteIdDatabaseSnapshotsRoute,
  deleteSitesSiteIdDatabaseSnapshotSnapshotIdRoute,
  postSitesSiteIdDatabaseSnapshotSnapshotIdRestoreRoute,
} from './routes'
import {
  getSitesRouteHandler,
  postSitesRouteHandler,
  getSitesSiteIdRouteHandler,
  patchSitesSiteIdRouteHandler,
  deleteSitesSiteIdRouteHandler,
  postSitesSiteIdSslRouteHandler,
  getSitesSiteIdSslRouteHandler,
  getSitesSiteIdSslCertificatesRouteHandler,
  getAccountsAccountIdEnvRouteHandler,
  postAccountsAccountIdEnvRouteHandler,
  getApiV1SitesSiteIdEnvRouteHandler,
  getAccountsAccountIdEnvKeyRouteHandler,
  putAccountsAccountIdEnvKeyRouteHandler,
  patchAccountsAccountIdEnvKeyRouteHandler,
  deleteAccountsAccountIdEnvKeyRouteHandler,
  deleteAccountsAccountIdEnvKeyValueIdRouteHandler,
  getSitesSiteIdFunctionsRouteHandler,
  getSitesSiteIdFormsRouteHandler,
  deleteSitesSiteIdFormsFormIdRouteHandler,
  getSitesSiteIdSubmissionsRouteHandler,
  getSitesSiteIdFilesRouteHandler,
  getSitesSiteIdAssetsRouteHandler,
  postSitesSiteIdAssetsRouteHandler,
  getSitesSiteIdAssetsAssetIdRouteHandler,
  putSitesSiteIdAssetsAssetIdRouteHandler,
  deleteSitesSiteIdAssetsAssetIdRouteHandler,
  getSitesSiteIdAssetsAssetIdPublicSignatureRouteHandler,
  getSitesSiteIdFilesFilePathRouteHandler,
  postPurgeRouteHandler,
  getSitesSiteIdSnippetsRouteHandler,
  postSitesSiteIdSnippetsRouteHandler,
  getSitesSiteIdSnippetsSnippetIdRouteHandler,
  putSitesSiteIdSnippetsSnippetIdRouteHandler,
  deleteSitesSiteIdSnippetsSnippetIdRouteHandler,
  getSitesSiteIdMetadataRouteHandler,
  putSitesSiteIdMetadataRouteHandler,
  getSitesSiteIdBuildHooksRouteHandler,
  postSitesSiteIdBuildHooksRouteHandler,
  getSitesSiteIdBuildHooksIdRouteHandler,
  putSitesSiteIdBuildHooksIdRouteHandler,
  deleteSitesSiteIdBuildHooksIdRouteHandler,
  getSitesSiteIdDeploysRouteHandler,
  postSitesSiteIdDeploysRouteHandler,
  getSitesSiteIdDeploysDeployIdRouteHandler,
  putSitesSiteIdDeploysDeployIdRouteHandler,
  deleteSitesSiteIdDeploysDeployIdRouteHandler,
  postDeploysDeployIdCancelRouteHandler,
  postSitesSiteIdDeploysDeployIdRestoreRouteHandler,
  getSitesSiteIdBuildsRouteHandler,
  postSitesSiteIdBuildsRouteHandler,
  getSitesSiteIdDeployedBranchesRouteHandler,
  putSitesSiteIdUnlinkRepoRouteHandler,
  putSitesSiteIdEnableRouteHandler,
  putSitesSiteIdDisableRouteHandler,
  getBuildsBuildIdRouteHandler,
  postBuildsBuildIdLogRouteHandler,
  postBuildsBuildIdStartRouteHandler,
  getAccountIdBuildsStatusRouteHandler,
  getSitesSiteIdDnsRouteHandler,
  putSitesSiteIdDnsRouteHandler,
  putSitesSiteIdRollbackRouteHandler,
  getDeploysDeployIdRouteHandler,
  deleteDeploysDeployIdRouteHandler,
  postDeploysDeployIdLockRouteHandler,
  postDeploysDeployIdUnlockRouteHandler,
  putDeploysDeployIdFilesPathRouteHandler,
  putDeploysDeployIdFunctionsNameRouteHandler,
  putDeploysDeployIdServerCodeShaRouteHandler,
  putDeploysDeployIdEdgeFunctionsCodeShaRouteHandler,
  getFormsFormIdSubmissionsRouteHandler,
  getHooksRouteHandler,
  postHooksRouteHandler,
  getHooksHookIdRouteHandler,
  putHooksHookIdRouteHandler,
  deleteHooksHookIdRouteHandler,
  postHooksHookIdEnableRouteHandler,
  getHooksTypesRouteHandler,
  postOauthTicketsRouteHandler,
  getOauthTicketsTicketIdRouteHandler,
  postOauthTicketsTicketIdExchangeRouteHandler,
  getDeployKeysRouteHandler,
  postDeployKeysRouteHandler,
  getDeployKeysKeyIdRouteHandler,
  deleteDeployKeysKeyIdRouteHandler,
  postAccountSlugSitesRouteHandler,
  getAccountSlugSitesRouteHandler,
  getAccountSlugMembersRouteHandler,
  postAccountSlugMembersRouteHandler,
  getAccountSlugMembersMemberIdRouteHandler,
  putAccountSlugMembersMemberIdRouteHandler,
  deleteAccountSlugMembersMemberIdRouteHandler,
  getBillingPaymentMethodsRouteHandler,
  getAccountsTypesRouteHandler,
  getAccountsRouteHandler,
  postAccountsRouteHandler,
  getAccountsAccountIdRouteHandler,
  putAccountsAccountIdRouteHandler,
  deleteAccountsAccountIdRouteHandler,
  getAccountsAccountIdAuditRouteHandler,
  getAgentRunnersRouteHandler,
  postAgentRunnersRouteHandler,
  postSitesSiteIdAgentRunnersRouteHandler,
  getAgentRunnersAgentRunnerIdRouteHandler,
  patchAgentRunnersAgentRunnerIdRouteHandler,
  deleteAgentRunnersAgentRunnerIdRouteHandler,
  postAgentRunnersAgentRunnerIdStopRouteHandler,
  getAgentRunnersAgentRunnerIdDiffRouteHandler,
  postAgentRunnersAgentRunnerIdArchiveRouteHandler,
  getAgentRunnersAgentRunnerIdSessionsRouteHandler,
  postAgentRunnersAgentRunnerIdSessionsRouteHandler,
  getAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdRouteHandler,
  patchAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdRouteHandler,
  deleteAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdRouteHandler,
  postAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdStopRouteHandler,
  postAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdAnswersRouteHandler,
  getSubmissionsSubmissionIdRouteHandler,
  deleteSubmissionsSubmissionIdRouteHandler,
  getSitesSiteIdServiceInstancesRouteHandler,
  postSitesSiteIdServicesAddonInstancesRouteHandler,
  getSitesSiteIdServicesAddonInstancesInstanceIdRouteHandler,
  putSitesSiteIdServicesAddonInstancesInstanceIdRouteHandler,
  deleteSitesSiteIdServicesAddonInstancesInstanceIdRouteHandler,
  getSitesSiteIdIdentityIdentityIdUsersUserIdRouteHandler,
  postSitesSiteIdIdentityIdentityIdUsersLookupRouteHandler,
  getServicesIndexRouteHandler,
  getServicesAddonNameRouteHandler,
  getServicesAddonNameManifestRouteHandler,
  getUserRouteHandler,
  postSitesSiteIdTrafficSplitsRouteHandler,
  getSitesSiteIdTrafficSplitsRouteHandler,
  putSitesSiteIdTrafficSplitsSplitTestIdRouteHandler,
  getSitesSiteIdTrafficSplitsSplitTestIdRouteHandler,
  postSitesSiteIdTrafficSplitsSplitTestIdPublishRouteHandler,
  postSitesSiteIdTrafficSplitsSplitTestIdUnpublishRouteHandler,
  postDnsZonesRouteHandler,
  getDnsZonesRouteHandler,
  getDnsZonesZoneIdRouteHandler,
  deleteDnsZonesZoneIdRouteHandler,
  putDnsZonesZoneIdTransferRouteHandler,
  getDnsZonesZoneIdDnsRecordsRouteHandler,
  postDnsZonesZoneIdDnsRecordsRouteHandler,
  getDnsZonesZoneIdDnsRecordsDnsRecordIdRouteHandler,
  deleteDnsZonesZoneIdDnsRecordsDnsRecordIdRouteHandler,
  getSitesSiteIdDevServersRouteHandler,
  postSitesSiteIdDevServersRouteHandler,
  deleteSitesSiteIdDevServersRouteHandler,
  getSitesSiteIdDevServersDevServerIdRouteHandler,
  postSitesSiteIdDevServersDevServerIdStateRouteHandler,
  getSitesSiteIdDevServerHooksRouteHandler,
  postSitesSiteIdDevServerHooksRouteHandler,
  getSitesSiteIdDevServerHooksIdRouteHandler,
  putSitesSiteIdDevServerHooksIdRouteHandler,
  deleteSitesSiteIdDevServerHooksIdRouteHandler,
  getAiGatewayProvidersRouteHandler,
  getSitesSiteIdAiGatewayTokenRouteHandler,
  getAccountsAccountIdAiGatewayTokenRouteHandler,
  postSitesSiteIdDatabaseRouteHandler,
  getSitesSiteIdDatabaseRouteHandler,
  deleteSitesSiteIdDatabaseRouteHandler,
  postSitesSiteIdDatabaseBranchRouteHandler,
  getSitesSiteIdDatabaseBranchesRouteHandler,
  getSitesSiteIdDatabaseBranchBranchIdRouteHandler,
  deleteSitesSiteIdDatabaseBranchBranchIdRouteHandler,
  postSitesSiteIdDatabaseBranchBranchIdResetRouteHandler,
  putSitesSiteIdDatabaseBranchBranchIdComputeSettingsRouteHandler,
  putSitesSiteIdDatabaseComputeSettingsRouteHandler,
  getSitesSiteIdDatabaseComputeSettingsRouteHandler,
  deleteSitesSiteIdDatabaseComputeSettingsRouteHandler,
  getSitesSiteIdDatabaseMigrationsRouteHandler,
  getSitesSiteIdDatabaseMigrationsNameRouteHandler,
  postSitesSiteIdDatabaseMigrationsDeployIdRouteHandler,
  postSitesSiteIdDatabaseSnapshotRouteHandler,
  getSitesSiteIdDatabaseSnapshotsRouteHandler,
  deleteSitesSiteIdDatabaseSnapshotSnapshotIdRouteHandler,
  postSitesSiteIdDatabaseSnapshotSnapshotIdRestoreRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getSitesRoute, getSitesRouteHandler)
  .openapi(postSitesRoute, postSitesRouteHandler)
  .openapi(getSitesSiteIdRoute, getSitesSiteIdRouteHandler)
  .openapi(patchSitesSiteIdRoute, patchSitesSiteIdRouteHandler)
  .openapi(deleteSitesSiteIdRoute, deleteSitesSiteIdRouteHandler)
  .openapi(postSitesSiteIdSslRoute, postSitesSiteIdSslRouteHandler)
  .openapi(getSitesSiteIdSslRoute, getSitesSiteIdSslRouteHandler)
  .openapi(getSitesSiteIdSslCertificatesRoute, getSitesSiteIdSslCertificatesRouteHandler)
  .openapi(getAccountsAccountIdEnvRoute, getAccountsAccountIdEnvRouteHandler)
  .openapi(postAccountsAccountIdEnvRoute, postAccountsAccountIdEnvRouteHandler)
  .openapi(getApiV1SitesSiteIdEnvRoute, getApiV1SitesSiteIdEnvRouteHandler)
  .openapi(getAccountsAccountIdEnvKeyRoute, getAccountsAccountIdEnvKeyRouteHandler)
  .openapi(putAccountsAccountIdEnvKeyRoute, putAccountsAccountIdEnvKeyRouteHandler)
  .openapi(patchAccountsAccountIdEnvKeyRoute, patchAccountsAccountIdEnvKeyRouteHandler)
  .openapi(deleteAccountsAccountIdEnvKeyRoute, deleteAccountsAccountIdEnvKeyRouteHandler)
  .openapi(
    deleteAccountsAccountIdEnvKeyValueIdRoute,
    deleteAccountsAccountIdEnvKeyValueIdRouteHandler,
  )
  .openapi(getSitesSiteIdFunctionsRoute, getSitesSiteIdFunctionsRouteHandler)
  .openapi(getSitesSiteIdFormsRoute, getSitesSiteIdFormsRouteHandler)
  .openapi(deleteSitesSiteIdFormsFormIdRoute, deleteSitesSiteIdFormsFormIdRouteHandler)
  .openapi(getSitesSiteIdSubmissionsRoute, getSitesSiteIdSubmissionsRouteHandler)
  .openapi(getSitesSiteIdFilesRoute, getSitesSiteIdFilesRouteHandler)
  .openapi(getSitesSiteIdAssetsRoute, getSitesSiteIdAssetsRouteHandler)
  .openapi(postSitesSiteIdAssetsRoute, postSitesSiteIdAssetsRouteHandler)
  .openapi(getSitesSiteIdAssetsAssetIdRoute, getSitesSiteIdAssetsAssetIdRouteHandler)
  .openapi(putSitesSiteIdAssetsAssetIdRoute, putSitesSiteIdAssetsAssetIdRouteHandler)
  .openapi(deleteSitesSiteIdAssetsAssetIdRoute, deleteSitesSiteIdAssetsAssetIdRouteHandler)
  .openapi(
    getSitesSiteIdAssetsAssetIdPublicSignatureRoute,
    getSitesSiteIdAssetsAssetIdPublicSignatureRouteHandler,
  )
  .openapi(getSitesSiteIdFilesFilePathRoute, getSitesSiteIdFilesFilePathRouteHandler)
  .openapi(postPurgeRoute, postPurgeRouteHandler)
  .openapi(getSitesSiteIdSnippetsRoute, getSitesSiteIdSnippetsRouteHandler)
  .openapi(postSitesSiteIdSnippetsRoute, postSitesSiteIdSnippetsRouteHandler)
  .openapi(getSitesSiteIdSnippetsSnippetIdRoute, getSitesSiteIdSnippetsSnippetIdRouteHandler)
  .openapi(putSitesSiteIdSnippetsSnippetIdRoute, putSitesSiteIdSnippetsSnippetIdRouteHandler)
  .openapi(deleteSitesSiteIdSnippetsSnippetIdRoute, deleteSitesSiteIdSnippetsSnippetIdRouteHandler)
  .openapi(getSitesSiteIdMetadataRoute, getSitesSiteIdMetadataRouteHandler)
  .openapi(putSitesSiteIdMetadataRoute, putSitesSiteIdMetadataRouteHandler)
  .openapi(getSitesSiteIdBuildHooksRoute, getSitesSiteIdBuildHooksRouteHandler)
  .openapi(postSitesSiteIdBuildHooksRoute, postSitesSiteIdBuildHooksRouteHandler)
  .openapi(getSitesSiteIdBuildHooksIdRoute, getSitesSiteIdBuildHooksIdRouteHandler)
  .openapi(putSitesSiteIdBuildHooksIdRoute, putSitesSiteIdBuildHooksIdRouteHandler)
  .openapi(deleteSitesSiteIdBuildHooksIdRoute, deleteSitesSiteIdBuildHooksIdRouteHandler)
  .openapi(getSitesSiteIdDeploysRoute, getSitesSiteIdDeploysRouteHandler)
  .openapi(postSitesSiteIdDeploysRoute, postSitesSiteIdDeploysRouteHandler)
  .openapi(getSitesSiteIdDeploysDeployIdRoute, getSitesSiteIdDeploysDeployIdRouteHandler)
  .openapi(putSitesSiteIdDeploysDeployIdRoute, putSitesSiteIdDeploysDeployIdRouteHandler)
  .openapi(deleteSitesSiteIdDeploysDeployIdRoute, deleteSitesSiteIdDeploysDeployIdRouteHandler)
  .openapi(postDeploysDeployIdCancelRoute, postDeploysDeployIdCancelRouteHandler)
  .openapi(
    postSitesSiteIdDeploysDeployIdRestoreRoute,
    postSitesSiteIdDeploysDeployIdRestoreRouteHandler,
  )
  .openapi(getSitesSiteIdBuildsRoute, getSitesSiteIdBuildsRouteHandler)
  .openapi(postSitesSiteIdBuildsRoute, postSitesSiteIdBuildsRouteHandler)
  .openapi(getSitesSiteIdDeployedBranchesRoute, getSitesSiteIdDeployedBranchesRouteHandler)
  .openapi(putSitesSiteIdUnlinkRepoRoute, putSitesSiteIdUnlinkRepoRouteHandler)
  .openapi(putSitesSiteIdEnableRoute, putSitesSiteIdEnableRouteHandler)
  .openapi(putSitesSiteIdDisableRoute, putSitesSiteIdDisableRouteHandler)
  .openapi(getBuildsBuildIdRoute, getBuildsBuildIdRouteHandler)
  .openapi(postBuildsBuildIdLogRoute, postBuildsBuildIdLogRouteHandler)
  .openapi(postBuildsBuildIdStartRoute, postBuildsBuildIdStartRouteHandler)
  .openapi(getAccountIdBuildsStatusRoute, getAccountIdBuildsStatusRouteHandler)
  .openapi(getSitesSiteIdDnsRoute, getSitesSiteIdDnsRouteHandler)
  .openapi(putSitesSiteIdDnsRoute, putSitesSiteIdDnsRouteHandler)
  .openapi(putSitesSiteIdRollbackRoute, putSitesSiteIdRollbackRouteHandler)
  .openapi(getDeploysDeployIdRoute, getDeploysDeployIdRouteHandler)
  .openapi(deleteDeploysDeployIdRoute, deleteDeploysDeployIdRouteHandler)
  .openapi(postDeploysDeployIdLockRoute, postDeploysDeployIdLockRouteHandler)
  .openapi(postDeploysDeployIdUnlockRoute, postDeploysDeployIdUnlockRouteHandler)
  .openapi(putDeploysDeployIdFilesPathRoute, putDeploysDeployIdFilesPathRouteHandler)
  .openapi(putDeploysDeployIdFunctionsNameRoute, putDeploysDeployIdFunctionsNameRouteHandler)
  .openapi(putDeploysDeployIdServerCodeShaRoute, putDeploysDeployIdServerCodeShaRouteHandler)
  .openapi(
    putDeploysDeployIdEdgeFunctionsCodeShaRoute,
    putDeploysDeployIdEdgeFunctionsCodeShaRouteHandler,
  )
  .openapi(getFormsFormIdSubmissionsRoute, getFormsFormIdSubmissionsRouteHandler)
  .openapi(getHooksRoute, getHooksRouteHandler)
  .openapi(postHooksRoute, postHooksRouteHandler)
  .openapi(getHooksHookIdRoute, getHooksHookIdRouteHandler)
  .openapi(putHooksHookIdRoute, putHooksHookIdRouteHandler)
  .openapi(deleteHooksHookIdRoute, deleteHooksHookIdRouteHandler)
  .openapi(postHooksHookIdEnableRoute, postHooksHookIdEnableRouteHandler)
  .openapi(getHooksTypesRoute, getHooksTypesRouteHandler)
  .openapi(postOauthTicketsRoute, postOauthTicketsRouteHandler)
  .openapi(getOauthTicketsTicketIdRoute, getOauthTicketsTicketIdRouteHandler)
  .openapi(postOauthTicketsTicketIdExchangeRoute, postOauthTicketsTicketIdExchangeRouteHandler)
  .openapi(getDeployKeysRoute, getDeployKeysRouteHandler)
  .openapi(postDeployKeysRoute, postDeployKeysRouteHandler)
  .openapi(getDeployKeysKeyIdRoute, getDeployKeysKeyIdRouteHandler)
  .openapi(deleteDeployKeysKeyIdRoute, deleteDeployKeysKeyIdRouteHandler)
  .openapi(postAccountSlugSitesRoute, postAccountSlugSitesRouteHandler)
  .openapi(getAccountSlugSitesRoute, getAccountSlugSitesRouteHandler)
  .openapi(getAccountSlugMembersRoute, getAccountSlugMembersRouteHandler)
  .openapi(postAccountSlugMembersRoute, postAccountSlugMembersRouteHandler)
  .openapi(getAccountSlugMembersMemberIdRoute, getAccountSlugMembersMemberIdRouteHandler)
  .openapi(putAccountSlugMembersMemberIdRoute, putAccountSlugMembersMemberIdRouteHandler)
  .openapi(deleteAccountSlugMembersMemberIdRoute, deleteAccountSlugMembersMemberIdRouteHandler)
  .openapi(getBillingPaymentMethodsRoute, getBillingPaymentMethodsRouteHandler)
  .openapi(getAccountsTypesRoute, getAccountsTypesRouteHandler)
  .openapi(getAccountsRoute, getAccountsRouteHandler)
  .openapi(postAccountsRoute, postAccountsRouteHandler)
  .openapi(getAccountsAccountIdRoute, getAccountsAccountIdRouteHandler)
  .openapi(putAccountsAccountIdRoute, putAccountsAccountIdRouteHandler)
  .openapi(deleteAccountsAccountIdRoute, deleteAccountsAccountIdRouteHandler)
  .openapi(getAccountsAccountIdAuditRoute, getAccountsAccountIdAuditRouteHandler)
  .openapi(getAgentRunnersRoute, getAgentRunnersRouteHandler)
  .openapi(postAgentRunnersRoute, postAgentRunnersRouteHandler)
  .openapi(postSitesSiteIdAgentRunnersRoute, postSitesSiteIdAgentRunnersRouteHandler)
  .openapi(getAgentRunnersAgentRunnerIdRoute, getAgentRunnersAgentRunnerIdRouteHandler)
  .openapi(patchAgentRunnersAgentRunnerIdRoute, patchAgentRunnersAgentRunnerIdRouteHandler)
  .openapi(deleteAgentRunnersAgentRunnerIdRoute, deleteAgentRunnersAgentRunnerIdRouteHandler)
  .openapi(postAgentRunnersAgentRunnerIdStopRoute, postAgentRunnersAgentRunnerIdStopRouteHandler)
  .openapi(getAgentRunnersAgentRunnerIdDiffRoute, getAgentRunnersAgentRunnerIdDiffRouteHandler)
  .openapi(
    postAgentRunnersAgentRunnerIdArchiveRoute,
    postAgentRunnersAgentRunnerIdArchiveRouteHandler,
  )
  .openapi(
    getAgentRunnersAgentRunnerIdSessionsRoute,
    getAgentRunnersAgentRunnerIdSessionsRouteHandler,
  )
  .openapi(
    postAgentRunnersAgentRunnerIdSessionsRoute,
    postAgentRunnersAgentRunnerIdSessionsRouteHandler,
  )
  .openapi(
    getAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdRoute,
    getAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdRouteHandler,
  )
  .openapi(
    patchAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdRoute,
    patchAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdRouteHandler,
  )
  .openapi(
    deleteAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdRoute,
    deleteAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdRouteHandler,
  )
  .openapi(
    postAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdStopRoute,
    postAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdStopRouteHandler,
  )
  .openapi(
    postAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdAnswersRoute,
    postAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdAnswersRouteHandler,
  )
  .openapi(getSubmissionsSubmissionIdRoute, getSubmissionsSubmissionIdRouteHandler)
  .openapi(deleteSubmissionsSubmissionIdRoute, deleteSubmissionsSubmissionIdRouteHandler)
  .openapi(getSitesSiteIdServiceInstancesRoute, getSitesSiteIdServiceInstancesRouteHandler)
  .openapi(
    postSitesSiteIdServicesAddonInstancesRoute,
    postSitesSiteIdServicesAddonInstancesRouteHandler,
  )
  .openapi(
    getSitesSiteIdServicesAddonInstancesInstanceIdRoute,
    getSitesSiteIdServicesAddonInstancesInstanceIdRouteHandler,
  )
  .openapi(
    putSitesSiteIdServicesAddonInstancesInstanceIdRoute,
    putSitesSiteIdServicesAddonInstancesInstanceIdRouteHandler,
  )
  .openapi(
    deleteSitesSiteIdServicesAddonInstancesInstanceIdRoute,
    deleteSitesSiteIdServicesAddonInstancesInstanceIdRouteHandler,
  )
  .openapi(
    getSitesSiteIdIdentityIdentityIdUsersUserIdRoute,
    getSitesSiteIdIdentityIdentityIdUsersUserIdRouteHandler,
  )
  .openapi(
    postSitesSiteIdIdentityIdentityIdUsersLookupRoute,
    postSitesSiteIdIdentityIdentityIdUsersLookupRouteHandler,
  )
  .openapi(getServicesIndexRoute, getServicesIndexRouteHandler)
  .openapi(getServicesAddonNameRoute, getServicesAddonNameRouteHandler)
  .openapi(getServicesAddonNameManifestRoute, getServicesAddonNameManifestRouteHandler)
  .openapi(getUserRoute, getUserRouteHandler)
  .openapi(postSitesSiteIdTrafficSplitsRoute, postSitesSiteIdTrafficSplitsRouteHandler)
  .openapi(getSitesSiteIdTrafficSplitsRoute, getSitesSiteIdTrafficSplitsRouteHandler)
  .openapi(
    putSitesSiteIdTrafficSplitsSplitTestIdRoute,
    putSitesSiteIdTrafficSplitsSplitTestIdRouteHandler,
  )
  .openapi(
    getSitesSiteIdTrafficSplitsSplitTestIdRoute,
    getSitesSiteIdTrafficSplitsSplitTestIdRouteHandler,
  )
  .openapi(
    postSitesSiteIdTrafficSplitsSplitTestIdPublishRoute,
    postSitesSiteIdTrafficSplitsSplitTestIdPublishRouteHandler,
  )
  .openapi(
    postSitesSiteIdTrafficSplitsSplitTestIdUnpublishRoute,
    postSitesSiteIdTrafficSplitsSplitTestIdUnpublishRouteHandler,
  )
  .openapi(postDnsZonesRoute, postDnsZonesRouteHandler)
  .openapi(getDnsZonesRoute, getDnsZonesRouteHandler)
  .openapi(getDnsZonesZoneIdRoute, getDnsZonesZoneIdRouteHandler)
  .openapi(deleteDnsZonesZoneIdRoute, deleteDnsZonesZoneIdRouteHandler)
  .openapi(putDnsZonesZoneIdTransferRoute, putDnsZonesZoneIdTransferRouteHandler)
  .openapi(getDnsZonesZoneIdDnsRecordsRoute, getDnsZonesZoneIdDnsRecordsRouteHandler)
  .openapi(postDnsZonesZoneIdDnsRecordsRoute, postDnsZonesZoneIdDnsRecordsRouteHandler)
  .openapi(
    getDnsZonesZoneIdDnsRecordsDnsRecordIdRoute,
    getDnsZonesZoneIdDnsRecordsDnsRecordIdRouteHandler,
  )
  .openapi(
    deleteDnsZonesZoneIdDnsRecordsDnsRecordIdRoute,
    deleteDnsZonesZoneIdDnsRecordsDnsRecordIdRouteHandler,
  )
  .openapi(getSitesSiteIdDevServersRoute, getSitesSiteIdDevServersRouteHandler)
  .openapi(postSitesSiteIdDevServersRoute, postSitesSiteIdDevServersRouteHandler)
  .openapi(deleteSitesSiteIdDevServersRoute, deleteSitesSiteIdDevServersRouteHandler)
  .openapi(
    getSitesSiteIdDevServersDevServerIdRoute,
    getSitesSiteIdDevServersDevServerIdRouteHandler,
  )
  .openapi(
    postSitesSiteIdDevServersDevServerIdStateRoute,
    postSitesSiteIdDevServersDevServerIdStateRouteHandler,
  )
  .openapi(getSitesSiteIdDevServerHooksRoute, getSitesSiteIdDevServerHooksRouteHandler)
  .openapi(postSitesSiteIdDevServerHooksRoute, postSitesSiteIdDevServerHooksRouteHandler)
  .openapi(getSitesSiteIdDevServerHooksIdRoute, getSitesSiteIdDevServerHooksIdRouteHandler)
  .openapi(putSitesSiteIdDevServerHooksIdRoute, putSitesSiteIdDevServerHooksIdRouteHandler)
  .openapi(deleteSitesSiteIdDevServerHooksIdRoute, deleteSitesSiteIdDevServerHooksIdRouteHandler)
  .openapi(getAiGatewayProvidersRoute, getAiGatewayProvidersRouteHandler)
  .openapi(getSitesSiteIdAiGatewayTokenRoute, getSitesSiteIdAiGatewayTokenRouteHandler)
  .openapi(getAccountsAccountIdAiGatewayTokenRoute, getAccountsAccountIdAiGatewayTokenRouteHandler)
  .openapi(postSitesSiteIdDatabaseRoute, postSitesSiteIdDatabaseRouteHandler)
  .openapi(getSitesSiteIdDatabaseRoute, getSitesSiteIdDatabaseRouteHandler)
  .openapi(deleteSitesSiteIdDatabaseRoute, deleteSitesSiteIdDatabaseRouteHandler)
  .openapi(postSitesSiteIdDatabaseBranchRoute, postSitesSiteIdDatabaseBranchRouteHandler)
  .openapi(getSitesSiteIdDatabaseBranchesRoute, getSitesSiteIdDatabaseBranchesRouteHandler)
  .openapi(
    getSitesSiteIdDatabaseBranchBranchIdRoute,
    getSitesSiteIdDatabaseBranchBranchIdRouteHandler,
  )
  .openapi(
    deleteSitesSiteIdDatabaseBranchBranchIdRoute,
    deleteSitesSiteIdDatabaseBranchBranchIdRouteHandler,
  )
  .openapi(
    postSitesSiteIdDatabaseBranchBranchIdResetRoute,
    postSitesSiteIdDatabaseBranchBranchIdResetRouteHandler,
  )
  .openapi(
    putSitesSiteIdDatabaseBranchBranchIdComputeSettingsRoute,
    putSitesSiteIdDatabaseBranchBranchIdComputeSettingsRouteHandler,
  )
  .openapi(
    putSitesSiteIdDatabaseComputeSettingsRoute,
    putSitesSiteIdDatabaseComputeSettingsRouteHandler,
  )
  .openapi(
    getSitesSiteIdDatabaseComputeSettingsRoute,
    getSitesSiteIdDatabaseComputeSettingsRouteHandler,
  )
  .openapi(
    deleteSitesSiteIdDatabaseComputeSettingsRoute,
    deleteSitesSiteIdDatabaseComputeSettingsRouteHandler,
  )
  .openapi(getSitesSiteIdDatabaseMigrationsRoute, getSitesSiteIdDatabaseMigrationsRouteHandler)
  .openapi(
    getSitesSiteIdDatabaseMigrationsNameRoute,
    getSitesSiteIdDatabaseMigrationsNameRouteHandler,
  )
  .openapi(
    postSitesSiteIdDatabaseMigrationsDeployIdRoute,
    postSitesSiteIdDatabaseMigrationsDeployIdRouteHandler,
  )
  .openapi(postSitesSiteIdDatabaseSnapshotRoute, postSitesSiteIdDatabaseSnapshotRouteHandler)
  .openapi(getSitesSiteIdDatabaseSnapshotsRoute, getSitesSiteIdDatabaseSnapshotsRouteHandler)
  .openapi(
    deleteSitesSiteIdDatabaseSnapshotSnapshotIdRoute,
    deleteSitesSiteIdDatabaseSnapshotSnapshotIdRouteHandler,
  )
  .openapi(
    postSitesSiteIdDatabaseSnapshotSnapshotIdRestoreRoute,
    postSitesSiteIdDatabaseSnapshotSnapshotIdRestoreRouteHandler,
  )

export default app
