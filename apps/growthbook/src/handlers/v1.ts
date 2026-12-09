import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getV1FeaturesRoute,
  postV1FeaturesRoute,
  getV1FeaturesIdRoute,
  postV1FeaturesIdRoute,
  deleteV1FeaturesIdRoute,
  postV1FeaturesIdToggleRoute,
  postV1FeaturesIdRevertRoute,
  getV1FeatureKeysRoute,
  getV1StaleFeaturesRoute,
  getV1RevisionsRoute,
  getV1FeaturesIdRevisionsRoute,
  postV1FeaturesIdRevisionsRoute,
  getV1FeaturesIdRevisionsLatestRoute,
  getV1FeaturesIdRevisionsVersionRoute,
  putV1FeaturesIdRevisionsVersionMetadataRoute,
  putV1FeaturesIdRevisionsVersionDefaultValueRoute,
  putV1FeaturesIdRevisionsVersionPrerequisitesRoute,
  putV1FeaturesIdRevisionsVersionHoldoutRoute,
  putV1FeaturesIdRevisionsVersionArchiveRoute,
  postV1FeaturesIdRevisionsVersionToggleRoute,
  postV1FeaturesIdRevisionsVersionRulesRoute,
  putV1FeaturesIdRevisionsVersionRulesRuleIdRoute,
  deleteV1FeaturesIdRevisionsVersionRulesRuleIdRoute,
  postV1FeaturesIdRevisionsVersionRulesReorderRoute,
  putV1FeaturesIdRevisionsVersionRulesRuleIdRampScheduleRoute,
  deleteV1FeaturesIdRevisionsVersionRulesRuleIdRampScheduleRoute,
  postV1FeaturesIdRevisionsVersionRequestReviewRoute,
  postV1FeaturesIdRevisionsVersionSubmitReviewRoute,
  getV1FeaturesIdRevisionsVersionMergeStatusRoute,
  postV1FeaturesIdRevisionsVersionRebaseRoute,
  postV1FeaturesIdRevisionsVersionPublishRoute,
  postV1FeaturesIdRevisionsVersionDiscardRoute,
  postV1FeaturesIdRevisionsVersionRevertRoute,
  getV1ArchetypesRoute,
  postV1ArchetypesRoute,
  getV1ArchetypesIdRoute,
  putV1ArchetypesIdRoute,
  deleteV1ArchetypesIdRoute,
  getV1ExperimentsRoute,
  postV1ExperimentsRoute,
  getV1ExperimentsResultsRoute,
  getV1ExperimentsIdRoute,
  postV1ExperimentsIdRoute,
  deleteV1ExperimentsIdRoute,
  getV1ExperimentsIdStartChecklistRoute,
  getV1ExperimentsIdResultsRoute,
  postV1ExperimentsIdArchiveRoute,
  postV1ExperimentsIdUnarchiveRoute,
  postV1ExperimentsIdStartRoute,
  postV1ExperimentsIdStartChecklistManualCompleteRoute,
  postV1ExperimentsIdStopRoute,
  putV1ExperimentsIdScheduleRoute,
  postV1ExperimentsIdModifyTemporaryRolloutRoute,
  postV1ExperimentsIdSnapshotRoute,
  postV1ExperimentsIdVariationVariationIdScreenshotUploadRoute,
  deleteV1ExperimentsIdVariationVariationIdScreenshotRoute,
  getV1ExperimentNamesRoute,
  postV1ExperimentsIdCommentRoute,
  getV1ExperimentsIdVisualChangesetsRoute,
  postV1ExperimentsIdVisualChangesetsRoute,
  getV1ContextualBanditsIdCurrentRoute,
  getV1ContextualBanditsIdSnapshotsRoute,
  getV1ContextualBanditsIdSnapshotsSnapshotIdRoute,
  getV1ContextualBanditsIdEventsRoute,
  getV1ContextualBanditsIdEventsEventIdRoute,
  getV1ContextualBanditsIdResultsRoute,
  getV1ContextualBanditsIdStatusRoute,
  getV1ContextualBanditsIdLinkedFeaturesRoute,
  postV1ContextualBanditsIdLinkedFeatureFeatureIdRoute,
  putV1ContextualBanditsIdLinkedFeatureFeatureIdRoute,
  deleteV1ContextualBanditsIdLinkedFeatureFeatureIdRoute,
  getV1SnapshotsIdRoute,
  getV1MetricsRoute,
  postV1MetricsRoute,
  getV1MetricsIdRoute,
  putV1MetricsIdRoute,
  deleteV1MetricsIdRoute,
  getV1MetricsIdExperimentsRoute,
  getV1UsageMetricsRoute,
  getV1SegmentsRoute,
  postV1SegmentsRoute,
  getV1SegmentsIdRoute,
  postV1SegmentsIdRoute,
  deleteV1SegmentsIdRoute,
  getV1DimensionsRoute,
  postV1DimensionsRoute,
  getV1DimensionsIdRoute,
  postV1DimensionsIdRoute,
  deleteV1DimensionsIdRoute,
  getV1ProjectsRoute,
  postV1ProjectsRoute,
  getV1ProjectsIdRoute,
  putV1ProjectsIdRoute,
  deleteV1ProjectsIdRoute,
  getV1EnvironmentsRoute,
  postV1EnvironmentsRoute,
  putV1EnvironmentsIdRoute,
  deleteV1EnvironmentsIdRoute,
  getV1AttributesRoute,
  postV1AttributesRoute,
  putV1AttributesPropertyRoute,
  deleteV1AttributesPropertyRoute,
  getV1SdkConnectionsRoute,
  postV1SdkConnectionsRoute,
  getV1SdkConnectionsIdRoute,
  putV1SdkConnectionsIdRoute,
  deleteV1SdkConnectionsIdRoute,
  getV1SdkConnectionsLookupKeyRoute,
  getV1SdkConnectionsRevisionsRoute,
  getV1SdkConnectionsRevisionsIdRoute,
  postV1SdkConnectionsRevisionsIdRoute,
  getV1SdkConnectionsRevisionsIdLatestRoute,
  getV1SdkConnectionsRevisionsIdVersionRoute,
  getV1SdkConnectionsRevisionsIdVersionMergeStatusRoute,
  putV1SdkConnectionsRevisionsIdVersionSettingsRoute,
  putV1SdkConnectionsRevisionsIdVersionArchiveRoute,
  postV1SdkConnectionsRevisionsIdVersionWebhooksRoute,
  putV1SdkConnectionsRevisionsIdVersionWebhooksWebhookIdRoute,
  deleteV1SdkConnectionsRevisionsIdVersionWebhooksWebhookIdRoute,
  postV1SdkConnectionsRevisionsIdVersionRequestReviewRoute,
  postV1SdkConnectionsRevisionsIdVersionSubmitReviewRoute,
  postV1SdkConnectionsRevisionsIdVersionRecallReviewRoute,
  postV1SdkConnectionsRevisionsIdVersionUndoReviewRoute,
  postV1SdkConnectionsRevisionsIdVersionReopenRoute,
  postV1SdkConnectionsRevisionsIdVersionSchedulePublishRoute,
  postV1SdkConnectionsRevisionsIdVersionRebaseRoute,
  postV1SdkConnectionsRevisionsIdVersionPublishRoute,
  postV1SdkConnectionsRevisionsIdVersionDiscardRoute,
  postV1SdkConnectionsRevisionsIdVersionRevertRoute,
  getV1DataSourcesRoute,
  postV1DataSourcesRoute,
  getV1DataSourcesIdRoute,
  postV1DataSourcesIdRoute,
  deleteV1DataSourcesIdRoute,
  getV1DataSourcesDataSourceIdInformationSchemaRoute,
  postV1DataSourcesIdInformationSchemaRefreshRoute,
  postV1DataSourcesIdSqlSearchTablesRoute,
  postV1DataSourcesIdSqlTableSchemaRoute,
  postV1DataSourcesIdSqlPreviewValuesRoute,
  postV1DataSourcesIdSqlRunQueryRoute,
  getV1VisualChangesetsIdRoute,
  putV1VisualChangesetsIdRoute,
  postV1VisualChangesetsIdVisualChangeRoute,
  putV1VisualChangesetsIdVisualChangeVisualChangeIdRoute,
  getV1SavedGroupsRoute,
  postV1SavedGroupsRoute,
  getV1SavedGroupsRevisionsRoute,
  getV1SavedGroupsIdRoute,
  postV1SavedGroupsIdRoute,
  deleteV1SavedGroupsIdRoute,
  postV1SavedGroupsIdArchiveRoute,
  postV1SavedGroupsIdUnarchiveRoute,
  getV1SavedGroupsIdReferencesRoute,
  getV1SavedGroupsIdUploadsRoute,
  postV1SavedGroupsIdUploadsRoute,
  postV1SavedGroupsIdUploadUrlRoute,
  postV1SavedGroupsIdUploadsVersionLoadsRoute,
  getV1SavedGroupsIdUploadsVersionRoute,
  deleteV1SavedGroupsIdUploadsVersionRoute,
  getV1SavedGroupsRevisionsSavedGroupIdRoute,
  postV1SavedGroupsRevisionsSavedGroupIdRoute,
  getV1SavedGroupsRevisionsSavedGroupIdLatestRoute,
  getV1SavedGroupsRevisionsSavedGroupIdVersionRoute,
  putV1SavedGroupsRevisionsSavedGroupIdVersionMetadataRoute,
  putV1SavedGroupsRevisionsSavedGroupIdVersionConditionRoute,
  putV1SavedGroupsRevisionsSavedGroupIdVersionValuesRoute,
  putV1SavedGroupsRevisionsSavedGroupIdVersionUploadVersionRoute,
  putV1SavedGroupsRevisionsSavedGroupIdVersionArchiveRoute,
  postV1SavedGroupsRevisionsSavedGroupIdVersionItemsAddRoute,
  postV1SavedGroupsRevisionsSavedGroupIdVersionItemsRemoveRoute,
  postV1SavedGroupsRevisionsSavedGroupIdVersionRequestReviewRoute,
  postV1SavedGroupsRevisionsSavedGroupIdVersionSubmitReviewRoute,
  postV1SavedGroupsRevisionsSavedGroupIdVersionRecallReviewRoute,
  postV1SavedGroupsRevisionsSavedGroupIdVersionReopenRoute,
  postV1SavedGroupsRevisionsSavedGroupIdVersionSchedulePublishRoute,
  postV1SavedGroupsRevisionsSavedGroupIdVersionUndoReviewRoute,
  getV1SavedGroupsRevisionsSavedGroupIdVersionMergeStatusRoute,
  postV1SavedGroupsRevisionsSavedGroupIdVersionRebaseRoute,
  postV1SavedGroupsRevisionsSavedGroupIdVersionPublishRoute,
  postV1SavedGroupsRevisionsSavedGroupIdVersionDiscardRoute,
  postV1SavedGroupsRevisionsSavedGroupIdVersionRevertRoute,
  getV1ConstantsRoute,
  postV1ConstantsRoute,
  getV1ConstantsRevisionsRoute,
  getV1ConstantsKeyReferencesRoute,
  getV1ConstantsKeyRoute,
  postV1ConstantsKeyRoute,
  deleteV1ConstantsKeyRoute,
  postV1ConstantsKeyArchiveRoute,
  postV1ConstantsKeyUnarchiveRoute,
  getV1ConstantsRevisionsKeyRoute,
  postV1ConstantsRevisionsKeyRoute,
  getV1ConstantsRevisionsKeyLatestRoute,
  getV1ConstantsRevisionsKeyVersionRoute,
  putV1ConstantsRevisionsKeyVersionMetadataRoute,
  putV1ConstantsRevisionsKeyVersionValueRoute,
  putV1ConstantsRevisionsKeyVersionArchiveRoute,
  postV1ConstantsRevisionsKeyVersionRequestReviewRoute,
  postV1ConstantsRevisionsKeyVersionSubmitReviewRoute,
  postV1ConstantsRevisionsKeyVersionRecallReviewRoute,
  postV1ConstantsRevisionsKeyVersionReopenRoute,
  postV1ConstantsRevisionsKeyVersionSchedulePublishRoute,
  postV1ConstantsRevisionsKeyVersionUndoReviewRoute,
  getV1ConstantsRevisionsKeyVersionMergeStatusRoute,
  postV1ConstantsRevisionsKeyVersionRebaseRoute,
  postV1ConstantsRevisionsKeyVersionPublishRoute,
  postV1ConstantsRevisionsKeyVersionDiscardRoute,
  postV1ConstantsRevisionsKeyVersionRevertRoute,
  getV1ConfigsRoute,
  postV1ConfigsRoute,
  getV1ConfigsRevisionsRoute,
  getV1ConfigsKeyReferencesRoute,
  getV1ConfigsKeyKeyUsageRoute,
  getV1ConfigsKeyLineageRoute,
  postV1ConfigsKeySchemaVerifyRoute,
  getV1ConfigsKeySchemaRoute,
  getV1ConfigsKeyRoute,
  postV1ConfigsKeyRoute,
  deleteV1ConfigsKeyRoute,
  postV1ConfigsKeyArchiveRoute,
  postV1ConfigsKeyUnarchiveRoute,
  postV1ConfigsKeyLockRoute,
  postV1ConfigsKeyUnlockRoute,
  getV1ConfigsRevisionsKeyRoute,
  postV1ConfigsRevisionsKeyRoute,
  getV1ConfigsRevisionsKeyLatestRoute,
  getV1ConfigsRevisionsKeyVersionRoute,
  putV1ConfigsRevisionsKeyVersionMetadataRoute,
  putV1ConfigsRevisionsKeyVersionValueRoute,
  putV1ConfigsRevisionsKeyVersionPropertyRoute,
  deleteV1ConfigsRevisionsKeyVersionPropertyRoute,
  putV1ConfigsRevisionsKeyVersionSchemaRoute,
  putV1ConfigsRevisionsKeyVersionProjectionRoute,
  deleteV1ConfigsRevisionsKeyVersionProjectionRoute,
  putV1ConfigsRevisionsKeyVersionArchiveRoute,
  postV1ConfigsRevisionsKeyVersionRequestReviewRoute,
  postV1ConfigsRevisionsKeyVersionSubmitReviewRoute,
  postV1ConfigsRevisionsKeyVersionUndoReviewRoute,
  postV1ConfigsRevisionsKeyVersionRecallReviewRoute,
  postV1ConfigsRevisionsKeyVersionReopenRoute,
  postV1ConfigsRevisionsKeyVersionSchedulePublishRoute,
  getV1ConfigsRevisionsKeyVersionMergeStatusRoute,
  postV1ConfigsRevisionsKeyVersionRebaseRoute,
  postV1ConfigsRevisionsKeyVersionPublishRoute,
  postV1ConfigsRevisionsKeyVersionDiscardRoute,
  postV1ConfigsRevisionsKeyVersionRevertRoute,
  postV1ReleasesPublishRevisionsRoute,
  getV1CustomHooksRoute,
  postV1CustomHooksRoute,
  postV1CustomHooksTestRoute,
  getV1CustomHooksIdRoute,
  postV1CustomHooksIdRoute,
  deleteV1CustomHooksIdRoute,
  getV1CustomHooksIdHistoryRoute,
  postV1CustomHooksIdRevertRoute,
  getV1OrganizationsRoute,
  postV1OrganizationsRoute,
  putV1OrganizationsIdRoute,
  getV1SdkPayloadKeyRoute,
  getV1FactTablesRoute,
  postV1FactTablesRoute,
  getV1FactTablesIdRoute,
  postV1FactTablesIdRoute,
  deleteV1FactTablesIdRoute,
  getV1FactTablesFactTableIdFiltersRoute,
  postV1FactTablesFactTableIdFiltersRoute,
  getV1FactTablesFactTableIdFiltersIdRoute,
  postV1FactTablesFactTableIdFiltersIdRoute,
  deleteV1FactTablesFactTableIdFiltersIdRoute,
  postV1FactTablesFactTableIdVirtualColumnsRoute,
  postV1FactTablesFactTableIdVirtualColumnsIdRoute,
  deleteV1FactTablesFactTableIdVirtualColumnsIdRoute,
  getV1FactTablesIdAggregatedTablesRoute,
  postV1FactTablesIdAggregatedTablesRefreshRoute,
  getV1FactTablesIdAggregatedTablesRunsRoute,
  getV1FactTablesIdAggregatedTablesRunsRunIdRoute,
  getV1FactMetricsRoute,
  postV1FactMetricsRoute,
  getV1FactMetricsIdRoute,
  postV1FactMetricsIdRoute,
  deleteV1FactMetricsIdRoute,
  postV1FactMetricsIdAnalysisRoute,
  postV1BulkImportFactsRoute,
  postV1CodeRefsRoute,
  getV1CodeRefsRoute,
  getV1CodeRefsIdRoute,
  getV1MembersRoute,
  postV1MembersIdRoleRoute,
  deleteV1MembersIdRoute,
  getV1QueriesIdRoute,
  getV1DataSourcesIdQueriesRoute,
  postV1QueriesIdCancelRoute,
  getV1SettingsRoute,
  putV1SettingsApprovalsRoute,
  getV1VersionRoute,
  getV1DocsSearchRoute,
  getV1DocsPageRoute,
  getV1ConfirmationsRoute,
  getV1ConfirmationsIdRoute,
  getV1InformationSchemaTablesTableIdRoute,
  postV1InformationSchemaTablesTableIdRefreshRoute,
  getV1RampSchedulesRoute,
  postV1RampSchedulesRoute,
  postV1RampSchedulesIdActionsStartRoute,
  postV1RampSchedulesIdActionsPauseRoute,
  postV1RampSchedulesIdActionsResumeRoute,
  postV1RampSchedulesIdActionsRetryRoute,
  postV1RampSchedulesIdActionsRollbackRoute,
  postV1RampSchedulesIdActionsRestartRoute,
  postV1RampSchedulesIdActionsJumpRoute,
  postV1RampSchedulesIdActionsCompleteRoute,
  postV1RampSchedulesIdActionsApproveStepRoute,
  postV1RampSchedulesIdActionsAddTargetRoute,
  postV1RampSchedulesIdActionsEjectTargetRoute,
  postV1RampSchedulesIdActionsAdvanceRoute,
  getV1RampSchedulesIdStatusRoute,
  postV1RampSchedulesIdActionsSetMonitoringModeRoute,
  postV1RampSchedulesIdActionsSetAutoUpdateRoute,
  putV1RampSchedulesIdMonitoringRoute,
  putV1RampSchedulesIdLockdownRoute,
  putV1RampSchedulesIdStepsRoute,
  postV1RampSchedulesIdActionsRefreshMonitoringRoute,
  postV1RampSchedulesActionsRollbackRoute,
  postV1RampSchedulesActionsPauseRoute,
  getV1ReportsRoute,
  postV1ReportsRoute,
  getV1ReportsIdRoute,
  postV1ReportsIdRefreshRoute,
  putV1ReportsIdMetadataRoute,
  putV1ReportsIdSettingsRoute,
  getV1NamespacesRoute,
  postV1NamespacesRoute,
  getV1NamespacesIdRoute,
  putV1NamespacesIdRoute,
  deleteV1NamespacesIdRoute,
  getV1NamespacesIdMembershipsRoute,
  postV1NamespacesIdRotateSeedRoute,
  getV1EventWebhooksRoute,
  postV1EventWebhooksRoute,
  getV1EventWebhooksIdRoute,
  putV1EventWebhooksIdRoute,
  deleteV1EventWebhooksIdRoute,
  getV1EventWebhooksIdLogsRoute,
  postV1EventWebhooksIdTestRoute,
  getV1AuditsRoute,
  getV1EventsRoute,
  getV1EventsIdRoute,
  postV1TransformCopyRoute,
  getV1DashboardsIdRoute,
  deleteV1DashboardsIdRoute,
  putV1DashboardsIdRoute,
  postV1DashboardsRoute,
  getV1DashboardsRoute,
  getV1DashboardsByExperimentExperimentIdRoute,
  getV1ContextualBanditsIdRoute,
  putV1ContextualBanditsIdRoute,
  deleteV1ContextualBanditsIdRoute,
  postV1ContextualBanditsRoute,
  getV1ContextualBanditsRoute,
  postV1ContextualBanditsIdStartRoute,
  postV1ContextualBanditsIdStopRoute,
  postV1ContextualBanditsIdRefreshRoute,
  postV1ContextualBanditsIdVariationsRoute,
  postV1ContextualBanditsIdCancelRoute,
  postV1ContextualBanditsIdVisualChangesetsRoute,
  getV1ContextualBanditsIdVisualChangesetsRoute,
  getV1ContextualBanditQueriesIdRoute,
  deleteV1ContextualBanditQueriesIdRoute,
  putV1ContextualBanditQueriesIdRoute,
  postV1ContextualBanditQueriesRoute,
  getV1ContextualBanditQueriesRoute,
  getV1InterleavingExposureQueriesIdRoute,
  deleteV1InterleavingExposureQueriesIdRoute,
  putV1InterleavingExposureQueriesIdRoute,
  postV1InterleavingExposureQueriesRoute,
  getV1InterleavingExposureQueriesRoute,
  getV1InterleavingsIdRoute,
  putV1InterleavingsIdRoute,
  deleteV1InterleavingsIdRoute,
  postV1InterleavingsRoute,
  getV1InterleavingsRoute,
  postV1InterleavingsIdStartRoute,
  postV1InterleavingsIdStopRoute,
  postV1InterleavingsIdRefreshRoute,
  getV1InterleavingsIdResultsRoute,
  getV1InterleavingsIdStatusRoute,
  getV1InterleavingsIdSnapshotsRoute,
  getV1InterleavingsIdSnapshotsSnapshotIdRoute,
  postV1CustomFieldsRoute,
  getV1CustomFieldsRoute,
  deleteV1CustomFieldsIdRoute,
  getV1CustomFieldsIdRoute,
  putV1CustomFieldsIdRoute,
  getV1MetricGroupsIdRoute,
  deleteV1MetricGroupsIdRoute,
  putV1MetricGroupsIdRoute,
  postV1MetricGroupsRoute,
  getV1MetricGroupsRoute,
  getV1TeamsIdRoute,
  putV1TeamsIdRoute,
  deleteV1TeamsIdRoute,
  postV1TeamsRoute,
  getV1TeamsRoute,
  postV1TeamsIdMembersRoute,
  deleteV1TeamsIdMembersRoute,
  getV1ExperimentTemplatesIdRoute,
  deleteV1ExperimentTemplatesIdRoute,
  putV1ExperimentTemplatesIdRoute,
  postV1ExperimentTemplatesRoute,
  getV1ExperimentTemplatesRoute,
  postV1ExperimentTemplatesBulkImportRoute,
  postV1ProductAnalyticsMetricExplorationRoute,
  postV1ProductAnalyticsFactTableExplorationRoute,
  postV1ProductAnalyticsDataSourceExplorationRoute,
  postV1ProductAnalyticsSqlExplorationRoute,
  postV1ProductAnalyticsFunnelExplorationRoute,
  postV1ProductAnalyticsJourneyExplorationRoute,
  getV1ProductAnalyticsSearchRoute,
  getV1ProductAnalyticsColumnsRoute,
  postV1ProductAnalyticsColumnValuesRoute,
  getV1ProductAnalyticsExplorationsIdRoute,
  getV1RampScheduleTemplatesIdRoute,
  deleteV1RampScheduleTemplatesIdRoute,
  putV1RampScheduleTemplatesIdRoute,
  postV1RampScheduleTemplatesRoute,
  getV1RampScheduleTemplatesRoute,
  getV1RampSchedulesIdRoute,
  deleteV1RampSchedulesIdRoute,
  putV1RampSchedulesIdRoute,
  getV1LearningsIdRoute,
  deleteV1LearningsIdRoute,
  putV1LearningsIdRoute,
  postV1LearningsRoute,
  getV1LearningsRoute,
  postV1LearningsSearchRoute,
  getV1HoldoutsIdRoute,
  putV1HoldoutsIdRoute,
  postV1HoldoutsRoute,
  getV1HoldoutsRoute,
  postV1HoldoutsIdStartRoute,
  postV1HoldoutsIdStartAnalysisRoute,
  postV1HoldoutsIdStopRoute,
  postV1AutoRunsRoute,
  getV1AutoRunsRoute,
  getV1AutoRunsIdRoute,
  putV1AutoRunsIdRoute,
  postV1AutoRunsIdArtifactsRoute,
  getV1PopulationsRoute,
  postV1PopulationsRoute,
  getV1PopulationsIdRoute,
  putV1PopulationsIdRoute,
  deleteV1PopulationsIdRoute,
  getV1WebhookSecretsIdRoute,
  deleteV1WebhookSecretsIdRoute,
  getV1WebhookSecretsRoute,
  getV1SdkConnectionsIdWebhooksRoute,
  postV1SdkConnectionsIdWebhooksRoute,
  putV1SdkWebhooksIdRoute,
  deleteV1SdkWebhooksIdRoute,
  postV1SdkWebhooksIdTestRoute,
} from '../routes'

