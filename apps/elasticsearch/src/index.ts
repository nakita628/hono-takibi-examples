import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getAsyncSearchIdRoute,
  deleteAsyncSearchIdRoute,
  getAsyncSearchStatusIdRoute,
  postAsyncSearchRoute,
  postIndexAsyncSearchRoute,
  putBulkRoute,
  postBulkRoute,
  putIndexBulkRoute,
  postIndexBulkRoute,
  postReindexTaskIdCancelRoute,
  getCatAliasesRoute,
  getCatAliasesNameRoute,
  getCatAllocationRoute,
  getCatAllocationNodeIdRoute,
  getCatCircuitBreakerRoute,
  getCatCircuitBreakerCircuitBreakerPatternsRoute,
  getCatComponentTemplatesRoute,
  getCatComponentTemplatesNameRoute,
  getCatCountRoute,
  postCatCountRoute,
  getCatCountIndexRoute,
  postCatCountIndexRoute,
  getCatFielddataRoute,
  getCatFielddataFieldsRoute,
  getCatHealthRoute,
  getCatRoute,
  getCatIndicesRoute,
  getCatIndicesIndexRoute,
  getCatMasterRoute,
  getCatMlDataFrameAnalyticsRoute,
  getCatMlDataFrameAnalyticsIdRoute,
  getCatMlDatafeedsRoute,
  getCatMlDatafeedsDatafeedIdRoute,
  getCatMlAnomalyDetectorsRoute,
  getCatMlAnomalyDetectorsJobIdRoute,
  getCatMlTrainedModelsRoute,
  getCatMlTrainedModelsModelIdRoute,
  getCatNodeattrsRoute,
  getCatNodesRoute,
  getCatPendingTasksRoute,
  getCatPluginsRoute,
  getCatRecoveryRoute,
  getCatRecoveryIndexRoute,
  getCatRepositoriesRoute,
  getCatSegmentsRoute,
  getCatSegmentsIndexRoute,
  getCatShardsRoute,
  getCatShardsIndexRoute,
  getCatSnapshotsRoute,
  getCatSnapshotsRepositoryRoute,
  getCatTasksRoute,
  getCatTemplatesRoute,
  getCatTemplatesNameRoute,
  getCatThreadPoolRoute,
  getCatThreadPoolThreadPoolPatternsRoute,
  getCatTransformsRoute,
  getCatTransformsTransformIdRoute,
  getCcrAutoFollowNameRoute,
  putCcrAutoFollowNameRoute,
  deleteCcrAutoFollowNameRoute,
  putIndexCcrFollowRoute,
  getIndexCcrInfoRoute,
  getIndexCcrStatsRoute,
  postIndexCcrForgetFollowerRoute,
  getCcrAutoFollowRoute,
  postCcrAutoFollowNamePauseRoute,
  postIndexCcrPauseFollowRoute,
  postCcrAutoFollowNameResumeRoute,
  postIndexCcrResumeFollowRoute,
  getCcrStatsRoute,
  postIndexCcrUnfollowRoute,
  getSearchScrollRoute,
  postSearchScrollRoute,
  deleteSearchScrollRoute,
  getSearchScrollScrollIdRoute,
  postSearchScrollScrollIdRoute,
  deleteSearchScrollScrollIdRoute,
  deletePitRoute,
  getClusterAllocationExplainRoute,
  postClusterAllocationExplainRoute,
  getComponentTemplateNameRoute,
  putComponentTemplateNameRoute,
  postComponentTemplateNameRoute,
  deleteComponentTemplateNameRoute,
  headComponentTemplateNameRoute,
  postClusterVotingConfigExclusionsRoute,
  deleteClusterVotingConfigExclusionsRoute,
  getComponentTemplateRoute,
  getClusterSettingsRoute,
  putClusterSettingsRoute,
  getClusterHealthRoute,
  getClusterHealthIndexRoute,
  getInfoTargetRoute,
  getClusterPendingTasksRoute,
  getRemoteInfoRoute,
  postClusterRerouteRoute,
  getClusterStateRoute,
  getClusterStateMetricRoute,
  getClusterStateMetricIndexRoute,
  getClusterStatsRoute,
  getClusterStatsNodesNodeIdRoute,
  putConnectorConnectorIdCheckInRoute,
  getConnectorConnectorIdRoute,
  putConnectorConnectorIdRoute,
  deleteConnectorConnectorIdRoute,
  getConnectorRoute,
  putConnectorRoute,
  postConnectorRoute,
  putConnectorSyncJobConnectorSyncJobIdCancelRoute,
  putConnectorSyncJobConnectorSyncJobIdCheckInRoute,
  putConnectorSyncJobConnectorSyncJobIdClaimRoute,
  getConnectorSyncJobConnectorSyncJobIdRoute,
  deleteConnectorSyncJobConnectorSyncJobIdRoute,
  putConnectorSyncJobConnectorSyncJobIdErrorRoute,
  getConnectorSyncJobRoute,
  postConnectorSyncJobRoute,
  putConnectorSyncJobConnectorSyncJobIdStatsRoute,
  putConnectorConnectorIdFilteringActivateRoute,
  putConnectorConnectorIdApiKeyIdRoute,
  putConnectorConnectorIdConfigurationRoute,
  putConnectorConnectorIdErrorRoute,
  putConnectorConnectorIdFeaturesRoute,
  putConnectorConnectorIdFilteringRoute,
  putConnectorConnectorIdFilteringValidationRoute,
  putConnectorConnectorIdIndexNameRoute,
  putConnectorConnectorIdNameRoute,
  putConnectorConnectorIdNativeRoute,
  putConnectorConnectorIdPipelineRoute,
  putConnectorConnectorIdSchedulingRoute,
  putConnectorConnectorIdServiceTypeRoute,
  putConnectorConnectorIdStatusRoute,
  getCountRoute,
  postCountRoute,
  getIndexCountRoute,
  postIndexCountRoute,
  putIndexCreateIdRoute,
  postIndexCreateIdRoute,
  postDanglingIndexUuidRoute,
  deleteDanglingIndexUuidRoute,
  getDanglingRoute,
  getIndexDocIdRoute,
  putIndexDocIdRoute,
  postIndexDocIdRoute,
  deleteIndexDocIdRoute,
  headIndexDocIdRoute,
  postIndexDeleteByQueryRoute,
  postDeleteByQueryTaskIdRethrottleRoute,
  getScriptsIdRoute,
  putScriptsIdRoute,
  postScriptsIdRoute,
  deleteScriptsIdRoute,
  postEncryptionResetRoute,
  getEnrichPolicyNameRoute,
  putEnrichPolicyNameRoute,
  deleteEnrichPolicyNameRoute,
  putEnrichPolicyNameExecuteRoute,
  getEnrichPolicyRoute,
  getEnrichStatsRoute,
  getEqlSearchIdRoute,
  deleteEqlSearchIdRoute,
  getEqlSearchStatusIdRoute,
  getIndexEqlSearchRoute,
  postIndexEqlSearchRoute,
  postQueryAsyncRoute,
  getQueryAsyncIdRoute,
  deleteQueryAsyncIdRoute,
  postQueryAsyncIdStopRoute,
  getQueryDataSourceNameRoute,
  putQueryDataSourceNameRoute,
  deleteQueryDataSourceNameRoute,
  getQueryDatasetNameRoute,
  putQueryDatasetNameRoute,
  deleteQueryDatasetNameRoute,
  getQueryViewNameRoute,
  putQueryViewNameRoute,
  deleteQueryViewNameRoute,
  getQueryDataSourceRoute,
  getQueryDatasetRoute,
  getQueryQueriesIdRoute,
  getQueryViewRoute,
  getQueryQueriesRoute,
  postQueryRoute,
  getIndexSourceIdRoute,
  headIndexSourceIdRoute,
  getIndexExplainIdRoute,
  postIndexExplainIdRoute,
  getFeaturesRoute,
  postFeaturesResetRoute,
  getFieldCapsRoute,
  postFieldCapsRoute,
  getIndexFieldCapsRoute,
  postIndexFieldCapsRoute,
  getIndexFleetGlobalCheckpointsRoute,
  getFleetFleetMsearchRoute,
  postFleetFleetMsearchRoute,
  getIndexFleetFleetMsearchRoute,
  postIndexFleetFleetMsearchRoute,
  getIndexFleetFleetSearchRoute,
  postIndexFleetFleetSearchRoute,
  getReindexTaskIdRoute,
  getScriptContextRoute,
  getScriptLanguageRoute,
  getIndexGraphExploreRoute,
  postIndexGraphExploreRoute,
  getHealthReportRoute,
  getHealthReportFeatureRoute,
  getIlmPolicyPolicyRoute,
  putIlmPolicyPolicyRoute,
  deleteIlmPolicyPolicyRoute,
  getIndexIlmExplainRoute,
  getIlmPolicyRoute,
  getIlmStatusRoute,
  postIlmMigrateToDataTiersRoute,
  postIlmMoveIndexRoute,
  postIndexIlmRemoveRoute,
  postIndexIlmRetryRoute,
  postIlmStartRoute,
  postIlmStopRoute,
  postIndexDocRoute,
  putIndexBlockBlockRoute,
  deleteIndexBlockBlockRoute,
  getAnalyzeRoute,
  postAnalyzeRoute,
  getIndexAnalyzeRoute,
  postIndexAnalyzeRoute,
  postMigrationReindexIndexCancelRoute,
  postCacheClearRoute,
  postIndexCacheClearRoute,
  putIndexCloneTargetRoute,
  postIndexCloneTargetRoute,
  postIndexCloseRoute,
  getIndexRoute,
  putIndexRoute,
  deleteIndexRoute,
  headIndexRoute,
  getDataStreamNameRoute,
  putDataStreamNameRoute,
  deleteDataStreamNameRoute,
  putCreateFromSourceDestRoute,
  postCreateFromSourceDestRoute,
  getDataStreamStatsRoute,
  getDataStreamNameStatsRoute,
  getIndexAliasNameRoute,
  putIndexAliasNameRoute,
  postIndexAliasNameRoute,
  deleteIndexAliasNameRoute,
  headIndexAliasNameRoute,
  putIndexAliasesNameRoute,
  postIndexAliasesNameRoute,
  deleteIndexAliasesNameRoute,
  getDataStreamNameLifecycleRoute,
  putDataStreamNameLifecycleRoute,
  deleteDataStreamNameLifecycleRoute,
  getDataStreamNameOptionsRoute,
  putDataStreamNameOptionsRoute,
  deleteDataStreamNameOptionsRoute,
  getIndexTemplateNameRoute,
  putIndexTemplateNameRoute,
  postIndexTemplateNameRoute,
  deleteIndexTemplateNameRoute,
  headIndexTemplateNameRoute,
  getTemplateNameRoute,
  putTemplateNameRoute,
  postTemplateNameRoute,
  deleteTemplateNameRoute,
  headTemplateNameRoute,
  postIndexDiskUsageRoute,
  postIndexDownsampleTargetIndexRoute,
  getAliasNameRoute,
  headAliasNameRoute,
  getIndexLifecycleExplainRoute,
  getIndexFieldUsageStatsRoute,
  getFlushRoute,
  postFlushRoute,
  getIndexFlushRoute,
  postIndexFlushRoute,
  postForcemergeRoute,
  postIndexForcemergeRoute,
  getAliasRoute,
  getIndexAliasRoute,
  getLifecycleStatsRoute,
  getDataStreamRoute,
  getDataStreamNameMappingsRoute,
  putDataStreamNameMappingsRoute,
  getDataStreamNameSettingsRoute,
  putDataStreamNameSettingsRoute,
  getMappingFieldFieldsRoute,
  getIndexMappingFieldFieldsRoute,
  getIndexTemplateRoute,
  getMappingRoute,
  getIndexMappingRoute,
  putIndexMappingRoute,
  postIndexMappingRoute,
  getMigrationReindexIndexStatusRoute,
  getSettingsRoute,
  putSettingsRoute,
  getIndexSettingsRoute,
  putIndexSettingsRoute,
  getIndexSettingsNameRoute,
  getSettingsNameRoute,
  getTemplateRoute,
  postMigrationReindexRoute,
  postDataStreamMigrateNameRoute,
  postDataStreamModifyRoute,
  postIndexOpenRoute,
  postDataStreamPromoteNameRoute,
  getRecoveryRoute,
  getIndexRecoveryRoute,
  getRefreshRoute,
  postRefreshRoute,
  getIndexRefreshRoute,
  postIndexRefreshRoute,
  getIndexReloadSearchAnalyzersRoute,
  postIndexReloadSearchAnalyzersRoute,
  getResolveClusterRoute,
  getResolveClusterNameRoute,
  getResolveIndexNameRoute,
  postResolveIndexNameRoute,
  postAliasRolloverRoute,
  postAliasRolloverNewIndexRoute,
  getSegmentsRoute,
  getIndexSegmentsRoute,
  getShardStoresRoute,
  getIndexShardStoresRoute,
  putIndexShrinkTargetRoute,
  postIndexShrinkTargetRoute,
  postIndexTemplateSimulateIndexNameRoute,
  postIndexTemplateSimulateRoute,
  postIndexTemplateSimulateNameRoute,
  putIndexSplitTargetRoute,
  postIndexSplitTargetRoute,
  getStatsRoute,
  getStatsMetricRoute,
  getIndexStatsRoute,
  getIndexStatsMetricRoute,
  postAliasesRoute,
  getValidateQueryRoute,
  postValidateQueryRoute,
  getIndexValidateQueryRoute,
  postIndexValidateQueryRoute,
  postInferenceChatCompletionInferenceIdRoute,
  postInferenceChatCompletionInferenceIdStreamRoute,
  postInferenceCompletionInferenceIdRoute,
  postInferenceDecisionInferenceIdRoute,
  getInferenceInferenceIdRoute,
  putInferenceInferenceIdRoute,
  postInferenceInferenceIdRoute,
  deleteInferenceInferenceIdRoute,
  getInferenceTaskTypeInferenceIdRoute,
  putInferenceTaskTypeInferenceIdRoute,
  postInferenceTaskTypeInferenceIdRoute,
  deleteInferenceTaskTypeInferenceIdRoute,
  getInferenceRegionPolicyRoute,
  putInferenceRegionPolicyRoute,
  deleteInferenceRegionPolicyRoute,
  postInferenceDocumentExtractionInferenceIdRoute,
  postInferenceEmbeddingInferenceIdRoute,
  getInferenceRoute,
  getInferenceTaskTypeAllRoute,
  putInferenceTaskTypeAi21InferenceIdRoute,
  putInferenceTaskTypeAlibabacloudInferenceIdRoute,
  putInferenceTaskTypeAmazonbedrockInferenceIdRoute,
  putInferenceTaskTypeAmazonsagemakerInferenceIdRoute,
  putInferenceTaskTypeAnthropicInferenceIdRoute,
  putInferenceTaskTypeAzureaistudioInferenceIdRoute,
  putInferenceTaskTypeAzureopenaiInferenceIdRoute,
  putInferenceTaskTypeCohereInferenceIdRoute,
  putInferenceTaskTypeContextualaiInferenceIdRoute,
  putInferenceTaskTypeCustomInferenceIdRoute,
  putInferenceTaskTypeDeepseekInferenceIdRoute,
  putInferenceTaskTypeElasticsearchInferenceIdRoute,
  putInferenceTaskTypeElserInferenceIdRoute,
  putInferenceTaskTypeFireworksaiInferenceIdRoute,
  putInferenceTaskTypeGoogleaistudioInferenceIdRoute,
  putInferenceTaskTypeGooglevertexaiInferenceIdRoute,
  putInferenceTaskTypeGroqInferenceIdRoute,
  putInferenceTaskTypeHuggingfaceInferenceIdRoute,
  putInferenceTaskTypeJinaaiInferenceIdRoute,
  putInferenceTaskTypeLlamaInferenceIdRoute,
  putInferenceTaskTypeMistralInferenceIdRoute,
  putInferenceTaskTypeNvidiaInferenceIdRoute,
  putInferenceTaskTypeOpenaiInferenceIdRoute,
  putInferenceTaskTypeOpenshiftaiInferenceIdRoute,
  putInferenceTaskTypeVoyageaiInferenceIdRoute,
  putInferenceTaskTypeWatsonxInferenceIdRoute,
  postInferenceRerankInferenceIdRoute,
  postInferenceSparseEmbeddingInferenceIdRoute,
  postInferenceCompletionInferenceIdStreamRoute,
  postInferenceTextEmbeddingInferenceIdRoute,
  putInferenceInferenceIdUpdateRoute,
  putInferenceTaskTypeInferenceIdUpdateRoute,
  getRoute,
  headRoute,
  getIngestGeoipDatabaseIdRoute,
  putIngestGeoipDatabaseIdRoute,
  deleteIngestGeoipDatabaseIdRoute,
  getIngestIpLocationDatabaseIdRoute,
  putIngestIpLocationDatabaseIdRoute,
  deleteIngestIpLocationDatabaseIdRoute,
  getIngestPipelineIdRoute,
  putIngestPipelineIdRoute,
  deleteIngestPipelineIdRoute,
  getIngestGeoipStatsRoute,
  getIngestGeoipDatabaseRoute,
  getIngestIpLocationDatabaseRoute,
  getIngestPipelineRoute,
  getIngestProcessorGrokRoute,
  getIngestPipelineSimulateRoute,
  postIngestPipelineSimulateRoute,
  getIngestPipelineIdSimulateRoute,
  postIngestPipelineIdSimulateRoute,
  getIndexKnnEvalRoute,
  postIndexKnnEvalRoute,
  getLicenseRoute,
  putLicenseRoute,
  postLicenseRoute,
  deleteLicenseRoute,
  getLicenseBasicStatusRoute,
  getLicenseTrialStatusRoute,
  postLicenseStartBasicRoute,
  postLicenseStartTrialRoute,
  getReindexRoute,
  postReindexRoute,
  getLogstashPipelineIdRoute,
  putLogstashPipelineIdRoute,
  deleteLogstashPipelineIdRoute,
  getLogstashPipelineRoute,
  getMgetRoute,
  postMgetRoute,
  getIndexMgetRoute,
  postIndexMgetRoute,
  getMigrationDeprecationsRoute,
  getIndexMigrationDeprecationsRoute,
  getMigrationSystemFeaturesRoute,
  postMigrationSystemFeaturesRoute,
  postMlTrainedModelsModelIdDeploymentCacheClearRoute,
  postMlAnomalyDetectorsJobIdCloseRoute,
  getMlCalendarsCalendarIdRoute,
  putMlCalendarsCalendarIdRoute,
  postMlCalendarsCalendarIdRoute,
  deleteMlCalendarsCalendarIdRoute,
  deleteMlCalendarsCalendarIdEventsEventIdRoute,
  putMlCalendarsCalendarIdJobsJobIdRoute,
  deleteMlCalendarsCalendarIdJobsJobIdRoute,
  getMlDataFrameAnalyticsIdRoute,
  putMlDataFrameAnalyticsIdRoute,
  deleteMlDataFrameAnalyticsIdRoute,
  getMlDatafeedsDatafeedIdRoute,
  putMlDatafeedsDatafeedIdRoute,
  deleteMlDatafeedsDatafeedIdRoute,
  deleteMlDeleteExpiredDataJobIdRoute,
  deleteMlDeleteExpiredDataRoute,
  getMlFiltersFilterIdRoute,
  putMlFiltersFilterIdRoute,
  deleteMlFiltersFilterIdRoute,
  postMlAnomalyDetectorsJobIdForecastRoute,
  deleteMlAnomalyDetectorsJobIdForecastRoute,
  deleteMlAnomalyDetectorsJobIdForecastForecastIdRoute,
  getMlAnomalyDetectorsJobIdRoute,
  putMlAnomalyDetectorsJobIdRoute,
  deleteMlAnomalyDetectorsJobIdRoute,
  getMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdRoute,
  postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdRoute,
  deleteMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdRoute,
  getMlTrainedModelsModelIdRoute,
  putMlTrainedModelsModelIdRoute,
  deleteMlTrainedModelsModelIdRoute,
  putMlTrainedModelsModelIdModelAliasesModelAliasRoute,
  deleteMlTrainedModelsModelIdModelAliasesModelAliasRoute,
  postMlAnomalyDetectorsEstimateModelMemoryRoute,
  postMlDataFrameEvaluateRoute,
  getMlDataFrameAnalyticsExplainRoute,
  postMlDataFrameAnalyticsExplainRoute,
  getMlDataFrameAnalyticsIdExplainRoute,
  postMlDataFrameAnalyticsIdExplainRoute,
  postMlAnomalyDetectorsJobIdFlushRoute,
  getMlAnomalyDetectorsJobIdResultsBucketsTimestampRoute,
  postMlAnomalyDetectorsJobIdResultsBucketsTimestampRoute,
  getMlAnomalyDetectorsJobIdResultsBucketsRoute,
  postMlAnomalyDetectorsJobIdResultsBucketsRoute,
  getMlCalendarsCalendarIdEventsRoute,
  postMlCalendarsCalendarIdEventsRoute,
  getMlCalendarsRoute,
  postMlCalendarsRoute,
  getMlAnomalyDetectorsJobIdResultsCategoriesCategoryIdRoute,
  postMlAnomalyDetectorsJobIdResultsCategoriesCategoryIdRoute,
  getMlAnomalyDetectorsJobIdResultsCategoriesRoute,
  postMlAnomalyDetectorsJobIdResultsCategoriesRoute,
  getMlDataFrameAnalyticsRoute,
  getMlDataFrameAnalyticsStatsRoute,
  getMlDataFrameAnalyticsIdStatsRoute,
  getMlDatafeedsDatafeedIdStatsRoute,
  getMlDatafeedsStatsRoute,
  getMlDatafeedsRoute,
  getMlFiltersRoute,
  getMlAnomalyDetectorsJobIdResultsInfluencersRoute,
  postMlAnomalyDetectorsJobIdResultsInfluencersRoute,
  getMlAnomalyDetectorsStatsRoute,
  getMlAnomalyDetectorsJobIdStatsRoute,
  getMlAnomalyDetectorsRoute,
  getMlMemoryStatsRoute,
  getMlMemoryNodeIdStatsRoute,
  getMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdUpgradeStatsRoute,
  getMlAnomalyDetectorsJobIdModelSnapshotsRoute,
  postMlAnomalyDetectorsJobIdModelSnapshotsRoute,
  getMlAnomalyDetectorsJobIdResultsOverallBucketsRoute,
  postMlAnomalyDetectorsJobIdResultsOverallBucketsRoute,
  getMlAnomalyDetectorsJobIdResultsRecordsRoute,
  postMlAnomalyDetectorsJobIdResultsRecordsRoute,
  getMlTrainedModelsRoute,
  getMlTrainedModelsModelIdStatsRoute,
  getMlTrainedModelsStatsRoute,
  postMlTrainedModelsModelIdInferRoute,
  getMlInfoRoute,
  postMlAnomalyDetectorsJobIdOpenRoute,
  postMlAnomalyDetectorsJobIdDataRoute,
  getMlDataFrameAnalyticsPreviewRoute,
  postMlDataFrameAnalyticsPreviewRoute,
  getMlDataFrameAnalyticsIdPreviewRoute,
  postMlDataFrameAnalyticsIdPreviewRoute,
  getMlDatafeedsDatafeedIdPreviewRoute,
  postMlDatafeedsDatafeedIdPreviewRoute,
  getMlDatafeedsPreviewRoute,
  postMlDatafeedsPreviewRoute,
  putMlTrainedModelsModelIdDefinitionPartRoute,
  putMlTrainedModelsModelIdVocabularyRoute,
  postMlAnomalyDetectorsJobIdResetRoute,
  postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdRevertRoute,
  postMlSetUpgradeModeRoute,
  postMlDataFrameAnalyticsIdStartRoute,
  postMlDatafeedsDatafeedIdStartRoute,
  postMlTrainedModelsModelIdDeploymentStartRoute,
  postMlDataFrameAnalyticsIdStopRoute,
  postMlDatafeedsDatafeedIdStopRoute,
  postMlTrainedModelsModelIdDeploymentStopRoute,
  postMlDataFrameAnalyticsIdUpdateRoute,
  postMlDatafeedsDatafeedIdUpdateRoute,
  postMlFiltersFilterIdUpdateRoute,
  postMlAnomalyDetectorsJobIdUpdateRoute,
  postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdUpdateRoute,
  postMlTrainedModelsModelIdDeploymentUpdateRoute,
  postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdUpgradeRoute,
  getMsearchRoute,
  postMsearchRoute,
  getIndexMsearchRoute,
  postIndexMsearchRoute,
  getMsearchTemplateRoute,
  postMsearchTemplateRoute,
  getIndexMsearchTemplateRoute,
  postIndexMsearchTemplateRoute,
  getMtermvectorsRoute,
  postMtermvectorsRoute,
  getIndexMtermvectorsRoute,
  postIndexMtermvectorsRoute,
  deleteNodesNodeIdRepositoriesMeteringMaxArchiveVersionRoute,
  getNodesNodeIdRepositoriesMeteringRoute,
  getNodesHotThreadsRoute,
  getNodesNodeIdHotThreadsRoute,
  getNodesRoute,
  getNodesNodeIdRoute,
  getNodesMetricRoute,
  getNodesNodeIdMetricRoute,
  postNodesReloadSecureSettingsRoute,
  postNodesNodeIdReloadSecureSettingsRoute,
  getNodesStatsRoute,
  getNodesNodeIdStatsRoute,
  getNodesStatsMetricRoute,
  getNodesNodeIdStatsMetricRoute,
  getNodesStatsMetricIndexMetricRoute,
  getNodesNodeIdStatsMetricIndexMetricRoute,
  getNodesUsageRoute,
  getNodesNodeIdUsageRoute,
  getNodesUsageMetricRoute,
  getNodesNodeIdUsageMetricRoute,
  postIndexPitRoute,
  getPrometheusApiV1LabelNameValuesRoute,
  getPrometheusIndexApiV1LabelNameValuesRoute,
  getPrometheusApiV1LabelsRoute,
  postPrometheusApiV1LabelsRoute,
  getPrometheusIndexApiV1LabelsRoute,
  postPrometheusIndexApiV1LabelsRoute,
  getPrometheusApiV1MetadataRoute,
  getPrometheusIndexApiV1MetadataRoute,
  getPrometheusApiV1QueryRoute,
  postPrometheusApiV1QueryRoute,
  getPrometheusIndexApiV1QueryRoute,
  postPrometheusIndexApiV1QueryRoute,
  getPrometheusApiV1QueryExemplarsRoute,
  postPrometheusApiV1QueryExemplarsRoute,
  getPrometheusIndexApiV1QueryExemplarsRoute,
  postPrometheusIndexApiV1QueryExemplarsRoute,
  getPrometheusApiV1QueryRangeRoute,
  postPrometheusApiV1QueryRangeRoute,
  getPrometheusIndexApiV1QueryRangeRoute,
  postPrometheusIndexApiV1QueryRangeRoute,
  postPrometheusApiV1WriteRoute,
  postPrometheusMetricsDatasetApiV1WriteRoute,
  postPrometheusMetricsDatasetNamespaceApiV1WriteRoute,
  getPrometheusApiV1SeriesRoute,
  postPrometheusApiV1SeriesRoute,
  getPrometheusIndexApiV1SeriesRoute,
  postPrometheusIndexApiV1SeriesRoute,
  getPrometheusApiV1StatusBuildinfoRoute,
  getPrometheusIndexApiV1StatusBuildinfoRoute,
  putScriptsIdContextRoute,
  postScriptsIdContextRoute,
  getQueryRulesRulesetIdRuleRuleIdRoute,
  putQueryRulesRulesetIdRuleRuleIdRoute,
  deleteQueryRulesRulesetIdRuleRuleIdRoute,
  getQueryRulesRulesetIdRoute,
  putQueryRulesRulesetIdRoute,
  deleteQueryRulesRulesetIdRoute,
  getQueryRulesRoute,
  postQueryRulesRulesetIdTestRoute,
  getRankEvalRoute,
  postRankEvalRoute,
  getIndexRankEvalRoute,
  postIndexRankEvalRoute,
  postReindexTaskIdRethrottleRoute,
  getRenderTemplateRoute,
  postRenderTemplateRoute,
  getRenderTemplateIdRoute,
  postRenderTemplateIdRoute,
  getRollupJobIdRoute,
  putRollupJobIdRoute,
  deleteRollupJobIdRoute,
  getRollupJobRoute,
  getRollupDataIdRoute,
  getRollupDataRoute,
  getIndexRollupDataRoute,
  getIndexRollupSearchRoute,
  postIndexRollupSearchRoute,
  postRollupJobIdStartRoute,
  postRollupJobIdStopRoute,
  getScriptsPainlessExecuteRoute,
  postScriptsPainlessExecuteRoute,
  getSearchRoute,
  postSearchRoute,
  getIndexSearchRoute,
  postIndexSearchRoute,
  getApplicationSearchApplicationNameRoute,
  putApplicationSearchApplicationNameRoute,
  deleteApplicationSearchApplicationNameRoute,
  getApplicationAnalyticsNameRoute,
  putApplicationAnalyticsNameRoute,
  deleteApplicationAnalyticsNameRoute,
  getApplicationAnalyticsRoute,
  getApplicationSearchApplicationRoute,
  postApplicationAnalyticsCollectionNameEventEventTypeRoute,
  postApplicationSearchApplicationNameRenderQueryRoute,
  getApplicationSearchApplicationNameSearchRoute,
  postApplicationSearchApplicationNameSearchRoute,
  getIndexMvtFieldZoomXYRoute,
  postIndexMvtFieldZoomXYRoute,
  getSearchShardsRoute,
  postSearchShardsRoute,
  getIndexSearchShardsRoute,
  postIndexSearchShardsRoute,
  getSearchTemplateRoute,
  postSearchTemplateRoute,
  getIndexSearchTemplateRoute,
  postIndexSearchTemplateRoute,
  getSearchableSnapshotsCacheStatsRoute,
  getSearchableSnapshotsNodeIdCacheStatsRoute,
  postSearchableSnapshotsCacheClearRoute,
  postIndexSearchableSnapshotsCacheClearRoute,
  postSnapshotRepositorySnapshotMountRoute,
  getSearchableSnapshotsStatsRoute,
  getIndexSearchableSnapshotsStatsRoute,
  postSecurityProfileActivateRoute,
  getSecurityAuthenticateRoute,
  getSecurityRoleRoute,
  postSecurityRoleRoute,
  deleteSecurityRoleRoute,
  postSecurityApiKeyBulkUpdateRoute,
  putSecurityUserUsernamePasswordRoute,
  postSecurityUserUsernamePasswordRoute,
  putSecurityUserPasswordRoute,
  postSecurityUserPasswordRoute,
  postSecurityApiKeyIdsClearCacheRoute,
  postSecurityPrivilegeApplicationClearCacheRoute,
  postSecurityRealmRealmsClearCacheRoute,
  postSecurityRoleNameClearCacheRoute,
  postSecurityServiceNamespaceServiceCredentialTokenNameClearCacheRoute,
  putSecurityApiKeyCloneRoute,
  postSecurityApiKeyCloneRoute,
  getSecurityApiKeyRoute,
  putSecurityApiKeyRoute,
  postSecurityApiKeyRoute,
  deleteSecurityApiKeyRoute,
  postSecurityCrossClusterApiKeyRoute,
  putSecurityServiceNamespaceServiceCredentialTokenNameRoute,
  postSecurityServiceNamespaceServiceCredentialTokenNameRoute,
  deleteSecurityServiceNamespaceServiceCredentialTokenNameRoute,
  postSecurityServiceNamespaceServiceCredentialTokenRoute,
  postSecurityDelegatePkiRoute,
  getSecurityPrivilegeApplicationNameRoute,
  deleteSecurityPrivilegeApplicationNameRoute,
  getSecurityRoleNameRoute,
  putSecurityRoleNameRoute,
  postSecurityRoleNameRoute,
  deleteSecurityRoleNameRoute,
  getSecurityRoleMappingNameRoute,
  putSecurityRoleMappingNameRoute,
  postSecurityRoleMappingNameRoute,
  deleteSecurityRoleMappingNameRoute,
  getSecurityUserUsernameRoute,
  putSecurityUserUsernameRoute,
  postSecurityUserUsernameRoute,
  deleteSecurityUserUsernameRoute,
  getSecurityServiceNamespaceServiceRoute,
  putSecurityServiceNamespaceServiceRoute,
  deleteSecurityServiceNamespaceServiceRoute,
  putSecurityUserUsernameDisableRoute,
  postSecurityUserUsernameDisableRoute,
  putSecurityProfileUidDisableRoute,
  postSecurityProfileUidDisableRoute,
  putSecurityUserUsernameEnableRoute,
  postSecurityUserUsernameEnableRoute,
  putSecurityProfileUidEnableRoute,
  postSecurityProfileUidEnableRoute,
  getSecurityEnrollKibanaRoute,
  getSecurityEnrollNodeRoute,
  getSecurityPrivilegeBuiltinRoute,
  getSecurityPrivilegeRoute,
  putSecurityPrivilegeRoute,
  postSecurityPrivilegeRoute,
  getSecurityPrivilegeApplicationRoute,
  getSecurityRoleMappingRoute,
  getSecurityServiceNamespaceRoute,
  getSecurityServiceRoute,
  getSecurityServiceNamespaceServiceCredentialRoute,
  getSecuritySettingsRoute,
  putSecuritySettingsRoute,
  getSecurityStatsRoute,
  postSecurityOauth2TokenRoute,
  deleteSecurityOauth2TokenRoute,
  getSecurityUserRoute,
  getSecurityUserPrivilegesRoute,
  getSecurityProfileUidRoute,
  postSecurityApiKeyGrantRoute,
  getSecurityUserHasPrivilegesRoute,
  postSecurityUserHasPrivilegesRoute,
  getSecurityUserUserHasPrivilegesRoute,
  postSecurityUserUserHasPrivilegesRoute,
  getSecurityProfileHasPrivilegesRoute,
  postSecurityProfileHasPrivilegesRoute,
  postSecurityOidcAuthenticateRoute,
  postSecurityOidcLogoutRoute,
  postSecurityOidcPrepareRoute,
  getSecurityQueryApiKeyRoute,
  postSecurityQueryApiKeyRoute,
  getSecurityQueryRoleRoute,
  postSecurityQueryRoleRoute,
  getSecurityQueryUserRoute,
  postSecurityQueryUserRoute,
  postSecuritySamlAuthenticateRoute,
  postSecuritySamlCompleteLogoutRoute,
  postSecuritySamlInvalidateRoute,
  postSecuritySamlLogoutRoute,
  postSecuritySamlPrepareRoute,
  getSecuritySamlMetadataRealmNameRoute,
  getSecurityProfileSuggestRoute,
  postSecurityProfileSuggestRoute,
  putSecurityApiKeyIdRoute,
  putSecurityCrossClusterApiKeyIdRoute,
  putSecurityProfileUidDataRoute,
  postSecurityProfileUidDataRoute,
  getIngestSimulateRoute,
  postIngestSimulateRoute,
  getIngestIndexSimulateRoute,
  postIngestIndexSimulateRoute,
  getSlmPolicyPolicyIdRoute,
  putSlmPolicyPolicyIdRoute,
  deleteSlmPolicyPolicyIdRoute,
  putSlmPolicyPolicyIdExecuteRoute,
  postSlmExecuteRetentionRoute,
  getSlmPolicyRoute,
  getSlmStatsRoute,
  getSlmStatusRoute,
  postSlmStartRoute,
  postSlmStopRoute,
  postSnapshotRepositoryCleanupRoute,
  putSnapshotRepositorySnapshotCloneTargetSnapshotRoute,
  getSnapshotRepositorySnapshotRoute,
  putSnapshotRepositorySnapshotRoute,
  postSnapshotRepositorySnapshotRoute,
  deleteSnapshotRepositorySnapshotRoute,
  getSnapshotRepositoryRoute,
  putSnapshotRepositoryRoute,
  postSnapshotRepositoryRoute,
  deleteSnapshotRepositoryRoute,
  getSnapshotRoute,
  postSnapshotRepositoryAnalyzeRoute,
  postSnapshotRepositoryVerifyIntegrityRoute,
  postSnapshotRepositorySnapshotRestoreRoute,
  getSnapshotStatusRoute,
  getSnapshotRepositoryStatusRoute,
  getSnapshotRepositorySnapshotStatusRoute,
  postSnapshotRepositoryVerifyRoute,
  postSqlCloseRoute,
  deleteSqlAsyncDeleteIdRoute,
  getSqlAsyncIdRoute,
  getSqlAsyncStatusIdRoute,
  getSqlRoute,
  postSqlRoute,
  getSqlTranslateRoute,
  postSqlTranslateRoute,
  getSslCertificatesRoute,
  postStreamsNameDisableRoute,
  postStreamsNameEnableRoute,
  getStreamsStatusRoute,
  getSynonymsIdRoute,
  putSynonymsIdRoute,
  deleteSynonymsIdRoute,
  getSynonymsSetIdRuleIdRoute,
  putSynonymsSetIdRuleIdRoute,
  deleteSynonymsSetIdRuleIdRoute,
  getSynonymsRoute,
  postTasksCancelRoute,
  postTasksTaskIdCancelRoute,
  getTasksTaskIdRoute,
  getTasksRoute,
  getIndexTermsEnumRoute,
  postIndexTermsEnumRoute,
  getIndexTermvectorsIdRoute,
  postIndexTermvectorsIdRoute,
  getIndexTermvectorsRoute,
  postIndexTermvectorsRoute,
  getTextStructureFindFieldStructureRoute,
  getTextStructureFindMessageStructureRoute,
  postTextStructureFindMessageStructureRoute,
  postTextStructureFindStructureRoute,
  getTextStructureTestGrokPatternRoute,
  postTextStructureTestGrokPatternRoute,
  getTransformTransformIdRoute,
  putTransformTransformIdRoute,
  deleteTransformTransformIdRoute,
  getTransformNodeStatsRoute,
  getTransformRoute,
  getTransformTransformIdStatsRoute,
  getTransformTransformIdPreviewRoute,
  postTransformTransformIdPreviewRoute,
  getTransformPreviewRoute,
  postTransformPreviewRoute,
  postTransformTransformIdResetRoute,
  postTransformTransformIdScheduleNowRoute,
  postTransformSetUpgradeModeRoute,
  postTransformTransformIdStartRoute,
  postTransformTransformIdStopRoute,
  postTransformTransformIdUpdateRoute,
  postTransformUpgradeRoute,
  postIndexUpdateIdRoute,
  postIndexUpdateByQueryRoute,
  postUpdateByQueryTaskIdRethrottleRoute,
  putWatcherWatchWatchIdAckRoute,
  postWatcherWatchWatchIdAckRoute,
  putWatcherWatchWatchIdAckActionIdRoute,
  postWatcherWatchWatchIdAckActionIdRoute,
  putWatcherWatchWatchIdActivateRoute,
  postWatcherWatchWatchIdActivateRoute,
  putWatcherWatchWatchIdDeactivateRoute,
  postWatcherWatchWatchIdDeactivateRoute,
  getWatcherWatchIdRoute,
  putWatcherWatchIdRoute,
  postWatcherWatchIdRoute,
  deleteWatcherWatchIdRoute,
  putWatcherWatchIdExecuteRoute,
  postWatcherWatchIdExecuteRoute,
  putWatcherWatchExecuteRoute,
  postWatcherWatchExecuteRoute,
  getWatcherSettingsRoute,
  putWatcherSettingsRoute,
  getWatcherQueryWatchesRoute,
  postWatcherQueryWatchesRoute,
  postWatcherStartRoute,
  getWatcherStatsRoute,
  getWatcherStatsMetricRoute,
  postWatcherStopRoute,
  getXpackRoute,
  getXpackUsageRoute,
} from './routes'
import {
  getAsyncSearchIdRouteHandler,
  deleteAsyncSearchIdRouteHandler,
  getAsyncSearchStatusIdRouteHandler,
  postAsyncSearchRouteHandler,
  postIndexAsyncSearchRouteHandler,
  putBulkRouteHandler,
  postBulkRouteHandler,
  putIndexBulkRouteHandler,
  postIndexBulkRouteHandler,
  postReindexTaskIdCancelRouteHandler,
  getCatAliasesRouteHandler,
  getCatAliasesNameRouteHandler,
  getCatAllocationRouteHandler,
  getCatAllocationNodeIdRouteHandler,
  getCatCircuitBreakerRouteHandler,
  getCatCircuitBreakerCircuitBreakerPatternsRouteHandler,
  getCatComponentTemplatesRouteHandler,
  getCatComponentTemplatesNameRouteHandler,
  getCatCountRouteHandler,
  postCatCountRouteHandler,
  getCatCountIndexRouteHandler,
  postCatCountIndexRouteHandler,
  getCatFielddataRouteHandler,
  getCatFielddataFieldsRouteHandler,
  getCatHealthRouteHandler,
  getCatRouteHandler,
  getCatIndicesRouteHandler,
  getCatIndicesIndexRouteHandler,
  getCatMasterRouteHandler,
  getCatMlDataFrameAnalyticsRouteHandler,
  getCatMlDataFrameAnalyticsIdRouteHandler,
  getCatMlDatafeedsRouteHandler,
  getCatMlDatafeedsDatafeedIdRouteHandler,
  getCatMlAnomalyDetectorsRouteHandler,
  getCatMlAnomalyDetectorsJobIdRouteHandler,
  getCatMlTrainedModelsRouteHandler,
  getCatMlTrainedModelsModelIdRouteHandler,
  getCatNodeattrsRouteHandler,
  getCatNodesRouteHandler,
  getCatPendingTasksRouteHandler,
  getCatPluginsRouteHandler,
  getCatRecoveryRouteHandler,
  getCatRecoveryIndexRouteHandler,
  getCatRepositoriesRouteHandler,
  getCatSegmentsRouteHandler,
  getCatSegmentsIndexRouteHandler,
  getCatShardsRouteHandler,
  getCatShardsIndexRouteHandler,
  getCatSnapshotsRouteHandler,
  getCatSnapshotsRepositoryRouteHandler,
  getCatTasksRouteHandler,
  getCatTemplatesRouteHandler,
  getCatTemplatesNameRouteHandler,
  getCatThreadPoolRouteHandler,
  getCatThreadPoolThreadPoolPatternsRouteHandler,
  getCatTransformsRouteHandler,
  getCatTransformsTransformIdRouteHandler,
  getCcrAutoFollowNameRouteHandler,
  putCcrAutoFollowNameRouteHandler,
  deleteCcrAutoFollowNameRouteHandler,
  putIndexCcrFollowRouteHandler,
  getIndexCcrInfoRouteHandler,
  getIndexCcrStatsRouteHandler,
  postIndexCcrForgetFollowerRouteHandler,
  getCcrAutoFollowRouteHandler,
  postCcrAutoFollowNamePauseRouteHandler,
  postIndexCcrPauseFollowRouteHandler,
  postCcrAutoFollowNameResumeRouteHandler,
  postIndexCcrResumeFollowRouteHandler,
  getCcrStatsRouteHandler,
  postIndexCcrUnfollowRouteHandler,
  getSearchScrollRouteHandler,
  postSearchScrollRouteHandler,
  deleteSearchScrollRouteHandler,
  getSearchScrollScrollIdRouteHandler,
  postSearchScrollScrollIdRouteHandler,
  deleteSearchScrollScrollIdRouteHandler,
  deletePitRouteHandler,
  getClusterAllocationExplainRouteHandler,
  postClusterAllocationExplainRouteHandler,
  getComponentTemplateNameRouteHandler,
  putComponentTemplateNameRouteHandler,
  postComponentTemplateNameRouteHandler,
  deleteComponentTemplateNameRouteHandler,
  headComponentTemplateNameRouteHandler,
  postClusterVotingConfigExclusionsRouteHandler,
  deleteClusterVotingConfigExclusionsRouteHandler,
  getComponentTemplateRouteHandler,
  getClusterSettingsRouteHandler,
  putClusterSettingsRouteHandler,
  getClusterHealthRouteHandler,
  getClusterHealthIndexRouteHandler,
  getInfoTargetRouteHandler,
  getClusterPendingTasksRouteHandler,
  getRemoteInfoRouteHandler,
  postClusterRerouteRouteHandler,
  getClusterStateRouteHandler,
  getClusterStateMetricRouteHandler,
  getClusterStateMetricIndexRouteHandler,
  getClusterStatsRouteHandler,
  getClusterStatsNodesNodeIdRouteHandler,
  putConnectorConnectorIdCheckInRouteHandler,
  getConnectorConnectorIdRouteHandler,
  putConnectorConnectorIdRouteHandler,
  deleteConnectorConnectorIdRouteHandler,
  getConnectorRouteHandler,
  putConnectorRouteHandler,
  postConnectorRouteHandler,
  putConnectorSyncJobConnectorSyncJobIdCancelRouteHandler,
  putConnectorSyncJobConnectorSyncJobIdCheckInRouteHandler,
  putConnectorSyncJobConnectorSyncJobIdClaimRouteHandler,
  getConnectorSyncJobConnectorSyncJobIdRouteHandler,
  deleteConnectorSyncJobConnectorSyncJobIdRouteHandler,
  putConnectorSyncJobConnectorSyncJobIdErrorRouteHandler,
  getConnectorSyncJobRouteHandler,
  postConnectorSyncJobRouteHandler,
  putConnectorSyncJobConnectorSyncJobIdStatsRouteHandler,
  putConnectorConnectorIdFilteringActivateRouteHandler,
  putConnectorConnectorIdApiKeyIdRouteHandler,
  putConnectorConnectorIdConfigurationRouteHandler,
  putConnectorConnectorIdErrorRouteHandler,
  putConnectorConnectorIdFeaturesRouteHandler,
  putConnectorConnectorIdFilteringRouteHandler,
  putConnectorConnectorIdFilteringValidationRouteHandler,
  putConnectorConnectorIdIndexNameRouteHandler,
  putConnectorConnectorIdNameRouteHandler,
  putConnectorConnectorIdNativeRouteHandler,
  putConnectorConnectorIdPipelineRouteHandler,
  putConnectorConnectorIdSchedulingRouteHandler,
  putConnectorConnectorIdServiceTypeRouteHandler,
  putConnectorConnectorIdStatusRouteHandler,
  getCountRouteHandler,
  postCountRouteHandler,
  getIndexCountRouteHandler,
  postIndexCountRouteHandler,
  putIndexCreateIdRouteHandler,
  postIndexCreateIdRouteHandler,
  postDanglingIndexUuidRouteHandler,
  deleteDanglingIndexUuidRouteHandler,
  getDanglingRouteHandler,
  getIndexDocIdRouteHandler,
  putIndexDocIdRouteHandler,
  postIndexDocIdRouteHandler,
  deleteIndexDocIdRouteHandler,
  headIndexDocIdRouteHandler,
  postIndexDeleteByQueryRouteHandler,
  postDeleteByQueryTaskIdRethrottleRouteHandler,
  getScriptsIdRouteHandler,
  putScriptsIdRouteHandler,
  postScriptsIdRouteHandler,
  deleteScriptsIdRouteHandler,
  postEncryptionResetRouteHandler,
  getEnrichPolicyNameRouteHandler,
  putEnrichPolicyNameRouteHandler,
  deleteEnrichPolicyNameRouteHandler,
  putEnrichPolicyNameExecuteRouteHandler,
  getEnrichPolicyRouteHandler,
  getEnrichStatsRouteHandler,
  getEqlSearchIdRouteHandler,
  deleteEqlSearchIdRouteHandler,
  getEqlSearchStatusIdRouteHandler,
  getIndexEqlSearchRouteHandler,
  postIndexEqlSearchRouteHandler,
  postQueryAsyncRouteHandler,
  getQueryAsyncIdRouteHandler,
  deleteQueryAsyncIdRouteHandler,
  postQueryAsyncIdStopRouteHandler,
  getQueryDataSourceNameRouteHandler,
  putQueryDataSourceNameRouteHandler,
  deleteQueryDataSourceNameRouteHandler,
  getQueryDatasetNameRouteHandler,
  putQueryDatasetNameRouteHandler,
  deleteQueryDatasetNameRouteHandler,
  getQueryViewNameRouteHandler,
  putQueryViewNameRouteHandler,
  deleteQueryViewNameRouteHandler,
  getQueryDataSourceRouteHandler,
  getQueryDatasetRouteHandler,
  getQueryQueriesIdRouteHandler,
  getQueryViewRouteHandler,
  getQueryQueriesRouteHandler,
  postQueryRouteHandler,
  getIndexSourceIdRouteHandler,
  headIndexSourceIdRouteHandler,
  getIndexExplainIdRouteHandler,
  postIndexExplainIdRouteHandler,
  getFeaturesRouteHandler,
  postFeaturesResetRouteHandler,
  getFieldCapsRouteHandler,
  postFieldCapsRouteHandler,
  getIndexFieldCapsRouteHandler,
  postIndexFieldCapsRouteHandler,
  getIndexFleetGlobalCheckpointsRouteHandler,
  getFleetFleetMsearchRouteHandler,
  postFleetFleetMsearchRouteHandler,
  getIndexFleetFleetMsearchRouteHandler,
  postIndexFleetFleetMsearchRouteHandler,
  getIndexFleetFleetSearchRouteHandler,
  postIndexFleetFleetSearchRouteHandler,
  getReindexTaskIdRouteHandler,
  getScriptContextRouteHandler,
  getScriptLanguageRouteHandler,
  getIndexGraphExploreRouteHandler,
  postIndexGraphExploreRouteHandler,
  getHealthReportRouteHandler,
  getHealthReportFeatureRouteHandler,
  getIlmPolicyPolicyRouteHandler,
  putIlmPolicyPolicyRouteHandler,
  deleteIlmPolicyPolicyRouteHandler,
  getIndexIlmExplainRouteHandler,
  getIlmPolicyRouteHandler,
  getIlmStatusRouteHandler,
  postIlmMigrateToDataTiersRouteHandler,
  postIlmMoveIndexRouteHandler,
  postIndexIlmRemoveRouteHandler,
  postIndexIlmRetryRouteHandler,
  postIlmStartRouteHandler,
  postIlmStopRouteHandler,
  postIndexDocRouteHandler,
  putIndexBlockBlockRouteHandler,
  deleteIndexBlockBlockRouteHandler,
  getAnalyzeRouteHandler,
  postAnalyzeRouteHandler,
  getIndexAnalyzeRouteHandler,
  postIndexAnalyzeRouteHandler,
  postMigrationReindexIndexCancelRouteHandler,
  postCacheClearRouteHandler,
  postIndexCacheClearRouteHandler,
  putIndexCloneTargetRouteHandler,
  postIndexCloneTargetRouteHandler,
  postIndexCloseRouteHandler,
  getIndexRouteHandler,
  putIndexRouteHandler,
  deleteIndexRouteHandler,
  headIndexRouteHandler,
  getDataStreamNameRouteHandler,
  putDataStreamNameRouteHandler,
  deleteDataStreamNameRouteHandler,
  putCreateFromSourceDestRouteHandler,
  postCreateFromSourceDestRouteHandler,
  getDataStreamStatsRouteHandler,
  getDataStreamNameStatsRouteHandler,
  getIndexAliasNameRouteHandler,
  putIndexAliasNameRouteHandler,
  postIndexAliasNameRouteHandler,
  deleteIndexAliasNameRouteHandler,
  headIndexAliasNameRouteHandler,
  putIndexAliasesNameRouteHandler,
  postIndexAliasesNameRouteHandler,
  deleteIndexAliasesNameRouteHandler,
  getDataStreamNameLifecycleRouteHandler,
  putDataStreamNameLifecycleRouteHandler,
  deleteDataStreamNameLifecycleRouteHandler,
  getDataStreamNameOptionsRouteHandler,
  putDataStreamNameOptionsRouteHandler,
  deleteDataStreamNameOptionsRouteHandler,
  getIndexTemplateNameRouteHandler,
  putIndexTemplateNameRouteHandler,
  postIndexTemplateNameRouteHandler,
  deleteIndexTemplateNameRouteHandler,
  headIndexTemplateNameRouteHandler,
  getTemplateNameRouteHandler,
  putTemplateNameRouteHandler,
  postTemplateNameRouteHandler,
  deleteTemplateNameRouteHandler,
  headTemplateNameRouteHandler,
  postIndexDiskUsageRouteHandler,
  postIndexDownsampleTargetIndexRouteHandler,
  getAliasNameRouteHandler,
  headAliasNameRouteHandler,
  getIndexLifecycleExplainRouteHandler,
  getIndexFieldUsageStatsRouteHandler,
  getFlushRouteHandler,
  postFlushRouteHandler,
  getIndexFlushRouteHandler,
  postIndexFlushRouteHandler,
  postForcemergeRouteHandler,
  postIndexForcemergeRouteHandler,
  getAliasRouteHandler,
  getIndexAliasRouteHandler,
  getLifecycleStatsRouteHandler,
  getDataStreamRouteHandler,
  getDataStreamNameMappingsRouteHandler,
  putDataStreamNameMappingsRouteHandler,
  getDataStreamNameSettingsRouteHandler,
  putDataStreamNameSettingsRouteHandler,
  getMappingFieldFieldsRouteHandler,
  getIndexMappingFieldFieldsRouteHandler,
  getIndexTemplateRouteHandler,
  getMappingRouteHandler,
  getIndexMappingRouteHandler,
  putIndexMappingRouteHandler,
  postIndexMappingRouteHandler,
  getMigrationReindexIndexStatusRouteHandler,
  getSettingsRouteHandler,
  putSettingsRouteHandler,
  getIndexSettingsRouteHandler,
  putIndexSettingsRouteHandler,
  getIndexSettingsNameRouteHandler,
  getSettingsNameRouteHandler,
  getTemplateRouteHandler,
  postMigrationReindexRouteHandler,
  postDataStreamMigrateNameRouteHandler,
  postDataStreamModifyRouteHandler,
  postIndexOpenRouteHandler,
  postDataStreamPromoteNameRouteHandler,
  getRecoveryRouteHandler,
  getIndexRecoveryRouteHandler,
  getRefreshRouteHandler,
  postRefreshRouteHandler,
  getIndexRefreshRouteHandler,
  postIndexRefreshRouteHandler,
  getIndexReloadSearchAnalyzersRouteHandler,
  postIndexReloadSearchAnalyzersRouteHandler,
  getResolveClusterRouteHandler,
  getResolveClusterNameRouteHandler,
  getResolveIndexNameRouteHandler,
  postResolveIndexNameRouteHandler,
  postAliasRolloverRouteHandler,
  postAliasRolloverNewIndexRouteHandler,
  getSegmentsRouteHandler,
  getIndexSegmentsRouteHandler,
  getShardStoresRouteHandler,
  getIndexShardStoresRouteHandler,
  putIndexShrinkTargetRouteHandler,
  postIndexShrinkTargetRouteHandler,
  postIndexTemplateSimulateIndexNameRouteHandler,
  postIndexTemplateSimulateRouteHandler,
  postIndexTemplateSimulateNameRouteHandler,
  putIndexSplitTargetRouteHandler,
  postIndexSplitTargetRouteHandler,
  getStatsRouteHandler,
  getStatsMetricRouteHandler,
  getIndexStatsRouteHandler,
  getIndexStatsMetricRouteHandler,
  postAliasesRouteHandler,
  getValidateQueryRouteHandler,
  postValidateQueryRouteHandler,
  getIndexValidateQueryRouteHandler,
  postIndexValidateQueryRouteHandler,
  postInferenceChatCompletionInferenceIdRouteHandler,
  postInferenceChatCompletionInferenceIdStreamRouteHandler,
  postInferenceCompletionInferenceIdRouteHandler,
  postInferenceDecisionInferenceIdRouteHandler,
  getInferenceInferenceIdRouteHandler,
  putInferenceInferenceIdRouteHandler,
  postInferenceInferenceIdRouteHandler,
  deleteInferenceInferenceIdRouteHandler,
  getInferenceTaskTypeInferenceIdRouteHandler,
  putInferenceTaskTypeInferenceIdRouteHandler,
  postInferenceTaskTypeInferenceIdRouteHandler,
  deleteInferenceTaskTypeInferenceIdRouteHandler,
  getInferenceRegionPolicyRouteHandler,
  putInferenceRegionPolicyRouteHandler,
  deleteInferenceRegionPolicyRouteHandler,
  postInferenceDocumentExtractionInferenceIdRouteHandler,
  postInferenceEmbeddingInferenceIdRouteHandler,
  getInferenceRouteHandler,
  getInferenceTaskTypeAllRouteHandler,
  putInferenceTaskTypeAi21InferenceIdRouteHandler,
  putInferenceTaskTypeAlibabacloudInferenceIdRouteHandler,
  putInferenceTaskTypeAmazonbedrockInferenceIdRouteHandler,
  putInferenceTaskTypeAmazonsagemakerInferenceIdRouteHandler,
  putInferenceTaskTypeAnthropicInferenceIdRouteHandler,
  putInferenceTaskTypeAzureaistudioInferenceIdRouteHandler,
  putInferenceTaskTypeAzureopenaiInferenceIdRouteHandler,
  putInferenceTaskTypeCohereInferenceIdRouteHandler,
  putInferenceTaskTypeContextualaiInferenceIdRouteHandler,
  putInferenceTaskTypeCustomInferenceIdRouteHandler,
  putInferenceTaskTypeDeepseekInferenceIdRouteHandler,
  putInferenceTaskTypeElasticsearchInferenceIdRouteHandler,
  putInferenceTaskTypeElserInferenceIdRouteHandler,
  putInferenceTaskTypeFireworksaiInferenceIdRouteHandler,
  putInferenceTaskTypeGoogleaistudioInferenceIdRouteHandler,
  putInferenceTaskTypeGooglevertexaiInferenceIdRouteHandler,
  putInferenceTaskTypeGroqInferenceIdRouteHandler,
  putInferenceTaskTypeHuggingfaceInferenceIdRouteHandler,
  putInferenceTaskTypeJinaaiInferenceIdRouteHandler,
  putInferenceTaskTypeLlamaInferenceIdRouteHandler,
  putInferenceTaskTypeMistralInferenceIdRouteHandler,
  putInferenceTaskTypeNvidiaInferenceIdRouteHandler,
  putInferenceTaskTypeOpenaiInferenceIdRouteHandler,
  putInferenceTaskTypeOpenshiftaiInferenceIdRouteHandler,
  putInferenceTaskTypeVoyageaiInferenceIdRouteHandler,
  putInferenceTaskTypeWatsonxInferenceIdRouteHandler,
  postInferenceRerankInferenceIdRouteHandler,
  postInferenceSparseEmbeddingInferenceIdRouteHandler,
  postInferenceCompletionInferenceIdStreamRouteHandler,
  postInferenceTextEmbeddingInferenceIdRouteHandler,
  putInferenceInferenceIdUpdateRouteHandler,
  putInferenceTaskTypeInferenceIdUpdateRouteHandler,
  getRouteHandler,
  headRouteHandler,
  getIngestGeoipDatabaseIdRouteHandler,
  putIngestGeoipDatabaseIdRouteHandler,
  deleteIngestGeoipDatabaseIdRouteHandler,
  getIngestIpLocationDatabaseIdRouteHandler,
  putIngestIpLocationDatabaseIdRouteHandler,
  deleteIngestIpLocationDatabaseIdRouteHandler,
  getIngestPipelineIdRouteHandler,
  putIngestPipelineIdRouteHandler,
  deleteIngestPipelineIdRouteHandler,
  getIngestGeoipStatsRouteHandler,
  getIngestGeoipDatabaseRouteHandler,
  getIngestIpLocationDatabaseRouteHandler,
  getIngestPipelineRouteHandler,
  getIngestProcessorGrokRouteHandler,
  getIngestPipelineSimulateRouteHandler,
  postIngestPipelineSimulateRouteHandler,
  getIngestPipelineIdSimulateRouteHandler,
  postIngestPipelineIdSimulateRouteHandler,
  getIndexKnnEvalRouteHandler,
  postIndexKnnEvalRouteHandler,
  getLicenseRouteHandler,
  putLicenseRouteHandler,
  postLicenseRouteHandler,
  deleteLicenseRouteHandler,
  getLicenseBasicStatusRouteHandler,
  getLicenseTrialStatusRouteHandler,
  postLicenseStartBasicRouteHandler,
  postLicenseStartTrialRouteHandler,
  getReindexRouteHandler,
  postReindexRouteHandler,
  getLogstashPipelineIdRouteHandler,
  putLogstashPipelineIdRouteHandler,
  deleteLogstashPipelineIdRouteHandler,
  getLogstashPipelineRouteHandler,
  getMgetRouteHandler,
  postMgetRouteHandler,
  getIndexMgetRouteHandler,
  postIndexMgetRouteHandler,
  getMigrationDeprecationsRouteHandler,
  getIndexMigrationDeprecationsRouteHandler,
  getMigrationSystemFeaturesRouteHandler,
  postMigrationSystemFeaturesRouteHandler,
  postMlTrainedModelsModelIdDeploymentCacheClearRouteHandler,
  postMlAnomalyDetectorsJobIdCloseRouteHandler,
  getMlCalendarsCalendarIdRouteHandler,
  putMlCalendarsCalendarIdRouteHandler,
  postMlCalendarsCalendarIdRouteHandler,
  deleteMlCalendarsCalendarIdRouteHandler,
  deleteMlCalendarsCalendarIdEventsEventIdRouteHandler,
  putMlCalendarsCalendarIdJobsJobIdRouteHandler,
  deleteMlCalendarsCalendarIdJobsJobIdRouteHandler,
  getMlDataFrameAnalyticsIdRouteHandler,
  putMlDataFrameAnalyticsIdRouteHandler,
  deleteMlDataFrameAnalyticsIdRouteHandler,
  getMlDatafeedsDatafeedIdRouteHandler,
  putMlDatafeedsDatafeedIdRouteHandler,
  deleteMlDatafeedsDatafeedIdRouteHandler,
  deleteMlDeleteExpiredDataJobIdRouteHandler,
  deleteMlDeleteExpiredDataRouteHandler,
  getMlFiltersFilterIdRouteHandler,
  putMlFiltersFilterIdRouteHandler,
  deleteMlFiltersFilterIdRouteHandler,
  postMlAnomalyDetectorsJobIdForecastRouteHandler,
  deleteMlAnomalyDetectorsJobIdForecastRouteHandler,
  deleteMlAnomalyDetectorsJobIdForecastForecastIdRouteHandler,
  getMlAnomalyDetectorsJobIdRouteHandler,
  putMlAnomalyDetectorsJobIdRouteHandler,
  deleteMlAnomalyDetectorsJobIdRouteHandler,
  getMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdRouteHandler,
  postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdRouteHandler,
  deleteMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdRouteHandler,
  getMlTrainedModelsModelIdRouteHandler,
  putMlTrainedModelsModelIdRouteHandler,
  deleteMlTrainedModelsModelIdRouteHandler,
  putMlTrainedModelsModelIdModelAliasesModelAliasRouteHandler,
  deleteMlTrainedModelsModelIdModelAliasesModelAliasRouteHandler,
  postMlAnomalyDetectorsEstimateModelMemoryRouteHandler,
  postMlDataFrameEvaluateRouteHandler,
  getMlDataFrameAnalyticsExplainRouteHandler,
  postMlDataFrameAnalyticsExplainRouteHandler,
  getMlDataFrameAnalyticsIdExplainRouteHandler,
  postMlDataFrameAnalyticsIdExplainRouteHandler,
  postMlAnomalyDetectorsJobIdFlushRouteHandler,
  getMlAnomalyDetectorsJobIdResultsBucketsTimestampRouteHandler,
  postMlAnomalyDetectorsJobIdResultsBucketsTimestampRouteHandler,
  getMlAnomalyDetectorsJobIdResultsBucketsRouteHandler,
  postMlAnomalyDetectorsJobIdResultsBucketsRouteHandler,
  getMlCalendarsCalendarIdEventsRouteHandler,
  postMlCalendarsCalendarIdEventsRouteHandler,
  getMlCalendarsRouteHandler,
  postMlCalendarsRouteHandler,
  getMlAnomalyDetectorsJobIdResultsCategoriesCategoryIdRouteHandler,
  postMlAnomalyDetectorsJobIdResultsCategoriesCategoryIdRouteHandler,
  getMlAnomalyDetectorsJobIdResultsCategoriesRouteHandler,
  postMlAnomalyDetectorsJobIdResultsCategoriesRouteHandler,
  getMlDataFrameAnalyticsRouteHandler,
  getMlDataFrameAnalyticsStatsRouteHandler,
  getMlDataFrameAnalyticsIdStatsRouteHandler,
  getMlDatafeedsDatafeedIdStatsRouteHandler,
  getMlDatafeedsStatsRouteHandler,
  getMlDatafeedsRouteHandler,
  getMlFiltersRouteHandler,
  getMlAnomalyDetectorsJobIdResultsInfluencersRouteHandler,
  postMlAnomalyDetectorsJobIdResultsInfluencersRouteHandler,
  getMlAnomalyDetectorsStatsRouteHandler,
  getMlAnomalyDetectorsJobIdStatsRouteHandler,
  getMlAnomalyDetectorsRouteHandler,
  getMlMemoryStatsRouteHandler,
  getMlMemoryNodeIdStatsRouteHandler,
  getMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdUpgradeStatsRouteHandler,
  getMlAnomalyDetectorsJobIdModelSnapshotsRouteHandler,
  postMlAnomalyDetectorsJobIdModelSnapshotsRouteHandler,
  getMlAnomalyDetectorsJobIdResultsOverallBucketsRouteHandler,
  postMlAnomalyDetectorsJobIdResultsOverallBucketsRouteHandler,
  getMlAnomalyDetectorsJobIdResultsRecordsRouteHandler,
  postMlAnomalyDetectorsJobIdResultsRecordsRouteHandler,
  getMlTrainedModelsRouteHandler,
  getMlTrainedModelsModelIdStatsRouteHandler,
  getMlTrainedModelsStatsRouteHandler,
  postMlTrainedModelsModelIdInferRouteHandler,
  getMlInfoRouteHandler,
  postMlAnomalyDetectorsJobIdOpenRouteHandler,
  postMlAnomalyDetectorsJobIdDataRouteHandler,
  getMlDataFrameAnalyticsPreviewRouteHandler,
  postMlDataFrameAnalyticsPreviewRouteHandler,
  getMlDataFrameAnalyticsIdPreviewRouteHandler,
  postMlDataFrameAnalyticsIdPreviewRouteHandler,
  getMlDatafeedsDatafeedIdPreviewRouteHandler,
  postMlDatafeedsDatafeedIdPreviewRouteHandler,
  getMlDatafeedsPreviewRouteHandler,
  postMlDatafeedsPreviewRouteHandler,
  putMlTrainedModelsModelIdDefinitionPartRouteHandler,
  putMlTrainedModelsModelIdVocabularyRouteHandler,
  postMlAnomalyDetectorsJobIdResetRouteHandler,
  postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdRevertRouteHandler,
  postMlSetUpgradeModeRouteHandler,
  postMlDataFrameAnalyticsIdStartRouteHandler,
  postMlDatafeedsDatafeedIdStartRouteHandler,
  postMlTrainedModelsModelIdDeploymentStartRouteHandler,
  postMlDataFrameAnalyticsIdStopRouteHandler,
  postMlDatafeedsDatafeedIdStopRouteHandler,
  postMlTrainedModelsModelIdDeploymentStopRouteHandler,
  postMlDataFrameAnalyticsIdUpdateRouteHandler,
  postMlDatafeedsDatafeedIdUpdateRouteHandler,
  postMlFiltersFilterIdUpdateRouteHandler,
  postMlAnomalyDetectorsJobIdUpdateRouteHandler,
  postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdUpdateRouteHandler,
  postMlTrainedModelsModelIdDeploymentUpdateRouteHandler,
  postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdUpgradeRouteHandler,
  getMsearchRouteHandler,
  postMsearchRouteHandler,
  getIndexMsearchRouteHandler,
  postIndexMsearchRouteHandler,
  getMsearchTemplateRouteHandler,
  postMsearchTemplateRouteHandler,
  getIndexMsearchTemplateRouteHandler,
  postIndexMsearchTemplateRouteHandler,
  getMtermvectorsRouteHandler,
  postMtermvectorsRouteHandler,
  getIndexMtermvectorsRouteHandler,
  postIndexMtermvectorsRouteHandler,
  deleteNodesNodeIdRepositoriesMeteringMaxArchiveVersionRouteHandler,
  getNodesNodeIdRepositoriesMeteringRouteHandler,
  getNodesHotThreadsRouteHandler,
  getNodesNodeIdHotThreadsRouteHandler,
  getNodesRouteHandler,
  getNodesNodeIdRouteHandler,
  getNodesMetricRouteHandler,
  getNodesNodeIdMetricRouteHandler,
  postNodesReloadSecureSettingsRouteHandler,
  postNodesNodeIdReloadSecureSettingsRouteHandler,
  getNodesStatsRouteHandler,
  getNodesNodeIdStatsRouteHandler,
  getNodesStatsMetricRouteHandler,
  getNodesNodeIdStatsMetricRouteHandler,
  getNodesStatsMetricIndexMetricRouteHandler,
  getNodesNodeIdStatsMetricIndexMetricRouteHandler,
  getNodesUsageRouteHandler,
  getNodesNodeIdUsageRouteHandler,
  getNodesUsageMetricRouteHandler,
  getNodesNodeIdUsageMetricRouteHandler,
  postIndexPitRouteHandler,
  getPrometheusApiV1LabelNameValuesRouteHandler,
  getPrometheusIndexApiV1LabelNameValuesRouteHandler,
  getPrometheusApiV1LabelsRouteHandler,
  postPrometheusApiV1LabelsRouteHandler,
  getPrometheusIndexApiV1LabelsRouteHandler,
  postPrometheusIndexApiV1LabelsRouteHandler,
  getPrometheusApiV1MetadataRouteHandler,
  getPrometheusIndexApiV1MetadataRouteHandler,
  getPrometheusApiV1QueryRouteHandler,
  postPrometheusApiV1QueryRouteHandler,
  getPrometheusIndexApiV1QueryRouteHandler,
  postPrometheusIndexApiV1QueryRouteHandler,
  getPrometheusApiV1QueryExemplarsRouteHandler,
  postPrometheusApiV1QueryExemplarsRouteHandler,
  getPrometheusIndexApiV1QueryExemplarsRouteHandler,
  postPrometheusIndexApiV1QueryExemplarsRouteHandler,
  getPrometheusApiV1QueryRangeRouteHandler,
  postPrometheusApiV1QueryRangeRouteHandler,
  getPrometheusIndexApiV1QueryRangeRouteHandler,
  postPrometheusIndexApiV1QueryRangeRouteHandler,
  postPrometheusApiV1WriteRouteHandler,
  postPrometheusMetricsDatasetApiV1WriteRouteHandler,
  postPrometheusMetricsDatasetNamespaceApiV1WriteRouteHandler,
  getPrometheusApiV1SeriesRouteHandler,
  postPrometheusApiV1SeriesRouteHandler,
  getPrometheusIndexApiV1SeriesRouteHandler,
  postPrometheusIndexApiV1SeriesRouteHandler,
  getPrometheusApiV1StatusBuildinfoRouteHandler,
  getPrometheusIndexApiV1StatusBuildinfoRouteHandler,
  putScriptsIdContextRouteHandler,
  postScriptsIdContextRouteHandler,
  getQueryRulesRulesetIdRuleRuleIdRouteHandler,
  putQueryRulesRulesetIdRuleRuleIdRouteHandler,
  deleteQueryRulesRulesetIdRuleRuleIdRouteHandler,
  getQueryRulesRulesetIdRouteHandler,
  putQueryRulesRulesetIdRouteHandler,
  deleteQueryRulesRulesetIdRouteHandler,
  getQueryRulesRouteHandler,
  postQueryRulesRulesetIdTestRouteHandler,
  getRankEvalRouteHandler,
  postRankEvalRouteHandler,
  getIndexRankEvalRouteHandler,
  postIndexRankEvalRouteHandler,
  postReindexTaskIdRethrottleRouteHandler,
  getRenderTemplateRouteHandler,
  postRenderTemplateRouteHandler,
  getRenderTemplateIdRouteHandler,
  postRenderTemplateIdRouteHandler,
  getRollupJobIdRouteHandler,
  putRollupJobIdRouteHandler,
  deleteRollupJobIdRouteHandler,
  getRollupJobRouteHandler,
  getRollupDataIdRouteHandler,
  getRollupDataRouteHandler,
  getIndexRollupDataRouteHandler,
  getIndexRollupSearchRouteHandler,
  postIndexRollupSearchRouteHandler,
  postRollupJobIdStartRouteHandler,
  postRollupJobIdStopRouteHandler,
  getScriptsPainlessExecuteRouteHandler,
  postScriptsPainlessExecuteRouteHandler,
  getSearchRouteHandler,
  postSearchRouteHandler,
  getIndexSearchRouteHandler,
  postIndexSearchRouteHandler,
  getApplicationSearchApplicationNameRouteHandler,
  putApplicationSearchApplicationNameRouteHandler,
  deleteApplicationSearchApplicationNameRouteHandler,
  getApplicationAnalyticsNameRouteHandler,
  putApplicationAnalyticsNameRouteHandler,
  deleteApplicationAnalyticsNameRouteHandler,
  getApplicationAnalyticsRouteHandler,
  getApplicationSearchApplicationRouteHandler,
  postApplicationAnalyticsCollectionNameEventEventTypeRouteHandler,
  postApplicationSearchApplicationNameRenderQueryRouteHandler,
  getApplicationSearchApplicationNameSearchRouteHandler,
  postApplicationSearchApplicationNameSearchRouteHandler,
  getIndexMvtFieldZoomXYRouteHandler,
  postIndexMvtFieldZoomXYRouteHandler,
  getSearchShardsRouteHandler,
  postSearchShardsRouteHandler,
  getIndexSearchShardsRouteHandler,
  postIndexSearchShardsRouteHandler,
  getSearchTemplateRouteHandler,
  postSearchTemplateRouteHandler,
  getIndexSearchTemplateRouteHandler,
  postIndexSearchTemplateRouteHandler,
  getSearchableSnapshotsCacheStatsRouteHandler,
  getSearchableSnapshotsNodeIdCacheStatsRouteHandler,
  postSearchableSnapshotsCacheClearRouteHandler,
  postIndexSearchableSnapshotsCacheClearRouteHandler,
  postSnapshotRepositorySnapshotMountRouteHandler,
  getSearchableSnapshotsStatsRouteHandler,
  getIndexSearchableSnapshotsStatsRouteHandler,
  postSecurityProfileActivateRouteHandler,
  getSecurityAuthenticateRouteHandler,
  getSecurityRoleRouteHandler,
  postSecurityRoleRouteHandler,
  deleteSecurityRoleRouteHandler,
  postSecurityApiKeyBulkUpdateRouteHandler,
  putSecurityUserUsernamePasswordRouteHandler,
  postSecurityUserUsernamePasswordRouteHandler,
  putSecurityUserPasswordRouteHandler,
  postSecurityUserPasswordRouteHandler,
  postSecurityApiKeyIdsClearCacheRouteHandler,
  postSecurityPrivilegeApplicationClearCacheRouteHandler,
  postSecurityRealmRealmsClearCacheRouteHandler,
  postSecurityRoleNameClearCacheRouteHandler,
  postSecurityServiceNamespaceServiceCredentialTokenNameClearCacheRouteHandler,
  putSecurityApiKeyCloneRouteHandler,
  postSecurityApiKeyCloneRouteHandler,
  getSecurityApiKeyRouteHandler,
  putSecurityApiKeyRouteHandler,
  postSecurityApiKeyRouteHandler,
  deleteSecurityApiKeyRouteHandler,
  postSecurityCrossClusterApiKeyRouteHandler,
  putSecurityServiceNamespaceServiceCredentialTokenNameRouteHandler,
  postSecurityServiceNamespaceServiceCredentialTokenNameRouteHandler,
  deleteSecurityServiceNamespaceServiceCredentialTokenNameRouteHandler,
  postSecurityServiceNamespaceServiceCredentialTokenRouteHandler,
  postSecurityDelegatePkiRouteHandler,
  getSecurityPrivilegeApplicationNameRouteHandler,
  deleteSecurityPrivilegeApplicationNameRouteHandler,
  getSecurityRoleNameRouteHandler,
  putSecurityRoleNameRouteHandler,
  postSecurityRoleNameRouteHandler,
  deleteSecurityRoleNameRouteHandler,
  getSecurityRoleMappingNameRouteHandler,
  putSecurityRoleMappingNameRouteHandler,
  postSecurityRoleMappingNameRouteHandler,
  deleteSecurityRoleMappingNameRouteHandler,
  getSecurityUserUsernameRouteHandler,
  putSecurityUserUsernameRouteHandler,
  postSecurityUserUsernameRouteHandler,
  deleteSecurityUserUsernameRouteHandler,
  getSecurityServiceNamespaceServiceRouteHandler,
  putSecurityServiceNamespaceServiceRouteHandler,
  deleteSecurityServiceNamespaceServiceRouteHandler,
  putSecurityUserUsernameDisableRouteHandler,
  postSecurityUserUsernameDisableRouteHandler,
  putSecurityProfileUidDisableRouteHandler,
  postSecurityProfileUidDisableRouteHandler,
  putSecurityUserUsernameEnableRouteHandler,
  postSecurityUserUsernameEnableRouteHandler,
  putSecurityProfileUidEnableRouteHandler,
  postSecurityProfileUidEnableRouteHandler,
  getSecurityEnrollKibanaRouteHandler,
  getSecurityEnrollNodeRouteHandler,
  getSecurityPrivilegeBuiltinRouteHandler,
  getSecurityPrivilegeRouteHandler,
  putSecurityPrivilegeRouteHandler,
  postSecurityPrivilegeRouteHandler,
  getSecurityPrivilegeApplicationRouteHandler,
  getSecurityRoleMappingRouteHandler,
  getSecurityServiceNamespaceRouteHandler,
  getSecurityServiceRouteHandler,
  getSecurityServiceNamespaceServiceCredentialRouteHandler,
  getSecuritySettingsRouteHandler,
  putSecuritySettingsRouteHandler,
  getSecurityStatsRouteHandler,
  postSecurityOauth2TokenRouteHandler,
  deleteSecurityOauth2TokenRouteHandler,
  getSecurityUserRouteHandler,
  getSecurityUserPrivilegesRouteHandler,
  getSecurityProfileUidRouteHandler,
  postSecurityApiKeyGrantRouteHandler,
  getSecurityUserHasPrivilegesRouteHandler,
  postSecurityUserHasPrivilegesRouteHandler,
  getSecurityUserUserHasPrivilegesRouteHandler,
  postSecurityUserUserHasPrivilegesRouteHandler,
  getSecurityProfileHasPrivilegesRouteHandler,
  postSecurityProfileHasPrivilegesRouteHandler,
  postSecurityOidcAuthenticateRouteHandler,
  postSecurityOidcLogoutRouteHandler,
  postSecurityOidcPrepareRouteHandler,
  getSecurityQueryApiKeyRouteHandler,
  postSecurityQueryApiKeyRouteHandler,
  getSecurityQueryRoleRouteHandler,
  postSecurityQueryRoleRouteHandler,
  getSecurityQueryUserRouteHandler,
  postSecurityQueryUserRouteHandler,
  postSecuritySamlAuthenticateRouteHandler,
  postSecuritySamlCompleteLogoutRouteHandler,
  postSecuritySamlInvalidateRouteHandler,
  postSecuritySamlLogoutRouteHandler,
  postSecuritySamlPrepareRouteHandler,
  getSecuritySamlMetadataRealmNameRouteHandler,
  getSecurityProfileSuggestRouteHandler,
  postSecurityProfileSuggestRouteHandler,
  putSecurityApiKeyIdRouteHandler,
  putSecurityCrossClusterApiKeyIdRouteHandler,
  putSecurityProfileUidDataRouteHandler,
  postSecurityProfileUidDataRouteHandler,
  getIngestSimulateRouteHandler,
  postIngestSimulateRouteHandler,
  getIngestIndexSimulateRouteHandler,
  postIngestIndexSimulateRouteHandler,
  getSlmPolicyPolicyIdRouteHandler,
  putSlmPolicyPolicyIdRouteHandler,
  deleteSlmPolicyPolicyIdRouteHandler,
  putSlmPolicyPolicyIdExecuteRouteHandler,
  postSlmExecuteRetentionRouteHandler,
  getSlmPolicyRouteHandler,
  getSlmStatsRouteHandler,
  getSlmStatusRouteHandler,
  postSlmStartRouteHandler,
  postSlmStopRouteHandler,
  postSnapshotRepositoryCleanupRouteHandler,
  putSnapshotRepositorySnapshotCloneTargetSnapshotRouteHandler,
  getSnapshotRepositorySnapshotRouteHandler,
  putSnapshotRepositorySnapshotRouteHandler,
  postSnapshotRepositorySnapshotRouteHandler,
  deleteSnapshotRepositorySnapshotRouteHandler,
  getSnapshotRepositoryRouteHandler,
  putSnapshotRepositoryRouteHandler,
  postSnapshotRepositoryRouteHandler,
  deleteSnapshotRepositoryRouteHandler,
  getSnapshotRouteHandler,
  postSnapshotRepositoryAnalyzeRouteHandler,
  postSnapshotRepositoryVerifyIntegrityRouteHandler,
  postSnapshotRepositorySnapshotRestoreRouteHandler,
  getSnapshotStatusRouteHandler,
  getSnapshotRepositoryStatusRouteHandler,
  getSnapshotRepositorySnapshotStatusRouteHandler,
  postSnapshotRepositoryVerifyRouteHandler,
  postSqlCloseRouteHandler,
  deleteSqlAsyncDeleteIdRouteHandler,
  getSqlAsyncIdRouteHandler,
  getSqlAsyncStatusIdRouteHandler,
  getSqlRouteHandler,
  postSqlRouteHandler,
  getSqlTranslateRouteHandler,
  postSqlTranslateRouteHandler,
  getSslCertificatesRouteHandler,
  postStreamsNameDisableRouteHandler,
  postStreamsNameEnableRouteHandler,
  getStreamsStatusRouteHandler,
  getSynonymsIdRouteHandler,
  putSynonymsIdRouteHandler,
  deleteSynonymsIdRouteHandler,
  getSynonymsSetIdRuleIdRouteHandler,
  putSynonymsSetIdRuleIdRouteHandler,
  deleteSynonymsSetIdRuleIdRouteHandler,
  getSynonymsRouteHandler,
  postTasksCancelRouteHandler,
  postTasksTaskIdCancelRouteHandler,
  getTasksTaskIdRouteHandler,
  getTasksRouteHandler,
  getIndexTermsEnumRouteHandler,
  postIndexTermsEnumRouteHandler,
  getIndexTermvectorsIdRouteHandler,
  postIndexTermvectorsIdRouteHandler,
  getIndexTermvectorsRouteHandler,
  postIndexTermvectorsRouteHandler,
  getTextStructureFindFieldStructureRouteHandler,
  getTextStructureFindMessageStructureRouteHandler,
  postTextStructureFindMessageStructureRouteHandler,
  postTextStructureFindStructureRouteHandler,
  getTextStructureTestGrokPatternRouteHandler,
  postTextStructureTestGrokPatternRouteHandler,
  getTransformTransformIdRouteHandler,
  putTransformTransformIdRouteHandler,
  deleteTransformTransformIdRouteHandler,
  getTransformNodeStatsRouteHandler,
  getTransformRouteHandler,
  getTransformTransformIdStatsRouteHandler,
  getTransformTransformIdPreviewRouteHandler,
  postTransformTransformIdPreviewRouteHandler,
  getTransformPreviewRouteHandler,
  postTransformPreviewRouteHandler,
  postTransformTransformIdResetRouteHandler,
  postTransformTransformIdScheduleNowRouteHandler,
  postTransformSetUpgradeModeRouteHandler,
  postTransformTransformIdStartRouteHandler,
  postTransformTransformIdStopRouteHandler,
  postTransformTransformIdUpdateRouteHandler,
  postTransformUpgradeRouteHandler,
  postIndexUpdateIdRouteHandler,
  postIndexUpdateByQueryRouteHandler,
  postUpdateByQueryTaskIdRethrottleRouteHandler,
  putWatcherWatchWatchIdAckRouteHandler,
  postWatcherWatchWatchIdAckRouteHandler,
  putWatcherWatchWatchIdAckActionIdRouteHandler,
  postWatcherWatchWatchIdAckActionIdRouteHandler,
  putWatcherWatchWatchIdActivateRouteHandler,
  postWatcherWatchWatchIdActivateRouteHandler,
  putWatcherWatchWatchIdDeactivateRouteHandler,
  postWatcherWatchWatchIdDeactivateRouteHandler,
  getWatcherWatchIdRouteHandler,
  putWatcherWatchIdRouteHandler,
  postWatcherWatchIdRouteHandler,
  deleteWatcherWatchIdRouteHandler,
  putWatcherWatchIdExecuteRouteHandler,
  postWatcherWatchIdExecuteRouteHandler,
  putWatcherWatchExecuteRouteHandler,
  postWatcherWatchExecuteRouteHandler,
  getWatcherSettingsRouteHandler,
  putWatcherSettingsRouteHandler,
  getWatcherQueryWatchesRouteHandler,
  postWatcherQueryWatchesRouteHandler,
  postWatcherStartRouteHandler,
  getWatcherStatsRouteHandler,
  getWatcherStatsMetricRouteHandler,
  postWatcherStopRouteHandler,
  getXpackRouteHandler,
  getXpackUsageRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getAsyncSearchIdRoute, getAsyncSearchIdRouteHandler)
  .openapi(deleteAsyncSearchIdRoute, deleteAsyncSearchIdRouteHandler)
  .openapi(getAsyncSearchStatusIdRoute, getAsyncSearchStatusIdRouteHandler)
  .openapi(postAsyncSearchRoute, postAsyncSearchRouteHandler)
  .openapi(postIndexAsyncSearchRoute, postIndexAsyncSearchRouteHandler)
  .openapi(putBulkRoute, putBulkRouteHandler)
  .openapi(postBulkRoute, postBulkRouteHandler)
  .openapi(putIndexBulkRoute, putIndexBulkRouteHandler)
  .openapi(postIndexBulkRoute, postIndexBulkRouteHandler)
  .openapi(postReindexTaskIdCancelRoute, postReindexTaskIdCancelRouteHandler)
  .openapi(getCatAliasesRoute, getCatAliasesRouteHandler)
  .openapi(getCatAliasesNameRoute, getCatAliasesNameRouteHandler)
  .openapi(getCatAllocationRoute, getCatAllocationRouteHandler)
  .openapi(getCatAllocationNodeIdRoute, getCatAllocationNodeIdRouteHandler)
  .openapi(getCatCircuitBreakerRoute, getCatCircuitBreakerRouteHandler)
  .openapi(
    getCatCircuitBreakerCircuitBreakerPatternsRoute,
    getCatCircuitBreakerCircuitBreakerPatternsRouteHandler,
  )
  .openapi(getCatComponentTemplatesRoute, getCatComponentTemplatesRouteHandler)
  .openapi(getCatComponentTemplatesNameRoute, getCatComponentTemplatesNameRouteHandler)
  .openapi(getCatCountRoute, getCatCountRouteHandler)
  .openapi(postCatCountRoute, postCatCountRouteHandler)
  .openapi(getCatCountIndexRoute, getCatCountIndexRouteHandler)
  .openapi(postCatCountIndexRoute, postCatCountIndexRouteHandler)
  .openapi(getCatFielddataRoute, getCatFielddataRouteHandler)
  .openapi(getCatFielddataFieldsRoute, getCatFielddataFieldsRouteHandler)
  .openapi(getCatHealthRoute, getCatHealthRouteHandler)
  .openapi(getCatRoute, getCatRouteHandler)
  .openapi(getCatIndicesRoute, getCatIndicesRouteHandler)
  .openapi(getCatIndicesIndexRoute, getCatIndicesIndexRouteHandler)
  .openapi(getCatMasterRoute, getCatMasterRouteHandler)
  .openapi(getCatMlDataFrameAnalyticsRoute, getCatMlDataFrameAnalyticsRouteHandler)
  .openapi(getCatMlDataFrameAnalyticsIdRoute, getCatMlDataFrameAnalyticsIdRouteHandler)
  .openapi(getCatMlDatafeedsRoute, getCatMlDatafeedsRouteHandler)
  .openapi(getCatMlDatafeedsDatafeedIdRoute, getCatMlDatafeedsDatafeedIdRouteHandler)
  .openapi(getCatMlAnomalyDetectorsRoute, getCatMlAnomalyDetectorsRouteHandler)
  .openapi(getCatMlAnomalyDetectorsJobIdRoute, getCatMlAnomalyDetectorsJobIdRouteHandler)
  .openapi(getCatMlTrainedModelsRoute, getCatMlTrainedModelsRouteHandler)
  .openapi(getCatMlTrainedModelsModelIdRoute, getCatMlTrainedModelsModelIdRouteHandler)
  .openapi(getCatNodeattrsRoute, getCatNodeattrsRouteHandler)
  .openapi(getCatNodesRoute, getCatNodesRouteHandler)
  .openapi(getCatPendingTasksRoute, getCatPendingTasksRouteHandler)
  .openapi(getCatPluginsRoute, getCatPluginsRouteHandler)
  .openapi(getCatRecoveryRoute, getCatRecoveryRouteHandler)
  .openapi(getCatRecoveryIndexRoute, getCatRecoveryIndexRouteHandler)
  .openapi(getCatRepositoriesRoute, getCatRepositoriesRouteHandler)
  .openapi(getCatSegmentsRoute, getCatSegmentsRouteHandler)
  .openapi(getCatSegmentsIndexRoute, getCatSegmentsIndexRouteHandler)
  .openapi(getCatShardsRoute, getCatShardsRouteHandler)
  .openapi(getCatShardsIndexRoute, getCatShardsIndexRouteHandler)
  .openapi(getCatSnapshotsRoute, getCatSnapshotsRouteHandler)
  .openapi(getCatSnapshotsRepositoryRoute, getCatSnapshotsRepositoryRouteHandler)
  .openapi(getCatTasksRoute, getCatTasksRouteHandler)
  .openapi(getCatTemplatesRoute, getCatTemplatesRouteHandler)
  .openapi(getCatTemplatesNameRoute, getCatTemplatesNameRouteHandler)
  .openapi(getCatThreadPoolRoute, getCatThreadPoolRouteHandler)
  .openapi(getCatThreadPoolThreadPoolPatternsRoute, getCatThreadPoolThreadPoolPatternsRouteHandler)
  .openapi(getCatTransformsRoute, getCatTransformsRouteHandler)
  .openapi(getCatTransformsTransformIdRoute, getCatTransformsTransformIdRouteHandler)
  .openapi(getCcrAutoFollowNameRoute, getCcrAutoFollowNameRouteHandler)
  .openapi(putCcrAutoFollowNameRoute, putCcrAutoFollowNameRouteHandler)
  .openapi(deleteCcrAutoFollowNameRoute, deleteCcrAutoFollowNameRouteHandler)
  .openapi(putIndexCcrFollowRoute, putIndexCcrFollowRouteHandler)
  .openapi(getIndexCcrInfoRoute, getIndexCcrInfoRouteHandler)
  .openapi(getIndexCcrStatsRoute, getIndexCcrStatsRouteHandler)
  .openapi(postIndexCcrForgetFollowerRoute, postIndexCcrForgetFollowerRouteHandler)
  .openapi(getCcrAutoFollowRoute, getCcrAutoFollowRouteHandler)
  .openapi(postCcrAutoFollowNamePauseRoute, postCcrAutoFollowNamePauseRouteHandler)
  .openapi(postIndexCcrPauseFollowRoute, postIndexCcrPauseFollowRouteHandler)
  .openapi(postCcrAutoFollowNameResumeRoute, postCcrAutoFollowNameResumeRouteHandler)
  .openapi(postIndexCcrResumeFollowRoute, postIndexCcrResumeFollowRouteHandler)
  .openapi(getCcrStatsRoute, getCcrStatsRouteHandler)
  .openapi(postIndexCcrUnfollowRoute, postIndexCcrUnfollowRouteHandler)
  .openapi(getSearchScrollRoute, getSearchScrollRouteHandler)
  .openapi(postSearchScrollRoute, postSearchScrollRouteHandler)
  .openapi(deleteSearchScrollRoute, deleteSearchScrollRouteHandler)
  .openapi(getSearchScrollScrollIdRoute, getSearchScrollScrollIdRouteHandler)
  .openapi(postSearchScrollScrollIdRoute, postSearchScrollScrollIdRouteHandler)
  .openapi(deleteSearchScrollScrollIdRoute, deleteSearchScrollScrollIdRouteHandler)
  .openapi(deletePitRoute, deletePitRouteHandler)
  .openapi(getClusterAllocationExplainRoute, getClusterAllocationExplainRouteHandler)
  .openapi(postClusterAllocationExplainRoute, postClusterAllocationExplainRouteHandler)
  .openapi(getComponentTemplateNameRoute, getComponentTemplateNameRouteHandler)
  .openapi(putComponentTemplateNameRoute, putComponentTemplateNameRouteHandler)
  .openapi(postComponentTemplateNameRoute, postComponentTemplateNameRouteHandler)
  .openapi(deleteComponentTemplateNameRoute, deleteComponentTemplateNameRouteHandler)
  .openapi(headComponentTemplateNameRoute, headComponentTemplateNameRouteHandler)
  .openapi(postClusterVotingConfigExclusionsRoute, postClusterVotingConfigExclusionsRouteHandler)
  .openapi(
    deleteClusterVotingConfigExclusionsRoute,
    deleteClusterVotingConfigExclusionsRouteHandler,
  )
  .openapi(getComponentTemplateRoute, getComponentTemplateRouteHandler)
  .openapi(getClusterSettingsRoute, getClusterSettingsRouteHandler)
  .openapi(putClusterSettingsRoute, putClusterSettingsRouteHandler)
  .openapi(getClusterHealthRoute, getClusterHealthRouteHandler)
  .openapi(getClusterHealthIndexRoute, getClusterHealthIndexRouteHandler)
  .openapi(getInfoTargetRoute, getInfoTargetRouteHandler)
  .openapi(getClusterPendingTasksRoute, getClusterPendingTasksRouteHandler)
  .openapi(getRemoteInfoRoute, getRemoteInfoRouteHandler)
  .openapi(postClusterRerouteRoute, postClusterRerouteRouteHandler)
  .openapi(getClusterStateRoute, getClusterStateRouteHandler)
  .openapi(getClusterStateMetricRoute, getClusterStateMetricRouteHandler)
  .openapi(getClusterStateMetricIndexRoute, getClusterStateMetricIndexRouteHandler)
  .openapi(getClusterStatsRoute, getClusterStatsRouteHandler)
  .openapi(getClusterStatsNodesNodeIdRoute, getClusterStatsNodesNodeIdRouteHandler)
  .openapi(putConnectorConnectorIdCheckInRoute, putConnectorConnectorIdCheckInRouteHandler)
  .openapi(getConnectorConnectorIdRoute, getConnectorConnectorIdRouteHandler)
  .openapi(putConnectorConnectorIdRoute, putConnectorConnectorIdRouteHandler)
  .openapi(deleteConnectorConnectorIdRoute, deleteConnectorConnectorIdRouteHandler)
  .openapi(getConnectorRoute, getConnectorRouteHandler)
  .openapi(putConnectorRoute, putConnectorRouteHandler)
  .openapi(postConnectorRoute, postConnectorRouteHandler)
  .openapi(
    putConnectorSyncJobConnectorSyncJobIdCancelRoute,
    putConnectorSyncJobConnectorSyncJobIdCancelRouteHandler,
  )
  .openapi(
    putConnectorSyncJobConnectorSyncJobIdCheckInRoute,
    putConnectorSyncJobConnectorSyncJobIdCheckInRouteHandler,
  )
  .openapi(
    putConnectorSyncJobConnectorSyncJobIdClaimRoute,
    putConnectorSyncJobConnectorSyncJobIdClaimRouteHandler,
  )
  .openapi(
    getConnectorSyncJobConnectorSyncJobIdRoute,
    getConnectorSyncJobConnectorSyncJobIdRouteHandler,
  )
  .openapi(
    deleteConnectorSyncJobConnectorSyncJobIdRoute,
    deleteConnectorSyncJobConnectorSyncJobIdRouteHandler,
  )
  .openapi(
    putConnectorSyncJobConnectorSyncJobIdErrorRoute,
    putConnectorSyncJobConnectorSyncJobIdErrorRouteHandler,
  )
  .openapi(getConnectorSyncJobRoute, getConnectorSyncJobRouteHandler)
  .openapi(postConnectorSyncJobRoute, postConnectorSyncJobRouteHandler)
  .openapi(
    putConnectorSyncJobConnectorSyncJobIdStatsRoute,
    putConnectorSyncJobConnectorSyncJobIdStatsRouteHandler,
  )
  .openapi(
    putConnectorConnectorIdFilteringActivateRoute,
    putConnectorConnectorIdFilteringActivateRouteHandler,
  )
  .openapi(putConnectorConnectorIdApiKeyIdRoute, putConnectorConnectorIdApiKeyIdRouteHandler)
  .openapi(
    putConnectorConnectorIdConfigurationRoute,
    putConnectorConnectorIdConfigurationRouteHandler,
  )
  .openapi(putConnectorConnectorIdErrorRoute, putConnectorConnectorIdErrorRouteHandler)
  .openapi(putConnectorConnectorIdFeaturesRoute, putConnectorConnectorIdFeaturesRouteHandler)
  .openapi(putConnectorConnectorIdFilteringRoute, putConnectorConnectorIdFilteringRouteHandler)
  .openapi(
    putConnectorConnectorIdFilteringValidationRoute,
    putConnectorConnectorIdFilteringValidationRouteHandler,
  )
  .openapi(putConnectorConnectorIdIndexNameRoute, putConnectorConnectorIdIndexNameRouteHandler)
  .openapi(putConnectorConnectorIdNameRoute, putConnectorConnectorIdNameRouteHandler)
  .openapi(putConnectorConnectorIdNativeRoute, putConnectorConnectorIdNativeRouteHandler)
  .openapi(putConnectorConnectorIdPipelineRoute, putConnectorConnectorIdPipelineRouteHandler)
  .openapi(putConnectorConnectorIdSchedulingRoute, putConnectorConnectorIdSchedulingRouteHandler)
  .openapi(putConnectorConnectorIdServiceTypeRoute, putConnectorConnectorIdServiceTypeRouteHandler)
  .openapi(putConnectorConnectorIdStatusRoute, putConnectorConnectorIdStatusRouteHandler)
  .openapi(getCountRoute, getCountRouteHandler)
  .openapi(postCountRoute, postCountRouteHandler)
  .openapi(getIndexCountRoute, getIndexCountRouteHandler)
  .openapi(postIndexCountRoute, postIndexCountRouteHandler)
  .openapi(putIndexCreateIdRoute, putIndexCreateIdRouteHandler)
  .openapi(postIndexCreateIdRoute, postIndexCreateIdRouteHandler)
  .openapi(postDanglingIndexUuidRoute, postDanglingIndexUuidRouteHandler)
  .openapi(deleteDanglingIndexUuidRoute, deleteDanglingIndexUuidRouteHandler)
  .openapi(getDanglingRoute, getDanglingRouteHandler)
  .openapi(getIndexDocIdRoute, getIndexDocIdRouteHandler)
  .openapi(putIndexDocIdRoute, putIndexDocIdRouteHandler)
  .openapi(postIndexDocIdRoute, postIndexDocIdRouteHandler)
  .openapi(deleteIndexDocIdRoute, deleteIndexDocIdRouteHandler)
  .openapi(headIndexDocIdRoute, headIndexDocIdRouteHandler)
  .openapi(postIndexDeleteByQueryRoute, postIndexDeleteByQueryRouteHandler)
  .openapi(postDeleteByQueryTaskIdRethrottleRoute, postDeleteByQueryTaskIdRethrottleRouteHandler)
  .openapi(getScriptsIdRoute, getScriptsIdRouteHandler)
  .openapi(putScriptsIdRoute, putScriptsIdRouteHandler)
  .openapi(postScriptsIdRoute, postScriptsIdRouteHandler)
  .openapi(deleteScriptsIdRoute, deleteScriptsIdRouteHandler)
  .openapi(postEncryptionResetRoute, postEncryptionResetRouteHandler)
  .openapi(getEnrichPolicyNameRoute, getEnrichPolicyNameRouteHandler)
  .openapi(putEnrichPolicyNameRoute, putEnrichPolicyNameRouteHandler)
  .openapi(deleteEnrichPolicyNameRoute, deleteEnrichPolicyNameRouteHandler)
  .openapi(putEnrichPolicyNameExecuteRoute, putEnrichPolicyNameExecuteRouteHandler)
  .openapi(getEnrichPolicyRoute, getEnrichPolicyRouteHandler)
  .openapi(getEnrichStatsRoute, getEnrichStatsRouteHandler)
  .openapi(getEqlSearchIdRoute, getEqlSearchIdRouteHandler)
  .openapi(deleteEqlSearchIdRoute, deleteEqlSearchIdRouteHandler)
  .openapi(getEqlSearchStatusIdRoute, getEqlSearchStatusIdRouteHandler)
  .openapi(getIndexEqlSearchRoute, getIndexEqlSearchRouteHandler)
  .openapi(postIndexEqlSearchRoute, postIndexEqlSearchRouteHandler)
  .openapi(postQueryAsyncRoute, postQueryAsyncRouteHandler)
  .openapi(getQueryAsyncIdRoute, getQueryAsyncIdRouteHandler)
  .openapi(deleteQueryAsyncIdRoute, deleteQueryAsyncIdRouteHandler)
  .openapi(postQueryAsyncIdStopRoute, postQueryAsyncIdStopRouteHandler)
  .openapi(getQueryDataSourceNameRoute, getQueryDataSourceNameRouteHandler)
  .openapi(putQueryDataSourceNameRoute, putQueryDataSourceNameRouteHandler)
  .openapi(deleteQueryDataSourceNameRoute, deleteQueryDataSourceNameRouteHandler)
  .openapi(getQueryDatasetNameRoute, getQueryDatasetNameRouteHandler)
  .openapi(putQueryDatasetNameRoute, putQueryDatasetNameRouteHandler)
  .openapi(deleteQueryDatasetNameRoute, deleteQueryDatasetNameRouteHandler)
  .openapi(getQueryViewNameRoute, getQueryViewNameRouteHandler)
  .openapi(putQueryViewNameRoute, putQueryViewNameRouteHandler)
  .openapi(deleteQueryViewNameRoute, deleteQueryViewNameRouteHandler)
  .openapi(getQueryDataSourceRoute, getQueryDataSourceRouteHandler)
  .openapi(getQueryDatasetRoute, getQueryDatasetRouteHandler)
  .openapi(getQueryQueriesIdRoute, getQueryQueriesIdRouteHandler)
  .openapi(getQueryViewRoute, getQueryViewRouteHandler)
  .openapi(getQueryQueriesRoute, getQueryQueriesRouteHandler)
  .openapi(postQueryRoute, postQueryRouteHandler)
  .openapi(getIndexSourceIdRoute, getIndexSourceIdRouteHandler)
  .openapi(headIndexSourceIdRoute, headIndexSourceIdRouteHandler)
  .openapi(getIndexExplainIdRoute, getIndexExplainIdRouteHandler)
  .openapi(postIndexExplainIdRoute, postIndexExplainIdRouteHandler)
  .openapi(getFeaturesRoute, getFeaturesRouteHandler)
  .openapi(postFeaturesResetRoute, postFeaturesResetRouteHandler)
  .openapi(getFieldCapsRoute, getFieldCapsRouteHandler)
  .openapi(postFieldCapsRoute, postFieldCapsRouteHandler)
  .openapi(getIndexFieldCapsRoute, getIndexFieldCapsRouteHandler)
  .openapi(postIndexFieldCapsRoute, postIndexFieldCapsRouteHandler)
  .openapi(getIndexFleetGlobalCheckpointsRoute, getIndexFleetGlobalCheckpointsRouteHandler)
  .openapi(getFleetFleetMsearchRoute, getFleetFleetMsearchRouteHandler)
  .openapi(postFleetFleetMsearchRoute, postFleetFleetMsearchRouteHandler)
  .openapi(getIndexFleetFleetMsearchRoute, getIndexFleetFleetMsearchRouteHandler)
  .openapi(postIndexFleetFleetMsearchRoute, postIndexFleetFleetMsearchRouteHandler)
  .openapi(getIndexFleetFleetSearchRoute, getIndexFleetFleetSearchRouteHandler)
  .openapi(postIndexFleetFleetSearchRoute, postIndexFleetFleetSearchRouteHandler)
  .openapi(getReindexTaskIdRoute, getReindexTaskIdRouteHandler)
  .openapi(getScriptContextRoute, getScriptContextRouteHandler)
  .openapi(getScriptLanguageRoute, getScriptLanguageRouteHandler)
  .openapi(getIndexGraphExploreRoute, getIndexGraphExploreRouteHandler)
  .openapi(postIndexGraphExploreRoute, postIndexGraphExploreRouteHandler)
  .openapi(getHealthReportRoute, getHealthReportRouteHandler)
  .openapi(getHealthReportFeatureRoute, getHealthReportFeatureRouteHandler)
  .openapi(getIlmPolicyPolicyRoute, getIlmPolicyPolicyRouteHandler)
  .openapi(putIlmPolicyPolicyRoute, putIlmPolicyPolicyRouteHandler)
  .openapi(deleteIlmPolicyPolicyRoute, deleteIlmPolicyPolicyRouteHandler)
  .openapi(getIndexIlmExplainRoute, getIndexIlmExplainRouteHandler)
  .openapi(getIlmPolicyRoute, getIlmPolicyRouteHandler)
  .openapi(getIlmStatusRoute, getIlmStatusRouteHandler)
  .openapi(postIlmMigrateToDataTiersRoute, postIlmMigrateToDataTiersRouteHandler)
  .openapi(postIlmMoveIndexRoute, postIlmMoveIndexRouteHandler)
  .openapi(postIndexIlmRemoveRoute, postIndexIlmRemoveRouteHandler)
  .openapi(postIndexIlmRetryRoute, postIndexIlmRetryRouteHandler)
  .openapi(postIlmStartRoute, postIlmStartRouteHandler)
  .openapi(postIlmStopRoute, postIlmStopRouteHandler)
  .openapi(postIndexDocRoute, postIndexDocRouteHandler)
  .openapi(putIndexBlockBlockRoute, putIndexBlockBlockRouteHandler)
  .openapi(deleteIndexBlockBlockRoute, deleteIndexBlockBlockRouteHandler)
  .openapi(getAnalyzeRoute, getAnalyzeRouteHandler)
  .openapi(postAnalyzeRoute, postAnalyzeRouteHandler)
  .openapi(getIndexAnalyzeRoute, getIndexAnalyzeRouteHandler)
  .openapi(postIndexAnalyzeRoute, postIndexAnalyzeRouteHandler)
  .openapi(postMigrationReindexIndexCancelRoute, postMigrationReindexIndexCancelRouteHandler)
  .openapi(postCacheClearRoute, postCacheClearRouteHandler)
  .openapi(postIndexCacheClearRoute, postIndexCacheClearRouteHandler)
  .openapi(putIndexCloneTargetRoute, putIndexCloneTargetRouteHandler)
  .openapi(postIndexCloneTargetRoute, postIndexCloneTargetRouteHandler)
  .openapi(postIndexCloseRoute, postIndexCloseRouteHandler)
  .openapi(getIndexRoute, getIndexRouteHandler)
  .openapi(putIndexRoute, putIndexRouteHandler)
  .openapi(deleteIndexRoute, deleteIndexRouteHandler)
  .openapi(headIndexRoute, headIndexRouteHandler)
  .openapi(getDataStreamNameRoute, getDataStreamNameRouteHandler)
  .openapi(putDataStreamNameRoute, putDataStreamNameRouteHandler)
  .openapi(deleteDataStreamNameRoute, deleteDataStreamNameRouteHandler)
  .openapi(putCreateFromSourceDestRoute, putCreateFromSourceDestRouteHandler)
  .openapi(postCreateFromSourceDestRoute, postCreateFromSourceDestRouteHandler)
  .openapi(getDataStreamStatsRoute, getDataStreamStatsRouteHandler)
  .openapi(getDataStreamNameStatsRoute, getDataStreamNameStatsRouteHandler)
  .openapi(getIndexAliasNameRoute, getIndexAliasNameRouteHandler)
  .openapi(putIndexAliasNameRoute, putIndexAliasNameRouteHandler)
  .openapi(postIndexAliasNameRoute, postIndexAliasNameRouteHandler)
  .openapi(deleteIndexAliasNameRoute, deleteIndexAliasNameRouteHandler)
  .openapi(headIndexAliasNameRoute, headIndexAliasNameRouteHandler)
  .openapi(putIndexAliasesNameRoute, putIndexAliasesNameRouteHandler)
  .openapi(postIndexAliasesNameRoute, postIndexAliasesNameRouteHandler)
  .openapi(deleteIndexAliasesNameRoute, deleteIndexAliasesNameRouteHandler)
  .openapi(getDataStreamNameLifecycleRoute, getDataStreamNameLifecycleRouteHandler)
  .openapi(putDataStreamNameLifecycleRoute, putDataStreamNameLifecycleRouteHandler)
  .openapi(deleteDataStreamNameLifecycleRoute, deleteDataStreamNameLifecycleRouteHandler)
  .openapi(getDataStreamNameOptionsRoute, getDataStreamNameOptionsRouteHandler)
  .openapi(putDataStreamNameOptionsRoute, putDataStreamNameOptionsRouteHandler)
  .openapi(deleteDataStreamNameOptionsRoute, deleteDataStreamNameOptionsRouteHandler)
  .openapi(getIndexTemplateNameRoute, getIndexTemplateNameRouteHandler)
  .openapi(putIndexTemplateNameRoute, putIndexTemplateNameRouteHandler)
  .openapi(postIndexTemplateNameRoute, postIndexTemplateNameRouteHandler)
  .openapi(deleteIndexTemplateNameRoute, deleteIndexTemplateNameRouteHandler)
  .openapi(headIndexTemplateNameRoute, headIndexTemplateNameRouteHandler)
  .openapi(getTemplateNameRoute, getTemplateNameRouteHandler)
  .openapi(putTemplateNameRoute, putTemplateNameRouteHandler)
  .openapi(postTemplateNameRoute, postTemplateNameRouteHandler)
  .openapi(deleteTemplateNameRoute, deleteTemplateNameRouteHandler)
  .openapi(headTemplateNameRoute, headTemplateNameRouteHandler)
  .openapi(postIndexDiskUsageRoute, postIndexDiskUsageRouteHandler)
  .openapi(postIndexDownsampleTargetIndexRoute, postIndexDownsampleTargetIndexRouteHandler)
  .openapi(getAliasNameRoute, getAliasNameRouteHandler)
  .openapi(headAliasNameRoute, headAliasNameRouteHandler)
  .openapi(getIndexLifecycleExplainRoute, getIndexLifecycleExplainRouteHandler)
  .openapi(getIndexFieldUsageStatsRoute, getIndexFieldUsageStatsRouteHandler)
  .openapi(getFlushRoute, getFlushRouteHandler)
  .openapi(postFlushRoute, postFlushRouteHandler)
  .openapi(getIndexFlushRoute, getIndexFlushRouteHandler)
  .openapi(postIndexFlushRoute, postIndexFlushRouteHandler)
  .openapi(postForcemergeRoute, postForcemergeRouteHandler)
  .openapi(postIndexForcemergeRoute, postIndexForcemergeRouteHandler)
  .openapi(getAliasRoute, getAliasRouteHandler)
  .openapi(getIndexAliasRoute, getIndexAliasRouteHandler)
  .openapi(getLifecycleStatsRoute, getLifecycleStatsRouteHandler)
  .openapi(getDataStreamRoute, getDataStreamRouteHandler)
  .openapi(getDataStreamNameMappingsRoute, getDataStreamNameMappingsRouteHandler)
  .openapi(putDataStreamNameMappingsRoute, putDataStreamNameMappingsRouteHandler)
  .openapi(getDataStreamNameSettingsRoute, getDataStreamNameSettingsRouteHandler)
  .openapi(putDataStreamNameSettingsRoute, putDataStreamNameSettingsRouteHandler)
  .openapi(getMappingFieldFieldsRoute, getMappingFieldFieldsRouteHandler)
  .openapi(getIndexMappingFieldFieldsRoute, getIndexMappingFieldFieldsRouteHandler)
  .openapi(getIndexTemplateRoute, getIndexTemplateRouteHandler)
  .openapi(getMappingRoute, getMappingRouteHandler)
  .openapi(getIndexMappingRoute, getIndexMappingRouteHandler)
  .openapi(putIndexMappingRoute, putIndexMappingRouteHandler)
  .openapi(postIndexMappingRoute, postIndexMappingRouteHandler)
  .openapi(getMigrationReindexIndexStatusRoute, getMigrationReindexIndexStatusRouteHandler)
  .openapi(getSettingsRoute, getSettingsRouteHandler)
  .openapi(putSettingsRoute, putSettingsRouteHandler)
  .openapi(getIndexSettingsRoute, getIndexSettingsRouteHandler)
  .openapi(putIndexSettingsRoute, putIndexSettingsRouteHandler)
  .openapi(getIndexSettingsNameRoute, getIndexSettingsNameRouteHandler)
  .openapi(getSettingsNameRoute, getSettingsNameRouteHandler)
  .openapi(getTemplateRoute, getTemplateRouteHandler)
  .openapi(postMigrationReindexRoute, postMigrationReindexRouteHandler)
  .openapi(postDataStreamMigrateNameRoute, postDataStreamMigrateNameRouteHandler)
  .openapi(postDataStreamModifyRoute, postDataStreamModifyRouteHandler)
  .openapi(postIndexOpenRoute, postIndexOpenRouteHandler)
  .openapi(postDataStreamPromoteNameRoute, postDataStreamPromoteNameRouteHandler)
  .openapi(getRecoveryRoute, getRecoveryRouteHandler)
  .openapi(getIndexRecoveryRoute, getIndexRecoveryRouteHandler)
  .openapi(getRefreshRoute, getRefreshRouteHandler)
  .openapi(postRefreshRoute, postRefreshRouteHandler)
  .openapi(getIndexRefreshRoute, getIndexRefreshRouteHandler)
  .openapi(postIndexRefreshRoute, postIndexRefreshRouteHandler)
  .openapi(getIndexReloadSearchAnalyzersRoute, getIndexReloadSearchAnalyzersRouteHandler)
  .openapi(postIndexReloadSearchAnalyzersRoute, postIndexReloadSearchAnalyzersRouteHandler)
  .openapi(getResolveClusterRoute, getResolveClusterRouteHandler)
  .openapi(getResolveClusterNameRoute, getResolveClusterNameRouteHandler)
  .openapi(getResolveIndexNameRoute, getResolveIndexNameRouteHandler)
  .openapi(postResolveIndexNameRoute, postResolveIndexNameRouteHandler)
  .openapi(postAliasRolloverRoute, postAliasRolloverRouteHandler)
  .openapi(postAliasRolloverNewIndexRoute, postAliasRolloverNewIndexRouteHandler)
  .openapi(getSegmentsRoute, getSegmentsRouteHandler)
  .openapi(getIndexSegmentsRoute, getIndexSegmentsRouteHandler)
  .openapi(getShardStoresRoute, getShardStoresRouteHandler)
  .openapi(getIndexShardStoresRoute, getIndexShardStoresRouteHandler)
  .openapi(putIndexShrinkTargetRoute, putIndexShrinkTargetRouteHandler)
  .openapi(postIndexShrinkTargetRoute, postIndexShrinkTargetRouteHandler)
  .openapi(postIndexTemplateSimulateIndexNameRoute, postIndexTemplateSimulateIndexNameRouteHandler)
  .openapi(postIndexTemplateSimulateRoute, postIndexTemplateSimulateRouteHandler)
  .openapi(postIndexTemplateSimulateNameRoute, postIndexTemplateSimulateNameRouteHandler)
  .openapi(putIndexSplitTargetRoute, putIndexSplitTargetRouteHandler)
  .openapi(postIndexSplitTargetRoute, postIndexSplitTargetRouteHandler)
  .openapi(getStatsRoute, getStatsRouteHandler)
  .openapi(getStatsMetricRoute, getStatsMetricRouteHandler)
  .openapi(getIndexStatsRoute, getIndexStatsRouteHandler)
  .openapi(getIndexStatsMetricRoute, getIndexStatsMetricRouteHandler)
  .openapi(postAliasesRoute, postAliasesRouteHandler)
  .openapi(getValidateQueryRoute, getValidateQueryRouteHandler)
  .openapi(postValidateQueryRoute, postValidateQueryRouteHandler)
  .openapi(getIndexValidateQueryRoute, getIndexValidateQueryRouteHandler)
  .openapi(postIndexValidateQueryRoute, postIndexValidateQueryRouteHandler)
  .openapi(
    postInferenceChatCompletionInferenceIdRoute,
    postInferenceChatCompletionInferenceIdRouteHandler,
  )
  .openapi(
    postInferenceChatCompletionInferenceIdStreamRoute,
    postInferenceChatCompletionInferenceIdStreamRouteHandler,
  )
  .openapi(postInferenceCompletionInferenceIdRoute, postInferenceCompletionInferenceIdRouteHandler)
  .openapi(postInferenceDecisionInferenceIdRoute, postInferenceDecisionInferenceIdRouteHandler)
  .openapi(getInferenceInferenceIdRoute, getInferenceInferenceIdRouteHandler)
  .openapi(putInferenceInferenceIdRoute, putInferenceInferenceIdRouteHandler)
  .openapi(postInferenceInferenceIdRoute, postInferenceInferenceIdRouteHandler)
  .openapi(deleteInferenceInferenceIdRoute, deleteInferenceInferenceIdRouteHandler)
  .openapi(getInferenceTaskTypeInferenceIdRoute, getInferenceTaskTypeInferenceIdRouteHandler)
  .openapi(putInferenceTaskTypeInferenceIdRoute, putInferenceTaskTypeInferenceIdRouteHandler)
  .openapi(postInferenceTaskTypeInferenceIdRoute, postInferenceTaskTypeInferenceIdRouteHandler)
  .openapi(deleteInferenceTaskTypeInferenceIdRoute, deleteInferenceTaskTypeInferenceIdRouteHandler)
  .openapi(getInferenceRegionPolicyRoute, getInferenceRegionPolicyRouteHandler)
  .openapi(putInferenceRegionPolicyRoute, putInferenceRegionPolicyRouteHandler)
  .openapi(deleteInferenceRegionPolicyRoute, deleteInferenceRegionPolicyRouteHandler)
  .openapi(
    postInferenceDocumentExtractionInferenceIdRoute,
    postInferenceDocumentExtractionInferenceIdRouteHandler,
  )
  .openapi(postInferenceEmbeddingInferenceIdRoute, postInferenceEmbeddingInferenceIdRouteHandler)
  .openapi(getInferenceRoute, getInferenceRouteHandler)
  .openapi(getInferenceTaskTypeAllRoute, getInferenceTaskTypeAllRouteHandler)
  .openapi(
    putInferenceTaskTypeAi21InferenceIdRoute,
    putInferenceTaskTypeAi21InferenceIdRouteHandler,
  )
  .openapi(
    putInferenceTaskTypeAlibabacloudInferenceIdRoute,
    putInferenceTaskTypeAlibabacloudInferenceIdRouteHandler,
  )
  .openapi(
    putInferenceTaskTypeAmazonbedrockInferenceIdRoute,
    putInferenceTaskTypeAmazonbedrockInferenceIdRouteHandler,
  )
  .openapi(
    putInferenceTaskTypeAmazonsagemakerInferenceIdRoute,
    putInferenceTaskTypeAmazonsagemakerInferenceIdRouteHandler,
  )
  .openapi(
    putInferenceTaskTypeAnthropicInferenceIdRoute,
    putInferenceTaskTypeAnthropicInferenceIdRouteHandler,
  )
  .openapi(
    putInferenceTaskTypeAzureaistudioInferenceIdRoute,
    putInferenceTaskTypeAzureaistudioInferenceIdRouteHandler,
  )
  .openapi(
    putInferenceTaskTypeAzureopenaiInferenceIdRoute,
    putInferenceTaskTypeAzureopenaiInferenceIdRouteHandler,
  )
  .openapi(
    putInferenceTaskTypeCohereInferenceIdRoute,
    putInferenceTaskTypeCohereInferenceIdRouteHandler,
  )
  .openapi(
    putInferenceTaskTypeContextualaiInferenceIdRoute,
    putInferenceTaskTypeContextualaiInferenceIdRouteHandler,
  )
  .openapi(
    putInferenceTaskTypeCustomInferenceIdRoute,
    putInferenceTaskTypeCustomInferenceIdRouteHandler,
  )
  .openapi(
    putInferenceTaskTypeDeepseekInferenceIdRoute,
    putInferenceTaskTypeDeepseekInferenceIdRouteHandler,
  )
  .openapi(
    putInferenceTaskTypeElasticsearchInferenceIdRoute,
    putInferenceTaskTypeElasticsearchInferenceIdRouteHandler,
  )
  .openapi(
    putInferenceTaskTypeElserInferenceIdRoute,
    putInferenceTaskTypeElserInferenceIdRouteHandler,
  )
  .openapi(
    putInferenceTaskTypeFireworksaiInferenceIdRoute,
    putInferenceTaskTypeFireworksaiInferenceIdRouteHandler,
  )
  .openapi(
    putInferenceTaskTypeGoogleaistudioInferenceIdRoute,
    putInferenceTaskTypeGoogleaistudioInferenceIdRouteHandler,
  )
  .openapi(
    putInferenceTaskTypeGooglevertexaiInferenceIdRoute,
    putInferenceTaskTypeGooglevertexaiInferenceIdRouteHandler,
  )
  .openapi(
    putInferenceTaskTypeGroqInferenceIdRoute,
    putInferenceTaskTypeGroqInferenceIdRouteHandler,
  )
  .openapi(
    putInferenceTaskTypeHuggingfaceInferenceIdRoute,
    putInferenceTaskTypeHuggingfaceInferenceIdRouteHandler,
  )
  .openapi(
    putInferenceTaskTypeJinaaiInferenceIdRoute,
    putInferenceTaskTypeJinaaiInferenceIdRouteHandler,
  )
  .openapi(
    putInferenceTaskTypeLlamaInferenceIdRoute,
    putInferenceTaskTypeLlamaInferenceIdRouteHandler,
  )
  .openapi(
    putInferenceTaskTypeMistralInferenceIdRoute,
    putInferenceTaskTypeMistralInferenceIdRouteHandler,
  )
  .openapi(
    putInferenceTaskTypeNvidiaInferenceIdRoute,
    putInferenceTaskTypeNvidiaInferenceIdRouteHandler,
  )
  .openapi(
    putInferenceTaskTypeOpenaiInferenceIdRoute,
    putInferenceTaskTypeOpenaiInferenceIdRouteHandler,
  )
  .openapi(
    putInferenceTaskTypeOpenshiftaiInferenceIdRoute,
    putInferenceTaskTypeOpenshiftaiInferenceIdRouteHandler,
  )
  .openapi(
    putInferenceTaskTypeVoyageaiInferenceIdRoute,
    putInferenceTaskTypeVoyageaiInferenceIdRouteHandler,
  )
  .openapi(
    putInferenceTaskTypeWatsonxInferenceIdRoute,
    putInferenceTaskTypeWatsonxInferenceIdRouteHandler,
  )
  .openapi(postInferenceRerankInferenceIdRoute, postInferenceRerankInferenceIdRouteHandler)
  .openapi(
    postInferenceSparseEmbeddingInferenceIdRoute,
    postInferenceSparseEmbeddingInferenceIdRouteHandler,
  )
  .openapi(
    postInferenceCompletionInferenceIdStreamRoute,
    postInferenceCompletionInferenceIdStreamRouteHandler,
  )
  .openapi(
    postInferenceTextEmbeddingInferenceIdRoute,
    postInferenceTextEmbeddingInferenceIdRouteHandler,
  )
  .openapi(putInferenceInferenceIdUpdateRoute, putInferenceInferenceIdUpdateRouteHandler)
  .openapi(
    putInferenceTaskTypeInferenceIdUpdateRoute,
    putInferenceTaskTypeInferenceIdUpdateRouteHandler,
  )
  .openapi(getRoute, getRouteHandler)
  .openapi(headRoute, headRouteHandler)
  .openapi(getIngestGeoipDatabaseIdRoute, getIngestGeoipDatabaseIdRouteHandler)
  .openapi(putIngestGeoipDatabaseIdRoute, putIngestGeoipDatabaseIdRouteHandler)
  .openapi(deleteIngestGeoipDatabaseIdRoute, deleteIngestGeoipDatabaseIdRouteHandler)
  .openapi(getIngestIpLocationDatabaseIdRoute, getIngestIpLocationDatabaseIdRouteHandler)
  .openapi(putIngestIpLocationDatabaseIdRoute, putIngestIpLocationDatabaseIdRouteHandler)
  .openapi(deleteIngestIpLocationDatabaseIdRoute, deleteIngestIpLocationDatabaseIdRouteHandler)
  .openapi(getIngestPipelineIdRoute, getIngestPipelineIdRouteHandler)
  .openapi(putIngestPipelineIdRoute, putIngestPipelineIdRouteHandler)
  .openapi(deleteIngestPipelineIdRoute, deleteIngestPipelineIdRouteHandler)
  .openapi(getIngestGeoipStatsRoute, getIngestGeoipStatsRouteHandler)
  .openapi(getIngestGeoipDatabaseRoute, getIngestGeoipDatabaseRouteHandler)
  .openapi(getIngestIpLocationDatabaseRoute, getIngestIpLocationDatabaseRouteHandler)
  .openapi(getIngestPipelineRoute, getIngestPipelineRouteHandler)
  .openapi(getIngestProcessorGrokRoute, getIngestProcessorGrokRouteHandler)
  .openapi(getIngestPipelineSimulateRoute, getIngestPipelineSimulateRouteHandler)
  .openapi(postIngestPipelineSimulateRoute, postIngestPipelineSimulateRouteHandler)
  .openapi(getIngestPipelineIdSimulateRoute, getIngestPipelineIdSimulateRouteHandler)
  .openapi(postIngestPipelineIdSimulateRoute, postIngestPipelineIdSimulateRouteHandler)
  .openapi(getIndexKnnEvalRoute, getIndexKnnEvalRouteHandler)
  .openapi(postIndexKnnEvalRoute, postIndexKnnEvalRouteHandler)
  .openapi(getLicenseRoute, getLicenseRouteHandler)
  .openapi(putLicenseRoute, putLicenseRouteHandler)
  .openapi(postLicenseRoute, postLicenseRouteHandler)
  .openapi(deleteLicenseRoute, deleteLicenseRouteHandler)
  .openapi(getLicenseBasicStatusRoute, getLicenseBasicStatusRouteHandler)
  .openapi(getLicenseTrialStatusRoute, getLicenseTrialStatusRouteHandler)
  .openapi(postLicenseStartBasicRoute, postLicenseStartBasicRouteHandler)
  .openapi(postLicenseStartTrialRoute, postLicenseStartTrialRouteHandler)
  .openapi(getReindexRoute, getReindexRouteHandler)
  .openapi(postReindexRoute, postReindexRouteHandler)
  .openapi(getLogstashPipelineIdRoute, getLogstashPipelineIdRouteHandler)
  .openapi(putLogstashPipelineIdRoute, putLogstashPipelineIdRouteHandler)
  .openapi(deleteLogstashPipelineIdRoute, deleteLogstashPipelineIdRouteHandler)
  .openapi(getLogstashPipelineRoute, getLogstashPipelineRouteHandler)
  .openapi(getMgetRoute, getMgetRouteHandler)
  .openapi(postMgetRoute, postMgetRouteHandler)
  .openapi(getIndexMgetRoute, getIndexMgetRouteHandler)
  .openapi(postIndexMgetRoute, postIndexMgetRouteHandler)
  .openapi(getMigrationDeprecationsRoute, getMigrationDeprecationsRouteHandler)
  .openapi(getIndexMigrationDeprecationsRoute, getIndexMigrationDeprecationsRouteHandler)
  .openapi(getMigrationSystemFeaturesRoute, getMigrationSystemFeaturesRouteHandler)
  .openapi(postMigrationSystemFeaturesRoute, postMigrationSystemFeaturesRouteHandler)
  .openapi(
    postMlTrainedModelsModelIdDeploymentCacheClearRoute,
    postMlTrainedModelsModelIdDeploymentCacheClearRouteHandler,
  )
  .openapi(postMlAnomalyDetectorsJobIdCloseRoute, postMlAnomalyDetectorsJobIdCloseRouteHandler)
  .openapi(getMlCalendarsCalendarIdRoute, getMlCalendarsCalendarIdRouteHandler)
  .openapi(putMlCalendarsCalendarIdRoute, putMlCalendarsCalendarIdRouteHandler)
  .openapi(postMlCalendarsCalendarIdRoute, postMlCalendarsCalendarIdRouteHandler)
  .openapi(deleteMlCalendarsCalendarIdRoute, deleteMlCalendarsCalendarIdRouteHandler)
  .openapi(
    deleteMlCalendarsCalendarIdEventsEventIdRoute,
    deleteMlCalendarsCalendarIdEventsEventIdRouteHandler,
  )
  .openapi(putMlCalendarsCalendarIdJobsJobIdRoute, putMlCalendarsCalendarIdJobsJobIdRouteHandler)
  .openapi(
    deleteMlCalendarsCalendarIdJobsJobIdRoute,
    deleteMlCalendarsCalendarIdJobsJobIdRouteHandler,
  )
  .openapi(getMlDataFrameAnalyticsIdRoute, getMlDataFrameAnalyticsIdRouteHandler)
  .openapi(putMlDataFrameAnalyticsIdRoute, putMlDataFrameAnalyticsIdRouteHandler)
  .openapi(deleteMlDataFrameAnalyticsIdRoute, deleteMlDataFrameAnalyticsIdRouteHandler)
  .openapi(getMlDatafeedsDatafeedIdRoute, getMlDatafeedsDatafeedIdRouteHandler)
  .openapi(putMlDatafeedsDatafeedIdRoute, putMlDatafeedsDatafeedIdRouteHandler)
  .openapi(deleteMlDatafeedsDatafeedIdRoute, deleteMlDatafeedsDatafeedIdRouteHandler)
  .openapi(deleteMlDeleteExpiredDataJobIdRoute, deleteMlDeleteExpiredDataJobIdRouteHandler)
  .openapi(deleteMlDeleteExpiredDataRoute, deleteMlDeleteExpiredDataRouteHandler)
  .openapi(getMlFiltersFilterIdRoute, getMlFiltersFilterIdRouteHandler)
  .openapi(putMlFiltersFilterIdRoute, putMlFiltersFilterIdRouteHandler)
  .openapi(deleteMlFiltersFilterIdRoute, deleteMlFiltersFilterIdRouteHandler)
  .openapi(
    postMlAnomalyDetectorsJobIdForecastRoute,
    postMlAnomalyDetectorsJobIdForecastRouteHandler,
  )
  .openapi(
    deleteMlAnomalyDetectorsJobIdForecastRoute,
    deleteMlAnomalyDetectorsJobIdForecastRouteHandler,
  )
  .openapi(
    deleteMlAnomalyDetectorsJobIdForecastForecastIdRoute,
    deleteMlAnomalyDetectorsJobIdForecastForecastIdRouteHandler,
  )
  .openapi(getMlAnomalyDetectorsJobIdRoute, getMlAnomalyDetectorsJobIdRouteHandler)
  .openapi(putMlAnomalyDetectorsJobIdRoute, putMlAnomalyDetectorsJobIdRouteHandler)
  .openapi(deleteMlAnomalyDetectorsJobIdRoute, deleteMlAnomalyDetectorsJobIdRouteHandler)
  .openapi(
    getMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdRoute,
    getMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdRouteHandler,
  )
  .openapi(
    postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdRoute,
    postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdRouteHandler,
  )
  .openapi(
    deleteMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdRoute,
    deleteMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdRouteHandler,
  )
  .openapi(getMlTrainedModelsModelIdRoute, getMlTrainedModelsModelIdRouteHandler)
  .openapi(putMlTrainedModelsModelIdRoute, putMlTrainedModelsModelIdRouteHandler)
  .openapi(deleteMlTrainedModelsModelIdRoute, deleteMlTrainedModelsModelIdRouteHandler)
  .openapi(
    putMlTrainedModelsModelIdModelAliasesModelAliasRoute,
    putMlTrainedModelsModelIdModelAliasesModelAliasRouteHandler,
  )
  .openapi(
    deleteMlTrainedModelsModelIdModelAliasesModelAliasRoute,
    deleteMlTrainedModelsModelIdModelAliasesModelAliasRouteHandler,
  )
  .openapi(
    postMlAnomalyDetectorsEstimateModelMemoryRoute,
    postMlAnomalyDetectorsEstimateModelMemoryRouteHandler,
  )
  .openapi(postMlDataFrameEvaluateRoute, postMlDataFrameEvaluateRouteHandler)
  .openapi(getMlDataFrameAnalyticsExplainRoute, getMlDataFrameAnalyticsExplainRouteHandler)
  .openapi(postMlDataFrameAnalyticsExplainRoute, postMlDataFrameAnalyticsExplainRouteHandler)
  .openapi(getMlDataFrameAnalyticsIdExplainRoute, getMlDataFrameAnalyticsIdExplainRouteHandler)
  .openapi(postMlDataFrameAnalyticsIdExplainRoute, postMlDataFrameAnalyticsIdExplainRouteHandler)
  .openapi(postMlAnomalyDetectorsJobIdFlushRoute, postMlAnomalyDetectorsJobIdFlushRouteHandler)
  .openapi(
    getMlAnomalyDetectorsJobIdResultsBucketsTimestampRoute,
    getMlAnomalyDetectorsJobIdResultsBucketsTimestampRouteHandler,
  )
  .openapi(
    postMlAnomalyDetectorsJobIdResultsBucketsTimestampRoute,
    postMlAnomalyDetectorsJobIdResultsBucketsTimestampRouteHandler,
  )
  .openapi(
    getMlAnomalyDetectorsJobIdResultsBucketsRoute,
    getMlAnomalyDetectorsJobIdResultsBucketsRouteHandler,
  )
  .openapi(
    postMlAnomalyDetectorsJobIdResultsBucketsRoute,
    postMlAnomalyDetectorsJobIdResultsBucketsRouteHandler,
  )
  .openapi(getMlCalendarsCalendarIdEventsRoute, getMlCalendarsCalendarIdEventsRouteHandler)
  .openapi(postMlCalendarsCalendarIdEventsRoute, postMlCalendarsCalendarIdEventsRouteHandler)
  .openapi(getMlCalendarsRoute, getMlCalendarsRouteHandler)
  .openapi(postMlCalendarsRoute, postMlCalendarsRouteHandler)
  .openapi(
    getMlAnomalyDetectorsJobIdResultsCategoriesCategoryIdRoute,
    getMlAnomalyDetectorsJobIdResultsCategoriesCategoryIdRouteHandler,
  )
  .openapi(
    postMlAnomalyDetectorsJobIdResultsCategoriesCategoryIdRoute,
    postMlAnomalyDetectorsJobIdResultsCategoriesCategoryIdRouteHandler,
  )
  .openapi(
    getMlAnomalyDetectorsJobIdResultsCategoriesRoute,
    getMlAnomalyDetectorsJobIdResultsCategoriesRouteHandler,
  )
  .openapi(
    postMlAnomalyDetectorsJobIdResultsCategoriesRoute,
    postMlAnomalyDetectorsJobIdResultsCategoriesRouteHandler,
  )
  .openapi(getMlDataFrameAnalyticsRoute, getMlDataFrameAnalyticsRouteHandler)
  .openapi(getMlDataFrameAnalyticsStatsRoute, getMlDataFrameAnalyticsStatsRouteHandler)
  .openapi(getMlDataFrameAnalyticsIdStatsRoute, getMlDataFrameAnalyticsIdStatsRouteHandler)
  .openapi(getMlDatafeedsDatafeedIdStatsRoute, getMlDatafeedsDatafeedIdStatsRouteHandler)
  .openapi(getMlDatafeedsStatsRoute, getMlDatafeedsStatsRouteHandler)
  .openapi(getMlDatafeedsRoute, getMlDatafeedsRouteHandler)
  .openapi(getMlFiltersRoute, getMlFiltersRouteHandler)
  .openapi(
    getMlAnomalyDetectorsJobIdResultsInfluencersRoute,
    getMlAnomalyDetectorsJobIdResultsInfluencersRouteHandler,
  )
  .openapi(
    postMlAnomalyDetectorsJobIdResultsInfluencersRoute,
    postMlAnomalyDetectorsJobIdResultsInfluencersRouteHandler,
  )
  .openapi(getMlAnomalyDetectorsStatsRoute, getMlAnomalyDetectorsStatsRouteHandler)
  .openapi(getMlAnomalyDetectorsJobIdStatsRoute, getMlAnomalyDetectorsJobIdStatsRouteHandler)
  .openapi(getMlAnomalyDetectorsRoute, getMlAnomalyDetectorsRouteHandler)
  .openapi(getMlMemoryStatsRoute, getMlMemoryStatsRouteHandler)
  .openapi(getMlMemoryNodeIdStatsRoute, getMlMemoryNodeIdStatsRouteHandler)
  .openapi(
    getMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdUpgradeStatsRoute,
    getMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdUpgradeStatsRouteHandler,
  )
  .openapi(
    getMlAnomalyDetectorsJobIdModelSnapshotsRoute,
    getMlAnomalyDetectorsJobIdModelSnapshotsRouteHandler,
  )
  .openapi(
    postMlAnomalyDetectorsJobIdModelSnapshotsRoute,
    postMlAnomalyDetectorsJobIdModelSnapshotsRouteHandler,
  )
  .openapi(
    getMlAnomalyDetectorsJobIdResultsOverallBucketsRoute,
    getMlAnomalyDetectorsJobIdResultsOverallBucketsRouteHandler,
  )
  .openapi(
    postMlAnomalyDetectorsJobIdResultsOverallBucketsRoute,
    postMlAnomalyDetectorsJobIdResultsOverallBucketsRouteHandler,
  )
  .openapi(
    getMlAnomalyDetectorsJobIdResultsRecordsRoute,
    getMlAnomalyDetectorsJobIdResultsRecordsRouteHandler,
  )
  .openapi(
    postMlAnomalyDetectorsJobIdResultsRecordsRoute,
    postMlAnomalyDetectorsJobIdResultsRecordsRouteHandler,
  )
  .openapi(getMlTrainedModelsRoute, getMlTrainedModelsRouteHandler)
  .openapi(getMlTrainedModelsModelIdStatsRoute, getMlTrainedModelsModelIdStatsRouteHandler)
  .openapi(getMlTrainedModelsStatsRoute, getMlTrainedModelsStatsRouteHandler)
  .openapi(postMlTrainedModelsModelIdInferRoute, postMlTrainedModelsModelIdInferRouteHandler)
  .openapi(getMlInfoRoute, getMlInfoRouteHandler)
  .openapi(postMlAnomalyDetectorsJobIdOpenRoute, postMlAnomalyDetectorsJobIdOpenRouteHandler)
  .openapi(postMlAnomalyDetectorsJobIdDataRoute, postMlAnomalyDetectorsJobIdDataRouteHandler)
  .openapi(getMlDataFrameAnalyticsPreviewRoute, getMlDataFrameAnalyticsPreviewRouteHandler)
  .openapi(postMlDataFrameAnalyticsPreviewRoute, postMlDataFrameAnalyticsPreviewRouteHandler)
  .openapi(getMlDataFrameAnalyticsIdPreviewRoute, getMlDataFrameAnalyticsIdPreviewRouteHandler)
  .openapi(postMlDataFrameAnalyticsIdPreviewRoute, postMlDataFrameAnalyticsIdPreviewRouteHandler)
  .openapi(getMlDatafeedsDatafeedIdPreviewRoute, getMlDatafeedsDatafeedIdPreviewRouteHandler)
  .openapi(postMlDatafeedsDatafeedIdPreviewRoute, postMlDatafeedsDatafeedIdPreviewRouteHandler)
  .openapi(getMlDatafeedsPreviewRoute, getMlDatafeedsPreviewRouteHandler)
  .openapi(postMlDatafeedsPreviewRoute, postMlDatafeedsPreviewRouteHandler)
  .openapi(
    putMlTrainedModelsModelIdDefinitionPartRoute,
    putMlTrainedModelsModelIdDefinitionPartRouteHandler,
  )
  .openapi(
    putMlTrainedModelsModelIdVocabularyRoute,
    putMlTrainedModelsModelIdVocabularyRouteHandler,
  )
  .openapi(postMlAnomalyDetectorsJobIdResetRoute, postMlAnomalyDetectorsJobIdResetRouteHandler)
  .openapi(
    postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdRevertRoute,
    postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdRevertRouteHandler,
  )
  .openapi(postMlSetUpgradeModeRoute, postMlSetUpgradeModeRouteHandler)
  .openapi(postMlDataFrameAnalyticsIdStartRoute, postMlDataFrameAnalyticsIdStartRouteHandler)
  .openapi(postMlDatafeedsDatafeedIdStartRoute, postMlDatafeedsDatafeedIdStartRouteHandler)
  .openapi(
    postMlTrainedModelsModelIdDeploymentStartRoute,
    postMlTrainedModelsModelIdDeploymentStartRouteHandler,
  )
  .openapi(postMlDataFrameAnalyticsIdStopRoute, postMlDataFrameAnalyticsIdStopRouteHandler)
  .openapi(postMlDatafeedsDatafeedIdStopRoute, postMlDatafeedsDatafeedIdStopRouteHandler)
  .openapi(
    postMlTrainedModelsModelIdDeploymentStopRoute,
    postMlTrainedModelsModelIdDeploymentStopRouteHandler,
  )
  .openapi(postMlDataFrameAnalyticsIdUpdateRoute, postMlDataFrameAnalyticsIdUpdateRouteHandler)
  .openapi(postMlDatafeedsDatafeedIdUpdateRoute, postMlDatafeedsDatafeedIdUpdateRouteHandler)
  .openapi(postMlFiltersFilterIdUpdateRoute, postMlFiltersFilterIdUpdateRouteHandler)
  .openapi(postMlAnomalyDetectorsJobIdUpdateRoute, postMlAnomalyDetectorsJobIdUpdateRouteHandler)
  .openapi(
    postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdUpdateRoute,
    postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdUpdateRouteHandler,
  )
  .openapi(
    postMlTrainedModelsModelIdDeploymentUpdateRoute,
    postMlTrainedModelsModelIdDeploymentUpdateRouteHandler,
  )
  .openapi(
    postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdUpgradeRoute,
    postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdUpgradeRouteHandler,
  )
  .openapi(getMsearchRoute, getMsearchRouteHandler)
  .openapi(postMsearchRoute, postMsearchRouteHandler)
  .openapi(getIndexMsearchRoute, getIndexMsearchRouteHandler)
  .openapi(postIndexMsearchRoute, postIndexMsearchRouteHandler)
  .openapi(getMsearchTemplateRoute, getMsearchTemplateRouteHandler)
  .openapi(postMsearchTemplateRoute, postMsearchTemplateRouteHandler)
  .openapi(getIndexMsearchTemplateRoute, getIndexMsearchTemplateRouteHandler)
  .openapi(postIndexMsearchTemplateRoute, postIndexMsearchTemplateRouteHandler)
  .openapi(getMtermvectorsRoute, getMtermvectorsRouteHandler)
  .openapi(postMtermvectorsRoute, postMtermvectorsRouteHandler)
  .openapi(getIndexMtermvectorsRoute, getIndexMtermvectorsRouteHandler)
  .openapi(postIndexMtermvectorsRoute, postIndexMtermvectorsRouteHandler)
  .openapi(
    deleteNodesNodeIdRepositoriesMeteringMaxArchiveVersionRoute,
    deleteNodesNodeIdRepositoriesMeteringMaxArchiveVersionRouteHandler,
  )
  .openapi(getNodesNodeIdRepositoriesMeteringRoute, getNodesNodeIdRepositoriesMeteringRouteHandler)
  .openapi(getNodesHotThreadsRoute, getNodesHotThreadsRouteHandler)
  .openapi(getNodesNodeIdHotThreadsRoute, getNodesNodeIdHotThreadsRouteHandler)
  .openapi(getNodesRoute, getNodesRouteHandler)
  .openapi(getNodesNodeIdRoute, getNodesNodeIdRouteHandler)
  .openapi(getNodesMetricRoute, getNodesMetricRouteHandler)
  .openapi(getNodesNodeIdMetricRoute, getNodesNodeIdMetricRouteHandler)
  .openapi(postNodesReloadSecureSettingsRoute, postNodesReloadSecureSettingsRouteHandler)
  .openapi(
    postNodesNodeIdReloadSecureSettingsRoute,
    postNodesNodeIdReloadSecureSettingsRouteHandler,
  )
  .openapi(getNodesStatsRoute, getNodesStatsRouteHandler)
  .openapi(getNodesNodeIdStatsRoute, getNodesNodeIdStatsRouteHandler)
  .openapi(getNodesStatsMetricRoute, getNodesStatsMetricRouteHandler)
  .openapi(getNodesNodeIdStatsMetricRoute, getNodesNodeIdStatsMetricRouteHandler)
  .openapi(getNodesStatsMetricIndexMetricRoute, getNodesStatsMetricIndexMetricRouteHandler)
  .openapi(
    getNodesNodeIdStatsMetricIndexMetricRoute,
    getNodesNodeIdStatsMetricIndexMetricRouteHandler,
  )
  .openapi(getNodesUsageRoute, getNodesUsageRouteHandler)
  .openapi(getNodesNodeIdUsageRoute, getNodesNodeIdUsageRouteHandler)
  .openapi(getNodesUsageMetricRoute, getNodesUsageMetricRouteHandler)
  .openapi(getNodesNodeIdUsageMetricRoute, getNodesNodeIdUsageMetricRouteHandler)
  .openapi(postIndexPitRoute, postIndexPitRouteHandler)
  .openapi(getPrometheusApiV1LabelNameValuesRoute, getPrometheusApiV1LabelNameValuesRouteHandler)
  .openapi(
    getPrometheusIndexApiV1LabelNameValuesRoute,
    getPrometheusIndexApiV1LabelNameValuesRouteHandler,
  )
  .openapi(getPrometheusApiV1LabelsRoute, getPrometheusApiV1LabelsRouteHandler)
  .openapi(postPrometheusApiV1LabelsRoute, postPrometheusApiV1LabelsRouteHandler)
  .openapi(getPrometheusIndexApiV1LabelsRoute, getPrometheusIndexApiV1LabelsRouteHandler)
  .openapi(postPrometheusIndexApiV1LabelsRoute, postPrometheusIndexApiV1LabelsRouteHandler)
  .openapi(getPrometheusApiV1MetadataRoute, getPrometheusApiV1MetadataRouteHandler)
  .openapi(getPrometheusIndexApiV1MetadataRoute, getPrometheusIndexApiV1MetadataRouteHandler)
  .openapi(getPrometheusApiV1QueryRoute, getPrometheusApiV1QueryRouteHandler)
  .openapi(postPrometheusApiV1QueryRoute, postPrometheusApiV1QueryRouteHandler)
  .openapi(getPrometheusIndexApiV1QueryRoute, getPrometheusIndexApiV1QueryRouteHandler)
  .openapi(postPrometheusIndexApiV1QueryRoute, postPrometheusIndexApiV1QueryRouteHandler)
  .openapi(getPrometheusApiV1QueryExemplarsRoute, getPrometheusApiV1QueryExemplarsRouteHandler)
  .openapi(postPrometheusApiV1QueryExemplarsRoute, postPrometheusApiV1QueryExemplarsRouteHandler)
  .openapi(
    getPrometheusIndexApiV1QueryExemplarsRoute,
    getPrometheusIndexApiV1QueryExemplarsRouteHandler,
  )
  .openapi(
    postPrometheusIndexApiV1QueryExemplarsRoute,
    postPrometheusIndexApiV1QueryExemplarsRouteHandler,
  )
  .openapi(getPrometheusApiV1QueryRangeRoute, getPrometheusApiV1QueryRangeRouteHandler)
  .openapi(postPrometheusApiV1QueryRangeRoute, postPrometheusApiV1QueryRangeRouteHandler)
  .openapi(getPrometheusIndexApiV1QueryRangeRoute, getPrometheusIndexApiV1QueryRangeRouteHandler)
  .openapi(postPrometheusIndexApiV1QueryRangeRoute, postPrometheusIndexApiV1QueryRangeRouteHandler)
  .openapi(postPrometheusApiV1WriteRoute, postPrometheusApiV1WriteRouteHandler)
  .openapi(
    postPrometheusMetricsDatasetApiV1WriteRoute,
    postPrometheusMetricsDatasetApiV1WriteRouteHandler,
  )
  .openapi(
    postPrometheusMetricsDatasetNamespaceApiV1WriteRoute,
    postPrometheusMetricsDatasetNamespaceApiV1WriteRouteHandler,
  )
  .openapi(getPrometheusApiV1SeriesRoute, getPrometheusApiV1SeriesRouteHandler)
  .openapi(postPrometheusApiV1SeriesRoute, postPrometheusApiV1SeriesRouteHandler)
  .openapi(getPrometheusIndexApiV1SeriesRoute, getPrometheusIndexApiV1SeriesRouteHandler)
  .openapi(postPrometheusIndexApiV1SeriesRoute, postPrometheusIndexApiV1SeriesRouteHandler)
  .openapi(getPrometheusApiV1StatusBuildinfoRoute, getPrometheusApiV1StatusBuildinfoRouteHandler)
  .openapi(
    getPrometheusIndexApiV1StatusBuildinfoRoute,
    getPrometheusIndexApiV1StatusBuildinfoRouteHandler,
  )
  .openapi(putScriptsIdContextRoute, putScriptsIdContextRouteHandler)
  .openapi(postScriptsIdContextRoute, postScriptsIdContextRouteHandler)
  .openapi(getQueryRulesRulesetIdRuleRuleIdRoute, getQueryRulesRulesetIdRuleRuleIdRouteHandler)
  .openapi(putQueryRulesRulesetIdRuleRuleIdRoute, putQueryRulesRulesetIdRuleRuleIdRouteHandler)
  .openapi(
    deleteQueryRulesRulesetIdRuleRuleIdRoute,
    deleteQueryRulesRulesetIdRuleRuleIdRouteHandler,
  )
  .openapi(getQueryRulesRulesetIdRoute, getQueryRulesRulesetIdRouteHandler)
  .openapi(putQueryRulesRulesetIdRoute, putQueryRulesRulesetIdRouteHandler)
  .openapi(deleteQueryRulesRulesetIdRoute, deleteQueryRulesRulesetIdRouteHandler)
  .openapi(getQueryRulesRoute, getQueryRulesRouteHandler)
  .openapi(postQueryRulesRulesetIdTestRoute, postQueryRulesRulesetIdTestRouteHandler)
  .openapi(getRankEvalRoute, getRankEvalRouteHandler)
  .openapi(postRankEvalRoute, postRankEvalRouteHandler)
  .openapi(getIndexRankEvalRoute, getIndexRankEvalRouteHandler)
  .openapi(postIndexRankEvalRoute, postIndexRankEvalRouteHandler)
  .openapi(postReindexTaskIdRethrottleRoute, postReindexTaskIdRethrottleRouteHandler)
  .openapi(getRenderTemplateRoute, getRenderTemplateRouteHandler)
  .openapi(postRenderTemplateRoute, postRenderTemplateRouteHandler)
  .openapi(getRenderTemplateIdRoute, getRenderTemplateIdRouteHandler)
  .openapi(postRenderTemplateIdRoute, postRenderTemplateIdRouteHandler)
  .openapi(getRollupJobIdRoute, getRollupJobIdRouteHandler)
  .openapi(putRollupJobIdRoute, putRollupJobIdRouteHandler)
  .openapi(deleteRollupJobIdRoute, deleteRollupJobIdRouteHandler)
  .openapi(getRollupJobRoute, getRollupJobRouteHandler)
  .openapi(getRollupDataIdRoute, getRollupDataIdRouteHandler)
  .openapi(getRollupDataRoute, getRollupDataRouteHandler)
  .openapi(getIndexRollupDataRoute, getIndexRollupDataRouteHandler)
  .openapi(getIndexRollupSearchRoute, getIndexRollupSearchRouteHandler)
  .openapi(postIndexRollupSearchRoute, postIndexRollupSearchRouteHandler)
  .openapi(postRollupJobIdStartRoute, postRollupJobIdStartRouteHandler)
  .openapi(postRollupJobIdStopRoute, postRollupJobIdStopRouteHandler)
  .openapi(getScriptsPainlessExecuteRoute, getScriptsPainlessExecuteRouteHandler)
  .openapi(postScriptsPainlessExecuteRoute, postScriptsPainlessExecuteRouteHandler)
  .openapi(getSearchRoute, getSearchRouteHandler)
  .openapi(postSearchRoute, postSearchRouteHandler)
  .openapi(getIndexSearchRoute, getIndexSearchRouteHandler)
  .openapi(postIndexSearchRoute, postIndexSearchRouteHandler)
  .openapi(
    getApplicationSearchApplicationNameRoute,
    getApplicationSearchApplicationNameRouteHandler,
  )
  .openapi(
    putApplicationSearchApplicationNameRoute,
    putApplicationSearchApplicationNameRouteHandler,
  )
  .openapi(
    deleteApplicationSearchApplicationNameRoute,
    deleteApplicationSearchApplicationNameRouteHandler,
  )
  .openapi(getApplicationAnalyticsNameRoute, getApplicationAnalyticsNameRouteHandler)
  .openapi(putApplicationAnalyticsNameRoute, putApplicationAnalyticsNameRouteHandler)
  .openapi(deleteApplicationAnalyticsNameRoute, deleteApplicationAnalyticsNameRouteHandler)
  .openapi(getApplicationAnalyticsRoute, getApplicationAnalyticsRouteHandler)
  .openapi(getApplicationSearchApplicationRoute, getApplicationSearchApplicationRouteHandler)
  .openapi(
    postApplicationAnalyticsCollectionNameEventEventTypeRoute,
    postApplicationAnalyticsCollectionNameEventEventTypeRouteHandler,
  )
  .openapi(
    postApplicationSearchApplicationNameRenderQueryRoute,
    postApplicationSearchApplicationNameRenderQueryRouteHandler,
  )
  .openapi(
    getApplicationSearchApplicationNameSearchRoute,
    getApplicationSearchApplicationNameSearchRouteHandler,
  )
  .openapi(
    postApplicationSearchApplicationNameSearchRoute,
    postApplicationSearchApplicationNameSearchRouteHandler,
  )
  .openapi(getIndexMvtFieldZoomXYRoute, getIndexMvtFieldZoomXYRouteHandler)
  .openapi(postIndexMvtFieldZoomXYRoute, postIndexMvtFieldZoomXYRouteHandler)
  .openapi(getSearchShardsRoute, getSearchShardsRouteHandler)
  .openapi(postSearchShardsRoute, postSearchShardsRouteHandler)
  .openapi(getIndexSearchShardsRoute, getIndexSearchShardsRouteHandler)
  .openapi(postIndexSearchShardsRoute, postIndexSearchShardsRouteHandler)
  .openapi(getSearchTemplateRoute, getSearchTemplateRouteHandler)
  .openapi(postSearchTemplateRoute, postSearchTemplateRouteHandler)
  .openapi(getIndexSearchTemplateRoute, getIndexSearchTemplateRouteHandler)
  .openapi(postIndexSearchTemplateRoute, postIndexSearchTemplateRouteHandler)
  .openapi(getSearchableSnapshotsCacheStatsRoute, getSearchableSnapshotsCacheStatsRouteHandler)
  .openapi(
    getSearchableSnapshotsNodeIdCacheStatsRoute,
    getSearchableSnapshotsNodeIdCacheStatsRouteHandler,
  )
  .openapi(postSearchableSnapshotsCacheClearRoute, postSearchableSnapshotsCacheClearRouteHandler)
  .openapi(
    postIndexSearchableSnapshotsCacheClearRoute,
    postIndexSearchableSnapshotsCacheClearRouteHandler,
  )
  .openapi(
    postSnapshotRepositorySnapshotMountRoute,
    postSnapshotRepositorySnapshotMountRouteHandler,
  )
  .openapi(getSearchableSnapshotsStatsRoute, getSearchableSnapshotsStatsRouteHandler)
  .openapi(getIndexSearchableSnapshotsStatsRoute, getIndexSearchableSnapshotsStatsRouteHandler)
  .openapi(postSecurityProfileActivateRoute, postSecurityProfileActivateRouteHandler)
  .openapi(getSecurityAuthenticateRoute, getSecurityAuthenticateRouteHandler)
  .openapi(getSecurityRoleRoute, getSecurityRoleRouteHandler)
  .openapi(postSecurityRoleRoute, postSecurityRoleRouteHandler)
  .openapi(deleteSecurityRoleRoute, deleteSecurityRoleRouteHandler)
  .openapi(postSecurityApiKeyBulkUpdateRoute, postSecurityApiKeyBulkUpdateRouteHandler)
  .openapi(putSecurityUserUsernamePasswordRoute, putSecurityUserUsernamePasswordRouteHandler)
  .openapi(postSecurityUserUsernamePasswordRoute, postSecurityUserUsernamePasswordRouteHandler)
  .openapi(putSecurityUserPasswordRoute, putSecurityUserPasswordRouteHandler)
  .openapi(postSecurityUserPasswordRoute, postSecurityUserPasswordRouteHandler)
  .openapi(postSecurityApiKeyIdsClearCacheRoute, postSecurityApiKeyIdsClearCacheRouteHandler)
  .openapi(
    postSecurityPrivilegeApplicationClearCacheRoute,
    postSecurityPrivilegeApplicationClearCacheRouteHandler,
  )
  .openapi(postSecurityRealmRealmsClearCacheRoute, postSecurityRealmRealmsClearCacheRouteHandler)
  .openapi(postSecurityRoleNameClearCacheRoute, postSecurityRoleNameClearCacheRouteHandler)
  .openapi(
    postSecurityServiceNamespaceServiceCredentialTokenNameClearCacheRoute,
    postSecurityServiceNamespaceServiceCredentialTokenNameClearCacheRouteHandler,
  )
  .openapi(putSecurityApiKeyCloneRoute, putSecurityApiKeyCloneRouteHandler)
  .openapi(postSecurityApiKeyCloneRoute, postSecurityApiKeyCloneRouteHandler)
  .openapi(getSecurityApiKeyRoute, getSecurityApiKeyRouteHandler)
  .openapi(putSecurityApiKeyRoute, putSecurityApiKeyRouteHandler)
  .openapi(postSecurityApiKeyRoute, postSecurityApiKeyRouteHandler)
  .openapi(deleteSecurityApiKeyRoute, deleteSecurityApiKeyRouteHandler)
  .openapi(postSecurityCrossClusterApiKeyRoute, postSecurityCrossClusterApiKeyRouteHandler)
  .openapi(
    putSecurityServiceNamespaceServiceCredentialTokenNameRoute,
    putSecurityServiceNamespaceServiceCredentialTokenNameRouteHandler,
  )
  .openapi(
    postSecurityServiceNamespaceServiceCredentialTokenNameRoute,
    postSecurityServiceNamespaceServiceCredentialTokenNameRouteHandler,
  )
  .openapi(
    deleteSecurityServiceNamespaceServiceCredentialTokenNameRoute,
    deleteSecurityServiceNamespaceServiceCredentialTokenNameRouteHandler,
  )
  .openapi(
    postSecurityServiceNamespaceServiceCredentialTokenRoute,
    postSecurityServiceNamespaceServiceCredentialTokenRouteHandler,
  )
  .openapi(postSecurityDelegatePkiRoute, postSecurityDelegatePkiRouteHandler)
  .openapi(
    getSecurityPrivilegeApplicationNameRoute,
    getSecurityPrivilegeApplicationNameRouteHandler,
  )
  .openapi(
    deleteSecurityPrivilegeApplicationNameRoute,
    deleteSecurityPrivilegeApplicationNameRouteHandler,
  )
  .openapi(getSecurityRoleNameRoute, getSecurityRoleNameRouteHandler)
  .openapi(putSecurityRoleNameRoute, putSecurityRoleNameRouteHandler)
  .openapi(postSecurityRoleNameRoute, postSecurityRoleNameRouteHandler)
  .openapi(deleteSecurityRoleNameRoute, deleteSecurityRoleNameRouteHandler)
  .openapi(getSecurityRoleMappingNameRoute, getSecurityRoleMappingNameRouteHandler)
  .openapi(putSecurityRoleMappingNameRoute, putSecurityRoleMappingNameRouteHandler)
  .openapi(postSecurityRoleMappingNameRoute, postSecurityRoleMappingNameRouteHandler)
  .openapi(deleteSecurityRoleMappingNameRoute, deleteSecurityRoleMappingNameRouteHandler)
  .openapi(getSecurityUserUsernameRoute, getSecurityUserUsernameRouteHandler)
  .openapi(putSecurityUserUsernameRoute, putSecurityUserUsernameRouteHandler)
  .openapi(postSecurityUserUsernameRoute, postSecurityUserUsernameRouteHandler)
  .openapi(deleteSecurityUserUsernameRoute, deleteSecurityUserUsernameRouteHandler)
  .openapi(getSecurityServiceNamespaceServiceRoute, getSecurityServiceNamespaceServiceRouteHandler)
  .openapi(putSecurityServiceNamespaceServiceRoute, putSecurityServiceNamespaceServiceRouteHandler)
  .openapi(
    deleteSecurityServiceNamespaceServiceRoute,
    deleteSecurityServiceNamespaceServiceRouteHandler,
  )
  .openapi(putSecurityUserUsernameDisableRoute, putSecurityUserUsernameDisableRouteHandler)
  .openapi(postSecurityUserUsernameDisableRoute, postSecurityUserUsernameDisableRouteHandler)
  .openapi(putSecurityProfileUidDisableRoute, putSecurityProfileUidDisableRouteHandler)
  .openapi(postSecurityProfileUidDisableRoute, postSecurityProfileUidDisableRouteHandler)
  .openapi(putSecurityUserUsernameEnableRoute, putSecurityUserUsernameEnableRouteHandler)
  .openapi(postSecurityUserUsernameEnableRoute, postSecurityUserUsernameEnableRouteHandler)
  .openapi(putSecurityProfileUidEnableRoute, putSecurityProfileUidEnableRouteHandler)
  .openapi(postSecurityProfileUidEnableRoute, postSecurityProfileUidEnableRouteHandler)
  .openapi(getSecurityEnrollKibanaRoute, getSecurityEnrollKibanaRouteHandler)
  .openapi(getSecurityEnrollNodeRoute, getSecurityEnrollNodeRouteHandler)
  .openapi(getSecurityPrivilegeBuiltinRoute, getSecurityPrivilegeBuiltinRouteHandler)
  .openapi(getSecurityPrivilegeRoute, getSecurityPrivilegeRouteHandler)
  .openapi(putSecurityPrivilegeRoute, putSecurityPrivilegeRouteHandler)
  .openapi(postSecurityPrivilegeRoute, postSecurityPrivilegeRouteHandler)
  .openapi(getSecurityPrivilegeApplicationRoute, getSecurityPrivilegeApplicationRouteHandler)
  .openapi(getSecurityRoleMappingRoute, getSecurityRoleMappingRouteHandler)
  .openapi(getSecurityServiceNamespaceRoute, getSecurityServiceNamespaceRouteHandler)
  .openapi(getSecurityServiceRoute, getSecurityServiceRouteHandler)
  .openapi(
    getSecurityServiceNamespaceServiceCredentialRoute,
    getSecurityServiceNamespaceServiceCredentialRouteHandler,
  )
  .openapi(getSecuritySettingsRoute, getSecuritySettingsRouteHandler)
  .openapi(putSecuritySettingsRoute, putSecuritySettingsRouteHandler)
  .openapi(getSecurityStatsRoute, getSecurityStatsRouteHandler)
  .openapi(postSecurityOauth2TokenRoute, postSecurityOauth2TokenRouteHandler)
  .openapi(deleteSecurityOauth2TokenRoute, deleteSecurityOauth2TokenRouteHandler)
  .openapi(getSecurityUserRoute, getSecurityUserRouteHandler)
  .openapi(getSecurityUserPrivilegesRoute, getSecurityUserPrivilegesRouteHandler)
  .openapi(getSecurityProfileUidRoute, getSecurityProfileUidRouteHandler)
  .openapi(postSecurityApiKeyGrantRoute, postSecurityApiKeyGrantRouteHandler)
  .openapi(getSecurityUserHasPrivilegesRoute, getSecurityUserHasPrivilegesRouteHandler)
  .openapi(postSecurityUserHasPrivilegesRoute, postSecurityUserHasPrivilegesRouteHandler)
  .openapi(getSecurityUserUserHasPrivilegesRoute, getSecurityUserUserHasPrivilegesRouteHandler)
  .openapi(postSecurityUserUserHasPrivilegesRoute, postSecurityUserUserHasPrivilegesRouteHandler)
  .openapi(getSecurityProfileHasPrivilegesRoute, getSecurityProfileHasPrivilegesRouteHandler)
  .openapi(postSecurityProfileHasPrivilegesRoute, postSecurityProfileHasPrivilegesRouteHandler)
  .openapi(postSecurityOidcAuthenticateRoute, postSecurityOidcAuthenticateRouteHandler)
  .openapi(postSecurityOidcLogoutRoute, postSecurityOidcLogoutRouteHandler)
  .openapi(postSecurityOidcPrepareRoute, postSecurityOidcPrepareRouteHandler)
  .openapi(getSecurityQueryApiKeyRoute, getSecurityQueryApiKeyRouteHandler)
  .openapi(postSecurityQueryApiKeyRoute, postSecurityQueryApiKeyRouteHandler)
  .openapi(getSecurityQueryRoleRoute, getSecurityQueryRoleRouteHandler)
  .openapi(postSecurityQueryRoleRoute, postSecurityQueryRoleRouteHandler)
  .openapi(getSecurityQueryUserRoute, getSecurityQueryUserRouteHandler)
  .openapi(postSecurityQueryUserRoute, postSecurityQueryUserRouteHandler)
  .openapi(postSecuritySamlAuthenticateRoute, postSecuritySamlAuthenticateRouteHandler)
  .openapi(postSecuritySamlCompleteLogoutRoute, postSecuritySamlCompleteLogoutRouteHandler)
  .openapi(postSecuritySamlInvalidateRoute, postSecuritySamlInvalidateRouteHandler)
  .openapi(postSecuritySamlLogoutRoute, postSecuritySamlLogoutRouteHandler)
  .openapi(postSecuritySamlPrepareRoute, postSecuritySamlPrepareRouteHandler)
  .openapi(getSecuritySamlMetadataRealmNameRoute, getSecuritySamlMetadataRealmNameRouteHandler)
  .openapi(getSecurityProfileSuggestRoute, getSecurityProfileSuggestRouteHandler)
  .openapi(postSecurityProfileSuggestRoute, postSecurityProfileSuggestRouteHandler)
  .openapi(putSecurityApiKeyIdRoute, putSecurityApiKeyIdRouteHandler)
  .openapi(putSecurityCrossClusterApiKeyIdRoute, putSecurityCrossClusterApiKeyIdRouteHandler)
  .openapi(putSecurityProfileUidDataRoute, putSecurityProfileUidDataRouteHandler)
  .openapi(postSecurityProfileUidDataRoute, postSecurityProfileUidDataRouteHandler)
  .openapi(getIngestSimulateRoute, getIngestSimulateRouteHandler)
  .openapi(postIngestSimulateRoute, postIngestSimulateRouteHandler)
  .openapi(getIngestIndexSimulateRoute, getIngestIndexSimulateRouteHandler)
  .openapi(postIngestIndexSimulateRoute, postIngestIndexSimulateRouteHandler)
  .openapi(getSlmPolicyPolicyIdRoute, getSlmPolicyPolicyIdRouteHandler)
  .openapi(putSlmPolicyPolicyIdRoute, putSlmPolicyPolicyIdRouteHandler)
  .openapi(deleteSlmPolicyPolicyIdRoute, deleteSlmPolicyPolicyIdRouteHandler)
  .openapi(putSlmPolicyPolicyIdExecuteRoute, putSlmPolicyPolicyIdExecuteRouteHandler)
  .openapi(postSlmExecuteRetentionRoute, postSlmExecuteRetentionRouteHandler)
  .openapi(getSlmPolicyRoute, getSlmPolicyRouteHandler)
  .openapi(getSlmStatsRoute, getSlmStatsRouteHandler)
  .openapi(getSlmStatusRoute, getSlmStatusRouteHandler)
  .openapi(postSlmStartRoute, postSlmStartRouteHandler)
  .openapi(postSlmStopRoute, postSlmStopRouteHandler)
  .openapi(postSnapshotRepositoryCleanupRoute, postSnapshotRepositoryCleanupRouteHandler)
  .openapi(
    putSnapshotRepositorySnapshotCloneTargetSnapshotRoute,
    putSnapshotRepositorySnapshotCloneTargetSnapshotRouteHandler,
  )
  .openapi(getSnapshotRepositorySnapshotRoute, getSnapshotRepositorySnapshotRouteHandler)
  .openapi(putSnapshotRepositorySnapshotRoute, putSnapshotRepositorySnapshotRouteHandler)
  .openapi(postSnapshotRepositorySnapshotRoute, postSnapshotRepositorySnapshotRouteHandler)
  .openapi(deleteSnapshotRepositorySnapshotRoute, deleteSnapshotRepositorySnapshotRouteHandler)
  .openapi(getSnapshotRepositoryRoute, getSnapshotRepositoryRouteHandler)
  .openapi(putSnapshotRepositoryRoute, putSnapshotRepositoryRouteHandler)
  .openapi(postSnapshotRepositoryRoute, postSnapshotRepositoryRouteHandler)
  .openapi(deleteSnapshotRepositoryRoute, deleteSnapshotRepositoryRouteHandler)
  .openapi(getSnapshotRoute, getSnapshotRouteHandler)
  .openapi(postSnapshotRepositoryAnalyzeRoute, postSnapshotRepositoryAnalyzeRouteHandler)
  .openapi(
    postSnapshotRepositoryVerifyIntegrityRoute,
    postSnapshotRepositoryVerifyIntegrityRouteHandler,
  )
  .openapi(
    postSnapshotRepositorySnapshotRestoreRoute,
    postSnapshotRepositorySnapshotRestoreRouteHandler,
  )
  .openapi(getSnapshotStatusRoute, getSnapshotStatusRouteHandler)
  .openapi(getSnapshotRepositoryStatusRoute, getSnapshotRepositoryStatusRouteHandler)
  .openapi(
    getSnapshotRepositorySnapshotStatusRoute,
    getSnapshotRepositorySnapshotStatusRouteHandler,
  )
  .openapi(postSnapshotRepositoryVerifyRoute, postSnapshotRepositoryVerifyRouteHandler)
  .openapi(postSqlCloseRoute, postSqlCloseRouteHandler)
  .openapi(deleteSqlAsyncDeleteIdRoute, deleteSqlAsyncDeleteIdRouteHandler)
  .openapi(getSqlAsyncIdRoute, getSqlAsyncIdRouteHandler)
  .openapi(getSqlAsyncStatusIdRoute, getSqlAsyncStatusIdRouteHandler)
  .openapi(getSqlRoute, getSqlRouteHandler)
  .openapi(postSqlRoute, postSqlRouteHandler)
  .openapi(getSqlTranslateRoute, getSqlTranslateRouteHandler)
  .openapi(postSqlTranslateRoute, postSqlTranslateRouteHandler)
  .openapi(getSslCertificatesRoute, getSslCertificatesRouteHandler)
  .openapi(postStreamsNameDisableRoute, postStreamsNameDisableRouteHandler)
  .openapi(postStreamsNameEnableRoute, postStreamsNameEnableRouteHandler)
  .openapi(getStreamsStatusRoute, getStreamsStatusRouteHandler)
  .openapi(getSynonymsIdRoute, getSynonymsIdRouteHandler)
  .openapi(putSynonymsIdRoute, putSynonymsIdRouteHandler)
  .openapi(deleteSynonymsIdRoute, deleteSynonymsIdRouteHandler)
  .openapi(getSynonymsSetIdRuleIdRoute, getSynonymsSetIdRuleIdRouteHandler)
  .openapi(putSynonymsSetIdRuleIdRoute, putSynonymsSetIdRuleIdRouteHandler)
  .openapi(deleteSynonymsSetIdRuleIdRoute, deleteSynonymsSetIdRuleIdRouteHandler)
  .openapi(getSynonymsRoute, getSynonymsRouteHandler)
  .openapi(postTasksCancelRoute, postTasksCancelRouteHandler)
  .openapi(postTasksTaskIdCancelRoute, postTasksTaskIdCancelRouteHandler)
  .openapi(getTasksTaskIdRoute, getTasksTaskIdRouteHandler)
  .openapi(getTasksRoute, getTasksRouteHandler)
  .openapi(getIndexTermsEnumRoute, getIndexTermsEnumRouteHandler)
  .openapi(postIndexTermsEnumRoute, postIndexTermsEnumRouteHandler)
  .openapi(getIndexTermvectorsIdRoute, getIndexTermvectorsIdRouteHandler)
  .openapi(postIndexTermvectorsIdRoute, postIndexTermvectorsIdRouteHandler)
  .openapi(getIndexTermvectorsRoute, getIndexTermvectorsRouteHandler)
  .openapi(postIndexTermvectorsRoute, postIndexTermvectorsRouteHandler)
  .openapi(getTextStructureFindFieldStructureRoute, getTextStructureFindFieldStructureRouteHandler)
  .openapi(
    getTextStructureFindMessageStructureRoute,
    getTextStructureFindMessageStructureRouteHandler,
  )
  .openapi(
    postTextStructureFindMessageStructureRoute,
    postTextStructureFindMessageStructureRouteHandler,
  )
  .openapi(postTextStructureFindStructureRoute, postTextStructureFindStructureRouteHandler)
  .openapi(getTextStructureTestGrokPatternRoute, getTextStructureTestGrokPatternRouteHandler)
  .openapi(postTextStructureTestGrokPatternRoute, postTextStructureTestGrokPatternRouteHandler)
  .openapi(getTransformTransformIdRoute, getTransformTransformIdRouteHandler)
  .openapi(putTransformTransformIdRoute, putTransformTransformIdRouteHandler)
  .openapi(deleteTransformTransformIdRoute, deleteTransformTransformIdRouteHandler)
  .openapi(getTransformNodeStatsRoute, getTransformNodeStatsRouteHandler)
  .openapi(getTransformRoute, getTransformRouteHandler)
  .openapi(getTransformTransformIdStatsRoute, getTransformTransformIdStatsRouteHandler)
  .openapi(getTransformTransformIdPreviewRoute, getTransformTransformIdPreviewRouteHandler)
  .openapi(postTransformTransformIdPreviewRoute, postTransformTransformIdPreviewRouteHandler)
  .openapi(getTransformPreviewRoute, getTransformPreviewRouteHandler)
  .openapi(postTransformPreviewRoute, postTransformPreviewRouteHandler)
  .openapi(postTransformTransformIdResetRoute, postTransformTransformIdResetRouteHandler)
  .openapi(
    postTransformTransformIdScheduleNowRoute,
    postTransformTransformIdScheduleNowRouteHandler,
  )
  .openapi(postTransformSetUpgradeModeRoute, postTransformSetUpgradeModeRouteHandler)
  .openapi(postTransformTransformIdStartRoute, postTransformTransformIdStartRouteHandler)
  .openapi(postTransformTransformIdStopRoute, postTransformTransformIdStopRouteHandler)
  .openapi(postTransformTransformIdUpdateRoute, postTransformTransformIdUpdateRouteHandler)
  .openapi(postTransformUpgradeRoute, postTransformUpgradeRouteHandler)
  .openapi(postIndexUpdateIdRoute, postIndexUpdateIdRouteHandler)
  .openapi(postIndexUpdateByQueryRoute, postIndexUpdateByQueryRouteHandler)
  .openapi(postUpdateByQueryTaskIdRethrottleRoute, postUpdateByQueryTaskIdRethrottleRouteHandler)
  .openapi(putWatcherWatchWatchIdAckRoute, putWatcherWatchWatchIdAckRouteHandler)
  .openapi(postWatcherWatchWatchIdAckRoute, postWatcherWatchWatchIdAckRouteHandler)
  .openapi(putWatcherWatchWatchIdAckActionIdRoute, putWatcherWatchWatchIdAckActionIdRouteHandler)
  .openapi(postWatcherWatchWatchIdAckActionIdRoute, postWatcherWatchWatchIdAckActionIdRouteHandler)
  .openapi(putWatcherWatchWatchIdActivateRoute, putWatcherWatchWatchIdActivateRouteHandler)
  .openapi(postWatcherWatchWatchIdActivateRoute, postWatcherWatchWatchIdActivateRouteHandler)
  .openapi(putWatcherWatchWatchIdDeactivateRoute, putWatcherWatchWatchIdDeactivateRouteHandler)
  .openapi(postWatcherWatchWatchIdDeactivateRoute, postWatcherWatchWatchIdDeactivateRouteHandler)
  .openapi(getWatcherWatchIdRoute, getWatcherWatchIdRouteHandler)
  .openapi(putWatcherWatchIdRoute, putWatcherWatchIdRouteHandler)
  .openapi(postWatcherWatchIdRoute, postWatcherWatchIdRouteHandler)
  .openapi(deleteWatcherWatchIdRoute, deleteWatcherWatchIdRouteHandler)
  .openapi(putWatcherWatchIdExecuteRoute, putWatcherWatchIdExecuteRouteHandler)
  .openapi(postWatcherWatchIdExecuteRoute, postWatcherWatchIdExecuteRouteHandler)
  .openapi(putWatcherWatchExecuteRoute, putWatcherWatchExecuteRouteHandler)
  .openapi(postWatcherWatchExecuteRoute, postWatcherWatchExecuteRouteHandler)
  .openapi(getWatcherSettingsRoute, getWatcherSettingsRouteHandler)
  .openapi(putWatcherSettingsRoute, putWatcherSettingsRouteHandler)
  .openapi(getWatcherQueryWatchesRoute, getWatcherQueryWatchesRouteHandler)
  .openapi(postWatcherQueryWatchesRoute, postWatcherQueryWatchesRouteHandler)
  .openapi(postWatcherStartRoute, postWatcherStartRouteHandler)
  .openapi(getWatcherStatsRoute, getWatcherStatsRouteHandler)
  .openapi(getWatcherStatsMetricRoute, getWatcherStatsMetricRouteHandler)
  .openapi(postWatcherStopRoute, postWatcherStopRouteHandler)
  .openapi(getXpackRoute, getXpackRouteHandler)
  .openapi(getXpackUsageRoute, getXpackUsageRouteHandler)

export default app
