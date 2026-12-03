import { OpenAPIHono } from '@hono/zod-openapi'
import {
  postApiAssetsRoute,
  getApiAssetsUuidRoute,
  deleteApiAssetsUuidRoute,
  getApiAuthAccessTokensRoute,
  postApiAuthAccessTokensRoute,
  getApiAuthAccessTokensIdRoute,
  patchApiAuthAccessTokensIdRoute,
  deleteApiAuthAccessTokensIdRoute,
  getApiAuthAccessTokensSelfRoute,
  postApiAuthLoginRoute,
  postApiAuthLogoutRoute,
  postApiAuthPasswordChangeRoute,
  postApiAuthPasswordResetRoute,
  postApiAuthPasswordResetConfirmRoute,
  postApiAuthRegisterRoute,
  getApiAuthRulesRoute,
  getApiCloudstoragesRoute,
  postApiCloudstoragesRoute,
  getApiCloudstoragesIdRoute,
  patchApiCloudstoragesIdRoute,
  deleteApiCloudstoragesIdRoute,
  getApiCloudstoragesIdActionsRoute,
  getApiCloudstoragesIdContentV2Route,
  getApiCloudstoragesIdPreviewRoute,
  getApiCloudstoragesIdStatusRoute,
  getApiCommentsRoute,
  postApiCommentsRoute,
  getApiCommentsIdRoute,
  patchApiCommentsIdRoute,
  deleteApiCommentsIdRoute,
  postApiConsensusMergesRoute,
  getApiConsensusSettingsRoute,
  getApiConsensusSettingsIdRoute,
  patchApiConsensusSettingsIdRoute,
  getApiEventsRoute,
  postApiEventsRoute,
  postApiEventsExportRoute,
  getApiGrowthRoute,
  getApiGrowthIdRoute,
  patchApiGrowthIdRoute,
  postApiGuidesRoute,
  getApiGuidesIdRoute,
  patchApiGuidesIdRoute,
  deleteApiGuidesIdRoute,
  getApiInvitationsRoute,
  postApiInvitationsRoute,
  getApiInvitationsKeyRoute,
  deleteApiInvitationsKeyRoute,
  postApiInvitationsKeyAcceptRoute,
  postApiInvitationsKeyDeclineRoute,
  postApiInvitationsKeyResendRoute,
  getApiIssuesRoute,
  postApiIssuesRoute,
  getApiIssuesIdRoute,
  patchApiIssuesIdRoute,
  deleteApiIssuesIdRoute,
  getApiJobsRoute,
  postApiJobsRoute,
  getApiJobsIdRoute,
  patchApiJobsIdRoute,
  deleteApiJobsIdRoute,
  getApiJobsIdAnnotationsIndexRoute,
  postApiJobsIdAnnotationsIndexRoute,
  putApiJobsIdAnnotationsIndexRoute,
  patchApiJobsIdAnnotationsIndexRoute,
  deleteApiJobsIdAnnotationsIndexRoute,
  getApiJobsIdDataRoute,
  getApiJobsIdDataMetaRoute,
  patchApiJobsIdDataMetaRoute,
  postApiJobsIdDatasetExportRoute,
  getApiJobsIdPreviewRoute,
  getApiJobsIdValidationLayoutRoute,
  patchApiJobsIdValidationLayoutRoute,
  getApiLabelsRoute,
  getApiLabelsIdRoute,
  patchApiLabelsIdRoute,
  deleteApiLabelsIdRoute,
  getApiLambdaFunctionsRoute,
  getApiLambdaFunctionsFuncIdRoute,
  postApiLambdaFunctionsFuncIdRoute,
  getApiLambdaRequestsRoute,
  postApiLambdaRequestsRoute,
  getApiLambdaRequestsIdRoute,
  deleteApiLambdaRequestsIdRoute,
  getApiMembershipsRoute,
  getApiMembershipsIdRoute,
  patchApiMembershipsIdRoute,
  deleteApiMembershipsIdRoute,
  getApiOrganizationsRoute,
  postApiOrganizationsRoute,
  getApiOrganizationsIdRoute,
  patchApiOrganizationsIdRoute,
  deleteApiOrganizationsIdRoute,
  getApiProjectsRoute,
  postApiProjectsRoute,
  getApiProjectsIdRoute,
  patchApiProjectsIdRoute,
  deleteApiProjectsIdRoute,
  postApiProjectsIdBackupExportRoute,
  postApiProjectsIdDatasetIndexRoute,
  postApiProjectsIdDatasetExportRoute,
  getApiProjectsIdPreviewRoute,
  postApiProjectsBackupIndexRoute,
  getApiQualityConflictsRoute,
  getApiQualityReportsRoute,
  postApiQualityReportsRoute,
  getApiQualityReportsIdRoute,
  getApiQualityReportsIdConfusionRoute,
  getApiQualityReportsIdConfusionMatrixRoute,
  getApiQualityReportsIdDataRoute,
  getApiQualitySettingsRoute,
  getApiQualitySettingsIdRoute,
  putApiQualitySettingsIdRoute,
  patchApiQualitySettingsIdRoute,
  getApiQualitySettingsRequirementsRoute,
  postApiQualitySettingsRequirementsRoute,
  getApiQualitySettingsRequirementsIdRoute,
  putApiQualitySettingsRequirementsIdRoute,
  patchApiQualitySettingsRequirementsIdRoute,
  deleteApiQualitySettingsRequirementsIdRoute,
  postApiQualitySettingsRequirementsBulkRoute,
  getApiRequestsRoute,
  getApiRequestsIdRoute,
  postApiRequestsIdCancelRoute,
  getApiSchemaIndexRoute,
  getApiServerAboutRoute,
  getApiServerAnnotationFormatsRoute,
  getApiServerPluginsRoute,
  getApiServerShareRoute,
  getApiTasksRoute,
  postApiTasksRoute,
  getApiTasksIdRoute,
  patchApiTasksIdRoute,
  deleteApiTasksIdRoute,
  getApiTasksIdAnnotationsIndexRoute,
  postApiTasksIdAnnotationsIndexRoute,
  putApiTasksIdAnnotationsIndexRoute,
  patchApiTasksIdAnnotationsIndexRoute,
  deleteApiTasksIdAnnotationsIndexRoute,
  postApiTasksIdBackupExportRoute,
  getApiTasksIdDataIndexRoute,
  postApiTasksIdDataIndexRoute,
  getApiTasksIdDataMetaRoute,
  patchApiTasksIdDataMetaRoute,
  postApiTasksIdDatasetExportRoute,
  getApiTasksIdPreviewRoute,
  getApiTasksIdStatusRoute,
  getApiTasksIdValidationLayoutRoute,
  patchApiTasksIdValidationLayoutRoute,
  postApiTasksBackupIndexRoute,
  getApiUsersRoute,
  getApiUsersIdRoute,
  patchApiUsersIdRoute,
  deleteApiUsersIdRoute,
  getApiUsersSelfRoute,
  getApiWebhooksRoute,
  postApiWebhooksRoute,
  getApiWebhooksIdRoute,
  putApiWebhooksIdRoute,
  patchApiWebhooksIdRoute,
  deleteApiWebhooksIdRoute,
  getApiWebhooksIdDeliveriesRoute,
  getApiWebhooksIdDeliveriesDeliveryIdRoute,
  postApiWebhooksIdDeliveriesDeliveryIdRedeliveryRoute,
  postApiWebhooksIdPingRoute,
  getApiWebhooksEventsRoute,
} from './routes'
import {
  postApiAssetsRouteHandler,
  getApiAssetsUuidRouteHandler,
  deleteApiAssetsUuidRouteHandler,
  getApiAuthAccessTokensRouteHandler,
  postApiAuthAccessTokensRouteHandler,
  getApiAuthAccessTokensIdRouteHandler,
  patchApiAuthAccessTokensIdRouteHandler,
  deleteApiAuthAccessTokensIdRouteHandler,
  getApiAuthAccessTokensSelfRouteHandler,
  postApiAuthLoginRouteHandler,
  postApiAuthLogoutRouteHandler,
  postApiAuthPasswordChangeRouteHandler,
  postApiAuthPasswordResetRouteHandler,
  postApiAuthPasswordResetConfirmRouteHandler,
  postApiAuthRegisterRouteHandler,
  getApiAuthRulesRouteHandler,
  getApiCloudstoragesRouteHandler,
  postApiCloudstoragesRouteHandler,
  getApiCloudstoragesIdRouteHandler,
  patchApiCloudstoragesIdRouteHandler,
  deleteApiCloudstoragesIdRouteHandler,
  getApiCloudstoragesIdActionsRouteHandler,
  getApiCloudstoragesIdContentV2RouteHandler,
  getApiCloudstoragesIdPreviewRouteHandler,
  getApiCloudstoragesIdStatusRouteHandler,
  getApiCommentsRouteHandler,
  postApiCommentsRouteHandler,
  getApiCommentsIdRouteHandler,
  patchApiCommentsIdRouteHandler,
  deleteApiCommentsIdRouteHandler,
  postApiConsensusMergesRouteHandler,
  getApiConsensusSettingsRouteHandler,
  getApiConsensusSettingsIdRouteHandler,
  patchApiConsensusSettingsIdRouteHandler,
  getApiEventsRouteHandler,
  postApiEventsRouteHandler,
  postApiEventsExportRouteHandler,
  getApiGrowthRouteHandler,
  getApiGrowthIdRouteHandler,
  patchApiGrowthIdRouteHandler,
  postApiGuidesRouteHandler,
  getApiGuidesIdRouteHandler,
  patchApiGuidesIdRouteHandler,
  deleteApiGuidesIdRouteHandler,
  getApiInvitationsRouteHandler,
  postApiInvitationsRouteHandler,
  getApiInvitationsKeyRouteHandler,
  deleteApiInvitationsKeyRouteHandler,
  postApiInvitationsKeyAcceptRouteHandler,
  postApiInvitationsKeyDeclineRouteHandler,
  postApiInvitationsKeyResendRouteHandler,
  getApiIssuesRouteHandler,
  postApiIssuesRouteHandler,
  getApiIssuesIdRouteHandler,
  patchApiIssuesIdRouteHandler,
  deleteApiIssuesIdRouteHandler,
  getApiJobsRouteHandler,
  postApiJobsRouteHandler,
  getApiJobsIdRouteHandler,
  patchApiJobsIdRouteHandler,
  deleteApiJobsIdRouteHandler,
  getApiJobsIdAnnotationsIndexRouteHandler,
  postApiJobsIdAnnotationsIndexRouteHandler,
  putApiJobsIdAnnotationsIndexRouteHandler,
  patchApiJobsIdAnnotationsIndexRouteHandler,
  deleteApiJobsIdAnnotationsIndexRouteHandler,
  getApiJobsIdDataRouteHandler,
  getApiJobsIdDataMetaRouteHandler,
  patchApiJobsIdDataMetaRouteHandler,
  postApiJobsIdDatasetExportRouteHandler,
  getApiJobsIdPreviewRouteHandler,
  getApiJobsIdValidationLayoutRouteHandler,
  patchApiJobsIdValidationLayoutRouteHandler,
  getApiLabelsRouteHandler,
  getApiLabelsIdRouteHandler,
  patchApiLabelsIdRouteHandler,
  deleteApiLabelsIdRouteHandler,
  getApiLambdaFunctionsRouteHandler,
  getApiLambdaFunctionsFuncIdRouteHandler,
  postApiLambdaFunctionsFuncIdRouteHandler,
  getApiLambdaRequestsRouteHandler,
  postApiLambdaRequestsRouteHandler,
  getApiLambdaRequestsIdRouteHandler,
  deleteApiLambdaRequestsIdRouteHandler,
  getApiMembershipsRouteHandler,
  getApiMembershipsIdRouteHandler,
  patchApiMembershipsIdRouteHandler,
  deleteApiMembershipsIdRouteHandler,
  getApiOrganizationsRouteHandler,
  postApiOrganizationsRouteHandler,
  getApiOrganizationsIdRouteHandler,
  patchApiOrganizationsIdRouteHandler,
  deleteApiOrganizationsIdRouteHandler,
  getApiProjectsRouteHandler,
  postApiProjectsRouteHandler,
  getApiProjectsIdRouteHandler,
  patchApiProjectsIdRouteHandler,
  deleteApiProjectsIdRouteHandler,
  postApiProjectsIdBackupExportRouteHandler,
  postApiProjectsIdDatasetIndexRouteHandler,
  postApiProjectsIdDatasetExportRouteHandler,
  getApiProjectsIdPreviewRouteHandler,
  postApiProjectsBackupIndexRouteHandler,
  getApiQualityConflictsRouteHandler,
  getApiQualityReportsRouteHandler,
  postApiQualityReportsRouteHandler,
  getApiQualityReportsIdRouteHandler,
  getApiQualityReportsIdConfusionRouteHandler,
  getApiQualityReportsIdConfusionMatrixRouteHandler,
  getApiQualityReportsIdDataRouteHandler,
  getApiQualitySettingsRouteHandler,
  getApiQualitySettingsIdRouteHandler,
  putApiQualitySettingsIdRouteHandler,
  patchApiQualitySettingsIdRouteHandler,
  getApiQualitySettingsRequirementsRouteHandler,
  postApiQualitySettingsRequirementsRouteHandler,
  getApiQualitySettingsRequirementsIdRouteHandler,
  putApiQualitySettingsRequirementsIdRouteHandler,
  patchApiQualitySettingsRequirementsIdRouteHandler,
  deleteApiQualitySettingsRequirementsIdRouteHandler,
  postApiQualitySettingsRequirementsBulkRouteHandler,
  getApiRequestsRouteHandler,
  getApiRequestsIdRouteHandler,
  postApiRequestsIdCancelRouteHandler,
  getApiSchemaIndexRouteHandler,
  getApiServerAboutRouteHandler,
  getApiServerAnnotationFormatsRouteHandler,
  getApiServerPluginsRouteHandler,
  getApiServerShareRouteHandler,
  getApiTasksRouteHandler,
  postApiTasksRouteHandler,
  getApiTasksIdRouteHandler,
  patchApiTasksIdRouteHandler,
  deleteApiTasksIdRouteHandler,
  getApiTasksIdAnnotationsIndexRouteHandler,
  postApiTasksIdAnnotationsIndexRouteHandler,
  putApiTasksIdAnnotationsIndexRouteHandler,
  patchApiTasksIdAnnotationsIndexRouteHandler,
  deleteApiTasksIdAnnotationsIndexRouteHandler,
  postApiTasksIdBackupExportRouteHandler,
  getApiTasksIdDataIndexRouteHandler,
  postApiTasksIdDataIndexRouteHandler,
  getApiTasksIdDataMetaRouteHandler,
  patchApiTasksIdDataMetaRouteHandler,
  postApiTasksIdDatasetExportRouteHandler,
  getApiTasksIdPreviewRouteHandler,
  getApiTasksIdStatusRouteHandler,
  getApiTasksIdValidationLayoutRouteHandler,
  patchApiTasksIdValidationLayoutRouteHandler,
  postApiTasksBackupIndexRouteHandler,
  getApiUsersRouteHandler,
  getApiUsersIdRouteHandler,
  patchApiUsersIdRouteHandler,
  deleteApiUsersIdRouteHandler,
  getApiUsersSelfRouteHandler,
  getApiWebhooksRouteHandler,
  postApiWebhooksRouteHandler,
  getApiWebhooksIdRouteHandler,
  putApiWebhooksIdRouteHandler,
  patchApiWebhooksIdRouteHandler,
  deleteApiWebhooksIdRouteHandler,
  getApiWebhooksIdDeliveriesRouteHandler,
  getApiWebhooksIdDeliveriesDeliveryIdRouteHandler,
  postApiWebhooksIdDeliveriesDeliveryIdRedeliveryRouteHandler,
  postApiWebhooksIdPingRouteHandler,
  getApiWebhooksEventsRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(postApiAssetsRoute, postApiAssetsRouteHandler)
  .openapi(getApiAssetsUuidRoute, getApiAssetsUuidRouteHandler)
  .openapi(deleteApiAssetsUuidRoute, deleteApiAssetsUuidRouteHandler)
  .openapi(getApiAuthAccessTokensRoute, getApiAuthAccessTokensRouteHandler)
  .openapi(postApiAuthAccessTokensRoute, postApiAuthAccessTokensRouteHandler)
  .openapi(getApiAuthAccessTokensIdRoute, getApiAuthAccessTokensIdRouteHandler)
  .openapi(patchApiAuthAccessTokensIdRoute, patchApiAuthAccessTokensIdRouteHandler)
  .openapi(deleteApiAuthAccessTokensIdRoute, deleteApiAuthAccessTokensIdRouteHandler)
  .openapi(getApiAuthAccessTokensSelfRoute, getApiAuthAccessTokensSelfRouteHandler)
  .openapi(postApiAuthLoginRoute, postApiAuthLoginRouteHandler)
  .openapi(postApiAuthLogoutRoute, postApiAuthLogoutRouteHandler)
  .openapi(postApiAuthPasswordChangeRoute, postApiAuthPasswordChangeRouteHandler)
  .openapi(postApiAuthPasswordResetRoute, postApiAuthPasswordResetRouteHandler)
  .openapi(postApiAuthPasswordResetConfirmRoute, postApiAuthPasswordResetConfirmRouteHandler)
  .openapi(postApiAuthRegisterRoute, postApiAuthRegisterRouteHandler)
  .openapi(getApiAuthRulesRoute, getApiAuthRulesRouteHandler)
  .openapi(getApiCloudstoragesRoute, getApiCloudstoragesRouteHandler)
  .openapi(postApiCloudstoragesRoute, postApiCloudstoragesRouteHandler)
  .openapi(getApiCloudstoragesIdRoute, getApiCloudstoragesIdRouteHandler)
  .openapi(patchApiCloudstoragesIdRoute, patchApiCloudstoragesIdRouteHandler)
  .openapi(deleteApiCloudstoragesIdRoute, deleteApiCloudstoragesIdRouteHandler)
  .openapi(getApiCloudstoragesIdActionsRoute, getApiCloudstoragesIdActionsRouteHandler)
  .openapi(getApiCloudstoragesIdContentV2Route, getApiCloudstoragesIdContentV2RouteHandler)
  .openapi(getApiCloudstoragesIdPreviewRoute, getApiCloudstoragesIdPreviewRouteHandler)
  .openapi(getApiCloudstoragesIdStatusRoute, getApiCloudstoragesIdStatusRouteHandler)
  .openapi(getApiCommentsRoute, getApiCommentsRouteHandler)
  .openapi(postApiCommentsRoute, postApiCommentsRouteHandler)
  .openapi(getApiCommentsIdRoute, getApiCommentsIdRouteHandler)
  .openapi(patchApiCommentsIdRoute, patchApiCommentsIdRouteHandler)
  .openapi(deleteApiCommentsIdRoute, deleteApiCommentsIdRouteHandler)
  .openapi(postApiConsensusMergesRoute, postApiConsensusMergesRouteHandler)
  .openapi(getApiConsensusSettingsRoute, getApiConsensusSettingsRouteHandler)
  .openapi(getApiConsensusSettingsIdRoute, getApiConsensusSettingsIdRouteHandler)
  .openapi(patchApiConsensusSettingsIdRoute, patchApiConsensusSettingsIdRouteHandler)
  .openapi(getApiEventsRoute, getApiEventsRouteHandler)
  .openapi(postApiEventsRoute, postApiEventsRouteHandler)
  .openapi(postApiEventsExportRoute, postApiEventsExportRouteHandler)
  .openapi(getApiGrowthRoute, getApiGrowthRouteHandler)
  .openapi(getApiGrowthIdRoute, getApiGrowthIdRouteHandler)
  .openapi(patchApiGrowthIdRoute, patchApiGrowthIdRouteHandler)
  .openapi(postApiGuidesRoute, postApiGuidesRouteHandler)
  .openapi(getApiGuidesIdRoute, getApiGuidesIdRouteHandler)
  .openapi(patchApiGuidesIdRoute, patchApiGuidesIdRouteHandler)
  .openapi(deleteApiGuidesIdRoute, deleteApiGuidesIdRouteHandler)
  .openapi(getApiInvitationsRoute, getApiInvitationsRouteHandler)
  .openapi(postApiInvitationsRoute, postApiInvitationsRouteHandler)
  .openapi(getApiInvitationsKeyRoute, getApiInvitationsKeyRouteHandler)
  .openapi(deleteApiInvitationsKeyRoute, deleteApiInvitationsKeyRouteHandler)
  .openapi(postApiInvitationsKeyAcceptRoute, postApiInvitationsKeyAcceptRouteHandler)
  .openapi(postApiInvitationsKeyDeclineRoute, postApiInvitationsKeyDeclineRouteHandler)
  .openapi(postApiInvitationsKeyResendRoute, postApiInvitationsKeyResendRouteHandler)
  .openapi(getApiIssuesRoute, getApiIssuesRouteHandler)
  .openapi(postApiIssuesRoute, postApiIssuesRouteHandler)
  .openapi(getApiIssuesIdRoute, getApiIssuesIdRouteHandler)
  .openapi(patchApiIssuesIdRoute, patchApiIssuesIdRouteHandler)
  .openapi(deleteApiIssuesIdRoute, deleteApiIssuesIdRouteHandler)
  .openapi(getApiJobsRoute, getApiJobsRouteHandler)
  .openapi(postApiJobsRoute, postApiJobsRouteHandler)
  .openapi(getApiJobsIdRoute, getApiJobsIdRouteHandler)
  .openapi(patchApiJobsIdRoute, patchApiJobsIdRouteHandler)
  .openapi(deleteApiJobsIdRoute, deleteApiJobsIdRouteHandler)
  .openapi(getApiJobsIdAnnotationsIndexRoute, getApiJobsIdAnnotationsIndexRouteHandler)
  .openapi(postApiJobsIdAnnotationsIndexRoute, postApiJobsIdAnnotationsIndexRouteHandler)
  .openapi(putApiJobsIdAnnotationsIndexRoute, putApiJobsIdAnnotationsIndexRouteHandler)
  .openapi(patchApiJobsIdAnnotationsIndexRoute, patchApiJobsIdAnnotationsIndexRouteHandler)
  .openapi(deleteApiJobsIdAnnotationsIndexRoute, deleteApiJobsIdAnnotationsIndexRouteHandler)
  .openapi(getApiJobsIdDataRoute, getApiJobsIdDataRouteHandler)
  .openapi(getApiJobsIdDataMetaRoute, getApiJobsIdDataMetaRouteHandler)
  .openapi(patchApiJobsIdDataMetaRoute, patchApiJobsIdDataMetaRouteHandler)
  .openapi(postApiJobsIdDatasetExportRoute, postApiJobsIdDatasetExportRouteHandler)
  .openapi(getApiJobsIdPreviewRoute, getApiJobsIdPreviewRouteHandler)
  .openapi(getApiJobsIdValidationLayoutRoute, getApiJobsIdValidationLayoutRouteHandler)
  .openapi(patchApiJobsIdValidationLayoutRoute, patchApiJobsIdValidationLayoutRouteHandler)
  .openapi(getApiLabelsRoute, getApiLabelsRouteHandler)
  .openapi(getApiLabelsIdRoute, getApiLabelsIdRouteHandler)
  .openapi(patchApiLabelsIdRoute, patchApiLabelsIdRouteHandler)
  .openapi(deleteApiLabelsIdRoute, deleteApiLabelsIdRouteHandler)
  .openapi(getApiLambdaFunctionsRoute, getApiLambdaFunctionsRouteHandler)
  .openapi(getApiLambdaFunctionsFuncIdRoute, getApiLambdaFunctionsFuncIdRouteHandler)
  .openapi(postApiLambdaFunctionsFuncIdRoute, postApiLambdaFunctionsFuncIdRouteHandler)
  .openapi(getApiLambdaRequestsRoute, getApiLambdaRequestsRouteHandler)
  .openapi(postApiLambdaRequestsRoute, postApiLambdaRequestsRouteHandler)
  .openapi(getApiLambdaRequestsIdRoute, getApiLambdaRequestsIdRouteHandler)
  .openapi(deleteApiLambdaRequestsIdRoute, deleteApiLambdaRequestsIdRouteHandler)
  .openapi(getApiMembershipsRoute, getApiMembershipsRouteHandler)
  .openapi(getApiMembershipsIdRoute, getApiMembershipsIdRouteHandler)
  .openapi(patchApiMembershipsIdRoute, patchApiMembershipsIdRouteHandler)
  .openapi(deleteApiMembershipsIdRoute, deleteApiMembershipsIdRouteHandler)
  .openapi(getApiOrganizationsRoute, getApiOrganizationsRouteHandler)
  .openapi(postApiOrganizationsRoute, postApiOrganizationsRouteHandler)
  .openapi(getApiOrganizationsIdRoute, getApiOrganizationsIdRouteHandler)
  .openapi(patchApiOrganizationsIdRoute, patchApiOrganizationsIdRouteHandler)
  .openapi(deleteApiOrganizationsIdRoute, deleteApiOrganizationsIdRouteHandler)
  .openapi(getApiProjectsRoute, getApiProjectsRouteHandler)
  .openapi(postApiProjectsRoute, postApiProjectsRouteHandler)
  .openapi(getApiProjectsIdRoute, getApiProjectsIdRouteHandler)
  .openapi(patchApiProjectsIdRoute, patchApiProjectsIdRouteHandler)
  .openapi(deleteApiProjectsIdRoute, deleteApiProjectsIdRouteHandler)
  .openapi(postApiProjectsIdBackupExportRoute, postApiProjectsIdBackupExportRouteHandler)
  .openapi(postApiProjectsIdDatasetIndexRoute, postApiProjectsIdDatasetIndexRouteHandler)
  .openapi(postApiProjectsIdDatasetExportRoute, postApiProjectsIdDatasetExportRouteHandler)
  .openapi(getApiProjectsIdPreviewRoute, getApiProjectsIdPreviewRouteHandler)
  .openapi(postApiProjectsBackupIndexRoute, postApiProjectsBackupIndexRouteHandler)
  .openapi(getApiQualityConflictsRoute, getApiQualityConflictsRouteHandler)
  .openapi(getApiQualityReportsRoute, getApiQualityReportsRouteHandler)
  .openapi(postApiQualityReportsRoute, postApiQualityReportsRouteHandler)
  .openapi(getApiQualityReportsIdRoute, getApiQualityReportsIdRouteHandler)
  .openapi(getApiQualityReportsIdConfusionRoute, getApiQualityReportsIdConfusionRouteHandler)
  .openapi(
    getApiQualityReportsIdConfusionMatrixRoute,
    getApiQualityReportsIdConfusionMatrixRouteHandler,
  )
  .openapi(getApiQualityReportsIdDataRoute, getApiQualityReportsIdDataRouteHandler)
  .openapi(getApiQualitySettingsRoute, getApiQualitySettingsRouteHandler)
  .openapi(getApiQualitySettingsIdRoute, getApiQualitySettingsIdRouteHandler)
  .openapi(putApiQualitySettingsIdRoute, putApiQualitySettingsIdRouteHandler)
  .openapi(patchApiQualitySettingsIdRoute, patchApiQualitySettingsIdRouteHandler)
  .openapi(getApiQualitySettingsRequirementsRoute, getApiQualitySettingsRequirementsRouteHandler)
  .openapi(postApiQualitySettingsRequirementsRoute, postApiQualitySettingsRequirementsRouteHandler)
  .openapi(
    getApiQualitySettingsRequirementsIdRoute,
    getApiQualitySettingsRequirementsIdRouteHandler,
  )
  .openapi(
    putApiQualitySettingsRequirementsIdRoute,
    putApiQualitySettingsRequirementsIdRouteHandler,
  )
  .openapi(
    patchApiQualitySettingsRequirementsIdRoute,
    patchApiQualitySettingsRequirementsIdRouteHandler,
  )
  .openapi(
    deleteApiQualitySettingsRequirementsIdRoute,
    deleteApiQualitySettingsRequirementsIdRouteHandler,
  )
  .openapi(
    postApiQualitySettingsRequirementsBulkRoute,
    postApiQualitySettingsRequirementsBulkRouteHandler,
  )
  .openapi(getApiRequestsRoute, getApiRequestsRouteHandler)
  .openapi(getApiRequestsIdRoute, getApiRequestsIdRouteHandler)
  .openapi(postApiRequestsIdCancelRoute, postApiRequestsIdCancelRouteHandler)
  .openapi(getApiSchemaIndexRoute, getApiSchemaIndexRouteHandler)
  .openapi(getApiServerAboutRoute, getApiServerAboutRouteHandler)
  .openapi(getApiServerAnnotationFormatsRoute, getApiServerAnnotationFormatsRouteHandler)
  .openapi(getApiServerPluginsRoute, getApiServerPluginsRouteHandler)
  .openapi(getApiServerShareRoute, getApiServerShareRouteHandler)
  .openapi(getApiTasksRoute, getApiTasksRouteHandler)
  .openapi(postApiTasksRoute, postApiTasksRouteHandler)
  .openapi(getApiTasksIdRoute, getApiTasksIdRouteHandler)
  .openapi(patchApiTasksIdRoute, patchApiTasksIdRouteHandler)
  .openapi(deleteApiTasksIdRoute, deleteApiTasksIdRouteHandler)
  .openapi(getApiTasksIdAnnotationsIndexRoute, getApiTasksIdAnnotationsIndexRouteHandler)
  .openapi(postApiTasksIdAnnotationsIndexRoute, postApiTasksIdAnnotationsIndexRouteHandler)
  .openapi(putApiTasksIdAnnotationsIndexRoute, putApiTasksIdAnnotationsIndexRouteHandler)
  .openapi(patchApiTasksIdAnnotationsIndexRoute, patchApiTasksIdAnnotationsIndexRouteHandler)
  .openapi(deleteApiTasksIdAnnotationsIndexRoute, deleteApiTasksIdAnnotationsIndexRouteHandler)
  .openapi(postApiTasksIdBackupExportRoute, postApiTasksIdBackupExportRouteHandler)
  .openapi(getApiTasksIdDataIndexRoute, getApiTasksIdDataIndexRouteHandler)
  .openapi(postApiTasksIdDataIndexRoute, postApiTasksIdDataIndexRouteHandler)
  .openapi(getApiTasksIdDataMetaRoute, getApiTasksIdDataMetaRouteHandler)
  .openapi(patchApiTasksIdDataMetaRoute, patchApiTasksIdDataMetaRouteHandler)
  .openapi(postApiTasksIdDatasetExportRoute, postApiTasksIdDatasetExportRouteHandler)
  .openapi(getApiTasksIdPreviewRoute, getApiTasksIdPreviewRouteHandler)
  .openapi(getApiTasksIdStatusRoute, getApiTasksIdStatusRouteHandler)
  .openapi(getApiTasksIdValidationLayoutRoute, getApiTasksIdValidationLayoutRouteHandler)
  .openapi(patchApiTasksIdValidationLayoutRoute, patchApiTasksIdValidationLayoutRouteHandler)
  .openapi(postApiTasksBackupIndexRoute, postApiTasksBackupIndexRouteHandler)
  .openapi(getApiUsersRoute, getApiUsersRouteHandler)
  .openapi(getApiUsersIdRoute, getApiUsersIdRouteHandler)
  .openapi(patchApiUsersIdRoute, patchApiUsersIdRouteHandler)
  .openapi(deleteApiUsersIdRoute, deleteApiUsersIdRouteHandler)
  .openapi(getApiUsersSelfRoute, getApiUsersSelfRouteHandler)
  .openapi(getApiWebhooksRoute, getApiWebhooksRouteHandler)
  .openapi(postApiWebhooksRoute, postApiWebhooksRouteHandler)
  .openapi(getApiWebhooksIdRoute, getApiWebhooksIdRouteHandler)
  .openapi(putApiWebhooksIdRoute, putApiWebhooksIdRouteHandler)
  .openapi(patchApiWebhooksIdRoute, patchApiWebhooksIdRouteHandler)
  .openapi(deleteApiWebhooksIdRoute, deleteApiWebhooksIdRouteHandler)
  .openapi(getApiWebhooksIdDeliveriesRoute, getApiWebhooksIdDeliveriesRouteHandler)
  .openapi(
    getApiWebhooksIdDeliveriesDeliveryIdRoute,
    getApiWebhooksIdDeliveriesDeliveryIdRouteHandler,
  )
  .openapi(
    postApiWebhooksIdDeliveriesDeliveryIdRedeliveryRoute,
    postApiWebhooksIdDeliveriesDeliveryIdRedeliveryRouteHandler,
  )
  .openapi(postApiWebhooksIdPingRoute, postApiWebhooksIdPingRouteHandler)
  .openapi(getApiWebhooksEventsRoute, getApiWebhooksEventsRouteHandler)

export default app