export const getV1FeaturesRouteHandler: RouteHandler<typeof getV1FeaturesRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1FeaturesRouteHandler: RouteHandler<typeof postV1FeaturesRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1FeaturesIdRouteHandler: RouteHandler<typeof getV1FeaturesIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1FeaturesIdRouteHandler: RouteHandler<typeof postV1FeaturesIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteV1FeaturesIdRouteHandler: RouteHandler<typeof deleteV1FeaturesIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postV1FeaturesIdToggleRouteHandler: RouteHandler<
  typeof postV1FeaturesIdToggleRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1FeaturesIdRevertRouteHandler: RouteHandler<
  typeof postV1FeaturesIdRevertRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1FeatureKeysRouteHandler: RouteHandler<typeof getV1FeatureKeysRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1StaleFeaturesRouteHandler: RouteHandler<typeof getV1StaleFeaturesRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1RevisionsRouteHandler: RouteHandler<typeof getV1RevisionsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1FeaturesIdRevisionsRouteHandler: RouteHandler<
  typeof getV1FeaturesIdRevisionsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1FeaturesIdRevisionsRouteHandler: RouteHandler<
  typeof postV1FeaturesIdRevisionsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1FeaturesIdRevisionsLatestRouteHandler: RouteHandler<
  typeof getV1FeaturesIdRevisionsLatestRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1FeaturesIdRevisionsVersionRouteHandler: RouteHandler<
  typeof getV1FeaturesIdRevisionsVersionRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1FeaturesIdRevisionsVersionMetadataRouteHandler: RouteHandler<
  typeof putV1FeaturesIdRevisionsVersionMetadataRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1FeaturesIdRevisionsVersionDefaultValueRouteHandler: RouteHandler<
  typeof putV1FeaturesIdRevisionsVersionDefaultValueRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1FeaturesIdRevisionsVersionPrerequisitesRouteHandler: RouteHandler<
  typeof putV1FeaturesIdRevisionsVersionPrerequisitesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1FeaturesIdRevisionsVersionHoldoutRouteHandler: RouteHandler<
  typeof putV1FeaturesIdRevisionsVersionHoldoutRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1FeaturesIdRevisionsVersionArchiveRouteHandler: RouteHandler<
  typeof putV1FeaturesIdRevisionsVersionArchiveRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1FeaturesIdRevisionsVersionToggleRouteHandler: RouteHandler<
  typeof postV1FeaturesIdRevisionsVersionToggleRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1FeaturesIdRevisionsVersionRulesRouteHandler: RouteHandler<
  typeof postV1FeaturesIdRevisionsVersionRulesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1FeaturesIdRevisionsVersionRulesRuleIdRouteHandler: RouteHandler<
  typeof putV1FeaturesIdRevisionsVersionRulesRuleIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1FeaturesIdRevisionsVersionRulesRuleIdRouteHandler: RouteHandler<
  typeof deleteV1FeaturesIdRevisionsVersionRulesRuleIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1FeaturesIdRevisionsVersionRulesReorderRouteHandler: RouteHandler<
  typeof postV1FeaturesIdRevisionsVersionRulesReorderRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1FeaturesIdRevisionsVersionRulesRuleIdRampScheduleRouteHandler: RouteHandler<
  typeof putV1FeaturesIdRevisionsVersionRulesRuleIdRampScheduleRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1FeaturesIdRevisionsVersionRulesRuleIdRampScheduleRouteHandler: RouteHandler<
  typeof deleteV1FeaturesIdRevisionsVersionRulesRuleIdRampScheduleRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1FeaturesIdRevisionsVersionRequestReviewRouteHandler: RouteHandler<
  typeof postV1FeaturesIdRevisionsVersionRequestReviewRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1FeaturesIdRevisionsVersionSubmitReviewRouteHandler: RouteHandler<
  typeof postV1FeaturesIdRevisionsVersionSubmitReviewRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1FeaturesIdRevisionsVersionMergeStatusRouteHandler: RouteHandler<
  typeof getV1FeaturesIdRevisionsVersionMergeStatusRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1FeaturesIdRevisionsVersionRebaseRouteHandler: RouteHandler<
  typeof postV1FeaturesIdRevisionsVersionRebaseRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1FeaturesIdRevisionsVersionPublishRouteHandler: RouteHandler<
  typeof postV1FeaturesIdRevisionsVersionPublishRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1FeaturesIdRevisionsVersionDiscardRouteHandler: RouteHandler<
  typeof postV1FeaturesIdRevisionsVersionDiscardRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1FeaturesIdRevisionsVersionRevertRouteHandler: RouteHandler<
  typeof postV1FeaturesIdRevisionsVersionRevertRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ArchetypesRouteHandler: RouteHandler<typeof getV1ArchetypesRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ArchetypesRouteHandler: RouteHandler<typeof postV1ArchetypesRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1ArchetypesIdRouteHandler: RouteHandler<typeof getV1ArchetypesIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const putV1ArchetypesIdRouteHandler: RouteHandler<typeof putV1ArchetypesIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteV1ArchetypesIdRouteHandler: RouteHandler<
  typeof deleteV1ArchetypesIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ExperimentsRouteHandler: RouteHandler<typeof getV1ExperimentsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postV1ExperimentsRouteHandler: RouteHandler<typeof postV1ExperimentsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1ExperimentsResultsRouteHandler: RouteHandler<
  typeof getV1ExperimentsResultsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ExperimentsIdRouteHandler: RouteHandler<typeof getV1ExperimentsIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postV1ExperimentsIdRouteHandler: RouteHandler<
  typeof postV1ExperimentsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1ExperimentsIdRouteHandler: RouteHandler<
  typeof deleteV1ExperimentsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ExperimentsIdStartChecklistRouteHandler: RouteHandler<
  typeof getV1ExperimentsIdStartChecklistRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ExperimentsIdResultsRouteHandler: RouteHandler<
  typeof getV1ExperimentsIdResultsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ExperimentsIdArchiveRouteHandler: RouteHandler<
  typeof postV1ExperimentsIdArchiveRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ExperimentsIdUnarchiveRouteHandler: RouteHandler<
  typeof postV1ExperimentsIdUnarchiveRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ExperimentsIdStartRouteHandler: RouteHandler<
  typeof postV1ExperimentsIdStartRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ExperimentsIdStartChecklistManualCompleteRouteHandler: RouteHandler<
  typeof postV1ExperimentsIdStartChecklistManualCompleteRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ExperimentsIdStopRouteHandler: RouteHandler<
  typeof postV1ExperimentsIdStopRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1ExperimentsIdScheduleRouteHandler: RouteHandler<
  typeof putV1ExperimentsIdScheduleRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ExperimentsIdModifyTemporaryRolloutRouteHandler: RouteHandler<
  typeof postV1ExperimentsIdModifyTemporaryRolloutRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ExperimentsIdSnapshotRouteHandler: RouteHandler<
  typeof postV1ExperimentsIdSnapshotRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ExperimentsIdVariationVariationIdScreenshotUploadRouteHandler: RouteHandler<
  typeof postV1ExperimentsIdVariationVariationIdScreenshotUploadRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1ExperimentsIdVariationVariationIdScreenshotRouteHandler: RouteHandler<
  typeof deleteV1ExperimentsIdVariationVariationIdScreenshotRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ExperimentNamesRouteHandler: RouteHandler<
  typeof getV1ExperimentNamesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ExperimentsIdCommentRouteHandler: RouteHandler<
  typeof postV1ExperimentsIdCommentRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ExperimentsIdVisualChangesetsRouteHandler: RouteHandler<
  typeof getV1ExperimentsIdVisualChangesetsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ExperimentsIdVisualChangesetsRouteHandler: RouteHandler<
  typeof postV1ExperimentsIdVisualChangesetsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ContextualBanditsIdCurrentRouteHandler: RouteHandler<
  typeof getV1ContextualBanditsIdCurrentRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ContextualBanditsIdSnapshotsRouteHandler: RouteHandler<
  typeof getV1ContextualBanditsIdSnapshotsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ContextualBanditsIdSnapshotsSnapshotIdRouteHandler: RouteHandler<
  typeof getV1ContextualBanditsIdSnapshotsSnapshotIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ContextualBanditsIdEventsRouteHandler: RouteHandler<
  typeof getV1ContextualBanditsIdEventsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ContextualBanditsIdEventsEventIdRouteHandler: RouteHandler<
  typeof getV1ContextualBanditsIdEventsEventIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ContextualBanditsIdResultsRouteHandler: RouteHandler<
  typeof getV1ContextualBanditsIdResultsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ContextualBanditsIdStatusRouteHandler: RouteHandler<
  typeof getV1ContextualBanditsIdStatusRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ContextualBanditsIdLinkedFeaturesRouteHandler: RouteHandler<
  typeof getV1ContextualBanditsIdLinkedFeaturesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ContextualBanditsIdLinkedFeatureFeatureIdRouteHandler: RouteHandler<
  typeof postV1ContextualBanditsIdLinkedFeatureFeatureIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1ContextualBanditsIdLinkedFeatureFeatureIdRouteHandler: RouteHandler<
  typeof putV1ContextualBanditsIdLinkedFeatureFeatureIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1ContextualBanditsIdLinkedFeatureFeatureIdRouteHandler: RouteHandler<
  typeof deleteV1ContextualBanditsIdLinkedFeatureFeatureIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1SnapshotsIdRouteHandler: RouteHandler<typeof getV1SnapshotsIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1MetricsRouteHandler: RouteHandler<typeof getV1MetricsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1MetricsRouteHandler: RouteHandler<typeof postV1MetricsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1MetricsIdRouteHandler: RouteHandler<typeof getV1MetricsIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1MetricsIdRouteHandler: RouteHandler<typeof putV1MetricsIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1MetricsIdRouteHandler: RouteHandler<typeof deleteV1MetricsIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1MetricsIdExperimentsRouteHandler: RouteHandler<
  typeof getV1MetricsIdExperimentsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1UsageMetricsRouteHandler: RouteHandler<typeof getV1UsageMetricsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1SegmentsRouteHandler: RouteHandler<typeof getV1SegmentsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1SegmentsRouteHandler: RouteHandler<typeof postV1SegmentsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1SegmentsIdRouteHandler: RouteHandler<typeof getV1SegmentsIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1SegmentsIdRouteHandler: RouteHandler<typeof postV1SegmentsIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteV1SegmentsIdRouteHandler: RouteHandler<typeof deleteV1SegmentsIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1DimensionsRouteHandler: RouteHandler<typeof getV1DimensionsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1DimensionsRouteHandler: RouteHandler<typeof postV1DimensionsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1DimensionsIdRouteHandler: RouteHandler<typeof getV1DimensionsIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postV1DimensionsIdRouteHandler: RouteHandler<typeof postV1DimensionsIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteV1DimensionsIdRouteHandler: RouteHandler<
  typeof deleteV1DimensionsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ProjectsRouteHandler: RouteHandler<typeof getV1ProjectsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ProjectsRouteHandler: RouteHandler<typeof postV1ProjectsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ProjectsIdRouteHandler: RouteHandler<typeof getV1ProjectsIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1ProjectsIdRouteHandler: RouteHandler<typeof putV1ProjectsIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1ProjectsIdRouteHandler: RouteHandler<typeof deleteV1ProjectsIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1EnvironmentsRouteHandler: RouteHandler<typeof getV1EnvironmentsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postV1EnvironmentsRouteHandler: RouteHandler<typeof postV1EnvironmentsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const putV1EnvironmentsIdRouteHandler: RouteHandler<
  typeof putV1EnvironmentsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1EnvironmentsIdRouteHandler: RouteHandler<
  typeof deleteV1EnvironmentsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1AttributesRouteHandler: RouteHandler<typeof getV1AttributesRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1AttributesRouteHandler: RouteHandler<typeof postV1AttributesRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const putV1AttributesPropertyRouteHandler: RouteHandler<
  typeof putV1AttributesPropertyRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1AttributesPropertyRouteHandler: RouteHandler<
  typeof deleteV1AttributesPropertyRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1SdkConnectionsRouteHandler: RouteHandler<
  typeof getV1SdkConnectionsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1SdkConnectionsRouteHandler: RouteHandler<
  typeof postV1SdkConnectionsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1SdkConnectionsIdRouteHandler: RouteHandler<
  typeof getV1SdkConnectionsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1SdkConnectionsIdRouteHandler: RouteHandler<
  typeof putV1SdkConnectionsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1SdkConnectionsIdRouteHandler: RouteHandler<
  typeof deleteV1SdkConnectionsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1SdkConnectionsLookupKeyRouteHandler: RouteHandler<
  typeof getV1SdkConnectionsLookupKeyRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1SdkConnectionsRevisionsRouteHandler: RouteHandler<
  typeof getV1SdkConnectionsRevisionsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1SdkConnectionsRevisionsIdRouteHandler: RouteHandler<
  typeof getV1SdkConnectionsRevisionsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1SdkConnectionsRevisionsIdRouteHandler: RouteHandler<
  typeof postV1SdkConnectionsRevisionsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1SdkConnectionsRevisionsIdLatestRouteHandler: RouteHandler<
  typeof getV1SdkConnectionsRevisionsIdLatestRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1SdkConnectionsRevisionsIdVersionRouteHandler: RouteHandler<
  typeof getV1SdkConnectionsRevisionsIdVersionRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1SdkConnectionsRevisionsIdVersionMergeStatusRouteHandler: RouteHandler<
  typeof getV1SdkConnectionsRevisionsIdVersionMergeStatusRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1SdkConnectionsRevisionsIdVersionSettingsRouteHandler: RouteHandler<
  typeof putV1SdkConnectionsRevisionsIdVersionSettingsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1SdkConnectionsRevisionsIdVersionArchiveRouteHandler: RouteHandler<
  typeof putV1SdkConnectionsRevisionsIdVersionArchiveRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1SdkConnectionsRevisionsIdVersionWebhooksRouteHandler: RouteHandler<
  typeof postV1SdkConnectionsRevisionsIdVersionWebhooksRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1SdkConnectionsRevisionsIdVersionWebhooksWebhookIdRouteHandler: RouteHandler<
  typeof putV1SdkConnectionsRevisionsIdVersionWebhooksWebhookIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1SdkConnectionsRevisionsIdVersionWebhooksWebhookIdRouteHandler: RouteHandler<
  typeof deleteV1SdkConnectionsRevisionsIdVersionWebhooksWebhookIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1SdkConnectionsRevisionsIdVersionRequestReviewRouteHandler: RouteHandler<
  typeof postV1SdkConnectionsRevisionsIdVersionRequestReviewRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1SdkConnectionsRevisionsIdVersionSubmitReviewRouteHandler: RouteHandler<
  typeof postV1SdkConnectionsRevisionsIdVersionSubmitReviewRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1SdkConnectionsRevisionsIdVersionRecallReviewRouteHandler: RouteHandler<
  typeof postV1SdkConnectionsRevisionsIdVersionRecallReviewRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1SdkConnectionsRevisionsIdVersionUndoReviewRouteHandler: RouteHandler<
  typeof postV1SdkConnectionsRevisionsIdVersionUndoReviewRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1SdkConnectionsRevisionsIdVersionReopenRouteHandler: RouteHandler<
  typeof postV1SdkConnectionsRevisionsIdVersionReopenRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1SdkConnectionsRevisionsIdVersionSchedulePublishRouteHandler: RouteHandler<
  typeof postV1SdkConnectionsRevisionsIdVersionSchedulePublishRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1SdkConnectionsRevisionsIdVersionRebaseRouteHandler: RouteHandler<
  typeof postV1SdkConnectionsRevisionsIdVersionRebaseRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1SdkConnectionsRevisionsIdVersionPublishRouteHandler: RouteHandler<
  typeof postV1SdkConnectionsRevisionsIdVersionPublishRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1SdkConnectionsRevisionsIdVersionDiscardRouteHandler: RouteHandler<
  typeof postV1SdkConnectionsRevisionsIdVersionDiscardRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1SdkConnectionsRevisionsIdVersionRevertRouteHandler: RouteHandler<
  typeof postV1SdkConnectionsRevisionsIdVersionRevertRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1DataSourcesRouteHandler: RouteHandler<typeof getV1DataSourcesRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postV1DataSourcesRouteHandler: RouteHandler<typeof postV1DataSourcesRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1DataSourcesIdRouteHandler: RouteHandler<typeof getV1DataSourcesIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postV1DataSourcesIdRouteHandler: RouteHandler<
  typeof postV1DataSourcesIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1DataSourcesIdRouteHandler: RouteHandler<
  typeof deleteV1DataSourcesIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1DataSourcesDataSourceIdInformationSchemaRouteHandler: RouteHandler<
  typeof getV1DataSourcesDataSourceIdInformationSchemaRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1DataSourcesIdInformationSchemaRefreshRouteHandler: RouteHandler<
  typeof postV1DataSourcesIdInformationSchemaRefreshRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1DataSourcesIdSqlSearchTablesRouteHandler: RouteHandler<
  typeof postV1DataSourcesIdSqlSearchTablesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1DataSourcesIdSqlTableSchemaRouteHandler: RouteHandler<
  typeof postV1DataSourcesIdSqlTableSchemaRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1DataSourcesIdSqlPreviewValuesRouteHandler: RouteHandler<
  typeof postV1DataSourcesIdSqlPreviewValuesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1DataSourcesIdSqlRunQueryRouteHandler: RouteHandler<
  typeof postV1DataSourcesIdSqlRunQueryRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1VisualChangesetsIdRouteHandler: RouteHandler<
  typeof getV1VisualChangesetsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1VisualChangesetsIdRouteHandler: RouteHandler<
  typeof putV1VisualChangesetsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1VisualChangesetsIdVisualChangeRouteHandler: RouteHandler<
  typeof postV1VisualChangesetsIdVisualChangeRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1VisualChangesetsIdVisualChangeVisualChangeIdRouteHandler: RouteHandler<
  typeof putV1VisualChangesetsIdVisualChangeVisualChangeIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1SavedGroupsRouteHandler: RouteHandler<typeof getV1SavedGroupsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postV1SavedGroupsRouteHandler: RouteHandler<typeof postV1SavedGroupsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1SavedGroupsRevisionsRouteHandler: RouteHandler<
  typeof getV1SavedGroupsRevisionsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1SavedGroupsIdRouteHandler: RouteHandler<typeof getV1SavedGroupsIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postV1SavedGroupsIdRouteHandler: RouteHandler<
  typeof postV1SavedGroupsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1SavedGroupsIdRouteHandler: RouteHandler<
  typeof deleteV1SavedGroupsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1SavedGroupsIdArchiveRouteHandler: RouteHandler<
  typeof postV1SavedGroupsIdArchiveRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1SavedGroupsIdUnarchiveRouteHandler: RouteHandler<
  typeof postV1SavedGroupsIdUnarchiveRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1SavedGroupsIdReferencesRouteHandler: RouteHandler<
  typeof getV1SavedGroupsIdReferencesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1SavedGroupsIdUploadsRouteHandler: RouteHandler<
  typeof getV1SavedGroupsIdUploadsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1SavedGroupsIdUploadsRouteHandler: RouteHandler<
  typeof postV1SavedGroupsIdUploadsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1SavedGroupsIdUploadUrlRouteHandler: RouteHandler<
  typeof postV1SavedGroupsIdUploadUrlRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1SavedGroupsIdUploadsVersionLoadsRouteHandler: RouteHandler<
  typeof postV1SavedGroupsIdUploadsVersionLoadsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1SavedGroupsIdUploadsVersionRouteHandler: RouteHandler<
  typeof getV1SavedGroupsIdUploadsVersionRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1SavedGroupsIdUploadsVersionRouteHandler: RouteHandler<
  typeof deleteV1SavedGroupsIdUploadsVersionRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1SavedGroupsRevisionsSavedGroupIdRouteHandler: RouteHandler<
  typeof getV1SavedGroupsRevisionsSavedGroupIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1SavedGroupsRevisionsSavedGroupIdRouteHandler: RouteHandler<
  typeof postV1SavedGroupsRevisionsSavedGroupIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1SavedGroupsRevisionsSavedGroupIdLatestRouteHandler: RouteHandler<
  typeof getV1SavedGroupsRevisionsSavedGroupIdLatestRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1SavedGroupsRevisionsSavedGroupIdVersionRouteHandler: RouteHandler<
  typeof getV1SavedGroupsRevisionsSavedGroupIdVersionRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1SavedGroupsRevisionsSavedGroupIdVersionMetadataRouteHandler: RouteHandler<
  typeof putV1SavedGroupsRevisionsSavedGroupIdVersionMetadataRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1SavedGroupsRevisionsSavedGroupIdVersionConditionRouteHandler: RouteHandler<
  typeof putV1SavedGroupsRevisionsSavedGroupIdVersionConditionRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1SavedGroupsRevisionsSavedGroupIdVersionValuesRouteHandler: RouteHandler<
  typeof putV1SavedGroupsRevisionsSavedGroupIdVersionValuesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1SavedGroupsRevisionsSavedGroupIdVersionUploadVersionRouteHandler: RouteHandler<
  typeof putV1SavedGroupsRevisionsSavedGroupIdVersionUploadVersionRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1SavedGroupsRevisionsSavedGroupIdVersionArchiveRouteHandler: RouteHandler<
  typeof putV1SavedGroupsRevisionsSavedGroupIdVersionArchiveRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1SavedGroupsRevisionsSavedGroupIdVersionItemsAddRouteHandler: RouteHandler<
  typeof postV1SavedGroupsRevisionsSavedGroupIdVersionItemsAddRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1SavedGroupsRevisionsSavedGroupIdVersionItemsRemoveRouteHandler: RouteHandler<
  typeof postV1SavedGroupsRevisionsSavedGroupIdVersionItemsRemoveRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1SavedGroupsRevisionsSavedGroupIdVersionRequestReviewRouteHandler: RouteHandler<
  typeof postV1SavedGroupsRevisionsSavedGroupIdVersionRequestReviewRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1SavedGroupsRevisionsSavedGroupIdVersionSubmitReviewRouteHandler: RouteHandler<
  typeof postV1SavedGroupsRevisionsSavedGroupIdVersionSubmitReviewRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1SavedGroupsRevisionsSavedGroupIdVersionRecallReviewRouteHandler: RouteHandler<
  typeof postV1SavedGroupsRevisionsSavedGroupIdVersionRecallReviewRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1SavedGroupsRevisionsSavedGroupIdVersionReopenRouteHandler: RouteHandler<
  typeof postV1SavedGroupsRevisionsSavedGroupIdVersionReopenRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1SavedGroupsRevisionsSavedGroupIdVersionSchedulePublishRouteHandler: RouteHandler<
  typeof postV1SavedGroupsRevisionsSavedGroupIdVersionSchedulePublishRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1SavedGroupsRevisionsSavedGroupIdVersionUndoReviewRouteHandler: RouteHandler<
  typeof postV1SavedGroupsRevisionsSavedGroupIdVersionUndoReviewRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1SavedGroupsRevisionsSavedGroupIdVersionMergeStatusRouteHandler: RouteHandler<
  typeof getV1SavedGroupsRevisionsSavedGroupIdVersionMergeStatusRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1SavedGroupsRevisionsSavedGroupIdVersionRebaseRouteHandler: RouteHandler<
  typeof postV1SavedGroupsRevisionsSavedGroupIdVersionRebaseRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1SavedGroupsRevisionsSavedGroupIdVersionPublishRouteHandler: RouteHandler<
  typeof postV1SavedGroupsRevisionsSavedGroupIdVersionPublishRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1SavedGroupsRevisionsSavedGroupIdVersionDiscardRouteHandler: RouteHandler<
  typeof postV1SavedGroupsRevisionsSavedGroupIdVersionDiscardRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1SavedGroupsRevisionsSavedGroupIdVersionRevertRouteHandler: RouteHandler<
  typeof postV1SavedGroupsRevisionsSavedGroupIdVersionRevertRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ConstantsRouteHandler: RouteHandler<typeof getV1ConstantsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ConstantsRouteHandler: RouteHandler<typeof postV1ConstantsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ConstantsRevisionsRouteHandler: RouteHandler<
  typeof getV1ConstantsRevisionsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ConstantsKeyReferencesRouteHandler: RouteHandler<
  typeof getV1ConstantsKeyReferencesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ConstantsKeyRouteHandler: RouteHandler<typeof getV1ConstantsKeyRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postV1ConstantsKeyRouteHandler: RouteHandler<typeof postV1ConstantsKeyRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteV1ConstantsKeyRouteHandler: RouteHandler<
  typeof deleteV1ConstantsKeyRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ConstantsKeyArchiveRouteHandler: RouteHandler<
  typeof postV1ConstantsKeyArchiveRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ConstantsKeyUnarchiveRouteHandler: RouteHandler<
  typeof postV1ConstantsKeyUnarchiveRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ConstantsRevisionsKeyRouteHandler: RouteHandler<
  typeof getV1ConstantsRevisionsKeyRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ConstantsRevisionsKeyRouteHandler: RouteHandler<
  typeof postV1ConstantsRevisionsKeyRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ConstantsRevisionsKeyLatestRouteHandler: RouteHandler<
  typeof getV1ConstantsRevisionsKeyLatestRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ConstantsRevisionsKeyVersionRouteHandler: RouteHandler<
  typeof getV1ConstantsRevisionsKeyVersionRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1ConstantsRevisionsKeyVersionMetadataRouteHandler: RouteHandler<
  typeof putV1ConstantsRevisionsKeyVersionMetadataRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1ConstantsRevisionsKeyVersionValueRouteHandler: RouteHandler<
  typeof putV1ConstantsRevisionsKeyVersionValueRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1ConstantsRevisionsKeyVersionArchiveRouteHandler: RouteHandler<
  typeof putV1ConstantsRevisionsKeyVersionArchiveRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ConstantsRevisionsKeyVersionRequestReviewRouteHandler: RouteHandler<
  typeof postV1ConstantsRevisionsKeyVersionRequestReviewRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ConstantsRevisionsKeyVersionSubmitReviewRouteHandler: RouteHandler<
  typeof postV1ConstantsRevisionsKeyVersionSubmitReviewRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ConstantsRevisionsKeyVersionRecallReviewRouteHandler: RouteHandler<
  typeof postV1ConstantsRevisionsKeyVersionRecallReviewRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ConstantsRevisionsKeyVersionReopenRouteHandler: RouteHandler<
  typeof postV1ConstantsRevisionsKeyVersionReopenRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ConstantsRevisionsKeyVersionSchedulePublishRouteHandler: RouteHandler<
  typeof postV1ConstantsRevisionsKeyVersionSchedulePublishRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ConstantsRevisionsKeyVersionUndoReviewRouteHandler: RouteHandler<
  typeof postV1ConstantsRevisionsKeyVersionUndoReviewRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ConstantsRevisionsKeyVersionMergeStatusRouteHandler: RouteHandler<
  typeof getV1ConstantsRevisionsKeyVersionMergeStatusRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ConstantsRevisionsKeyVersionRebaseRouteHandler: RouteHandler<
  typeof postV1ConstantsRevisionsKeyVersionRebaseRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ConstantsRevisionsKeyVersionPublishRouteHandler: RouteHandler<
  typeof postV1ConstantsRevisionsKeyVersionPublishRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ConstantsRevisionsKeyVersionDiscardRouteHandler: RouteHandler<
  typeof postV1ConstantsRevisionsKeyVersionDiscardRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ConstantsRevisionsKeyVersionRevertRouteHandler: RouteHandler<
  typeof postV1ConstantsRevisionsKeyVersionRevertRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ConfigsRouteHandler: RouteHandler<typeof getV1ConfigsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ConfigsRouteHandler: RouteHandler<typeof postV1ConfigsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ConfigsRevisionsRouteHandler: RouteHandler<
  typeof getV1ConfigsRevisionsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ConfigsKeyReferencesRouteHandler: RouteHandler<
  typeof getV1ConfigsKeyReferencesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ConfigsKeyKeyUsageRouteHandler: RouteHandler<
  typeof getV1ConfigsKeyKeyUsageRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ConfigsKeyLineageRouteHandler: RouteHandler<
  typeof getV1ConfigsKeyLineageRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ConfigsKeySchemaVerifyRouteHandler: RouteHandler<
  typeof postV1ConfigsKeySchemaVerifyRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ConfigsKeySchemaRouteHandler: RouteHandler<
  typeof getV1ConfigsKeySchemaRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ConfigsKeyRouteHandler: RouteHandler<typeof getV1ConfigsKeyRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ConfigsKeyRouteHandler: RouteHandler<typeof postV1ConfigsKeyRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteV1ConfigsKeyRouteHandler: RouteHandler<typeof deleteV1ConfigsKeyRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postV1ConfigsKeyArchiveRouteHandler: RouteHandler<
  typeof postV1ConfigsKeyArchiveRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ConfigsKeyUnarchiveRouteHandler: RouteHandler<
  typeof postV1ConfigsKeyUnarchiveRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ConfigsKeyLockRouteHandler: RouteHandler<
  typeof postV1ConfigsKeyLockRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ConfigsKeyUnlockRouteHandler: RouteHandler<
  typeof postV1ConfigsKeyUnlockRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ConfigsRevisionsKeyRouteHandler: RouteHandler<
  typeof getV1ConfigsRevisionsKeyRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ConfigsRevisionsKeyRouteHandler: RouteHandler<
  typeof postV1ConfigsRevisionsKeyRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ConfigsRevisionsKeyLatestRouteHandler: RouteHandler<
  typeof getV1ConfigsRevisionsKeyLatestRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ConfigsRevisionsKeyVersionRouteHandler: RouteHandler<
  typeof getV1ConfigsRevisionsKeyVersionRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1ConfigsRevisionsKeyVersionMetadataRouteHandler: RouteHandler<
  typeof putV1ConfigsRevisionsKeyVersionMetadataRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1ConfigsRevisionsKeyVersionValueRouteHandler: RouteHandler<
  typeof putV1ConfigsRevisionsKeyVersionValueRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1ConfigsRevisionsKeyVersionPropertyRouteHandler: RouteHandler<
  typeof putV1ConfigsRevisionsKeyVersionPropertyRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1ConfigsRevisionsKeyVersionPropertyRouteHandler: RouteHandler<
  typeof deleteV1ConfigsRevisionsKeyVersionPropertyRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1ConfigsRevisionsKeyVersionSchemaRouteHandler: RouteHandler<
  typeof putV1ConfigsRevisionsKeyVersionSchemaRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1ConfigsRevisionsKeyVersionProjectionRouteHandler: RouteHandler<
  typeof putV1ConfigsRevisionsKeyVersionProjectionRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1ConfigsRevisionsKeyVersionProjectionRouteHandler: RouteHandler<
  typeof deleteV1ConfigsRevisionsKeyVersionProjectionRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1ConfigsRevisionsKeyVersionArchiveRouteHandler: RouteHandler<
  typeof putV1ConfigsRevisionsKeyVersionArchiveRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ConfigsRevisionsKeyVersionRequestReviewRouteHandler: RouteHandler<
  typeof postV1ConfigsRevisionsKeyVersionRequestReviewRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ConfigsRevisionsKeyVersionSubmitReviewRouteHandler: RouteHandler<
  typeof postV1ConfigsRevisionsKeyVersionSubmitReviewRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ConfigsRevisionsKeyVersionUndoReviewRouteHandler: RouteHandler<
  typeof postV1ConfigsRevisionsKeyVersionUndoReviewRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ConfigsRevisionsKeyVersionRecallReviewRouteHandler: RouteHandler<
  typeof postV1ConfigsRevisionsKeyVersionRecallReviewRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ConfigsRevisionsKeyVersionReopenRouteHandler: RouteHandler<
  typeof postV1ConfigsRevisionsKeyVersionReopenRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ConfigsRevisionsKeyVersionSchedulePublishRouteHandler: RouteHandler<
  typeof postV1ConfigsRevisionsKeyVersionSchedulePublishRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ConfigsRevisionsKeyVersionMergeStatusRouteHandler: RouteHandler<
  typeof getV1ConfigsRevisionsKeyVersionMergeStatusRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ConfigsRevisionsKeyVersionRebaseRouteHandler: RouteHandler<
  typeof postV1ConfigsRevisionsKeyVersionRebaseRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ConfigsRevisionsKeyVersionPublishRouteHandler: RouteHandler<
  typeof postV1ConfigsRevisionsKeyVersionPublishRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ConfigsRevisionsKeyVersionDiscardRouteHandler: RouteHandler<
  typeof postV1ConfigsRevisionsKeyVersionDiscardRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ConfigsRevisionsKeyVersionRevertRouteHandler: RouteHandler<
  typeof postV1ConfigsRevisionsKeyVersionRevertRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ReleasesPublishRevisionsRouteHandler: RouteHandler<
  typeof postV1ReleasesPublishRevisionsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1CustomHooksRouteHandler: RouteHandler<typeof getV1CustomHooksRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postV1CustomHooksRouteHandler: RouteHandler<typeof postV1CustomHooksRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postV1CustomHooksTestRouteHandler: RouteHandler<
  typeof postV1CustomHooksTestRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1CustomHooksIdRouteHandler: RouteHandler<typeof getV1CustomHooksIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postV1CustomHooksIdRouteHandler: RouteHandler<
  typeof postV1CustomHooksIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1CustomHooksIdRouteHandler: RouteHandler<
  typeof deleteV1CustomHooksIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1CustomHooksIdHistoryRouteHandler: RouteHandler<
  typeof getV1CustomHooksIdHistoryRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1CustomHooksIdRevertRouteHandler: RouteHandler<
  typeof postV1CustomHooksIdRevertRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1OrganizationsRouteHandler: RouteHandler<typeof getV1OrganizationsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postV1OrganizationsRouteHandler: RouteHandler<
  typeof postV1OrganizationsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1OrganizationsIdRouteHandler: RouteHandler<
  typeof putV1OrganizationsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1SdkPayloadKeyRouteHandler: RouteHandler<typeof getV1SdkPayloadKeyRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1FactTablesRouteHandler: RouteHandler<typeof getV1FactTablesRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1FactTablesRouteHandler: RouteHandler<typeof postV1FactTablesRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1FactTablesIdRouteHandler: RouteHandler<typeof getV1FactTablesIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postV1FactTablesIdRouteHandler: RouteHandler<typeof postV1FactTablesIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteV1FactTablesIdRouteHandler: RouteHandler<
  typeof deleteV1FactTablesIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1FactTablesFactTableIdFiltersRouteHandler: RouteHandler<
  typeof getV1FactTablesFactTableIdFiltersRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1FactTablesFactTableIdFiltersRouteHandler: RouteHandler<
  typeof postV1FactTablesFactTableIdFiltersRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1FactTablesFactTableIdFiltersIdRouteHandler: RouteHandler<
  typeof getV1FactTablesFactTableIdFiltersIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1FactTablesFactTableIdFiltersIdRouteHandler: RouteHandler<
  typeof postV1FactTablesFactTableIdFiltersIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1FactTablesFactTableIdFiltersIdRouteHandler: RouteHandler<
  typeof deleteV1FactTablesFactTableIdFiltersIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1FactTablesFactTableIdVirtualColumnsRouteHandler: RouteHandler<
  typeof postV1FactTablesFactTableIdVirtualColumnsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1FactTablesFactTableIdVirtualColumnsIdRouteHandler: RouteHandler<
  typeof postV1FactTablesFactTableIdVirtualColumnsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1FactTablesFactTableIdVirtualColumnsIdRouteHandler: RouteHandler<
  typeof deleteV1FactTablesFactTableIdVirtualColumnsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1FactTablesIdAggregatedTablesRouteHandler: RouteHandler<
  typeof getV1FactTablesIdAggregatedTablesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1FactTablesIdAggregatedTablesRefreshRouteHandler: RouteHandler<
  typeof postV1FactTablesIdAggregatedTablesRefreshRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1FactTablesIdAggregatedTablesRunsRouteHandler: RouteHandler<
  typeof getV1FactTablesIdAggregatedTablesRunsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1FactTablesIdAggregatedTablesRunsRunIdRouteHandler: RouteHandler<
  typeof getV1FactTablesIdAggregatedTablesRunsRunIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1FactMetricsRouteHandler: RouteHandler<typeof getV1FactMetricsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postV1FactMetricsRouteHandler: RouteHandler<typeof postV1FactMetricsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1FactMetricsIdRouteHandler: RouteHandler<typeof getV1FactMetricsIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postV1FactMetricsIdRouteHandler: RouteHandler<
  typeof postV1FactMetricsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1FactMetricsIdRouteHandler: RouteHandler<
  typeof deleteV1FactMetricsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1FactMetricsIdAnalysisRouteHandler: RouteHandler<
  typeof postV1FactMetricsIdAnalysisRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1BulkImportFactsRouteHandler: RouteHandler<
  typeof postV1BulkImportFactsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1CodeRefsRouteHandler: RouteHandler<typeof postV1CodeRefsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1CodeRefsRouteHandler: RouteHandler<typeof getV1CodeRefsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1CodeRefsIdRouteHandler: RouteHandler<typeof getV1CodeRefsIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1MembersRouteHandler: RouteHandler<typeof getV1MembersRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1MembersIdRoleRouteHandler: RouteHandler<
  typeof postV1MembersIdRoleRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1MembersIdRouteHandler: RouteHandler<typeof deleteV1MembersIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1QueriesIdRouteHandler: RouteHandler<typeof getV1QueriesIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1DataSourcesIdQueriesRouteHandler: RouteHandler<
  typeof getV1DataSourcesIdQueriesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1QueriesIdCancelRouteHandler: RouteHandler<
  typeof postV1QueriesIdCancelRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1SettingsRouteHandler: RouteHandler<typeof getV1SettingsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1SettingsApprovalsRouteHandler: RouteHandler<
  typeof putV1SettingsApprovalsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1VersionRouteHandler: RouteHandler<typeof getV1VersionRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1DocsSearchRouteHandler: RouteHandler<typeof getV1DocsSearchRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1DocsPageRouteHandler: RouteHandler<typeof getV1DocsPageRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ConfirmationsRouteHandler: RouteHandler<typeof getV1ConfirmationsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1ConfirmationsIdRouteHandler: RouteHandler<
  typeof getV1ConfirmationsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1InformationSchemaTablesTableIdRouteHandler: RouteHandler<
  typeof getV1InformationSchemaTablesTableIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1InformationSchemaTablesTableIdRefreshRouteHandler: RouteHandler<
  typeof postV1InformationSchemaTablesTableIdRefreshRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1RampSchedulesRouteHandler: RouteHandler<typeof getV1RampSchedulesRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postV1RampSchedulesRouteHandler: RouteHandler<
  typeof postV1RampSchedulesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1RampSchedulesIdActionsStartRouteHandler: RouteHandler<
  typeof postV1RampSchedulesIdActionsStartRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1RampSchedulesIdActionsPauseRouteHandler: RouteHandler<
  typeof postV1RampSchedulesIdActionsPauseRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1RampSchedulesIdActionsResumeRouteHandler: RouteHandler<
  typeof postV1RampSchedulesIdActionsResumeRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1RampSchedulesIdActionsRetryRouteHandler: RouteHandler<
  typeof postV1RampSchedulesIdActionsRetryRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1RampSchedulesIdActionsRollbackRouteHandler: RouteHandler<
  typeof postV1RampSchedulesIdActionsRollbackRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1RampSchedulesIdActionsRestartRouteHandler: RouteHandler<
  typeof postV1RampSchedulesIdActionsRestartRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1RampSchedulesIdActionsJumpRouteHandler: RouteHandler<
  typeof postV1RampSchedulesIdActionsJumpRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1RampSchedulesIdActionsCompleteRouteHandler: RouteHandler<
  typeof postV1RampSchedulesIdActionsCompleteRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1RampSchedulesIdActionsApproveStepRouteHandler: RouteHandler<
  typeof postV1RampSchedulesIdActionsApproveStepRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1RampSchedulesIdActionsAddTargetRouteHandler: RouteHandler<
  typeof postV1RampSchedulesIdActionsAddTargetRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1RampSchedulesIdActionsEjectTargetRouteHandler: RouteHandler<
  typeof postV1RampSchedulesIdActionsEjectTargetRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1RampSchedulesIdActionsAdvanceRouteHandler: RouteHandler<
  typeof postV1RampSchedulesIdActionsAdvanceRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1RampSchedulesIdStatusRouteHandler: RouteHandler<
  typeof getV1RampSchedulesIdStatusRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1RampSchedulesIdActionsSetMonitoringModeRouteHandler: RouteHandler<
  typeof postV1RampSchedulesIdActionsSetMonitoringModeRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1RampSchedulesIdActionsSetAutoUpdateRouteHandler: RouteHandler<
  typeof postV1RampSchedulesIdActionsSetAutoUpdateRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1RampSchedulesIdMonitoringRouteHandler: RouteHandler<
  typeof putV1RampSchedulesIdMonitoringRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1RampSchedulesIdLockdownRouteHandler: RouteHandler<
  typeof putV1RampSchedulesIdLockdownRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1RampSchedulesIdStepsRouteHandler: RouteHandler<
  typeof putV1RampSchedulesIdStepsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1RampSchedulesIdActionsRefreshMonitoringRouteHandler: RouteHandler<
  typeof postV1RampSchedulesIdActionsRefreshMonitoringRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1RampSchedulesActionsRollbackRouteHandler: RouteHandler<
  typeof postV1RampSchedulesActionsRollbackRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1RampSchedulesActionsPauseRouteHandler: RouteHandler<
  typeof postV1RampSchedulesActionsPauseRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ReportsRouteHandler: RouteHandler<typeof getV1ReportsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ReportsRouteHandler: RouteHandler<typeof postV1ReportsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ReportsIdRouteHandler: RouteHandler<typeof getV1ReportsIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ReportsIdRefreshRouteHandler: RouteHandler<
  typeof postV1ReportsIdRefreshRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1ReportsIdMetadataRouteHandler: RouteHandler<
  typeof putV1ReportsIdMetadataRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1ReportsIdSettingsRouteHandler: RouteHandler<
  typeof putV1ReportsIdSettingsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1NamespacesRouteHandler: RouteHandler<typeof getV1NamespacesRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1NamespacesRouteHandler: RouteHandler<typeof postV1NamespacesRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1NamespacesIdRouteHandler: RouteHandler<typeof getV1NamespacesIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const putV1NamespacesIdRouteHandler: RouteHandler<typeof putV1NamespacesIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteV1NamespacesIdRouteHandler: RouteHandler<
  typeof deleteV1NamespacesIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1NamespacesIdMembershipsRouteHandler: RouteHandler<
  typeof getV1NamespacesIdMembershipsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1NamespacesIdRotateSeedRouteHandler: RouteHandler<
  typeof postV1NamespacesIdRotateSeedRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1EventWebhooksRouteHandler: RouteHandler<typeof getV1EventWebhooksRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postV1EventWebhooksRouteHandler: RouteHandler<
  typeof postV1EventWebhooksRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1EventWebhooksIdRouteHandler: RouteHandler<
  typeof getV1EventWebhooksIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1EventWebhooksIdRouteHandler: RouteHandler<
  typeof putV1EventWebhooksIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1EventWebhooksIdRouteHandler: RouteHandler<
  typeof deleteV1EventWebhooksIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1EventWebhooksIdLogsRouteHandler: RouteHandler<
  typeof getV1EventWebhooksIdLogsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1EventWebhooksIdTestRouteHandler: RouteHandler<
  typeof postV1EventWebhooksIdTestRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1AuditsRouteHandler: RouteHandler<typeof getV1AuditsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1EventsRouteHandler: RouteHandler<typeof getV1EventsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1EventsIdRouteHandler: RouteHandler<typeof getV1EventsIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1TransformCopyRouteHandler: RouteHandler<
  typeof postV1TransformCopyRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1DashboardsIdRouteHandler: RouteHandler<typeof getV1DashboardsIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteV1DashboardsIdRouteHandler: RouteHandler<
  typeof deleteV1DashboardsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1DashboardsIdRouteHandler: RouteHandler<typeof putV1DashboardsIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postV1DashboardsRouteHandler: RouteHandler<typeof postV1DashboardsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1DashboardsRouteHandler: RouteHandler<typeof getV1DashboardsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1DashboardsByExperimentExperimentIdRouteHandler: RouteHandler<
  typeof getV1DashboardsByExperimentExperimentIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ContextualBanditsIdRouteHandler: RouteHandler<
  typeof getV1ContextualBanditsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1ContextualBanditsIdRouteHandler: RouteHandler<
  typeof putV1ContextualBanditsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1ContextualBanditsIdRouteHandler: RouteHandler<
  typeof deleteV1ContextualBanditsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ContextualBanditsRouteHandler: RouteHandler<
  typeof postV1ContextualBanditsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ContextualBanditsRouteHandler: RouteHandler<
  typeof getV1ContextualBanditsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ContextualBanditsIdStartRouteHandler: RouteHandler<
  typeof postV1ContextualBanditsIdStartRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ContextualBanditsIdStopRouteHandler: RouteHandler<
  typeof postV1ContextualBanditsIdStopRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ContextualBanditsIdRefreshRouteHandler: RouteHandler<
  typeof postV1ContextualBanditsIdRefreshRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ContextualBanditsIdVariationsRouteHandler: RouteHandler<
  typeof postV1ContextualBanditsIdVariationsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ContextualBanditsIdCancelRouteHandler: RouteHandler<
  typeof postV1ContextualBanditsIdCancelRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ContextualBanditsIdVisualChangesetsRouteHandler: RouteHandler<
  typeof postV1ContextualBanditsIdVisualChangesetsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ContextualBanditsIdVisualChangesetsRouteHandler: RouteHandler<
  typeof getV1ContextualBanditsIdVisualChangesetsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ContextualBanditQueriesIdRouteHandler: RouteHandler<
  typeof getV1ContextualBanditQueriesIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1ContextualBanditQueriesIdRouteHandler: RouteHandler<
  typeof deleteV1ContextualBanditQueriesIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1ContextualBanditQueriesIdRouteHandler: RouteHandler<
  typeof putV1ContextualBanditQueriesIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ContextualBanditQueriesRouteHandler: RouteHandler<
  typeof postV1ContextualBanditQueriesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ContextualBanditQueriesRouteHandler: RouteHandler<
  typeof getV1ContextualBanditQueriesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1InterleavingExposureQueriesIdRouteHandler: RouteHandler<
  typeof getV1InterleavingExposureQueriesIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1InterleavingExposureQueriesIdRouteHandler: RouteHandler<
  typeof deleteV1InterleavingExposureQueriesIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1InterleavingExposureQueriesIdRouteHandler: RouteHandler<
  typeof putV1InterleavingExposureQueriesIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1InterleavingExposureQueriesRouteHandler: RouteHandler<
  typeof postV1InterleavingExposureQueriesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1InterleavingExposureQueriesRouteHandler: RouteHandler<
  typeof getV1InterleavingExposureQueriesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1InterleavingsIdRouteHandler: RouteHandler<
  typeof getV1InterleavingsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1InterleavingsIdRouteHandler: RouteHandler<
  typeof putV1InterleavingsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1InterleavingsIdRouteHandler: RouteHandler<
  typeof deleteV1InterleavingsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1InterleavingsRouteHandler: RouteHandler<
  typeof postV1InterleavingsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1InterleavingsRouteHandler: RouteHandler<typeof getV1InterleavingsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postV1InterleavingsIdStartRouteHandler: RouteHandler<
  typeof postV1InterleavingsIdStartRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1InterleavingsIdStopRouteHandler: RouteHandler<
  typeof postV1InterleavingsIdStopRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1InterleavingsIdRefreshRouteHandler: RouteHandler<
  typeof postV1InterleavingsIdRefreshRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1InterleavingsIdResultsRouteHandler: RouteHandler<
  typeof getV1InterleavingsIdResultsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1InterleavingsIdStatusRouteHandler: RouteHandler<
  typeof getV1InterleavingsIdStatusRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1InterleavingsIdSnapshotsRouteHandler: RouteHandler<
  typeof getV1InterleavingsIdSnapshotsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1InterleavingsIdSnapshotsSnapshotIdRouteHandler: RouteHandler<
  typeof getV1InterleavingsIdSnapshotsSnapshotIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1CustomFieldsRouteHandler: RouteHandler<typeof postV1CustomFieldsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1CustomFieldsRouteHandler: RouteHandler<typeof getV1CustomFieldsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteV1CustomFieldsIdRouteHandler: RouteHandler<
  typeof deleteV1CustomFieldsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1CustomFieldsIdRouteHandler: RouteHandler<
  typeof getV1CustomFieldsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1CustomFieldsIdRouteHandler: RouteHandler<
  typeof putV1CustomFieldsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1MetricGroupsIdRouteHandler: RouteHandler<
  typeof getV1MetricGroupsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1MetricGroupsIdRouteHandler: RouteHandler<
  typeof deleteV1MetricGroupsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1MetricGroupsIdRouteHandler: RouteHandler<
  typeof putV1MetricGroupsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1MetricGroupsRouteHandler: RouteHandler<typeof postV1MetricGroupsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1MetricGroupsRouteHandler: RouteHandler<typeof getV1MetricGroupsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1TeamsIdRouteHandler: RouteHandler<typeof getV1TeamsIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1TeamsIdRouteHandler: RouteHandler<typeof putV1TeamsIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1TeamsIdRouteHandler: RouteHandler<typeof deleteV1TeamsIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1TeamsRouteHandler: RouteHandler<typeof postV1TeamsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1TeamsRouteHandler: RouteHandler<typeof getV1TeamsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1TeamsIdMembersRouteHandler: RouteHandler<
  typeof postV1TeamsIdMembersRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1TeamsIdMembersRouteHandler: RouteHandler<
  typeof deleteV1TeamsIdMembersRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ExperimentTemplatesIdRouteHandler: RouteHandler<
  typeof getV1ExperimentTemplatesIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1ExperimentTemplatesIdRouteHandler: RouteHandler<
  typeof deleteV1ExperimentTemplatesIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1ExperimentTemplatesIdRouteHandler: RouteHandler<
  typeof putV1ExperimentTemplatesIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ExperimentTemplatesRouteHandler: RouteHandler<
  typeof postV1ExperimentTemplatesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ExperimentTemplatesRouteHandler: RouteHandler<
  typeof getV1ExperimentTemplatesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ExperimentTemplatesBulkImportRouteHandler: RouteHandler<
  typeof postV1ExperimentTemplatesBulkImportRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ProductAnalyticsMetricExplorationRouteHandler: RouteHandler<
  typeof postV1ProductAnalyticsMetricExplorationRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ProductAnalyticsFactTableExplorationRouteHandler: RouteHandler<
  typeof postV1ProductAnalyticsFactTableExplorationRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ProductAnalyticsDataSourceExplorationRouteHandler: RouteHandler<
  typeof postV1ProductAnalyticsDataSourceExplorationRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ProductAnalyticsSqlExplorationRouteHandler: RouteHandler<
  typeof postV1ProductAnalyticsSqlExplorationRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ProductAnalyticsFunnelExplorationRouteHandler: RouteHandler<
  typeof postV1ProductAnalyticsFunnelExplorationRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ProductAnalyticsJourneyExplorationRouteHandler: RouteHandler<
  typeof postV1ProductAnalyticsJourneyExplorationRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ProductAnalyticsSearchRouteHandler: RouteHandler<
  typeof getV1ProductAnalyticsSearchRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ProductAnalyticsColumnsRouteHandler: RouteHandler<
  typeof getV1ProductAnalyticsColumnsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1ProductAnalyticsColumnValuesRouteHandler: RouteHandler<
  typeof postV1ProductAnalyticsColumnValuesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1ProductAnalyticsExplorationsIdRouteHandler: RouteHandler<
  typeof getV1ProductAnalyticsExplorationsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1RampScheduleTemplatesIdRouteHandler: RouteHandler<
  typeof getV1RampScheduleTemplatesIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1RampScheduleTemplatesIdRouteHandler: RouteHandler<
  typeof deleteV1RampScheduleTemplatesIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1RampScheduleTemplatesIdRouteHandler: RouteHandler<
  typeof putV1RampScheduleTemplatesIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1RampScheduleTemplatesRouteHandler: RouteHandler<
  typeof postV1RampScheduleTemplatesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1RampScheduleTemplatesRouteHandler: RouteHandler<
  typeof getV1RampScheduleTemplatesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1RampSchedulesIdRouteHandler: RouteHandler<
  typeof getV1RampSchedulesIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1RampSchedulesIdRouteHandler: RouteHandler<
  typeof deleteV1RampSchedulesIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1RampSchedulesIdRouteHandler: RouteHandler<
  typeof putV1RampSchedulesIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1LearningsIdRouteHandler: RouteHandler<typeof getV1LearningsIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteV1LearningsIdRouteHandler: RouteHandler<
  typeof deleteV1LearningsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1LearningsIdRouteHandler: RouteHandler<typeof putV1LearningsIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postV1LearningsRouteHandler: RouteHandler<typeof postV1LearningsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1LearningsRouteHandler: RouteHandler<typeof getV1LearningsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1LearningsSearchRouteHandler: RouteHandler<
  typeof postV1LearningsSearchRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1HoldoutsIdRouteHandler: RouteHandler<typeof getV1HoldoutsIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1HoldoutsIdRouteHandler: RouteHandler<typeof putV1HoldoutsIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1HoldoutsRouteHandler: RouteHandler<typeof postV1HoldoutsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1HoldoutsRouteHandler: RouteHandler<typeof getV1HoldoutsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1HoldoutsIdStartRouteHandler: RouteHandler<
  typeof postV1HoldoutsIdStartRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1HoldoutsIdStartAnalysisRouteHandler: RouteHandler<
  typeof postV1HoldoutsIdStartAnalysisRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1HoldoutsIdStopRouteHandler: RouteHandler<
  typeof postV1HoldoutsIdStopRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1AutoRunsRouteHandler: RouteHandler<typeof postV1AutoRunsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1AutoRunsRouteHandler: RouteHandler<typeof getV1AutoRunsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1AutoRunsIdRouteHandler: RouteHandler<typeof getV1AutoRunsIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1AutoRunsIdRouteHandler: RouteHandler<typeof putV1AutoRunsIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1AutoRunsIdArtifactsRouteHandler: RouteHandler<
  typeof postV1AutoRunsIdArtifactsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1PopulationsRouteHandler: RouteHandler<typeof getV1PopulationsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postV1PopulationsRouteHandler: RouteHandler<typeof postV1PopulationsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV1PopulationsIdRouteHandler: RouteHandler<typeof getV1PopulationsIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const putV1PopulationsIdRouteHandler: RouteHandler<typeof putV1PopulationsIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteV1PopulationsIdRouteHandler: RouteHandler<
  typeof deleteV1PopulationsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1WebhookSecretsIdRouteHandler: RouteHandler<
  typeof getV1WebhookSecretsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteV1WebhookSecretsIdRouteHandler: RouteHandler<
  typeof deleteV1WebhookSecretsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1WebhookSecretsRouteHandler: RouteHandler<
  typeof getV1WebhookSecretsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV1SdkConnectionsIdWebhooksRouteHandler: RouteHandler<
  typeof getV1SdkConnectionsIdWebhooksRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1SdkConnectionsIdWebhooksRouteHandler: RouteHandler<
  typeof postV1SdkConnectionsIdWebhooksRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putV1SdkWebhooksIdRouteHandler: RouteHandler<typeof putV1SdkWebhooksIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteV1SdkWebhooksIdRouteHandler: RouteHandler<
  typeof deleteV1SdkWebhooksIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV1SdkWebhooksIdTestRouteHandler: RouteHandler<
  typeof postV1SdkWebhooksIdTestRoute
> = async (c) => {
  throw new Error('Not implemented')
}
