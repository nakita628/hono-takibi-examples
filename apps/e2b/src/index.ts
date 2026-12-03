import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getHealthRoute,
  getTeamsTeamIDMetricsRoute,
  getTeamsTeamIDMetricsMaxRoute,
  getUnstableTeamsTeamIDStatusRoute,
  getUnstableTeamsTeamIDLimitsRoute,
  getSandboxesRoute,
  postSandboxesRoute,
  postV2SandboxesRoute,
  getV2SandboxesRoute,
  getSandboxesMetricsRoute,
  getSandboxesSandboxIDLogsRoute,
  getV2SandboxesSandboxIDLogsRoute,
  getSandboxesSandboxIDRoute,
  deleteSandboxesSandboxIDRoute,
  getSandboxesSandboxIDMetricsRoute,
  getUnstableSandboxesSandboxIDRecordRoute,
  postSandboxesSandboxIDPauseRoute,
  postSandboxesSandboxIDResumeRoute,
  postSandboxesSandboxIDForkRoute,
  postSandboxesSandboxIDConnectRoute,
  postV2SandboxesSandboxIDConnectRoute,
  postSandboxesSandboxIDTimeoutRoute,
  putSandboxesSandboxIDPausedRetentionRoute,
  putSandboxesSandboxIDNetworkRoute,
  postSandboxesSandboxIDRefreshesRoute,
  postSandboxesSandboxIDSnapshotsRoute,
  getSnapshotsRoute,
  postV3TemplatesRoute,
  getV2TemplatesRoute,
  getTemplatesTemplateIDFilesHashRoute,
  getTemplatesRoute,
  getDefaultTemplatesRoute,
  getUnstableTemplatesSearchRoute,
  getUnstableBuildsRoute,
  getUnstableBuildsStatusesRoute,
  getUnstableBuildsBuildIDRoute,
  getTemplatesTemplateIDRoute,
  deleteTemplatesTemplateIDRoute,
  patchTemplatesTemplateIDRoute,
  getTemplatesTemplateIDBuildsRoute,
  postV2TemplatesTemplateIDBuildsBuildIDRoute,
  getV2TemplatesTemplateIDRoute,
  patchV2TemplatesTemplateIDRoute,
  getTemplatesTemplateIDBuildsBuildIDStatusRoute,
  getTemplatesTemplateIDBuildsBuildIDLogsRoute,
  postTemplatesTagsRoute,
  deleteTemplatesTagsRoute,
  getTemplatesTemplateIDTagsRoute,
  getTemplatesTemplateIDTagsGroupsRoute,
  getTemplatesTemplateIDTagsCountRoute,
  getTemplatesTemplateIDTagsExistsRoute,
  getTemplatesTemplateIDTagsTagAssignmentsRoute,
  getTemplatesAliasesAliasRoute,
  getNodesRoute,
  getNodesNodeIDRoute,
  postNodesNodeIDRoute,
  getNodesNodeIDSandboxesRoute,
  postAdminTeamsTeamIDSandboxesKillRoute,
  getAdminSandboxesRunningCountsRoute,
  getAdminSandboxesSandboxIDRoute,
  getUnstableAdminSandboxesSandboxIDOverviewRoute,
  getUnstableAdminSandboxesSandboxIDBuildsRoute,
  postUnstableAdminSandboxesSandboxIDBuildsRestoreRoute,
  postAdminTeamsTeamIDBuildsCancelRoute,
  getAdminTeamsTeamIDApiKeysRoute,
  postAdminTeamsTeamIDApiKeysRoute,
  deleteAdminTeamsTeamIDApiKeysApiKeyIDRoute,
  getUnstableManagementTelemetryNamesRoute,
  deleteUnstableManagementClustersClusterIDRoute,
  deleteUnstableManagementClustersClusterIDRegistrationRoute,
  getUnstableManagementClustersClusterIDProjectsRoute,
  putUnstableManagementClustersClusterIDDeletionRoute,
  getUnstableManagementClustersClusterIDDestroyReadinessRoute,
  putUnstableManagementProjectsProjectIDRoute,
  deleteUnstableManagementProjectsProjectIDRoute,
  putUnstableManagementProjectsProjectIDMembersUserIDRoute,
  putUnstableManagementProjectsProjectIDLimitsRoute,
  putUnstableManagementProjectsProjectIDSettingsRoute,
  putUnstableManagementProjectsProjectIDBlockRoute,
  putUnstableManagementProjectsProjectIDBanRoute,
  postUnstableAdminTeamsQueryRoute,
  postUnstableAdminTeamsBansRoute,
  getUnstableAdminTeamsTeamIDRoute,
  putUnstableAdminTeamsTeamIDSchedulingLabelsRoute,
  putUnstableAdminTeamsTeamIDBanRoute,
  deleteUnstableAdminTeamsTeamIDBanRoute,
  getUnstableAdminClustersTeamCountsRoute,
  getUnstableAdminClustersClusterIDTeamsRoute,
  getUnstableAdminTemplatesAliasesRoute,
  postUnstableAdminTemplatesAliasesRoute,
  postUnstableAdminTemplatesAliasesResolveRoute,
  deleteUnstableAdminTemplatesAliasesAliasIDRoute,
  postUnstableAdminTemplatesDefaultsRoute,
  patchUnstableAdminTemplatesDefaultsTemplateIDRoute,
  deleteUnstableAdminTemplatesDefaultsTemplateIDRoute,
  getUnstableAdminTemplatesLookupRoute,
  getApiKeysRoute,
  postApiKeysRoute,
  patchApiKeysApiKeyIDRoute,
  deleteApiKeysApiKeyIDRoute,
  getVolumesRoute,
  postVolumesRoute,
  getVolumesVolumeIDRoute,
  deleteVolumesVolumeIDRoute,
  getSecretsRoute,
  postSecretsRoute,
  getSecretsSecretIDRoute,
  postSecretsSecretIDRoute,
  deleteSecretsSecretIDRoute,
  getClustersClusterIDRigsRoute,
  putClustersClusterIDRigsRigIDCapacityRoute,
  deleteClustersClusterIDRigsInstancesInstanceIDRoute,
  getClustersClusterIDRigsRigIDInstancesRoute,
  getClustersClusterIDRigsRigIDErrorsRoute,
  getEventsSandboxesSandboxIDRoute,
  getEventsSandboxesRoute,
  postEventsWebhooksRoute,
  getEventsWebhooksRoute,
  getEventsWebhooksWebhookIDRoute,
  patchEventsWebhooksWebhookIDRoute,
  deleteEventsWebhooksWebhookIDRoute,
  getEventsWebhooksWebhookIDDeliveriesRoute,
  getEventsWebhooksWebhookIDStatsRoute,
} from './routes'
import {
  getHealthRouteHandler,
  getTeamsTeamIDMetricsRouteHandler,
  getTeamsTeamIDMetricsMaxRouteHandler,
  getUnstableTeamsTeamIDStatusRouteHandler,
  getUnstableTeamsTeamIDLimitsRouteHandler,
  getSandboxesRouteHandler,
  postSandboxesRouteHandler,
  postV2SandboxesRouteHandler,
  getV2SandboxesRouteHandler,
  getSandboxesMetricsRouteHandler,
  getSandboxesSandboxIDLogsRouteHandler,
  getV2SandboxesSandboxIDLogsRouteHandler,
  getSandboxesSandboxIDRouteHandler,
  deleteSandboxesSandboxIDRouteHandler,
  getSandboxesSandboxIDMetricsRouteHandler,
  getUnstableSandboxesSandboxIDRecordRouteHandler,
  postSandboxesSandboxIDPauseRouteHandler,
  postSandboxesSandboxIDResumeRouteHandler,
  postSandboxesSandboxIDForkRouteHandler,
  postSandboxesSandboxIDConnectRouteHandler,
  postV2SandboxesSandboxIDConnectRouteHandler,
  postSandboxesSandboxIDTimeoutRouteHandler,
  putSandboxesSandboxIDPausedRetentionRouteHandler,
  putSandboxesSandboxIDNetworkRouteHandler,
  postSandboxesSandboxIDRefreshesRouteHandler,
  postSandboxesSandboxIDSnapshotsRouteHandler,
  getSnapshotsRouteHandler,
  postV3TemplatesRouteHandler,
  getV2TemplatesRouteHandler,
  getTemplatesTemplateIDFilesHashRouteHandler,
  getTemplatesRouteHandler,
  getDefaultTemplatesRouteHandler,
  getUnstableTemplatesSearchRouteHandler,
  getUnstableBuildsRouteHandler,
  getUnstableBuildsStatusesRouteHandler,
  getUnstableBuildsBuildIDRouteHandler,
  getTemplatesTemplateIDRouteHandler,
  deleteTemplatesTemplateIDRouteHandler,
  patchTemplatesTemplateIDRouteHandler,
  getTemplatesTemplateIDBuildsRouteHandler,
  postV2TemplatesTemplateIDBuildsBuildIDRouteHandler,
  getV2TemplatesTemplateIDRouteHandler,
  patchV2TemplatesTemplateIDRouteHandler,
  getTemplatesTemplateIDBuildsBuildIDStatusRouteHandler,
  getTemplatesTemplateIDBuildsBuildIDLogsRouteHandler,
  postTemplatesTagsRouteHandler,
  deleteTemplatesTagsRouteHandler,
  getTemplatesTemplateIDTagsRouteHandler,
  getTemplatesTemplateIDTagsGroupsRouteHandler,
  getTemplatesTemplateIDTagsCountRouteHandler,
  getTemplatesTemplateIDTagsExistsRouteHandler,
  getTemplatesTemplateIDTagsTagAssignmentsRouteHandler,
  getTemplatesAliasesAliasRouteHandler,
  getNodesRouteHandler,
  getNodesNodeIDRouteHandler,
  postNodesNodeIDRouteHandler,
  getNodesNodeIDSandboxesRouteHandler,
  postAdminTeamsTeamIDSandboxesKillRouteHandler,
  getAdminSandboxesRunningCountsRouteHandler,
  getAdminSandboxesSandboxIDRouteHandler,
  getUnstableAdminSandboxesSandboxIDOverviewRouteHandler,
  getUnstableAdminSandboxesSandboxIDBuildsRouteHandler,
  postUnstableAdminSandboxesSandboxIDBuildsRestoreRouteHandler,
  postAdminTeamsTeamIDBuildsCancelRouteHandler,
  getAdminTeamsTeamIDApiKeysRouteHandler,
  postAdminTeamsTeamIDApiKeysRouteHandler,
  deleteAdminTeamsTeamIDApiKeysApiKeyIDRouteHandler,
  getUnstableManagementTelemetryNamesRouteHandler,
  deleteUnstableManagementClustersClusterIDRouteHandler,
  deleteUnstableManagementClustersClusterIDRegistrationRouteHandler,
  getUnstableManagementClustersClusterIDProjectsRouteHandler,
  putUnstableManagementClustersClusterIDDeletionRouteHandler,
  getUnstableManagementClustersClusterIDDestroyReadinessRouteHandler,
  putUnstableManagementProjectsProjectIDRouteHandler,
  deleteUnstableManagementProjectsProjectIDRouteHandler,
  putUnstableManagementProjectsProjectIDMembersUserIDRouteHandler,
  putUnstableManagementProjectsProjectIDLimitsRouteHandler,
  putUnstableManagementProjectsProjectIDSettingsRouteHandler,
  putUnstableManagementProjectsProjectIDBlockRouteHandler,
  putUnstableManagementProjectsProjectIDBanRouteHandler,
  postUnstableAdminTeamsQueryRouteHandler,
  postUnstableAdminTeamsBansRouteHandler,
  getUnstableAdminTeamsTeamIDRouteHandler,
  putUnstableAdminTeamsTeamIDSchedulingLabelsRouteHandler,
  putUnstableAdminTeamsTeamIDBanRouteHandler,
  deleteUnstableAdminTeamsTeamIDBanRouteHandler,
  getUnstableAdminClustersTeamCountsRouteHandler,
  getUnstableAdminClustersClusterIDTeamsRouteHandler,
  getUnstableAdminTemplatesAliasesRouteHandler,
  postUnstableAdminTemplatesAliasesRouteHandler,
  postUnstableAdminTemplatesAliasesResolveRouteHandler,
  deleteUnstableAdminTemplatesAliasesAliasIDRouteHandler,
  postUnstableAdminTemplatesDefaultsRouteHandler,
  patchUnstableAdminTemplatesDefaultsTemplateIDRouteHandler,
  deleteUnstableAdminTemplatesDefaultsTemplateIDRouteHandler,
  getUnstableAdminTemplatesLookupRouteHandler,
  getApiKeysRouteHandler,
  postApiKeysRouteHandler,
  patchApiKeysApiKeyIDRouteHandler,
  deleteApiKeysApiKeyIDRouteHandler,
  getVolumesRouteHandler,
  postVolumesRouteHandler,
  getVolumesVolumeIDRouteHandler,
  deleteVolumesVolumeIDRouteHandler,
  getSecretsRouteHandler,
  postSecretsRouteHandler,
  getSecretsSecretIDRouteHandler,
  postSecretsSecretIDRouteHandler,
  deleteSecretsSecretIDRouteHandler,
  getClustersClusterIDRigsRouteHandler,
  putClustersClusterIDRigsRigIDCapacityRouteHandler,
  deleteClustersClusterIDRigsInstancesInstanceIDRouteHandler,
  getClustersClusterIDRigsRigIDInstancesRouteHandler,
  getClustersClusterIDRigsRigIDErrorsRouteHandler,
  getEventsSandboxesSandboxIDRouteHandler,
  getEventsSandboxesRouteHandler,
  postEventsWebhooksRouteHandler,
  getEventsWebhooksRouteHandler,
  getEventsWebhooksWebhookIDRouteHandler,
  patchEventsWebhooksWebhookIDRouteHandler,
  deleteEventsWebhooksWebhookIDRouteHandler,
  getEventsWebhooksWebhookIDDeliveriesRouteHandler,
  getEventsWebhooksWebhookIDStatsRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getHealthRoute, getHealthRouteHandler)
  .openapi(getTeamsTeamIDMetricsRoute, getTeamsTeamIDMetricsRouteHandler)
  .openapi(getTeamsTeamIDMetricsMaxRoute, getTeamsTeamIDMetricsMaxRouteHandler)
  .openapi(getUnstableTeamsTeamIDStatusRoute, getUnstableTeamsTeamIDStatusRouteHandler)
  .openapi(getUnstableTeamsTeamIDLimitsRoute, getUnstableTeamsTeamIDLimitsRouteHandler)
  .openapi(getSandboxesRoute, getSandboxesRouteHandler)
  .openapi(postSandboxesRoute, postSandboxesRouteHandler)
  .openapi(postV2SandboxesRoute, postV2SandboxesRouteHandler)
  .openapi(getV2SandboxesRoute, getV2SandboxesRouteHandler)
  .openapi(getSandboxesMetricsRoute, getSandboxesMetricsRouteHandler)
  .openapi(getSandboxesSandboxIDLogsRoute, getSandboxesSandboxIDLogsRouteHandler)
  .openapi(getV2SandboxesSandboxIDLogsRoute, getV2SandboxesSandboxIDLogsRouteHandler)
  .openapi(getSandboxesSandboxIDRoute, getSandboxesSandboxIDRouteHandler)
  .openapi(deleteSandboxesSandboxIDRoute, deleteSandboxesSandboxIDRouteHandler)
  .openapi(getSandboxesSandboxIDMetricsRoute, getSandboxesSandboxIDMetricsRouteHandler)
  .openapi(
    getUnstableSandboxesSandboxIDRecordRoute,
    getUnstableSandboxesSandboxIDRecordRouteHandler,
  )
  .openapi(postSandboxesSandboxIDPauseRoute, postSandboxesSandboxIDPauseRouteHandler)
  .openapi(postSandboxesSandboxIDResumeRoute, postSandboxesSandboxIDResumeRouteHandler)
  .openapi(postSandboxesSandboxIDForkRoute, postSandboxesSandboxIDForkRouteHandler)
  .openapi(postSandboxesSandboxIDConnectRoute, postSandboxesSandboxIDConnectRouteHandler)
  .openapi(postV2SandboxesSandboxIDConnectRoute, postV2SandboxesSandboxIDConnectRouteHandler)
  .openapi(postSandboxesSandboxIDTimeoutRoute, postSandboxesSandboxIDTimeoutRouteHandler)
  .openapi(
    putSandboxesSandboxIDPausedRetentionRoute,
    putSandboxesSandboxIDPausedRetentionRouteHandler,
  )
  .openapi(putSandboxesSandboxIDNetworkRoute, putSandboxesSandboxIDNetworkRouteHandler)
  .openapi(postSandboxesSandboxIDRefreshesRoute, postSandboxesSandboxIDRefreshesRouteHandler)
  .openapi(postSandboxesSandboxIDSnapshotsRoute, postSandboxesSandboxIDSnapshotsRouteHandler)
  .openapi(getSnapshotsRoute, getSnapshotsRouteHandler)
  .openapi(postV3TemplatesRoute, postV3TemplatesRouteHandler)
  .openapi(getV2TemplatesRoute, getV2TemplatesRouteHandler)
  .openapi(getTemplatesTemplateIDFilesHashRoute, getTemplatesTemplateIDFilesHashRouteHandler)
  .openapi(getTemplatesRoute, getTemplatesRouteHandler)
  .openapi(getDefaultTemplatesRoute, getDefaultTemplatesRouteHandler)
  .openapi(getUnstableTemplatesSearchRoute, getUnstableTemplatesSearchRouteHandler)
  .openapi(getUnstableBuildsRoute, getUnstableBuildsRouteHandler)
  .openapi(getUnstableBuildsStatusesRoute, getUnstableBuildsStatusesRouteHandler)
  .openapi(getUnstableBuildsBuildIDRoute, getUnstableBuildsBuildIDRouteHandler)
  .openapi(getTemplatesTemplateIDRoute, getTemplatesTemplateIDRouteHandler)
  .openapi(deleteTemplatesTemplateIDRoute, deleteTemplatesTemplateIDRouteHandler)
  .openapi(patchTemplatesTemplateIDRoute, patchTemplatesTemplateIDRouteHandler)
  .openapi(getTemplatesTemplateIDBuildsRoute, getTemplatesTemplateIDBuildsRouteHandler)
  .openapi(
    postV2TemplatesTemplateIDBuildsBuildIDRoute,
    postV2TemplatesTemplateIDBuildsBuildIDRouteHandler,
  )
  .openapi(getV2TemplatesTemplateIDRoute, getV2TemplatesTemplateIDRouteHandler)
  .openapi(patchV2TemplatesTemplateIDRoute, patchV2TemplatesTemplateIDRouteHandler)
  .openapi(
    getTemplatesTemplateIDBuildsBuildIDStatusRoute,
    getTemplatesTemplateIDBuildsBuildIDStatusRouteHandler,
  )
  .openapi(
    getTemplatesTemplateIDBuildsBuildIDLogsRoute,
    getTemplatesTemplateIDBuildsBuildIDLogsRouteHandler,
  )
  .openapi(postTemplatesTagsRoute, postTemplatesTagsRouteHandler)
  .openapi(deleteTemplatesTagsRoute, deleteTemplatesTagsRouteHandler)
  .openapi(getTemplatesTemplateIDTagsRoute, getTemplatesTemplateIDTagsRouteHandler)
  .openapi(getTemplatesTemplateIDTagsGroupsRoute, getTemplatesTemplateIDTagsGroupsRouteHandler)
  .openapi(getTemplatesTemplateIDTagsCountRoute, getTemplatesTemplateIDTagsCountRouteHandler)
  .openapi(getTemplatesTemplateIDTagsExistsRoute, getTemplatesTemplateIDTagsExistsRouteHandler)
  .openapi(
    getTemplatesTemplateIDTagsTagAssignmentsRoute,
    getTemplatesTemplateIDTagsTagAssignmentsRouteHandler,
  )
  .openapi(getTemplatesAliasesAliasRoute, getTemplatesAliasesAliasRouteHandler)
  .openapi(getNodesRoute, getNodesRouteHandler)
  .openapi(getNodesNodeIDRoute, getNodesNodeIDRouteHandler)
  .openapi(postNodesNodeIDRoute, postNodesNodeIDRouteHandler)
  .openapi(getNodesNodeIDSandboxesRoute, getNodesNodeIDSandboxesRouteHandler)
  .openapi(postAdminTeamsTeamIDSandboxesKillRoute, postAdminTeamsTeamIDSandboxesKillRouteHandler)
  .openapi(getAdminSandboxesRunningCountsRoute, getAdminSandboxesRunningCountsRouteHandler)
  .openapi(getAdminSandboxesSandboxIDRoute, getAdminSandboxesSandboxIDRouteHandler)
  .openapi(
    getUnstableAdminSandboxesSandboxIDOverviewRoute,
    getUnstableAdminSandboxesSandboxIDOverviewRouteHandler,
  )
  .openapi(
    getUnstableAdminSandboxesSandboxIDBuildsRoute,
    getUnstableAdminSandboxesSandboxIDBuildsRouteHandler,
  )
  .openapi(
    postUnstableAdminSandboxesSandboxIDBuildsRestoreRoute,
    postUnstableAdminSandboxesSandboxIDBuildsRestoreRouteHandler,
  )
  .openapi(postAdminTeamsTeamIDBuildsCancelRoute, postAdminTeamsTeamIDBuildsCancelRouteHandler)
  .openapi(getAdminTeamsTeamIDApiKeysRoute, getAdminTeamsTeamIDApiKeysRouteHandler)
  .openapi(postAdminTeamsTeamIDApiKeysRoute, postAdminTeamsTeamIDApiKeysRouteHandler)
  .openapi(
    deleteAdminTeamsTeamIDApiKeysApiKeyIDRoute,
    deleteAdminTeamsTeamIDApiKeysApiKeyIDRouteHandler,
  )
  .openapi(
    getUnstableManagementTelemetryNamesRoute,
    getUnstableManagementTelemetryNamesRouteHandler,
  )
  .openapi(
    deleteUnstableManagementClustersClusterIDRoute,
    deleteUnstableManagementClustersClusterIDRouteHandler,
  )
  .openapi(
    deleteUnstableManagementClustersClusterIDRegistrationRoute,
    deleteUnstableManagementClustersClusterIDRegistrationRouteHandler,
  )
  .openapi(
    getUnstableManagementClustersClusterIDProjectsRoute,
    getUnstableManagementClustersClusterIDProjectsRouteHandler,
  )
  .openapi(
    putUnstableManagementClustersClusterIDDeletionRoute,
    putUnstableManagementClustersClusterIDDeletionRouteHandler,
  )
  .openapi(
    getUnstableManagementClustersClusterIDDestroyReadinessRoute,
    getUnstableManagementClustersClusterIDDestroyReadinessRouteHandler,
  )
  .openapi(
    putUnstableManagementProjectsProjectIDRoute,
    putUnstableManagementProjectsProjectIDRouteHandler,
  )
  .openapi(
    deleteUnstableManagementProjectsProjectIDRoute,
    deleteUnstableManagementProjectsProjectIDRouteHandler,
  )
  .openapi(
    putUnstableManagementProjectsProjectIDMembersUserIDRoute,
    putUnstableManagementProjectsProjectIDMembersUserIDRouteHandler,
  )
  .openapi(
    putUnstableManagementProjectsProjectIDLimitsRoute,
    putUnstableManagementProjectsProjectIDLimitsRouteHandler,
  )
  .openapi(
    putUnstableManagementProjectsProjectIDSettingsRoute,
    putUnstableManagementProjectsProjectIDSettingsRouteHandler,
  )
  .openapi(
    putUnstableManagementProjectsProjectIDBlockRoute,
    putUnstableManagementProjectsProjectIDBlockRouteHandler,
  )
  .openapi(
    putUnstableManagementProjectsProjectIDBanRoute,
    putUnstableManagementProjectsProjectIDBanRouteHandler,
  )
  .openapi(postUnstableAdminTeamsQueryRoute, postUnstableAdminTeamsQueryRouteHandler)
  .openapi(postUnstableAdminTeamsBansRoute, postUnstableAdminTeamsBansRouteHandler)
  .openapi(getUnstableAdminTeamsTeamIDRoute, getUnstableAdminTeamsTeamIDRouteHandler)
  .openapi(
    putUnstableAdminTeamsTeamIDSchedulingLabelsRoute,
    putUnstableAdminTeamsTeamIDSchedulingLabelsRouteHandler,
  )
  .openapi(putUnstableAdminTeamsTeamIDBanRoute, putUnstableAdminTeamsTeamIDBanRouteHandler)
  .openapi(deleteUnstableAdminTeamsTeamIDBanRoute, deleteUnstableAdminTeamsTeamIDBanRouteHandler)
  .openapi(getUnstableAdminClustersTeamCountsRoute, getUnstableAdminClustersTeamCountsRouteHandler)
  .openapi(
    getUnstableAdminClustersClusterIDTeamsRoute,
    getUnstableAdminClustersClusterIDTeamsRouteHandler,
  )
  .openapi(getUnstableAdminTemplatesAliasesRoute, getUnstableAdminTemplatesAliasesRouteHandler)
  .openapi(postUnstableAdminTemplatesAliasesRoute, postUnstableAdminTemplatesAliasesRouteHandler)
  .openapi(
    postUnstableAdminTemplatesAliasesResolveRoute,
    postUnstableAdminTemplatesAliasesResolveRouteHandler,
  )
  .openapi(
    deleteUnstableAdminTemplatesAliasesAliasIDRoute,
    deleteUnstableAdminTemplatesAliasesAliasIDRouteHandler,
  )
  .openapi(postUnstableAdminTemplatesDefaultsRoute, postUnstableAdminTemplatesDefaultsRouteHandler)
  .openapi(
    patchUnstableAdminTemplatesDefaultsTemplateIDRoute,
    patchUnstableAdminTemplatesDefaultsTemplateIDRouteHandler,
  )
  .openapi(
    deleteUnstableAdminTemplatesDefaultsTemplateIDRoute,
    deleteUnstableAdminTemplatesDefaultsTemplateIDRouteHandler,
  )
  .openapi(getUnstableAdminTemplatesLookupRoute, getUnstableAdminTemplatesLookupRouteHandler)
  .openapi(getApiKeysRoute, getApiKeysRouteHandler)
  .openapi(postApiKeysRoute, postApiKeysRouteHandler)
  .openapi(patchApiKeysApiKeyIDRoute, patchApiKeysApiKeyIDRouteHandler)
  .openapi(deleteApiKeysApiKeyIDRoute, deleteApiKeysApiKeyIDRouteHandler)
  .openapi(getVolumesRoute, getVolumesRouteHandler)
  .openapi(postVolumesRoute, postVolumesRouteHandler)
  .openapi(getVolumesVolumeIDRoute, getVolumesVolumeIDRouteHandler)
  .openapi(deleteVolumesVolumeIDRoute, deleteVolumesVolumeIDRouteHandler)
  .openapi(getSecretsRoute, getSecretsRouteHandler)
  .openapi(postSecretsRoute, postSecretsRouteHandler)
  .openapi(getSecretsSecretIDRoute, getSecretsSecretIDRouteHandler)
  .openapi(postSecretsSecretIDRoute, postSecretsSecretIDRouteHandler)
  .openapi(deleteSecretsSecretIDRoute, deleteSecretsSecretIDRouteHandler)
  .openapi(getClustersClusterIDRigsRoute, getClustersClusterIDRigsRouteHandler)
  .openapi(
    putClustersClusterIDRigsRigIDCapacityRoute,
    putClustersClusterIDRigsRigIDCapacityRouteHandler,
  )
  .openapi(
    deleteClustersClusterIDRigsInstancesInstanceIDRoute,
    deleteClustersClusterIDRigsInstancesInstanceIDRouteHandler,
  )
  .openapi(
    getClustersClusterIDRigsRigIDInstancesRoute,
    getClustersClusterIDRigsRigIDInstancesRouteHandler,
  )
  .openapi(
    getClustersClusterIDRigsRigIDErrorsRoute,
    getClustersClusterIDRigsRigIDErrorsRouteHandler,
  )
  .openapi(getEventsSandboxesSandboxIDRoute, getEventsSandboxesSandboxIDRouteHandler)
  .openapi(getEventsSandboxesRoute, getEventsSandboxesRouteHandler)
  .openapi(postEventsWebhooksRoute, postEventsWebhooksRouteHandler)
  .openapi(getEventsWebhooksRoute, getEventsWebhooksRouteHandler)
  .openapi(getEventsWebhooksWebhookIDRoute, getEventsWebhooksWebhookIDRouteHandler)
  .openapi(patchEventsWebhooksWebhookIDRoute, patchEventsWebhooksWebhookIDRouteHandler)
  .openapi(deleteEventsWebhooksWebhookIDRoute, deleteEventsWebhooksWebhookIDRouteHandler)
  .openapi(
    getEventsWebhooksWebhookIDDeliveriesRoute,
    getEventsWebhooksWebhookIDDeliveriesRouteHandler,
  )
  .openapi(getEventsWebhooksWebhookIDStatsRoute, getEventsWebhooksWebhookIDStatsRouteHandler)

export default app
