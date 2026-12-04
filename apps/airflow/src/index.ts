import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getApiV2AssetsRoute,
  getApiV2AssetsAliasesRoute,
  getApiV2AssetsAliasesAssetAliasIdRoute,
  getApiV2AssetsEventsRoute,
  postApiV2AssetsEventsRoute,
  postApiV2AssetsAssetIdMaterializeRoute,
  getApiV2AssetsAssetIdQueuedEventsRoute,
  deleteApiV2AssetsAssetIdQueuedEventsRoute,
  getApiV2AssetsAssetIdRoute,
  getApiV2DagsDagIdAssetsQueuedEventsRoute,
  deleteApiV2DagsDagIdAssetsQueuedEventsRoute,
  getApiV2DagsDagIdAssetsAssetIdQueuedEventsRoute,
  deleteApiV2DagsDagIdAssetsAssetIdQueuedEventsRoute,
  getApiV2BackfillsRoute,
  postApiV2BackfillsRoute,
  getApiV2BackfillsBackfillIdRoute,
  getApiV2BackfillsBackfillIdDagRunsRoute,
  putApiV2BackfillsBackfillIdPauseRoute,
  putApiV2BackfillsBackfillIdUnpauseRoute,
  putApiV2BackfillsBackfillIdCancelRoute,
  postApiV2BackfillsDryRunRoute,
  deleteApiV2ConnectionsConnectionIdRoute,
  getApiV2ConnectionsConnectionIdRoute,
  patchApiV2ConnectionsConnectionIdRoute,
  getApiV2ConnectionsEnqueueTestRoute,
  postApiV2ConnectionsEnqueueTestRoute,
  getApiV2ConnectionsRoute,
  postApiV2ConnectionsRoute,
  patchApiV2ConnectionsRoute,
  postApiV2ConnectionsTestRoute,
  postApiV2ConnectionsDefaultsRoute,
  getApiV2DagsDagIdDagRunsDagRunIdRoute,
  deleteApiV2DagsDagIdDagRunsDagRunIdRoute,
  patchApiV2DagsDagIdDagRunsDagRunIdRoute,
  patchApiV2DagsDagIdDagRunsRoute,
  getApiV2DagsDagIdDagRunsRoute,
  postApiV2DagsDagIdDagRunsRoute,
  getApiV2DagsDagIdDagRunsDagRunIdUpstreamAssetEventsRoute,
  postApiV2DagsDagIdDagRunsDagRunIdClearRoute,
  getApiV2DagsDagIdDagRunsDagRunIdWaitRoute,
  postApiV2DagsDagIdDagRunsListRoute,
  postApiV2DagsDagIdClearDagRunsRoute,
  postApiV2DagsDagIdClearPartitionsRoute,
  getApiV2DagSourcesDagIdRoute,
  getApiV2DagBundlesRoute,
  getApiV2DagBundlesBundleNameRoute,
  getApiV2DagBundlesBundleNameFilesRoute,
  getApiV2DagStatsRoute,
  getApiV2ConfigRoute,
  getApiV2ConfigSectionSectionOptionOptionRoute,
  getApiV2DagWarningsRoute,
  getApiV2DagsRoute,
  patchApiV2DagsRoute,
  getApiV2DagsDagIdRoute,
  patchApiV2DagsDagIdRoute,
  deleteApiV2DagsDagIdRoute,
  getApiV2DagsDagIdDetailsRoute,
  patchApiV2DagsBulkRoute,
  postApiV2DagsDagIdFavoriteRoute,
  postApiV2DagsDagIdUnfavoriteRoute,
  getApiV2EventLogsEventLogIdRoute,
  getApiV2EventLogsRoute,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksRoute,
  getApiV2ImportErrorsImportErrorIdRoute,
  getApiV2ImportErrorsRoute,
  getApiV2JobsRoute,
  getApiV2PluginsRoute,
  getApiV2PluginsImportErrorsRoute,
  deleteApiV2PoolsPoolNameRoute,
  getApiV2PoolsPoolNameRoute,
  patchApiV2PoolsPoolNameRoute,
  getApiV2PoolsRoute,
  postApiV2PoolsRoute,
  patchApiV2PoolsRoute,
  getApiV2ProvidersRoute,
  getApiV2ProvidersProviderNameRoute,
  getApiV2AssetsAssetIdStateStoreRoute,
  deleteApiV2AssetsAssetIdStateStoreRoute,
  getApiV2AssetsAssetIdStateStoreKeyRoute,
  putApiV2AssetsAssetIdStateStoreKeyRoute,
  deleteApiV2AssetsAssetIdStateStoreKeyRoute,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreRoute,
  deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreRoute,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyRoute,
  putApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyRoute,
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyRoute,
  deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyRoute,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyRoute,
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyRoute,
  deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyRoute,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesRoute,
  postApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesRoute,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdRoute,
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdRoute,
  deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdRoute,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedRoute,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDependenciesRoute,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDependenciesRoute,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesRoute,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesRoute,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexRoute,
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexRoute,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesRoute,
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesRoute,
  postApiV2DagsDagIdDagRunsDagRunIdTaskInstancesListRoute,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesTaskTryNumberRoute,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesTaskTryNumberRoute,
  postApiV2DagsDagIdClearTaskInstancesRoute,
  patchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdRoute,
  patchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdDryRunRoute,
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDryRunRoute,
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDryRunRoute,
  getApiV2DagsDagIdTasksRoute,
  getApiV2DagsDagIdTasksTaskIdRoute,
  getApiV2TriggersRoute,
  getApiV2TriggersTriggerIdRoute,
  getApiV2TriggersTriggerIdLogsRoute,
  deleteApiV2VariablesVariableKeyRoute,
  getApiV2VariablesVariableKeyRoute,
  patchApiV2VariablesVariableKeyRoute,
  getApiV2VariablesRoute,
  postApiV2VariablesRoute,
  patchApiV2VariablesRoute,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTryNumberRoute,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdExternalLogUrlTryNumberRoute,
  putApiV2ParseDagFileFileTokenRoute,
  getApiV2DagTagsRoute,
  getApiV2DagsDagIdDagVersionsDiffRoute,
  getApiV2DagsDagIdDagVersionsVersionNumberRoute,
  getApiV2DagsDagIdDagVersionsRoute,
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsRoute,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsRoute,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsTriesTryNumberRoute,
  getApiV2DagsDagIdDagRunsDagRunIdHitlDetailsRoute,
  getApiV2MonitorHealthRoute,
  getApiV2VersionRoute,
  getApiV2AuthLoginRoute,
  getApiV2AuthCliMetadataRoute,
  getApiV2AuthLogoutRoute,
} from './routes'
import {
  getApiV2AssetsRouteHandler,
  getApiV2AssetsAliasesRouteHandler,
  getApiV2AssetsAliasesAssetAliasIdRouteHandler,
  getApiV2AssetsEventsRouteHandler,
  postApiV2AssetsEventsRouteHandler,
  postApiV2AssetsAssetIdMaterializeRouteHandler,
  getApiV2AssetsAssetIdQueuedEventsRouteHandler,
  deleteApiV2AssetsAssetIdQueuedEventsRouteHandler,
  getApiV2AssetsAssetIdRouteHandler,
  getApiV2DagsDagIdAssetsQueuedEventsRouteHandler,
  deleteApiV2DagsDagIdAssetsQueuedEventsRouteHandler,
  getApiV2DagsDagIdAssetsAssetIdQueuedEventsRouteHandler,
  deleteApiV2DagsDagIdAssetsAssetIdQueuedEventsRouteHandler,
  getApiV2BackfillsRouteHandler,
  postApiV2BackfillsRouteHandler,
  getApiV2BackfillsBackfillIdRouteHandler,
  getApiV2BackfillsBackfillIdDagRunsRouteHandler,
  putApiV2BackfillsBackfillIdPauseRouteHandler,
  putApiV2BackfillsBackfillIdUnpauseRouteHandler,
  putApiV2BackfillsBackfillIdCancelRouteHandler,
  postApiV2BackfillsDryRunRouteHandler,
  deleteApiV2ConnectionsConnectionIdRouteHandler,
  getApiV2ConnectionsConnectionIdRouteHandler,
  patchApiV2ConnectionsConnectionIdRouteHandler,
  getApiV2ConnectionsEnqueueTestRouteHandler,
  postApiV2ConnectionsEnqueueTestRouteHandler,
  getApiV2ConnectionsRouteHandler,
  postApiV2ConnectionsRouteHandler,
  patchApiV2ConnectionsRouteHandler,
  postApiV2ConnectionsTestRouteHandler,
  postApiV2ConnectionsDefaultsRouteHandler,
  getApiV2DagsDagIdDagRunsDagRunIdRouteHandler,
  deleteApiV2DagsDagIdDagRunsDagRunIdRouteHandler,
  patchApiV2DagsDagIdDagRunsDagRunIdRouteHandler,
  patchApiV2DagsDagIdDagRunsRouteHandler,
  getApiV2DagsDagIdDagRunsRouteHandler,
  postApiV2DagsDagIdDagRunsRouteHandler,
  getApiV2DagsDagIdDagRunsDagRunIdUpstreamAssetEventsRouteHandler,
  postApiV2DagsDagIdDagRunsDagRunIdClearRouteHandler,
  getApiV2DagsDagIdDagRunsDagRunIdWaitRouteHandler,
  postApiV2DagsDagIdDagRunsListRouteHandler,
  postApiV2DagsDagIdClearDagRunsRouteHandler,
  postApiV2DagsDagIdClearPartitionsRouteHandler,
  getApiV2DagSourcesDagIdRouteHandler,
  getApiV2DagBundlesRouteHandler,
  getApiV2DagBundlesBundleNameRouteHandler,
  getApiV2DagBundlesBundleNameFilesRouteHandler,
  getApiV2DagStatsRouteHandler,
  getApiV2ConfigRouteHandler,
  getApiV2ConfigSectionSectionOptionOptionRouteHandler,
  getApiV2DagWarningsRouteHandler,
  getApiV2DagsRouteHandler,
  patchApiV2DagsRouteHandler,
  getApiV2DagsDagIdRouteHandler,
  patchApiV2DagsDagIdRouteHandler,
  deleteApiV2DagsDagIdRouteHandler,
  getApiV2DagsDagIdDetailsRouteHandler,
  patchApiV2DagsBulkRouteHandler,
  postApiV2DagsDagIdFavoriteRouteHandler,
  postApiV2DagsDagIdUnfavoriteRouteHandler,
  getApiV2EventLogsEventLogIdRouteHandler,
  getApiV2EventLogsRouteHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksRouteHandler,
  getApiV2ImportErrorsImportErrorIdRouteHandler,
  getApiV2ImportErrorsRouteHandler,
  getApiV2JobsRouteHandler,
  getApiV2PluginsRouteHandler,
  getApiV2PluginsImportErrorsRouteHandler,
  deleteApiV2PoolsPoolNameRouteHandler,
  getApiV2PoolsPoolNameRouteHandler,
  patchApiV2PoolsPoolNameRouteHandler,
  getApiV2PoolsRouteHandler,
  postApiV2PoolsRouteHandler,
  patchApiV2PoolsRouteHandler,
  getApiV2ProvidersRouteHandler,
  getApiV2ProvidersProviderNameRouteHandler,
  getApiV2AssetsAssetIdStateStoreRouteHandler,
  deleteApiV2AssetsAssetIdStateStoreRouteHandler,
  getApiV2AssetsAssetIdStateStoreKeyRouteHandler,
  putApiV2AssetsAssetIdStateStoreKeyRouteHandler,
  deleteApiV2AssetsAssetIdStateStoreKeyRouteHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreRouteHandler,
  deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreRouteHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyRouteHandler,
  putApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyRouteHandler,
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyRouteHandler,
  deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyRouteHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyRouteHandler,
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyRouteHandler,
  deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyRouteHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesRouteHandler,
  postApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesRouteHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdRouteHandler,
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdRouteHandler,
  deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdRouteHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedRouteHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDependenciesRouteHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDependenciesRouteHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesRouteHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesRouteHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexRouteHandler,
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexRouteHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesRouteHandler,
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesRouteHandler,
  postApiV2DagsDagIdDagRunsDagRunIdTaskInstancesListRouteHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesTaskTryNumberRouteHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesTaskTryNumberRouteHandler,
  postApiV2DagsDagIdClearTaskInstancesRouteHandler,
  patchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdRouteHandler,
  patchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdDryRunRouteHandler,
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDryRunRouteHandler,
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDryRunRouteHandler,
  getApiV2DagsDagIdTasksRouteHandler,
  getApiV2DagsDagIdTasksTaskIdRouteHandler,
  getApiV2TriggersRouteHandler,
  getApiV2TriggersTriggerIdRouteHandler,
  getApiV2TriggersTriggerIdLogsRouteHandler,
  deleteApiV2VariablesVariableKeyRouteHandler,
  getApiV2VariablesVariableKeyRouteHandler,
  patchApiV2VariablesVariableKeyRouteHandler,
  getApiV2VariablesRouteHandler,
  postApiV2VariablesRouteHandler,
  patchApiV2VariablesRouteHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTryNumberRouteHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdExternalLogUrlTryNumberRouteHandler,
  putApiV2ParseDagFileFileTokenRouteHandler,
  getApiV2DagTagsRouteHandler,
  getApiV2DagsDagIdDagVersionsDiffRouteHandler,
  getApiV2DagsDagIdDagVersionsVersionNumberRouteHandler,
  getApiV2DagsDagIdDagVersionsRouteHandler,
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsRouteHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsRouteHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsTriesTryNumberRouteHandler,
  getApiV2DagsDagIdDagRunsDagRunIdHitlDetailsRouteHandler,
  getApiV2MonitorHealthRouteHandler,
  getApiV2VersionRouteHandler,
  getApiV2AuthLoginRouteHandler,
  getApiV2AuthCliMetadataRouteHandler,
  getApiV2AuthLogoutRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getApiV2AssetsRoute, getApiV2AssetsRouteHandler)
  .openapi(getApiV2AssetsAliasesRoute, getApiV2AssetsAliasesRouteHandler)
  .openapi(getApiV2AssetsAliasesAssetAliasIdRoute, getApiV2AssetsAliasesAssetAliasIdRouteHandler)
  .openapi(getApiV2AssetsEventsRoute, getApiV2AssetsEventsRouteHandler)
  .openapi(postApiV2AssetsEventsRoute, postApiV2AssetsEventsRouteHandler)
  .openapi(postApiV2AssetsAssetIdMaterializeRoute, postApiV2AssetsAssetIdMaterializeRouteHandler)
  .openapi(getApiV2AssetsAssetIdQueuedEventsRoute, getApiV2AssetsAssetIdQueuedEventsRouteHandler)
  .openapi(
    deleteApiV2AssetsAssetIdQueuedEventsRoute,
    deleteApiV2AssetsAssetIdQueuedEventsRouteHandler,
  )
  .openapi(getApiV2AssetsAssetIdRoute, getApiV2AssetsAssetIdRouteHandler)
  .openapi(
    getApiV2DagsDagIdAssetsQueuedEventsRoute,
    getApiV2DagsDagIdAssetsQueuedEventsRouteHandler,
  )
  .openapi(
    deleteApiV2DagsDagIdAssetsQueuedEventsRoute,
    deleteApiV2DagsDagIdAssetsQueuedEventsRouteHandler,
  )
  .openapi(
    getApiV2DagsDagIdAssetsAssetIdQueuedEventsRoute,
    getApiV2DagsDagIdAssetsAssetIdQueuedEventsRouteHandler,
  )
  .openapi(
    deleteApiV2DagsDagIdAssetsAssetIdQueuedEventsRoute,
    deleteApiV2DagsDagIdAssetsAssetIdQueuedEventsRouteHandler,
  )
  .openapi(getApiV2BackfillsRoute, getApiV2BackfillsRouteHandler)
  .openapi(postApiV2BackfillsRoute, postApiV2BackfillsRouteHandler)
  .openapi(getApiV2BackfillsBackfillIdRoute, getApiV2BackfillsBackfillIdRouteHandler)
  .openapi(getApiV2BackfillsBackfillIdDagRunsRoute, getApiV2BackfillsBackfillIdDagRunsRouteHandler)
  .openapi(putApiV2BackfillsBackfillIdPauseRoute, putApiV2BackfillsBackfillIdPauseRouteHandler)
  .openapi(putApiV2BackfillsBackfillIdUnpauseRoute, putApiV2BackfillsBackfillIdUnpauseRouteHandler)
  .openapi(putApiV2BackfillsBackfillIdCancelRoute, putApiV2BackfillsBackfillIdCancelRouteHandler)
  .openapi(postApiV2BackfillsDryRunRoute, postApiV2BackfillsDryRunRouteHandler)
  .openapi(deleteApiV2ConnectionsConnectionIdRoute, deleteApiV2ConnectionsConnectionIdRouteHandler)
  .openapi(getApiV2ConnectionsConnectionIdRoute, getApiV2ConnectionsConnectionIdRouteHandler)
  .openapi(patchApiV2ConnectionsConnectionIdRoute, patchApiV2ConnectionsConnectionIdRouteHandler)
  .openapi(getApiV2ConnectionsEnqueueTestRoute, getApiV2ConnectionsEnqueueTestRouteHandler)
  .openapi(postApiV2ConnectionsEnqueueTestRoute, postApiV2ConnectionsEnqueueTestRouteHandler)
  .openapi(getApiV2ConnectionsRoute, getApiV2ConnectionsRouteHandler)
  .openapi(postApiV2ConnectionsRoute, postApiV2ConnectionsRouteHandler)
  .openapi(patchApiV2ConnectionsRoute, patchApiV2ConnectionsRouteHandler)
  .openapi(postApiV2ConnectionsTestRoute, postApiV2ConnectionsTestRouteHandler)
  .openapi(postApiV2ConnectionsDefaultsRoute, postApiV2ConnectionsDefaultsRouteHandler)
  .openapi(getApiV2DagsDagIdDagRunsDagRunIdRoute, getApiV2DagsDagIdDagRunsDagRunIdRouteHandler)
  .openapi(
    deleteApiV2DagsDagIdDagRunsDagRunIdRoute,
    deleteApiV2DagsDagIdDagRunsDagRunIdRouteHandler,
  )
  .openapi(patchApiV2DagsDagIdDagRunsDagRunIdRoute, patchApiV2DagsDagIdDagRunsDagRunIdRouteHandler)
  .openapi(patchApiV2DagsDagIdDagRunsRoute, patchApiV2DagsDagIdDagRunsRouteHandler)
  .openapi(getApiV2DagsDagIdDagRunsRoute, getApiV2DagsDagIdDagRunsRouteHandler)
  .openapi(postApiV2DagsDagIdDagRunsRoute, postApiV2DagsDagIdDagRunsRouteHandler)
  .openapi(
    getApiV2DagsDagIdDagRunsDagRunIdUpstreamAssetEventsRoute,
    getApiV2DagsDagIdDagRunsDagRunIdUpstreamAssetEventsRouteHandler,
  )
  .openapi(
    postApiV2DagsDagIdDagRunsDagRunIdClearRoute,
    postApiV2DagsDagIdDagRunsDagRunIdClearRouteHandler,
  )
  .openapi(
    getApiV2DagsDagIdDagRunsDagRunIdWaitRoute,
    getApiV2DagsDagIdDagRunsDagRunIdWaitRouteHandler,
  )
  .openapi(postApiV2DagsDagIdDagRunsListRoute, postApiV2DagsDagIdDagRunsListRouteHandler)
  .openapi(postApiV2DagsDagIdClearDagRunsRoute, postApiV2DagsDagIdClearDagRunsRouteHandler)
  .openapi(postApiV2DagsDagIdClearPartitionsRoute, postApiV2DagsDagIdClearPartitionsRouteHandler)
  .openapi(getApiV2DagSourcesDagIdRoute, getApiV2DagSourcesDagIdRouteHandler)
  .openapi(getApiV2DagBundlesRoute, getApiV2DagBundlesRouteHandler)
  .openapi(getApiV2DagBundlesBundleNameRoute, getApiV2DagBundlesBundleNameRouteHandler)
  .openapi(getApiV2DagBundlesBundleNameFilesRoute, getApiV2DagBundlesBundleNameFilesRouteHandler)
  .openapi(getApiV2DagStatsRoute, getApiV2DagStatsRouteHandler)
  .openapi(getApiV2ConfigRoute, getApiV2ConfigRouteHandler)
  .openapi(
    getApiV2ConfigSectionSectionOptionOptionRoute,
    getApiV2ConfigSectionSectionOptionOptionRouteHandler,
  )
  .openapi(getApiV2DagWarningsRoute, getApiV2DagWarningsRouteHandler)
  .openapi(getApiV2DagsRoute, getApiV2DagsRouteHandler)
  .openapi(patchApiV2DagsRoute, patchApiV2DagsRouteHandler)
  .openapi(getApiV2DagsDagIdRoute, getApiV2DagsDagIdRouteHandler)
  .openapi(patchApiV2DagsDagIdRoute, patchApiV2DagsDagIdRouteHandler)
  .openapi(deleteApiV2DagsDagIdRoute, deleteApiV2DagsDagIdRouteHandler)
  .openapi(getApiV2DagsDagIdDetailsRoute, getApiV2DagsDagIdDetailsRouteHandler)
  .openapi(patchApiV2DagsBulkRoute, patchApiV2DagsBulkRouteHandler)
  .openapi(postApiV2DagsDagIdFavoriteRoute, postApiV2DagsDagIdFavoriteRouteHandler)
  .openapi(postApiV2DagsDagIdUnfavoriteRoute, postApiV2DagsDagIdUnfavoriteRouteHandler)
  .openapi(getApiV2EventLogsEventLogIdRoute, getApiV2EventLogsEventLogIdRouteHandler)
  .openapi(getApiV2EventLogsRoute, getApiV2EventLogsRouteHandler)
  .openapi(
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksRoute,
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksRouteHandler,
  )
  .openapi(getApiV2ImportErrorsImportErrorIdRoute, getApiV2ImportErrorsImportErrorIdRouteHandler)
  .openapi(getApiV2ImportErrorsRoute, getApiV2ImportErrorsRouteHandler)
  .openapi(getApiV2JobsRoute, getApiV2JobsRouteHandler)
  .openapi(getApiV2PluginsRoute, getApiV2PluginsRouteHandler)
  .openapi(getApiV2PluginsImportErrorsRoute, getApiV2PluginsImportErrorsRouteHandler)
  .openapi(deleteApiV2PoolsPoolNameRoute, deleteApiV2PoolsPoolNameRouteHandler)
  .openapi(getApiV2PoolsPoolNameRoute, getApiV2PoolsPoolNameRouteHandler)
  .openapi(patchApiV2PoolsPoolNameRoute, patchApiV2PoolsPoolNameRouteHandler)
  .openapi(getApiV2PoolsRoute, getApiV2PoolsRouteHandler)
  .openapi(postApiV2PoolsRoute, postApiV2PoolsRouteHandler)
  .openapi(patchApiV2PoolsRoute, patchApiV2PoolsRouteHandler)
  .openapi(getApiV2ProvidersRoute, getApiV2ProvidersRouteHandler)
  .openapi(getApiV2ProvidersProviderNameRoute, getApiV2ProvidersProviderNameRouteHandler)
  .openapi(getApiV2AssetsAssetIdStateStoreRoute, getApiV2AssetsAssetIdStateStoreRouteHandler)
  .openapi(deleteApiV2AssetsAssetIdStateStoreRoute, deleteApiV2AssetsAssetIdStateStoreRouteHandler)
  .openapi(getApiV2AssetsAssetIdStateStoreKeyRoute, getApiV2AssetsAssetIdStateStoreKeyRouteHandler)
  .openapi(putApiV2AssetsAssetIdStateStoreKeyRoute, putApiV2AssetsAssetIdStateStoreKeyRouteHandler)
  .openapi(
    deleteApiV2AssetsAssetIdStateStoreKeyRoute,
    deleteApiV2AssetsAssetIdStateStoreKeyRouteHandler,
  )
  .openapi(
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreRoute,
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreRouteHandler,
  )
  .openapi(
    deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreRoute,
    deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreRouteHandler,
  )
  .openapi(
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyRoute,
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyRouteHandler,
  )
  .openapi(
    putApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyRoute,
    putApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyRouteHandler,
  )
  .openapi(
    patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyRoute,
    patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyRouteHandler,
  )
  .openapi(
    deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyRoute,
    deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyRouteHandler,
  )
  .openapi(
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyRoute,
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyRouteHandler,
  )
  .openapi(
    patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyRoute,
    patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyRouteHandler,
  )
  .openapi(
    deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyRoute,
    deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyRouteHandler,
  )
  .openapi(
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesRoute,
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesRouteHandler,
  )
  .openapi(
    postApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesRoute,
    postApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesRouteHandler,
  )
  .openapi(
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdRoute,
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdRouteHandler,
  )
  .openapi(
    patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdRoute,
    patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdRouteHandler,
  )
  .openapi(
    deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdRoute,
    deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdRouteHandler,
  )
  .openapi(
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedRoute,
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedRouteHandler,
  )
  .openapi(
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDependenciesRoute,
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDependenciesRouteHandler,
  )
  .openapi(
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDependenciesRoute,
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDependenciesRouteHandler,
  )
  .openapi(
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesRoute,
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesRouteHandler,
  )
  .openapi(
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesRoute,
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesRouteHandler,
  )
  .openapi(
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexRoute,
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexRouteHandler,
  )
  .openapi(
    patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexRoute,
    patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexRouteHandler,
  )
  .openapi(
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesRoute,
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesRouteHandler,
  )
  .openapi(
    patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesRoute,
    patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesRouteHandler,
  )
  .openapi(
    postApiV2DagsDagIdDagRunsDagRunIdTaskInstancesListRoute,
    postApiV2DagsDagIdDagRunsDagRunIdTaskInstancesListRouteHandler,
  )
  .openapi(
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesTaskTryNumberRoute,
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesTaskTryNumberRouteHandler,
  )
  .openapi(
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesTaskTryNumberRoute,
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesTaskTryNumberRouteHandler,
  )
  .openapi(
    postApiV2DagsDagIdClearTaskInstancesRoute,
    postApiV2DagsDagIdClearTaskInstancesRouteHandler,
  )
  .openapi(
    patchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdRoute,
    patchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdRouteHandler,
  )
  .openapi(
    patchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdDryRunRoute,
    patchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdDryRunRouteHandler,
  )
  .openapi(
    patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDryRunRoute,
    patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDryRunRouteHandler,
  )
  .openapi(
    patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDryRunRoute,
    patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDryRunRouteHandler,
  )
  .openapi(getApiV2DagsDagIdTasksRoute, getApiV2DagsDagIdTasksRouteHandler)
  .openapi(getApiV2DagsDagIdTasksTaskIdRoute, getApiV2DagsDagIdTasksTaskIdRouteHandler)
  .openapi(getApiV2TriggersRoute, getApiV2TriggersRouteHandler)
  .openapi(getApiV2TriggersTriggerIdRoute, getApiV2TriggersTriggerIdRouteHandler)
  .openapi(getApiV2TriggersTriggerIdLogsRoute, getApiV2TriggersTriggerIdLogsRouteHandler)
  .openapi(deleteApiV2VariablesVariableKeyRoute, deleteApiV2VariablesVariableKeyRouteHandler)
  .openapi(getApiV2VariablesVariableKeyRoute, getApiV2VariablesVariableKeyRouteHandler)
  .openapi(patchApiV2VariablesVariableKeyRoute, patchApiV2VariablesVariableKeyRouteHandler)
  .openapi(getApiV2VariablesRoute, getApiV2VariablesRouteHandler)
  .openapi(postApiV2VariablesRoute, postApiV2VariablesRouteHandler)
  .openapi(patchApiV2VariablesRoute, patchApiV2VariablesRouteHandler)
  .openapi(
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTryNumberRoute,
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTryNumberRouteHandler,
  )
  .openapi(
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdExternalLogUrlTryNumberRoute,
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdExternalLogUrlTryNumberRouteHandler,
  )
  .openapi(putApiV2ParseDagFileFileTokenRoute, putApiV2ParseDagFileFileTokenRouteHandler)
  .openapi(getApiV2DagTagsRoute, getApiV2DagTagsRouteHandler)
  .openapi(getApiV2DagsDagIdDagVersionsDiffRoute, getApiV2DagsDagIdDagVersionsDiffRouteHandler)
  .openapi(
    getApiV2DagsDagIdDagVersionsVersionNumberRoute,
    getApiV2DagsDagIdDagVersionsVersionNumberRouteHandler,
  )
  .openapi(getApiV2DagsDagIdDagVersionsRoute, getApiV2DagsDagIdDagVersionsRouteHandler)
  .openapi(
    patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsRoute,
    patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsRouteHandler,
  )
  .openapi(
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsRoute,
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsRouteHandler,
  )
  .openapi(
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsTriesTryNumberRoute,
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsTriesTryNumberRouteHandler,
  )
  .openapi(
    getApiV2DagsDagIdDagRunsDagRunIdHitlDetailsRoute,
    getApiV2DagsDagIdDagRunsDagRunIdHitlDetailsRouteHandler,
  )
  .openapi(getApiV2MonitorHealthRoute, getApiV2MonitorHealthRouteHandler)
  .openapi(getApiV2VersionRoute, getApiV2VersionRouteHandler)
  .openapi(getApiV2AuthLoginRoute, getApiV2AuthLoginRouteHandler)
  .openapi(getApiV2AuthCliMetadataRoute, getApiV2AuthCliMetadataRouteHandler)
  .openapi(getApiV2AuthLogoutRoute, getApiV2AuthLogoutRouteHandler)

export default app
