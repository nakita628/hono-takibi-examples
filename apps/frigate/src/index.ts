import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getAnalyticsPreviewRoute,
  getAuthFirstTimeLoginRoute,
  getAuthRoute,
  getProfileRoute,
  getLogoutRoute,
  postLoginRoute,
  getUsersRoute,
  postUsersRoute,
  deleteUsersUsernameRoute,
  putUsersUsernamePasswordRoute,
  putUsersUsernameRoleRoute,
  getGo2rtcStreamsRoute,
  getGo2rtcStreamsStreamNameRoute,
  putGo2rtcStreamsStreamNameRoute,
  deleteGo2rtcStreamsStreamNameRoute,
  getGo2rtcStreamsStreamNameBitrateRoute,
  getFfprobeRoute,
  getKeyframeAnalysisRoute,
  getFfprobeSnapshotRoute,
  getReolinkDetectRoute,
  getOnvifProbeRoute,
  deleteCamerasCameraNameRoute,
  putCameraCameraNameSetFeatureSubCommandRoute,
  putCameraCameraNameSetFeatureRoute,
  getChatToolsRoute,
  postChatExecuteRoute,
  postChatCompletionRoute,
  postVlmMonitorRoute,
  getVlmMonitorRoute,
  deleteVlmMonitorRoute,
  getFacesRoute,
  postFacesReprocessRoute,
  postFacesTrainNameClassifyRoute,
  postFacesNameCreateRoute,
  postFacesNameRegisterRoute,
  postFacesRecognizeRoute,
  postFacesNameReclassifyRoute,
  postFacesNameDeleteRoute,
  putFacesOldNameRenameRoute,
  putLprReprocessRoute,
  putReindexRoute,
  putAudioTranscribeRoute,
  getClassificationNameDatasetRoute,
  getClassificationAttributesRoute,
  getClassificationNameTrainRoute,
  postClassificationNameTrainRoute,
  postClassificationNameDatasetCategoryDeleteRoute,
  postClassificationNameDatasetCategoryReclassifyRoute,
  putClassificationNameDatasetOldCategoryRenameRoute,
  postClassificationNameDatasetCategorizeRoute,
  postClassificationNameDatasetCategoryCreateRoute,
  postClassificationNameTrainDeleteRoute,
  postClassificationGenerateExamplesStateRoute,
  postClassificationGenerateExamplesObjectRoute,
  deleteClassificationNameRoute,
  getReviewRoute,
  getReviewIdsRoute,
  getReviewSummaryRoute,
  postReviewsViewedRoute,
  postReviewsDeleteRoute,
  getReviewActivityMotionRoute,
  getReviewEventEventIdRoute,
  getReviewReviewIdRoute,
  putReviewReviewIdRegenerateDescriptionRoute,
  deleteReviewReviewIdViewedRoute,
  postReviewSummarizeStartStartTsEndEndTsRoute,
  getRoute,
  getConfigSchemaJsonRoute,
  getVersionRoute,
  getStatsRoute,
  getStatsHistoryRoute,
  getMetricsRoute,
  getGenaiModelsRoute,
  getGenaiRolesRoute,
  postGenaiProbeRoute,
  getConfigRoute,
  getProfilesRoute,
  getProfileActiveRoute,
  getFfmpegPresetsRoute,
  getConfigRawPathsRoute,
  getConfigRawRoute,
  postConfigSaveRoute,
  putConfigSetRoute,
  getVainfoRoute,
  getNvinfoRoute,
  getLogsServiceRoute,
  postRestartRoute,
  postMediaSyncRoute,
  getMediaSyncCurrentRoute,
  getMediaSyncStatusJobIdRoute,
  getLabelsRoute,
  getSubLabelsRoute,
  getCategorizedObjectNamesRoute,
  getAudioLabelsRoute,
  getPlusModelsRoute,
  postPlusValidateRoute,
  getRecognizedLicensePlatesRoute,
  getTimelineRoute,
  getTimelineHourlyRoute,
  getPreviewCameraNameStartStartTsEndEndTsRoute,
  getPreviewYearMonthDayHourCameraNameTzNameRoute,
  getPreviewCameraNameStartStartTsEndEndTsFramesRoute,
  getNotificationsPubkeyRoute,
  postNotificationsRegisterRoute,
  getExportsRoute,
  getCasesRoute,
  postCasesRoute,
  getCasesCaseIdRoute,
  patchCasesCaseIdRoute,
  deleteCasesCaseIdRoute,
  getCasesCaseIdDownloadRoute,
  getJobsExportRoute,
  getJobsExportExportIdRoute,
  postExportsBatchRoute,
  postExportCameraNameStartStartTimeEndEndTimeRoute,
  patchExportEventIdRenameRoute,
  postExportCustomCameraNameStartStartTimeEndEndTimeRoute,
  getExportsExportIdRoute,
  postExportsDeleteRoute,
  postExportsReassignRoute,
  getHardwareProbeRoute,
  getHardwareHwaccelRoute,
  getNoticesRoute,
  getNoticesStatsRoute,
  getNoticesMutedChecksRoute,
  deleteNoticesHiddenRoute,
  postNoticesAcknowledgeRoute,
  postNoticesMuteRoute,
  postNoticesUnhideRoute,
  getEventsRoute,
  getEventsExploreRoute,
  getEventIdsRoute,
  getEventsSearchRoute,
  getEventsSummaryRoute,
  getEventsEventIdRoute,
  deleteEventsEventIdRoute,
  postEventsEventIdPlusRoute,
  putEventsEventIdFalsePositiveRoute,
  postEventsEventIdSubLabelRoute,
  postEventsEventIdRecognizedLicensePlateRoute,
  postEventsEventIdAttributesRoute,
  postEventsEventIdDescriptionRoute,
  putEventsEventIdDescriptionRegenerateRoute,
  postDescriptionGenerateRoute,
  deleteEventsIndexRoute,
  postEventsCameraNameLabelCreateRoute,
  putEventsEventIdEndRoute,
  postTriggerEmbeddingRoute,
  putTriggerEmbeddingCameraNameNameRoute,
  deleteTriggerEmbeddingCameraNameNameRoute,
  getTriggersStatusCameraNameRoute,
  getCameraNameRoute,
  getCameraNamePtzInfoRoute,
  getCameraNameLatestExtensionRoute,
  getCameraNameRecordingsFrameTimeSnapshotFormatRoute,
  postCameraNamePlusFrameTimeRoute,
  getCameraNameStartStartTsEndEndTsClipMp4Route,
  getVodCameraNameStartStartTsEndEndTsRoute,
  getVodYearMonthDayHourCameraNameRoute,
  getVodYearMonthDayHourCameraNameTzNameRoute,
  getVodEventEventIdRoute,
  getVodClipCameraNameStartStartTsEndEndTsRoute,
  getVodCameraNameStreamStartStartTsEndEndTsRoute,
  getEventsEventIdSnapshotJpgRoute,
  getEventsEventIdThumbnailExtensionRoute,
  getCameraNameGridJpgRoute,
  deleteCameraNameRegionGridRoute,
  getEventsEventIdSnapshotCleanWebpRoute,
  getEventsEventIdClipMp4Route,
  getReviewReviewIdClipMp4Route,
  getEventsEventIdPreviewGifRoute,
  getCameraNameStartStartTsEndEndTsPreviewGifRoute,
  getCameraNameStartStartTsEndEndTsPreviewMp4Route,
  getReviewEventIdPreviewRoute,
  getPreviewFileNameThumbnailWebpRoute,
  getPreviewFileNameThumbnailJpgRoute,
  getCameraNameLabelThumbnailJpgRoute,
  getCameraNameLabelBestJpgRoute,
  getCameraNameLabelClipMp4Route,
  getCameraNameLabelSnapshotJpgRoute,
  postCameraNameSearchMotionRoute,
  getCameraNameSearchMotionJobIdRoute,
  postCameraNameSearchMotionJobIdCancelRoute,
  getRecordingsStorageRoute,
  getRecordingsSummaryRoute,
  getCameraNameRecordingsSummaryRoute,
  getCameraNameRecordingsCoverageRoute,
  getCameraNameRecordingsRoute,
  getRecordingsUnavailableRoute,
  deleteRecordingsStartStartEndEndRoute,
  postDebugReplayStartRoute,
  postDebugReplayStartFromExportRoute,
  getDebugReplayStatusRoute,
  postDebugReplayStopRoute,
} from './routes'
import {
  getAnalyticsPreviewRouteHandler,
  getAuthFirstTimeLoginRouteHandler,
  getAuthRouteHandler,
  getProfileRouteHandler,
  getLogoutRouteHandler,
  postLoginRouteHandler,
  getUsersRouteHandler,
  postUsersRouteHandler,
  deleteUsersUsernameRouteHandler,
  putUsersUsernamePasswordRouteHandler,
  putUsersUsernameRoleRouteHandler,
  getGo2rtcStreamsRouteHandler,
  getGo2rtcStreamsStreamNameRouteHandler,
  putGo2rtcStreamsStreamNameRouteHandler,
  deleteGo2rtcStreamsStreamNameRouteHandler,
  getGo2rtcStreamsStreamNameBitrateRouteHandler,
  getFfprobeRouteHandler,
  getKeyframeAnalysisRouteHandler,
  getFfprobeSnapshotRouteHandler,
  getReolinkDetectRouteHandler,
  getOnvifProbeRouteHandler,
  deleteCamerasCameraNameRouteHandler,
  putCameraCameraNameSetFeatureSubCommandRouteHandler,
  putCameraCameraNameSetFeatureRouteHandler,
  getChatToolsRouteHandler,
  postChatExecuteRouteHandler,
  postChatCompletionRouteHandler,
  postVlmMonitorRouteHandler,
  getVlmMonitorRouteHandler,
  deleteVlmMonitorRouteHandler,
  getFacesRouteHandler,
  postFacesReprocessRouteHandler,
  postFacesTrainNameClassifyRouteHandler,
  postFacesNameCreateRouteHandler,
  postFacesNameRegisterRouteHandler,
  postFacesRecognizeRouteHandler,
  postFacesNameReclassifyRouteHandler,
  postFacesNameDeleteRouteHandler,
  putFacesOldNameRenameRouteHandler,
  putLprReprocessRouteHandler,
  putReindexRouteHandler,
  putAudioTranscribeRouteHandler,
  getClassificationNameDatasetRouteHandler,
  getClassificationAttributesRouteHandler,
  getClassificationNameTrainRouteHandler,
  postClassificationNameTrainRouteHandler,
  postClassificationNameDatasetCategoryDeleteRouteHandler,
  postClassificationNameDatasetCategoryReclassifyRouteHandler,
  putClassificationNameDatasetOldCategoryRenameRouteHandler,
  postClassificationNameDatasetCategorizeRouteHandler,
  postClassificationNameDatasetCategoryCreateRouteHandler,
  postClassificationNameTrainDeleteRouteHandler,
  postClassificationGenerateExamplesStateRouteHandler,
  postClassificationGenerateExamplesObjectRouteHandler,
  deleteClassificationNameRouteHandler,
  getReviewRouteHandler,
  getReviewIdsRouteHandler,
  getReviewSummaryRouteHandler,
  postReviewsViewedRouteHandler,
  postReviewsDeleteRouteHandler,
  getReviewActivityMotionRouteHandler,
  getReviewEventEventIdRouteHandler,
  getReviewReviewIdRouteHandler,
  putReviewReviewIdRegenerateDescriptionRouteHandler,
  deleteReviewReviewIdViewedRouteHandler,
  postReviewSummarizeStartStartTsEndEndTsRouteHandler,
  getRouteHandler,
  getConfigSchemaJsonRouteHandler,
  getVersionRouteHandler,
  getStatsRouteHandler,
  getStatsHistoryRouteHandler,
  getMetricsRouteHandler,
  getGenaiModelsRouteHandler,
  getGenaiRolesRouteHandler,
  postGenaiProbeRouteHandler,
  getConfigRouteHandler,
  getProfilesRouteHandler,
  getProfileActiveRouteHandler,
  getFfmpegPresetsRouteHandler,
  getConfigRawPathsRouteHandler,
  getConfigRawRouteHandler,
  postConfigSaveRouteHandler,
  putConfigSetRouteHandler,
  getVainfoRouteHandler,
  getNvinfoRouteHandler,
  getLogsServiceRouteHandler,
  postRestartRouteHandler,
  postMediaSyncRouteHandler,
  getMediaSyncCurrentRouteHandler,
  getMediaSyncStatusJobIdRouteHandler,
  getLabelsRouteHandler,
  getSubLabelsRouteHandler,
  getCategorizedObjectNamesRouteHandler,
  getAudioLabelsRouteHandler,
  getPlusModelsRouteHandler,
  postPlusValidateRouteHandler,
  getRecognizedLicensePlatesRouteHandler,
  getTimelineRouteHandler,
  getTimelineHourlyRouteHandler,
  getPreviewCameraNameStartStartTsEndEndTsRouteHandler,
  getPreviewYearMonthDayHourCameraNameTzNameRouteHandler,
  getPreviewCameraNameStartStartTsEndEndTsFramesRouteHandler,
  getNotificationsPubkeyRouteHandler,
  postNotificationsRegisterRouteHandler,
  getExportsRouteHandler,
  getCasesRouteHandler,
  postCasesRouteHandler,
  getCasesCaseIdRouteHandler,
  patchCasesCaseIdRouteHandler,
  deleteCasesCaseIdRouteHandler,
  getCasesCaseIdDownloadRouteHandler,
  getJobsExportRouteHandler,
  getJobsExportExportIdRouteHandler,
  postExportsBatchRouteHandler,
  postExportCameraNameStartStartTimeEndEndTimeRouteHandler,
  patchExportEventIdRenameRouteHandler,
  postExportCustomCameraNameStartStartTimeEndEndTimeRouteHandler,
  getExportsExportIdRouteHandler,
  postExportsDeleteRouteHandler,
  postExportsReassignRouteHandler,
  getHardwareProbeRouteHandler,
  getHardwareHwaccelRouteHandler,
  getNoticesRouteHandler,
  getNoticesStatsRouteHandler,
  getNoticesMutedChecksRouteHandler,
  deleteNoticesHiddenRouteHandler,
  postNoticesAcknowledgeRouteHandler,
  postNoticesMuteRouteHandler,
  postNoticesUnhideRouteHandler,
  getEventsRouteHandler,
  getEventsExploreRouteHandler,
  getEventIdsRouteHandler,
  getEventsSearchRouteHandler,
  getEventsSummaryRouteHandler,
  getEventsEventIdRouteHandler,
  deleteEventsEventIdRouteHandler,
  postEventsEventIdPlusRouteHandler,
  putEventsEventIdFalsePositiveRouteHandler,
  postEventsEventIdSubLabelRouteHandler,
  postEventsEventIdRecognizedLicensePlateRouteHandler,
  postEventsEventIdAttributesRouteHandler,
  postEventsEventIdDescriptionRouteHandler,
  putEventsEventIdDescriptionRegenerateRouteHandler,
  postDescriptionGenerateRouteHandler,
  deleteEventsIndexRouteHandler,
  postEventsCameraNameLabelCreateRouteHandler,
  putEventsEventIdEndRouteHandler,
  postTriggerEmbeddingRouteHandler,
  putTriggerEmbeddingCameraNameNameRouteHandler,
  deleteTriggerEmbeddingCameraNameNameRouteHandler,
  getTriggersStatusCameraNameRouteHandler,
  getCameraNameRouteHandler,
  getCameraNamePtzInfoRouteHandler,
  getCameraNameLatestExtensionRouteHandler,
  getCameraNameRecordingsFrameTimeSnapshotFormatRouteHandler,
  postCameraNamePlusFrameTimeRouteHandler,
  getCameraNameStartStartTsEndEndTsClipMp4RouteHandler,
  getVodCameraNameStartStartTsEndEndTsRouteHandler,
  getVodYearMonthDayHourCameraNameRouteHandler,
  getVodYearMonthDayHourCameraNameTzNameRouteHandler,
  getVodEventEventIdRouteHandler,
  getVodClipCameraNameStartStartTsEndEndTsRouteHandler,
  getVodCameraNameStreamStartStartTsEndEndTsRouteHandler,
  getEventsEventIdSnapshotJpgRouteHandler,
  getEventsEventIdThumbnailExtensionRouteHandler,
  getCameraNameGridJpgRouteHandler,
  deleteCameraNameRegionGridRouteHandler,
  getEventsEventIdSnapshotCleanWebpRouteHandler,
  getEventsEventIdClipMp4RouteHandler,
  getReviewReviewIdClipMp4RouteHandler,
  getEventsEventIdPreviewGifRouteHandler,
  getCameraNameStartStartTsEndEndTsPreviewGifRouteHandler,
  getCameraNameStartStartTsEndEndTsPreviewMp4RouteHandler,
  getReviewEventIdPreviewRouteHandler,
  getPreviewFileNameThumbnailWebpRouteHandler,
  getPreviewFileNameThumbnailJpgRouteHandler,
  getCameraNameLabelThumbnailJpgRouteHandler,
  getCameraNameLabelBestJpgRouteHandler,
  getCameraNameLabelClipMp4RouteHandler,
  getCameraNameLabelSnapshotJpgRouteHandler,
  postCameraNameSearchMotionRouteHandler,
  getCameraNameSearchMotionJobIdRouteHandler,
  postCameraNameSearchMotionJobIdCancelRouteHandler,
  getRecordingsStorageRouteHandler,
  getRecordingsSummaryRouteHandler,
  getCameraNameRecordingsSummaryRouteHandler,
  getCameraNameRecordingsCoverageRouteHandler,
  getCameraNameRecordingsRouteHandler,
  getRecordingsUnavailableRouteHandler,
  deleteRecordingsStartStartEndEndRouteHandler,
  postDebugReplayStartRouteHandler,
  postDebugReplayStartFromExportRouteHandler,
  getDebugReplayStatusRouteHandler,
  postDebugReplayStopRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getAnalyticsPreviewRoute, getAnalyticsPreviewRouteHandler)
  .openapi(getAuthFirstTimeLoginRoute, getAuthFirstTimeLoginRouteHandler)
  .openapi(getAuthRoute, getAuthRouteHandler)
  .openapi(getProfileRoute, getProfileRouteHandler)
  .openapi(getLogoutRoute, getLogoutRouteHandler)
  .openapi(postLoginRoute, postLoginRouteHandler)
  .openapi(getUsersRoute, getUsersRouteHandler)
  .openapi(postUsersRoute, postUsersRouteHandler)
  .openapi(deleteUsersUsernameRoute, deleteUsersUsernameRouteHandler)
  .openapi(putUsersUsernamePasswordRoute, putUsersUsernamePasswordRouteHandler)
  .openapi(putUsersUsernameRoleRoute, putUsersUsernameRoleRouteHandler)
  .openapi(getGo2rtcStreamsRoute, getGo2rtcStreamsRouteHandler)
  .openapi(getGo2rtcStreamsStreamNameRoute, getGo2rtcStreamsStreamNameRouteHandler)
  .openapi(putGo2rtcStreamsStreamNameRoute, putGo2rtcStreamsStreamNameRouteHandler)
  .openapi(deleteGo2rtcStreamsStreamNameRoute, deleteGo2rtcStreamsStreamNameRouteHandler)
  .openapi(getGo2rtcStreamsStreamNameBitrateRoute, getGo2rtcStreamsStreamNameBitrateRouteHandler)
  .openapi(getFfprobeRoute, getFfprobeRouteHandler)
  .openapi(getKeyframeAnalysisRoute, getKeyframeAnalysisRouteHandler)
  .openapi(getFfprobeSnapshotRoute, getFfprobeSnapshotRouteHandler)
  .openapi(getReolinkDetectRoute, getReolinkDetectRouteHandler)
  .openapi(getOnvifProbeRoute, getOnvifProbeRouteHandler)
  .openapi(deleteCamerasCameraNameRoute, deleteCamerasCameraNameRouteHandler)
  .openapi(
    putCameraCameraNameSetFeatureSubCommandRoute,
    putCameraCameraNameSetFeatureSubCommandRouteHandler,
  )
  .openapi(putCameraCameraNameSetFeatureRoute, putCameraCameraNameSetFeatureRouteHandler)
  .openapi(getChatToolsRoute, getChatToolsRouteHandler)
  .openapi(postChatExecuteRoute, postChatExecuteRouteHandler)
  .openapi(postChatCompletionRoute, postChatCompletionRouteHandler)
  .openapi(postVlmMonitorRoute, postVlmMonitorRouteHandler)
  .openapi(getVlmMonitorRoute, getVlmMonitorRouteHandler)
  .openapi(deleteVlmMonitorRoute, deleteVlmMonitorRouteHandler)
  .openapi(getFacesRoute, getFacesRouteHandler)
  .openapi(postFacesReprocessRoute, postFacesReprocessRouteHandler)
  .openapi(postFacesTrainNameClassifyRoute, postFacesTrainNameClassifyRouteHandler)
  .openapi(postFacesNameCreateRoute, postFacesNameCreateRouteHandler)
  .openapi(postFacesNameRegisterRoute, postFacesNameRegisterRouteHandler)
  .openapi(postFacesRecognizeRoute, postFacesRecognizeRouteHandler)
  .openapi(postFacesNameReclassifyRoute, postFacesNameReclassifyRouteHandler)
  .openapi(postFacesNameDeleteRoute, postFacesNameDeleteRouteHandler)
  .openapi(putFacesOldNameRenameRoute, putFacesOldNameRenameRouteHandler)
  .openapi(putLprReprocessRoute, putLprReprocessRouteHandler)
  .openapi(putReindexRoute, putReindexRouteHandler)
  .openapi(putAudioTranscribeRoute, putAudioTranscribeRouteHandler)
  .openapi(getClassificationNameDatasetRoute, getClassificationNameDatasetRouteHandler)
  .openapi(getClassificationAttributesRoute, getClassificationAttributesRouteHandler)
  .openapi(getClassificationNameTrainRoute, getClassificationNameTrainRouteHandler)
  .openapi(postClassificationNameTrainRoute, postClassificationNameTrainRouteHandler)
  .openapi(
    postClassificationNameDatasetCategoryDeleteRoute,
    postClassificationNameDatasetCategoryDeleteRouteHandler,
  )
  .openapi(
    postClassificationNameDatasetCategoryReclassifyRoute,
    postClassificationNameDatasetCategoryReclassifyRouteHandler,
  )
  .openapi(
    putClassificationNameDatasetOldCategoryRenameRoute,
    putClassificationNameDatasetOldCategoryRenameRouteHandler,
  )
  .openapi(
    postClassificationNameDatasetCategorizeRoute,
    postClassificationNameDatasetCategorizeRouteHandler,
  )
  .openapi(
    postClassificationNameDatasetCategoryCreateRoute,
    postClassificationNameDatasetCategoryCreateRouteHandler,
  )
  .openapi(postClassificationNameTrainDeleteRoute, postClassificationNameTrainDeleteRouteHandler)
  .openapi(
    postClassificationGenerateExamplesStateRoute,
    postClassificationGenerateExamplesStateRouteHandler,
  )
  .openapi(
    postClassificationGenerateExamplesObjectRoute,
    postClassificationGenerateExamplesObjectRouteHandler,
  )
  .openapi(deleteClassificationNameRoute, deleteClassificationNameRouteHandler)
  .openapi(getReviewRoute, getReviewRouteHandler)
  .openapi(getReviewIdsRoute, getReviewIdsRouteHandler)
  .openapi(getReviewSummaryRoute, getReviewSummaryRouteHandler)
  .openapi(postReviewsViewedRoute, postReviewsViewedRouteHandler)
  .openapi(postReviewsDeleteRoute, postReviewsDeleteRouteHandler)
  .openapi(getReviewActivityMotionRoute, getReviewActivityMotionRouteHandler)
  .openapi(getReviewEventEventIdRoute, getReviewEventEventIdRouteHandler)
  .openapi(getReviewReviewIdRoute, getReviewReviewIdRouteHandler)
  .openapi(
    putReviewReviewIdRegenerateDescriptionRoute,
    putReviewReviewIdRegenerateDescriptionRouteHandler,
  )
  .openapi(deleteReviewReviewIdViewedRoute, deleteReviewReviewIdViewedRouteHandler)
  .openapi(
    postReviewSummarizeStartStartTsEndEndTsRoute,
    postReviewSummarizeStartStartTsEndEndTsRouteHandler,
  )
  .openapi(getRoute, getRouteHandler)
  .openapi(getConfigSchemaJsonRoute, getConfigSchemaJsonRouteHandler)
  .openapi(getVersionRoute, getVersionRouteHandler)
  .openapi(getStatsRoute, getStatsRouteHandler)
  .openapi(getStatsHistoryRoute, getStatsHistoryRouteHandler)
  .openapi(getMetricsRoute, getMetricsRouteHandler)
  .openapi(getGenaiModelsRoute, getGenaiModelsRouteHandler)
  .openapi(getGenaiRolesRoute, getGenaiRolesRouteHandler)
  .openapi(postGenaiProbeRoute, postGenaiProbeRouteHandler)
  .openapi(getConfigRoute, getConfigRouteHandler)
  .openapi(getProfilesRoute, getProfilesRouteHandler)
  .openapi(getProfileActiveRoute, getProfileActiveRouteHandler)
  .openapi(getFfmpegPresetsRoute, getFfmpegPresetsRouteHandler)
  .openapi(getConfigRawPathsRoute, getConfigRawPathsRouteHandler)
  .openapi(getConfigRawRoute, getConfigRawRouteHandler)
  .openapi(postConfigSaveRoute, postConfigSaveRouteHandler)
  .openapi(putConfigSetRoute, putConfigSetRouteHandler)
  .openapi(getVainfoRoute, getVainfoRouteHandler)
  .openapi(getNvinfoRoute, getNvinfoRouteHandler)
  .openapi(getLogsServiceRoute, getLogsServiceRouteHandler)
  .openapi(postRestartRoute, postRestartRouteHandler)
  .openapi(postMediaSyncRoute, postMediaSyncRouteHandler)
  .openapi(getMediaSyncCurrentRoute, getMediaSyncCurrentRouteHandler)
  .openapi(getMediaSyncStatusJobIdRoute, getMediaSyncStatusJobIdRouteHandler)
  .openapi(getLabelsRoute, getLabelsRouteHandler)
  .openapi(getSubLabelsRoute, getSubLabelsRouteHandler)
  .openapi(getCategorizedObjectNamesRoute, getCategorizedObjectNamesRouteHandler)
  .openapi(getAudioLabelsRoute, getAudioLabelsRouteHandler)
  .openapi(getPlusModelsRoute, getPlusModelsRouteHandler)
  .openapi(postPlusValidateRoute, postPlusValidateRouteHandler)
  .openapi(getRecognizedLicensePlatesRoute, getRecognizedLicensePlatesRouteHandler)
  .openapi(getTimelineRoute, getTimelineRouteHandler)
  .openapi(getTimelineHourlyRoute, getTimelineHourlyRouteHandler)
  .openapi(
    getPreviewCameraNameStartStartTsEndEndTsRoute,
    getPreviewCameraNameStartStartTsEndEndTsRouteHandler,
  )
  .openapi(
    getPreviewYearMonthDayHourCameraNameTzNameRoute,
    getPreviewYearMonthDayHourCameraNameTzNameRouteHandler,
  )
  .openapi(
    getPreviewCameraNameStartStartTsEndEndTsFramesRoute,
    getPreviewCameraNameStartStartTsEndEndTsFramesRouteHandler,
  )
  .openapi(getNotificationsPubkeyRoute, getNotificationsPubkeyRouteHandler)
  .openapi(postNotificationsRegisterRoute, postNotificationsRegisterRouteHandler)
  .openapi(getExportsRoute, getExportsRouteHandler)
  .openapi(getCasesRoute, getCasesRouteHandler)
  .openapi(postCasesRoute, postCasesRouteHandler)
  .openapi(getCasesCaseIdRoute, getCasesCaseIdRouteHandler)
  .openapi(patchCasesCaseIdRoute, patchCasesCaseIdRouteHandler)
  .openapi(deleteCasesCaseIdRoute, deleteCasesCaseIdRouteHandler)
  .openapi(getCasesCaseIdDownloadRoute, getCasesCaseIdDownloadRouteHandler)
  .openapi(getJobsExportRoute, getJobsExportRouteHandler)
  .openapi(getJobsExportExportIdRoute, getJobsExportExportIdRouteHandler)
  .openapi(postExportsBatchRoute, postExportsBatchRouteHandler)
  .openapi(
    postExportCameraNameStartStartTimeEndEndTimeRoute,
    postExportCameraNameStartStartTimeEndEndTimeRouteHandler,
  )
  .openapi(patchExportEventIdRenameRoute, patchExportEventIdRenameRouteHandler)
  .openapi(
    postExportCustomCameraNameStartStartTimeEndEndTimeRoute,
    postExportCustomCameraNameStartStartTimeEndEndTimeRouteHandler,
  )
  .openapi(getExportsExportIdRoute, getExportsExportIdRouteHandler)
  .openapi(postExportsDeleteRoute, postExportsDeleteRouteHandler)
  .openapi(postExportsReassignRoute, postExportsReassignRouteHandler)
  .openapi(getHardwareProbeRoute, getHardwareProbeRouteHandler)
  .openapi(getHardwareHwaccelRoute, getHardwareHwaccelRouteHandler)
  .openapi(getNoticesRoute, getNoticesRouteHandler)
  .openapi(getNoticesStatsRoute, getNoticesStatsRouteHandler)
  .openapi(getNoticesMutedChecksRoute, getNoticesMutedChecksRouteHandler)
  .openapi(deleteNoticesHiddenRoute, deleteNoticesHiddenRouteHandler)
  .openapi(postNoticesAcknowledgeRoute, postNoticesAcknowledgeRouteHandler)
  .openapi(postNoticesMuteRoute, postNoticesMuteRouteHandler)
  .openapi(postNoticesUnhideRoute, postNoticesUnhideRouteHandler)
  .openapi(getEventsRoute, getEventsRouteHandler)
  .openapi(getEventsExploreRoute, getEventsExploreRouteHandler)
  .openapi(getEventIdsRoute, getEventIdsRouteHandler)
  .openapi(getEventsSearchRoute, getEventsSearchRouteHandler)
  .openapi(getEventsSummaryRoute, getEventsSummaryRouteHandler)
  .openapi(getEventsEventIdRoute, getEventsEventIdRouteHandler)
  .openapi(deleteEventsEventIdRoute, deleteEventsEventIdRouteHandler)
  .openapi(postEventsEventIdPlusRoute, postEventsEventIdPlusRouteHandler)
  .openapi(putEventsEventIdFalsePositiveRoute, putEventsEventIdFalsePositiveRouteHandler)
  .openapi(postEventsEventIdSubLabelRoute, postEventsEventIdSubLabelRouteHandler)
  .openapi(
    postEventsEventIdRecognizedLicensePlateRoute,
    postEventsEventIdRecognizedLicensePlateRouteHandler,
  )
  .openapi(postEventsEventIdAttributesRoute, postEventsEventIdAttributesRouteHandler)
  .openapi(postEventsEventIdDescriptionRoute, postEventsEventIdDescriptionRouteHandler)
  .openapi(
    putEventsEventIdDescriptionRegenerateRoute,
    putEventsEventIdDescriptionRegenerateRouteHandler,
  )
  .openapi(postDescriptionGenerateRoute, postDescriptionGenerateRouteHandler)
  .openapi(deleteEventsIndexRoute, deleteEventsIndexRouteHandler)
  .openapi(postEventsCameraNameLabelCreateRoute, postEventsCameraNameLabelCreateRouteHandler)
  .openapi(putEventsEventIdEndRoute, putEventsEventIdEndRouteHandler)
  .openapi(postTriggerEmbeddingRoute, postTriggerEmbeddingRouteHandler)
  .openapi(putTriggerEmbeddingCameraNameNameRoute, putTriggerEmbeddingCameraNameNameRouteHandler)
  .openapi(
    deleteTriggerEmbeddingCameraNameNameRoute,
    deleteTriggerEmbeddingCameraNameNameRouteHandler,
  )
  .openapi(getTriggersStatusCameraNameRoute, getTriggersStatusCameraNameRouteHandler)
  .openapi(getCameraNameRoute, getCameraNameRouteHandler)
  .openapi(getCameraNamePtzInfoRoute, getCameraNamePtzInfoRouteHandler)
  .openapi(getCameraNameLatestExtensionRoute, getCameraNameLatestExtensionRouteHandler)
  .openapi(
    getCameraNameRecordingsFrameTimeSnapshotFormatRoute,
    getCameraNameRecordingsFrameTimeSnapshotFormatRouteHandler,
  )
  .openapi(postCameraNamePlusFrameTimeRoute, postCameraNamePlusFrameTimeRouteHandler)
  .openapi(
    getCameraNameStartStartTsEndEndTsClipMp4Route,
    getCameraNameStartStartTsEndEndTsClipMp4RouteHandler,
  )
  .openapi(
    getVodCameraNameStartStartTsEndEndTsRoute,
    getVodCameraNameStartStartTsEndEndTsRouteHandler,
  )
  .openapi(getVodYearMonthDayHourCameraNameRoute, getVodYearMonthDayHourCameraNameRouteHandler)
  .openapi(
    getVodYearMonthDayHourCameraNameTzNameRoute,
    getVodYearMonthDayHourCameraNameTzNameRouteHandler,
  )
  .openapi(getVodEventEventIdRoute, getVodEventEventIdRouteHandler)
  .openapi(
    getVodClipCameraNameStartStartTsEndEndTsRoute,
    getVodClipCameraNameStartStartTsEndEndTsRouteHandler,
  )
  .openapi(
    getVodCameraNameStreamStartStartTsEndEndTsRoute,
    getVodCameraNameStreamStartStartTsEndEndTsRouteHandler,
  )
  .openapi(getEventsEventIdSnapshotJpgRoute, getEventsEventIdSnapshotJpgRouteHandler)
  .openapi(getEventsEventIdThumbnailExtensionRoute, getEventsEventIdThumbnailExtensionRouteHandler)
  .openapi(getCameraNameGridJpgRoute, getCameraNameGridJpgRouteHandler)
  .openapi(deleteCameraNameRegionGridRoute, deleteCameraNameRegionGridRouteHandler)
  .openapi(getEventsEventIdSnapshotCleanWebpRoute, getEventsEventIdSnapshotCleanWebpRouteHandler)
  .openapi(getEventsEventIdClipMp4Route, getEventsEventIdClipMp4RouteHandler)
  .openapi(getReviewReviewIdClipMp4Route, getReviewReviewIdClipMp4RouteHandler)
  .openapi(getEventsEventIdPreviewGifRoute, getEventsEventIdPreviewGifRouteHandler)
  .openapi(
    getCameraNameStartStartTsEndEndTsPreviewGifRoute,
    getCameraNameStartStartTsEndEndTsPreviewGifRouteHandler,
  )
  .openapi(
    getCameraNameStartStartTsEndEndTsPreviewMp4Route,
    getCameraNameStartStartTsEndEndTsPreviewMp4RouteHandler,
  )
  .openapi(getReviewEventIdPreviewRoute, getReviewEventIdPreviewRouteHandler)
  .openapi(getPreviewFileNameThumbnailWebpRoute, getPreviewFileNameThumbnailWebpRouteHandler)
  .openapi(getPreviewFileNameThumbnailJpgRoute, getPreviewFileNameThumbnailJpgRouteHandler)
  .openapi(getCameraNameLabelThumbnailJpgRoute, getCameraNameLabelThumbnailJpgRouteHandler)
  .openapi(getCameraNameLabelBestJpgRoute, getCameraNameLabelBestJpgRouteHandler)
  .openapi(getCameraNameLabelClipMp4Route, getCameraNameLabelClipMp4RouteHandler)
  .openapi(getCameraNameLabelSnapshotJpgRoute, getCameraNameLabelSnapshotJpgRouteHandler)
  .openapi(postCameraNameSearchMotionRoute, postCameraNameSearchMotionRouteHandler)
  .openapi(getCameraNameSearchMotionJobIdRoute, getCameraNameSearchMotionJobIdRouteHandler)
  .openapi(
    postCameraNameSearchMotionJobIdCancelRoute,
    postCameraNameSearchMotionJobIdCancelRouteHandler,
  )
  .openapi(getRecordingsStorageRoute, getRecordingsStorageRouteHandler)
  .openapi(getRecordingsSummaryRoute, getRecordingsSummaryRouteHandler)
  .openapi(getCameraNameRecordingsSummaryRoute, getCameraNameRecordingsSummaryRouteHandler)
  .openapi(getCameraNameRecordingsCoverageRoute, getCameraNameRecordingsCoverageRouteHandler)
  .openapi(getCameraNameRecordingsRoute, getCameraNameRecordingsRouteHandler)
  .openapi(getRecordingsUnavailableRoute, getRecordingsUnavailableRouteHandler)
  .openapi(deleteRecordingsStartStartEndEndRoute, deleteRecordingsStartStartEndEndRouteHandler)
  .openapi(postDebugReplayStartRoute, postDebugReplayStartRouteHandler)
  .openapi(postDebugReplayStartFromExportRoute, postDebugReplayStartFromExportRouteHandler)
  .openapi(getDebugReplayStatusRoute, getDebugReplayStatusRouteHandler)
  .openapi(postDebugReplayStopRoute, postDebugReplayStopRouteHandler)

export default app
