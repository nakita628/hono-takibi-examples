import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getApiRoute,
  getLoginSsoRoute,
  postLoginRoute,
  getLoginRoute,
  postResetPasswordRequestRoute,
  postResetPasswordRoute,
  getLogoutRoute,
  postLogoutBackchannelRoute,
  postApiV3AutotaggingRoute,
  getApiV3AutotaggingRoute,
  putApiV3AutotaggingIdRoute,
  deleteApiV3AutotaggingIdRoute,
  getApiV3AutotaggingIdRoute,
  getApiV3AutotaggingSchemaRoute,
  getApiV3SystemBackupRoute,
  deleteApiV3SystemBackupIdRoute,
  postApiV3SystemBackupRestoreIdRoute,
  postApiV3SystemBackupRestoreUploadRoute,
  getApiV3BlocklistRoute,
  deleteApiV3BlocklistIdRoute,
  deleteApiV3BlocklistBulkRoute,
  getApiV3CalendarRoute,
  getApiV3CalendarIdRoute,
  getFeedV3CalendarSonarrIcsRoute,
  postApiV3CommandRoute,
  getApiV3CommandRoute,
  deleteApiV3CommandIdRoute,
  getApiV3CommandIdRoute,
  getApiV3CustomfilterRoute,
  postApiV3CustomfilterRoute,
  putApiV3CustomfilterIdRoute,
  deleteApiV3CustomfilterIdRoute,
  getApiV3CustomfilterIdRoute,
  getApiV3CustomformatRoute,
  postApiV3CustomformatRoute,
  putApiV3CustomformatIdRoute,
  deleteApiV3CustomformatIdRoute,
  getApiV3CustomformatIdRoute,
  putApiV3CustomformatBulkRoute,
  deleteApiV3CustomformatBulkRoute,
  getApiV3CustomformatSchemaRoute,
  getApiV3WantedCutoffRoute,
  getApiV3WantedCutoffIdRoute,
  postApiV3DelayprofileRoute,
  getApiV3DelayprofileRoute,
  deleteApiV3DelayprofileIdRoute,
  putApiV3DelayprofileIdRoute,
  getApiV3DelayprofileIdRoute,
  putApiV3DelayprofileReorderIdRoute,
  getApiV3DiskspaceRoute,
  getApiV3DownloadclientRoute,
  postApiV3DownloadclientRoute,
  putApiV3DownloadclientIdRoute,
  deleteApiV3DownloadclientIdRoute,
  getApiV3DownloadclientIdRoute,
  putApiV3DownloadclientBulkRoute,
  deleteApiV3DownloadclientBulkRoute,
  getApiV3DownloadclientSchemaRoute,
  postApiV3DownloadclientTestRoute,
  postApiV3DownloadclientTestallRoute,
  postApiV3DownloadclientActionNameRoute,
  getApiV3ConfigDownloadclientRoute,
  putApiV3ConfigDownloadclientIdRoute,
  getApiV3ConfigDownloadclientIdRoute,
  getApiV3EpisodeRoute,
  putApiV3EpisodeIdRoute,
  getApiV3EpisodeIdRoute,
  putApiV3EpisodeMonitorRoute,
  getApiV3EpisodefileRoute,
  putApiV3EpisodefileIdRoute,
  deleteApiV3EpisodefileIdRoute,
  getApiV3EpisodefileIdRoute,
  putApiV3EpisodefileEditorRoute,
  deleteApiV3EpisodefileBulkRoute,
  putApiV3EpisodefileBulkRoute,
  getApiV3FilesystemRoute,
  getApiV3FilesystemTypeRoute,
  getApiV3FilesystemMediafilesRoute,
  getApiV3HealthRoute,
  getApiV3HistoryRoute,
  getApiV3HistorySinceRoute,
  getApiV3HistorySeriesRoute,
  postApiV3HistoryFailedIdRoute,
  getApiV3ConfigHostRoute,
  putApiV3ConfigHostIdRoute,
  getApiV3ConfigHostIdRoute,
  getApiV3ImportlistRoute,
  postApiV3ImportlistRoute,
  putApiV3ImportlistIdRoute,
  deleteApiV3ImportlistIdRoute,
  getApiV3ImportlistIdRoute,
  putApiV3ImportlistBulkRoute,
  deleteApiV3ImportlistBulkRoute,
  getApiV3ImportlistSchemaRoute,
  postApiV3ImportlistTestRoute,
  postApiV3ImportlistTestallRoute,
  postApiV3ImportlistActionNameRoute,
  getApiV3ConfigImportlistRoute,
  putApiV3ConfigImportlistIdRoute,
  getApiV3ConfigImportlistIdRoute,
  getApiV3ImportlistexclusionRoute,
  postApiV3ImportlistexclusionRoute,
  getApiV3ImportlistexclusionPagedRoute,
  putApiV3ImportlistexclusionIdRoute,
  deleteApiV3ImportlistexclusionIdRoute,
  getApiV3ImportlistexclusionIdRoute,
  deleteApiV3ImportlistexclusionBulkRoute,
  getApiV3IndexerRoute,
  postApiV3IndexerRoute,
  putApiV3IndexerIdRoute,
  deleteApiV3IndexerIdRoute,
  getApiV3IndexerIdRoute,
  putApiV3IndexerBulkRoute,
  deleteApiV3IndexerBulkRoute,
  getApiV3IndexerSchemaRoute,
  postApiV3IndexerTestRoute,
  postApiV3IndexerTestallRoute,
  postApiV3IndexerActionNameRoute,
  getApiV3ConfigIndexerRoute,
  putApiV3ConfigIndexerIdRoute,
  getApiV3ConfigIndexerIdRoute,
  getApiV3IndexerflagRoute,
  getApiV3LanguageRoute,
  getApiV3LanguageIdRoute,
  postApiV3LanguageprofileRoute,
  getApiV3LanguageprofileRoute,
  deleteApiV3LanguageprofileIdRoute,
  putApiV3LanguageprofileIdRoute,
  getApiV3LanguageprofileIdRoute,
  getApiV3LanguageprofileSchemaRoute,
  getApiV3LocalizationRoute,
  getApiV3LocalizationLanguageRoute,
  getApiV3LocalizationIdRoute,
  getApiV3LogRoute,
  getApiV3LogFileRoute,
  getApiV3LogFileFilenameRoute,
  getApiV3ManualimportRoute,
  postApiV3ManualimportRoute,
  getApiV3MediacoverSeriesIdFilenameRoute,
  getApiV3ConfigMediamanagementRoute,
  putApiV3ConfigMediamanagementIdRoute,
  getApiV3ConfigMediamanagementIdRoute,
  getApiV3MetadataRoute,
  postApiV3MetadataRoute,
  putApiV3MetadataIdRoute,
  deleteApiV3MetadataIdRoute,
  getApiV3MetadataIdRoute,
  getApiV3MetadataSchemaRoute,
  postApiV3MetadataTestRoute,
  postApiV3MetadataTestallRoute,
  postApiV3MetadataActionNameRoute,
  getApiV3WantedMissingRoute,
  getApiV3WantedMissingIdRoute,
  getApiV3ConfigNamingRoute,
  putApiV3ConfigNamingIdRoute,
  getApiV3ConfigNamingIdRoute,
  getApiV3ConfigNamingExamplesRoute,
  getApiV3NotificationRoute,
  postApiV3NotificationRoute,
  putApiV3NotificationIdRoute,
  deleteApiV3NotificationIdRoute,
  getApiV3NotificationIdRoute,
  getApiV3NotificationSchemaRoute,
  postApiV3NotificationTestRoute,
  postApiV3NotificationTestallRoute,
  postApiV3NotificationActionNameRoute,
  getApiV3ParseRoute,
  getPingRoute,
  headPingRoute,
  putApiV3QualitydefinitionIdRoute,
  getApiV3QualitydefinitionIdRoute,
  getApiV3QualitydefinitionRoute,
  putApiV3QualitydefinitionUpdateRoute,
  getApiV3QualitydefinitionLimitsRoute,
  postApiV3QualityprofileRoute,
  getApiV3QualityprofileRoute,
  deleteApiV3QualityprofileIdRoute,
  putApiV3QualityprofileIdRoute,
  getApiV3QualityprofileIdRoute,
  getApiV3QualityprofileSchemaRoute,
  deleteApiV3QueueIdRoute,
  deleteApiV3QueueBulkRoute,
  getApiV3QueueRoute,
  postApiV3QueueGrabIdRoute,
  postApiV3QueueGrabBulkRoute,
  getApiV3QueueDetailsRoute,
  getApiV3QueueStatusRoute,
  postApiV3ReleaseRoute,
  getApiV3ReleaseRoute,
  postApiV3ReleaseprofileRoute,
  getApiV3ReleaseprofileRoute,
  deleteApiV3ReleaseprofileIdRoute,
  putApiV3ReleaseprofileIdRoute,
  getApiV3ReleaseprofileIdRoute,
  postApiV3ReleasePushRoute,
  postApiV3RemotepathmappingRoute,
  getApiV3RemotepathmappingRoute,
  deleteApiV3RemotepathmappingIdRoute,
  putApiV3RemotepathmappingIdRoute,
  getApiV3RemotepathmappingIdRoute,
  getApiV3RenameRoute,
  getApiV3RenameBulkRoute,
  postApiV3RootfolderRoute,
  getApiV3RootfolderRoute,
  deleteApiV3RootfolderIdRoute,
  getApiV3RootfolderIdRoute,
  postApiV3SeasonpassRoute,
  getApiV3SeriesRoute,
  postApiV3SeriesRoute,
  getApiV3SeriesIdRoute,
  putApiV3SeriesIdRoute,
  deleteApiV3SeriesIdRoute,
  putApiV3SeriesEditorRoute,
  deleteApiV3SeriesEditorRoute,
  getApiV3SeriesIdFolderRoute,
  postApiV3SeriesImportRoute,
  getApiV3SeriesLookupRoute,
  getLoggedoutRoute,
  getContentPathRoute,
  getRoute,
  getPathRoute,
  getApiV3SystemStatusRoute,
  getApiV3SystemRoutesRoute,
  getApiV3SystemRoutesDuplicateRoute,
  postApiV3SystemShutdownRoute,
  postApiV3SystemRestartRoute,
  getApiV3TagRoute,
  postApiV3TagRoute,
  putApiV3TagIdRoute,
  deleteApiV3TagIdRoute,
  getApiV3TagIdRoute,
  getApiV3TagDetailRoute,
  getApiV3TagDetailIdRoute,
  getApiV3SystemTaskRoute,
  getApiV3SystemTaskIdRoute,
  putApiV3ConfigUiIdRoute,
  getApiV3ConfigUiIdRoute,
  getApiV3ConfigUiRoute,
  getApiV3UpdateRoute,
  getApiV3LogFileUpdateRoute,
  getApiV3LogFileUpdateFilenameRoute,
} from './routes'
import {
  getApiRouteHandler,
  getLoginSsoRouteHandler,
  postLoginRouteHandler,
  getLoginRouteHandler,
  postResetPasswordRequestRouteHandler,
  postResetPasswordRouteHandler,
  getLogoutRouteHandler,
  postLogoutBackchannelRouteHandler,
  postApiV3AutotaggingRouteHandler,
  getApiV3AutotaggingRouteHandler,
  putApiV3AutotaggingIdRouteHandler,
  deleteApiV3AutotaggingIdRouteHandler,
  getApiV3AutotaggingIdRouteHandler,
  getApiV3AutotaggingSchemaRouteHandler,
  getApiV3SystemBackupRouteHandler,
  deleteApiV3SystemBackupIdRouteHandler,
  postApiV3SystemBackupRestoreIdRouteHandler,
  postApiV3SystemBackupRestoreUploadRouteHandler,
  getApiV3BlocklistRouteHandler,
  deleteApiV3BlocklistIdRouteHandler,
  deleteApiV3BlocklistBulkRouteHandler,
  getApiV3CalendarRouteHandler,
  getApiV3CalendarIdRouteHandler,
  getFeedV3CalendarSonarrIcsRouteHandler,
  postApiV3CommandRouteHandler,
  getApiV3CommandRouteHandler,
  deleteApiV3CommandIdRouteHandler,
  getApiV3CommandIdRouteHandler,
  getApiV3CustomfilterRouteHandler,
  postApiV3CustomfilterRouteHandler,
  putApiV3CustomfilterIdRouteHandler,
  deleteApiV3CustomfilterIdRouteHandler,
  getApiV3CustomfilterIdRouteHandler,
  getApiV3CustomformatRouteHandler,
  postApiV3CustomformatRouteHandler,
  putApiV3CustomformatIdRouteHandler,
  deleteApiV3CustomformatIdRouteHandler,
  getApiV3CustomformatIdRouteHandler,
  putApiV3CustomformatBulkRouteHandler,
  deleteApiV3CustomformatBulkRouteHandler,
  getApiV3CustomformatSchemaRouteHandler,
  getApiV3WantedCutoffRouteHandler,
  getApiV3WantedCutoffIdRouteHandler,
  postApiV3DelayprofileRouteHandler,
  getApiV3DelayprofileRouteHandler,
  deleteApiV3DelayprofileIdRouteHandler,
  putApiV3DelayprofileIdRouteHandler,
  getApiV3DelayprofileIdRouteHandler,
  putApiV3DelayprofileReorderIdRouteHandler,
  getApiV3DiskspaceRouteHandler,
  getApiV3DownloadclientRouteHandler,
  postApiV3DownloadclientRouteHandler,
  putApiV3DownloadclientIdRouteHandler,
  deleteApiV3DownloadclientIdRouteHandler,
  getApiV3DownloadclientIdRouteHandler,
  putApiV3DownloadclientBulkRouteHandler,
  deleteApiV3DownloadclientBulkRouteHandler,
  getApiV3DownloadclientSchemaRouteHandler,
  postApiV3DownloadclientTestRouteHandler,
  postApiV3DownloadclientTestallRouteHandler,
  postApiV3DownloadclientActionNameRouteHandler,
  getApiV3ConfigDownloadclientRouteHandler,
  putApiV3ConfigDownloadclientIdRouteHandler,
  getApiV3ConfigDownloadclientIdRouteHandler,
  getApiV3EpisodeRouteHandler,
  putApiV3EpisodeIdRouteHandler,
  getApiV3EpisodeIdRouteHandler,
  putApiV3EpisodeMonitorRouteHandler,
  getApiV3EpisodefileRouteHandler,
  putApiV3EpisodefileIdRouteHandler,
  deleteApiV3EpisodefileIdRouteHandler,
  getApiV3EpisodefileIdRouteHandler,
  putApiV3EpisodefileEditorRouteHandler,
  deleteApiV3EpisodefileBulkRouteHandler,
  putApiV3EpisodefileBulkRouteHandler,
  getApiV3FilesystemRouteHandler,
  getApiV3FilesystemTypeRouteHandler,
  getApiV3FilesystemMediafilesRouteHandler,
  getApiV3HealthRouteHandler,
  getApiV3HistoryRouteHandler,
  getApiV3HistorySinceRouteHandler,
  getApiV3HistorySeriesRouteHandler,
  postApiV3HistoryFailedIdRouteHandler,
  getApiV3ConfigHostRouteHandler,
  putApiV3ConfigHostIdRouteHandler,
  getApiV3ConfigHostIdRouteHandler,
  getApiV3ImportlistRouteHandler,
  postApiV3ImportlistRouteHandler,
  putApiV3ImportlistIdRouteHandler,
  deleteApiV3ImportlistIdRouteHandler,
  getApiV3ImportlistIdRouteHandler,
  putApiV3ImportlistBulkRouteHandler,
  deleteApiV3ImportlistBulkRouteHandler,
  getApiV3ImportlistSchemaRouteHandler,
  postApiV3ImportlistTestRouteHandler,
  postApiV3ImportlistTestallRouteHandler,
  postApiV3ImportlistActionNameRouteHandler,
  getApiV3ConfigImportlistRouteHandler,
  putApiV3ConfigImportlistIdRouteHandler,
  getApiV3ConfigImportlistIdRouteHandler,
  getApiV3ImportlistexclusionRouteHandler,
  postApiV3ImportlistexclusionRouteHandler,
  getApiV3ImportlistexclusionPagedRouteHandler,
  putApiV3ImportlistexclusionIdRouteHandler,
  deleteApiV3ImportlistexclusionIdRouteHandler,
  getApiV3ImportlistexclusionIdRouteHandler,
  deleteApiV3ImportlistexclusionBulkRouteHandler,
  getApiV3IndexerRouteHandler,
  postApiV3IndexerRouteHandler,
  putApiV3IndexerIdRouteHandler,
  deleteApiV3IndexerIdRouteHandler,
  getApiV3IndexerIdRouteHandler,
  putApiV3IndexerBulkRouteHandler,
  deleteApiV3IndexerBulkRouteHandler,
  getApiV3IndexerSchemaRouteHandler,
  postApiV3IndexerTestRouteHandler,
  postApiV3IndexerTestallRouteHandler,
  postApiV3IndexerActionNameRouteHandler,
  getApiV3ConfigIndexerRouteHandler,
  putApiV3ConfigIndexerIdRouteHandler,
  getApiV3ConfigIndexerIdRouteHandler,
  getApiV3IndexerflagRouteHandler,
  getApiV3LanguageRouteHandler,
  getApiV3LanguageIdRouteHandler,
  postApiV3LanguageprofileRouteHandler,
  getApiV3LanguageprofileRouteHandler,
  deleteApiV3LanguageprofileIdRouteHandler,
  putApiV3LanguageprofileIdRouteHandler,
  getApiV3LanguageprofileIdRouteHandler,
  getApiV3LanguageprofileSchemaRouteHandler,
  getApiV3LocalizationRouteHandler,
  getApiV3LocalizationLanguageRouteHandler,
  getApiV3LocalizationIdRouteHandler,
  getApiV3LogRouteHandler,
  getApiV3LogFileRouteHandler,
  getApiV3LogFileFilenameRouteHandler,
  getApiV3ManualimportRouteHandler,
  postApiV3ManualimportRouteHandler,
  getApiV3MediacoverSeriesIdFilenameRouteHandler,
  getApiV3ConfigMediamanagementRouteHandler,
  putApiV3ConfigMediamanagementIdRouteHandler,
  getApiV3ConfigMediamanagementIdRouteHandler,
  getApiV3MetadataRouteHandler,
  postApiV3MetadataRouteHandler,
  putApiV3MetadataIdRouteHandler,
  deleteApiV3MetadataIdRouteHandler,
  getApiV3MetadataIdRouteHandler,
  getApiV3MetadataSchemaRouteHandler,
  postApiV3MetadataTestRouteHandler,
  postApiV3MetadataTestallRouteHandler,
  postApiV3MetadataActionNameRouteHandler,
  getApiV3WantedMissingRouteHandler,
  getApiV3WantedMissingIdRouteHandler,
  getApiV3ConfigNamingRouteHandler,
  putApiV3ConfigNamingIdRouteHandler,
  getApiV3ConfigNamingIdRouteHandler,
  getApiV3ConfigNamingExamplesRouteHandler,
  getApiV3NotificationRouteHandler,
  postApiV3NotificationRouteHandler,
  putApiV3NotificationIdRouteHandler,
  deleteApiV3NotificationIdRouteHandler,
  getApiV3NotificationIdRouteHandler,
  getApiV3NotificationSchemaRouteHandler,
  postApiV3NotificationTestRouteHandler,
  postApiV3NotificationTestallRouteHandler,
  postApiV3NotificationActionNameRouteHandler,
  getApiV3ParseRouteHandler,
  getPingRouteHandler,
  headPingRouteHandler,
  putApiV3QualitydefinitionIdRouteHandler,
  getApiV3QualitydefinitionIdRouteHandler,
  getApiV3QualitydefinitionRouteHandler,
  putApiV3QualitydefinitionUpdateRouteHandler,
  getApiV3QualitydefinitionLimitsRouteHandler,
  postApiV3QualityprofileRouteHandler,
  getApiV3QualityprofileRouteHandler,
  deleteApiV3QualityprofileIdRouteHandler,
  putApiV3QualityprofileIdRouteHandler,
  getApiV3QualityprofileIdRouteHandler,
  getApiV3QualityprofileSchemaRouteHandler,
  deleteApiV3QueueIdRouteHandler,
  deleteApiV3QueueBulkRouteHandler,
  getApiV3QueueRouteHandler,
  postApiV3QueueGrabIdRouteHandler,
  postApiV3QueueGrabBulkRouteHandler,
  getApiV3QueueDetailsRouteHandler,
  getApiV3QueueStatusRouteHandler,
  postApiV3ReleaseRouteHandler,
  getApiV3ReleaseRouteHandler,
  postApiV3ReleaseprofileRouteHandler,
  getApiV3ReleaseprofileRouteHandler,
  deleteApiV3ReleaseprofileIdRouteHandler,
  putApiV3ReleaseprofileIdRouteHandler,
  getApiV3ReleaseprofileIdRouteHandler,
  postApiV3ReleasePushRouteHandler,
  postApiV3RemotepathmappingRouteHandler,
  getApiV3RemotepathmappingRouteHandler,
  deleteApiV3RemotepathmappingIdRouteHandler,
  putApiV3RemotepathmappingIdRouteHandler,
  getApiV3RemotepathmappingIdRouteHandler,
  getApiV3RenameRouteHandler,
  getApiV3RenameBulkRouteHandler,
  postApiV3RootfolderRouteHandler,
  getApiV3RootfolderRouteHandler,
  deleteApiV3RootfolderIdRouteHandler,
  getApiV3RootfolderIdRouteHandler,
  postApiV3SeasonpassRouteHandler,
  getApiV3SeriesRouteHandler,
  postApiV3SeriesRouteHandler,
  getApiV3SeriesIdRouteHandler,
  putApiV3SeriesIdRouteHandler,
  deleteApiV3SeriesIdRouteHandler,
  putApiV3SeriesEditorRouteHandler,
  deleteApiV3SeriesEditorRouteHandler,
  getApiV3SeriesIdFolderRouteHandler,
  postApiV3SeriesImportRouteHandler,
  getApiV3SeriesLookupRouteHandler,
  getLoggedoutRouteHandler,
  getContentPathRouteHandler,
  getRouteHandler,
  getPathRouteHandler,
  getApiV3SystemStatusRouteHandler,
  getApiV3SystemRoutesRouteHandler,
  getApiV3SystemRoutesDuplicateRouteHandler,
  postApiV3SystemShutdownRouteHandler,
  postApiV3SystemRestartRouteHandler,
  getApiV3TagRouteHandler,
  postApiV3TagRouteHandler,
  putApiV3TagIdRouteHandler,
  deleteApiV3TagIdRouteHandler,
  getApiV3TagIdRouteHandler,
  getApiV3TagDetailRouteHandler,
  getApiV3TagDetailIdRouteHandler,
  getApiV3SystemTaskRouteHandler,
  getApiV3SystemTaskIdRouteHandler,
  putApiV3ConfigUiIdRouteHandler,
  getApiV3ConfigUiIdRouteHandler,
  getApiV3ConfigUiRouteHandler,
  getApiV3UpdateRouteHandler,
  getApiV3LogFileUpdateRouteHandler,
  getApiV3LogFileUpdateFilenameRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getApiRoute, getApiRouteHandler)
  .openapi(getLoginSsoRoute, getLoginSsoRouteHandler)
  .openapi(postLoginRoute, postLoginRouteHandler)
  .openapi(getLoginRoute, getLoginRouteHandler)
  .openapi(postResetPasswordRequestRoute, postResetPasswordRequestRouteHandler)
  .openapi(postResetPasswordRoute, postResetPasswordRouteHandler)
  .openapi(getLogoutRoute, getLogoutRouteHandler)
  .openapi(postLogoutBackchannelRoute, postLogoutBackchannelRouteHandler)
  .openapi(postApiV3AutotaggingRoute, postApiV3AutotaggingRouteHandler)
  .openapi(getApiV3AutotaggingRoute, getApiV3AutotaggingRouteHandler)
  .openapi(putApiV3AutotaggingIdRoute, putApiV3AutotaggingIdRouteHandler)
  .openapi(deleteApiV3AutotaggingIdRoute, deleteApiV3AutotaggingIdRouteHandler)
  .openapi(getApiV3AutotaggingIdRoute, getApiV3AutotaggingIdRouteHandler)
  .openapi(getApiV3AutotaggingSchemaRoute, getApiV3AutotaggingSchemaRouteHandler)
  .openapi(getApiV3SystemBackupRoute, getApiV3SystemBackupRouteHandler)
  .openapi(deleteApiV3SystemBackupIdRoute, deleteApiV3SystemBackupIdRouteHandler)
  .openapi(postApiV3SystemBackupRestoreIdRoute, postApiV3SystemBackupRestoreIdRouteHandler)
  .openapi(postApiV3SystemBackupRestoreUploadRoute, postApiV3SystemBackupRestoreUploadRouteHandler)
  .openapi(getApiV3BlocklistRoute, getApiV3BlocklistRouteHandler)
  .openapi(deleteApiV3BlocklistIdRoute, deleteApiV3BlocklistIdRouteHandler)
  .openapi(deleteApiV3BlocklistBulkRoute, deleteApiV3BlocklistBulkRouteHandler)
  .openapi(getApiV3CalendarRoute, getApiV3CalendarRouteHandler)
  .openapi(getApiV3CalendarIdRoute, getApiV3CalendarIdRouteHandler)
  .openapi(getFeedV3CalendarSonarrIcsRoute, getFeedV3CalendarSonarrIcsRouteHandler)
  .openapi(postApiV3CommandRoute, postApiV3CommandRouteHandler)
  .openapi(getApiV3CommandRoute, getApiV3CommandRouteHandler)
  .openapi(deleteApiV3CommandIdRoute, deleteApiV3CommandIdRouteHandler)
  .openapi(getApiV3CommandIdRoute, getApiV3CommandIdRouteHandler)
  .openapi(getApiV3CustomfilterRoute, getApiV3CustomfilterRouteHandler)
  .openapi(postApiV3CustomfilterRoute, postApiV3CustomfilterRouteHandler)
  .openapi(putApiV3CustomfilterIdRoute, putApiV3CustomfilterIdRouteHandler)
  .openapi(deleteApiV3CustomfilterIdRoute, deleteApiV3CustomfilterIdRouteHandler)
  .openapi(getApiV3CustomfilterIdRoute, getApiV3CustomfilterIdRouteHandler)
  .openapi(getApiV3CustomformatRoute, getApiV3CustomformatRouteHandler)
  .openapi(postApiV3CustomformatRoute, postApiV3CustomformatRouteHandler)
  .openapi(putApiV3CustomformatIdRoute, putApiV3CustomformatIdRouteHandler)
  .openapi(deleteApiV3CustomformatIdRoute, deleteApiV3CustomformatIdRouteHandler)
  .openapi(getApiV3CustomformatIdRoute, getApiV3CustomformatIdRouteHandler)
  .openapi(putApiV3CustomformatBulkRoute, putApiV3CustomformatBulkRouteHandler)
  .openapi(deleteApiV3CustomformatBulkRoute, deleteApiV3CustomformatBulkRouteHandler)
  .openapi(getApiV3CustomformatSchemaRoute, getApiV3CustomformatSchemaRouteHandler)
  .openapi(getApiV3WantedCutoffRoute, getApiV3WantedCutoffRouteHandler)
  .openapi(getApiV3WantedCutoffIdRoute, getApiV3WantedCutoffIdRouteHandler)
  .openapi(postApiV3DelayprofileRoute, postApiV3DelayprofileRouteHandler)
  .openapi(getApiV3DelayprofileRoute, getApiV3DelayprofileRouteHandler)
  .openapi(deleteApiV3DelayprofileIdRoute, deleteApiV3DelayprofileIdRouteHandler)
  .openapi(putApiV3DelayprofileIdRoute, putApiV3DelayprofileIdRouteHandler)
  .openapi(getApiV3DelayprofileIdRoute, getApiV3DelayprofileIdRouteHandler)
  .openapi(putApiV3DelayprofileReorderIdRoute, putApiV3DelayprofileReorderIdRouteHandler)
  .openapi(getApiV3DiskspaceRoute, getApiV3DiskspaceRouteHandler)
  .openapi(getApiV3DownloadclientRoute, getApiV3DownloadclientRouteHandler)
  .openapi(postApiV3DownloadclientRoute, postApiV3DownloadclientRouteHandler)
  .openapi(putApiV3DownloadclientIdRoute, putApiV3DownloadclientIdRouteHandler)
  .openapi(deleteApiV3DownloadclientIdRoute, deleteApiV3DownloadclientIdRouteHandler)
  .openapi(getApiV3DownloadclientIdRoute, getApiV3DownloadclientIdRouteHandler)
  .openapi(putApiV3DownloadclientBulkRoute, putApiV3DownloadclientBulkRouteHandler)
  .openapi(deleteApiV3DownloadclientBulkRoute, deleteApiV3DownloadclientBulkRouteHandler)
  .openapi(getApiV3DownloadclientSchemaRoute, getApiV3DownloadclientSchemaRouteHandler)
  .openapi(postApiV3DownloadclientTestRoute, postApiV3DownloadclientTestRouteHandler)
  .openapi(postApiV3DownloadclientTestallRoute, postApiV3DownloadclientTestallRouteHandler)
  .openapi(postApiV3DownloadclientActionNameRoute, postApiV3DownloadclientActionNameRouteHandler)
  .openapi(getApiV3ConfigDownloadclientRoute, getApiV3ConfigDownloadclientRouteHandler)
  .openapi(putApiV3ConfigDownloadclientIdRoute, putApiV3ConfigDownloadclientIdRouteHandler)
  .openapi(getApiV3ConfigDownloadclientIdRoute, getApiV3ConfigDownloadclientIdRouteHandler)
  .openapi(getApiV3EpisodeRoute, getApiV3EpisodeRouteHandler)
  .openapi(putApiV3EpisodeIdRoute, putApiV3EpisodeIdRouteHandler)
  .openapi(getApiV3EpisodeIdRoute, getApiV3EpisodeIdRouteHandler)
  .openapi(putApiV3EpisodeMonitorRoute, putApiV3EpisodeMonitorRouteHandler)
  .openapi(getApiV3EpisodefileRoute, getApiV3EpisodefileRouteHandler)
  .openapi(putApiV3EpisodefileIdRoute, putApiV3EpisodefileIdRouteHandler)
  .openapi(deleteApiV3EpisodefileIdRoute, deleteApiV3EpisodefileIdRouteHandler)
  .openapi(getApiV3EpisodefileIdRoute, getApiV3EpisodefileIdRouteHandler)
  .openapi(putApiV3EpisodefileEditorRoute, putApiV3EpisodefileEditorRouteHandler)
  .openapi(deleteApiV3EpisodefileBulkRoute, deleteApiV3EpisodefileBulkRouteHandler)
  .openapi(putApiV3EpisodefileBulkRoute, putApiV3EpisodefileBulkRouteHandler)
  .openapi(getApiV3FilesystemRoute, getApiV3FilesystemRouteHandler)
  .openapi(getApiV3FilesystemTypeRoute, getApiV3FilesystemTypeRouteHandler)
  .openapi(getApiV3FilesystemMediafilesRoute, getApiV3FilesystemMediafilesRouteHandler)
  .openapi(getApiV3HealthRoute, getApiV3HealthRouteHandler)
  .openapi(getApiV3HistoryRoute, getApiV3HistoryRouteHandler)
  .openapi(getApiV3HistorySinceRoute, getApiV3HistorySinceRouteHandler)
  .openapi(getApiV3HistorySeriesRoute, getApiV3HistorySeriesRouteHandler)
  .openapi(postApiV3HistoryFailedIdRoute, postApiV3HistoryFailedIdRouteHandler)
  .openapi(getApiV3ConfigHostRoute, getApiV3ConfigHostRouteHandler)
  .openapi(putApiV3ConfigHostIdRoute, putApiV3ConfigHostIdRouteHandler)
  .openapi(getApiV3ConfigHostIdRoute, getApiV3ConfigHostIdRouteHandler)
  .openapi(getApiV3ImportlistRoute, getApiV3ImportlistRouteHandler)
  .openapi(postApiV3ImportlistRoute, postApiV3ImportlistRouteHandler)
  .openapi(putApiV3ImportlistIdRoute, putApiV3ImportlistIdRouteHandler)
  .openapi(deleteApiV3ImportlistIdRoute, deleteApiV3ImportlistIdRouteHandler)
  .openapi(getApiV3ImportlistIdRoute, getApiV3ImportlistIdRouteHandler)
  .openapi(putApiV3ImportlistBulkRoute, putApiV3ImportlistBulkRouteHandler)
  .openapi(deleteApiV3ImportlistBulkRoute, deleteApiV3ImportlistBulkRouteHandler)
  .openapi(getApiV3ImportlistSchemaRoute, getApiV3ImportlistSchemaRouteHandler)
  .openapi(postApiV3ImportlistTestRoute, postApiV3ImportlistTestRouteHandler)
  .openapi(postApiV3ImportlistTestallRoute, postApiV3ImportlistTestallRouteHandler)
  .openapi(postApiV3ImportlistActionNameRoute, postApiV3ImportlistActionNameRouteHandler)
  .openapi(getApiV3ConfigImportlistRoute, getApiV3ConfigImportlistRouteHandler)
  .openapi(putApiV3ConfigImportlistIdRoute, putApiV3ConfigImportlistIdRouteHandler)
  .openapi(getApiV3ConfigImportlistIdRoute, getApiV3ConfigImportlistIdRouteHandler)
  .openapi(getApiV3ImportlistexclusionRoute, getApiV3ImportlistexclusionRouteHandler)
  .openapi(postApiV3ImportlistexclusionRoute, postApiV3ImportlistexclusionRouteHandler)
  .openapi(getApiV3ImportlistexclusionPagedRoute, getApiV3ImportlistexclusionPagedRouteHandler)
  .openapi(putApiV3ImportlistexclusionIdRoute, putApiV3ImportlistexclusionIdRouteHandler)
  .openapi(deleteApiV3ImportlistexclusionIdRoute, deleteApiV3ImportlistexclusionIdRouteHandler)
  .openapi(getApiV3ImportlistexclusionIdRoute, getApiV3ImportlistexclusionIdRouteHandler)
  .openapi(deleteApiV3ImportlistexclusionBulkRoute, deleteApiV3ImportlistexclusionBulkRouteHandler)
  .openapi(getApiV3IndexerRoute, getApiV3IndexerRouteHandler)
  .openapi(postApiV3IndexerRoute, postApiV3IndexerRouteHandler)
  .openapi(putApiV3IndexerIdRoute, putApiV3IndexerIdRouteHandler)
  .openapi(deleteApiV3IndexerIdRoute, deleteApiV3IndexerIdRouteHandler)
  .openapi(getApiV3IndexerIdRoute, getApiV3IndexerIdRouteHandler)
  .openapi(putApiV3IndexerBulkRoute, putApiV3IndexerBulkRouteHandler)
  .openapi(deleteApiV3IndexerBulkRoute, deleteApiV3IndexerBulkRouteHandler)
  .openapi(getApiV3IndexerSchemaRoute, getApiV3IndexerSchemaRouteHandler)
  .openapi(postApiV3IndexerTestRoute, postApiV3IndexerTestRouteHandler)
  .openapi(postApiV3IndexerTestallRoute, postApiV3IndexerTestallRouteHandler)
  .openapi(postApiV3IndexerActionNameRoute, postApiV3IndexerActionNameRouteHandler)
  .openapi(getApiV3ConfigIndexerRoute, getApiV3ConfigIndexerRouteHandler)
  .openapi(putApiV3ConfigIndexerIdRoute, putApiV3ConfigIndexerIdRouteHandler)
  .openapi(getApiV3ConfigIndexerIdRoute, getApiV3ConfigIndexerIdRouteHandler)
  .openapi(getApiV3IndexerflagRoute, getApiV3IndexerflagRouteHandler)
  .openapi(getApiV3LanguageRoute, getApiV3LanguageRouteHandler)
  .openapi(getApiV3LanguageIdRoute, getApiV3LanguageIdRouteHandler)
  .openapi(postApiV3LanguageprofileRoute, postApiV3LanguageprofileRouteHandler)
  .openapi(getApiV3LanguageprofileRoute, getApiV3LanguageprofileRouteHandler)
  .openapi(deleteApiV3LanguageprofileIdRoute, deleteApiV3LanguageprofileIdRouteHandler)
  .openapi(putApiV3LanguageprofileIdRoute, putApiV3LanguageprofileIdRouteHandler)
  .openapi(getApiV3LanguageprofileIdRoute, getApiV3LanguageprofileIdRouteHandler)
  .openapi(getApiV3LanguageprofileSchemaRoute, getApiV3LanguageprofileSchemaRouteHandler)
  .openapi(getApiV3LocalizationRoute, getApiV3LocalizationRouteHandler)
  .openapi(getApiV3LocalizationLanguageRoute, getApiV3LocalizationLanguageRouteHandler)
  .openapi(getApiV3LocalizationIdRoute, getApiV3LocalizationIdRouteHandler)
  .openapi(getApiV3LogRoute, getApiV3LogRouteHandler)
  .openapi(getApiV3LogFileRoute, getApiV3LogFileRouteHandler)
  .openapi(getApiV3LogFileFilenameRoute, getApiV3LogFileFilenameRouteHandler)
  .openapi(getApiV3ManualimportRoute, getApiV3ManualimportRouteHandler)
  .openapi(postApiV3ManualimportRoute, postApiV3ManualimportRouteHandler)
  .openapi(getApiV3MediacoverSeriesIdFilenameRoute, getApiV3MediacoverSeriesIdFilenameRouteHandler)
  .openapi(getApiV3ConfigMediamanagementRoute, getApiV3ConfigMediamanagementRouteHandler)
  .openapi(putApiV3ConfigMediamanagementIdRoute, putApiV3ConfigMediamanagementIdRouteHandler)
  .openapi(getApiV3ConfigMediamanagementIdRoute, getApiV3ConfigMediamanagementIdRouteHandler)
  .openapi(getApiV3MetadataRoute, getApiV3MetadataRouteHandler)
  .openapi(postApiV3MetadataRoute, postApiV3MetadataRouteHandler)
  .openapi(putApiV3MetadataIdRoute, putApiV3MetadataIdRouteHandler)
  .openapi(deleteApiV3MetadataIdRoute, deleteApiV3MetadataIdRouteHandler)
  .openapi(getApiV3MetadataIdRoute, getApiV3MetadataIdRouteHandler)
  .openapi(getApiV3MetadataSchemaRoute, getApiV3MetadataSchemaRouteHandler)
  .openapi(postApiV3MetadataTestRoute, postApiV3MetadataTestRouteHandler)
  .openapi(postApiV3MetadataTestallRoute, postApiV3MetadataTestallRouteHandler)
  .openapi(postApiV3MetadataActionNameRoute, postApiV3MetadataActionNameRouteHandler)
  .openapi(getApiV3WantedMissingRoute, getApiV3WantedMissingRouteHandler)
  .openapi(getApiV3WantedMissingIdRoute, getApiV3WantedMissingIdRouteHandler)
  .openapi(getApiV3ConfigNamingRoute, getApiV3ConfigNamingRouteHandler)
  .openapi(putApiV3ConfigNamingIdRoute, putApiV3ConfigNamingIdRouteHandler)
  .openapi(getApiV3ConfigNamingIdRoute, getApiV3ConfigNamingIdRouteHandler)
  .openapi(getApiV3ConfigNamingExamplesRoute, getApiV3ConfigNamingExamplesRouteHandler)
  .openapi(getApiV3NotificationRoute, getApiV3NotificationRouteHandler)
  .openapi(postApiV3NotificationRoute, postApiV3NotificationRouteHandler)
  .openapi(putApiV3NotificationIdRoute, putApiV3NotificationIdRouteHandler)
  .openapi(deleteApiV3NotificationIdRoute, deleteApiV3NotificationIdRouteHandler)
  .openapi(getApiV3NotificationIdRoute, getApiV3NotificationIdRouteHandler)
  .openapi(getApiV3NotificationSchemaRoute, getApiV3NotificationSchemaRouteHandler)
  .openapi(postApiV3NotificationTestRoute, postApiV3NotificationTestRouteHandler)
  .openapi(postApiV3NotificationTestallRoute, postApiV3NotificationTestallRouteHandler)
  .openapi(postApiV3NotificationActionNameRoute, postApiV3NotificationActionNameRouteHandler)
  .openapi(getApiV3ParseRoute, getApiV3ParseRouteHandler)
  .openapi(getPingRoute, getPingRouteHandler)
  .openapi(headPingRoute, headPingRouteHandler)
  .openapi(putApiV3QualitydefinitionIdRoute, putApiV3QualitydefinitionIdRouteHandler)
  .openapi(getApiV3QualitydefinitionIdRoute, getApiV3QualitydefinitionIdRouteHandler)
  .openapi(getApiV3QualitydefinitionRoute, getApiV3QualitydefinitionRouteHandler)
  .openapi(putApiV3QualitydefinitionUpdateRoute, putApiV3QualitydefinitionUpdateRouteHandler)
  .openapi(getApiV3QualitydefinitionLimitsRoute, getApiV3QualitydefinitionLimitsRouteHandler)
  .openapi(postApiV3QualityprofileRoute, postApiV3QualityprofileRouteHandler)
  .openapi(getApiV3QualityprofileRoute, getApiV3QualityprofileRouteHandler)
  .openapi(deleteApiV3QualityprofileIdRoute, deleteApiV3QualityprofileIdRouteHandler)
  .openapi(putApiV3QualityprofileIdRoute, putApiV3QualityprofileIdRouteHandler)
  .openapi(getApiV3QualityprofileIdRoute, getApiV3QualityprofileIdRouteHandler)
  .openapi(getApiV3QualityprofileSchemaRoute, getApiV3QualityprofileSchemaRouteHandler)
  .openapi(deleteApiV3QueueIdRoute, deleteApiV3QueueIdRouteHandler)
  .openapi(deleteApiV3QueueBulkRoute, deleteApiV3QueueBulkRouteHandler)
  .openapi(getApiV3QueueRoute, getApiV3QueueRouteHandler)
  .openapi(postApiV3QueueGrabIdRoute, postApiV3QueueGrabIdRouteHandler)
  .openapi(postApiV3QueueGrabBulkRoute, postApiV3QueueGrabBulkRouteHandler)
  .openapi(getApiV3QueueDetailsRoute, getApiV3QueueDetailsRouteHandler)
  .openapi(getApiV3QueueStatusRoute, getApiV3QueueStatusRouteHandler)
  .openapi(postApiV3ReleaseRoute, postApiV3ReleaseRouteHandler)
  .openapi(getApiV3ReleaseRoute, getApiV3ReleaseRouteHandler)
  .openapi(postApiV3ReleaseprofileRoute, postApiV3ReleaseprofileRouteHandler)
  .openapi(getApiV3ReleaseprofileRoute, getApiV3ReleaseprofileRouteHandler)
  .openapi(deleteApiV3ReleaseprofileIdRoute, deleteApiV3ReleaseprofileIdRouteHandler)
  .openapi(putApiV3ReleaseprofileIdRoute, putApiV3ReleaseprofileIdRouteHandler)
  .openapi(getApiV3ReleaseprofileIdRoute, getApiV3ReleaseprofileIdRouteHandler)
  .openapi(postApiV3ReleasePushRoute, postApiV3ReleasePushRouteHandler)
  .openapi(postApiV3RemotepathmappingRoute, postApiV3RemotepathmappingRouteHandler)
  .openapi(getApiV3RemotepathmappingRoute, getApiV3RemotepathmappingRouteHandler)
  .openapi(deleteApiV3RemotepathmappingIdRoute, deleteApiV3RemotepathmappingIdRouteHandler)
  .openapi(putApiV3RemotepathmappingIdRoute, putApiV3RemotepathmappingIdRouteHandler)
  .openapi(getApiV3RemotepathmappingIdRoute, getApiV3RemotepathmappingIdRouteHandler)
  .openapi(getApiV3RenameRoute, getApiV3RenameRouteHandler)
  .openapi(getApiV3RenameBulkRoute, getApiV3RenameBulkRouteHandler)
  .openapi(postApiV3RootfolderRoute, postApiV3RootfolderRouteHandler)
  .openapi(getApiV3RootfolderRoute, getApiV3RootfolderRouteHandler)
  .openapi(deleteApiV3RootfolderIdRoute, deleteApiV3RootfolderIdRouteHandler)
  .openapi(getApiV3RootfolderIdRoute, getApiV3RootfolderIdRouteHandler)
  .openapi(postApiV3SeasonpassRoute, postApiV3SeasonpassRouteHandler)
  .openapi(getApiV3SeriesRoute, getApiV3SeriesRouteHandler)
  .openapi(postApiV3SeriesRoute, postApiV3SeriesRouteHandler)
  .openapi(getApiV3SeriesIdRoute, getApiV3SeriesIdRouteHandler)
  .openapi(putApiV3SeriesIdRoute, putApiV3SeriesIdRouteHandler)
  .openapi(deleteApiV3SeriesIdRoute, deleteApiV3SeriesIdRouteHandler)
  .openapi(putApiV3SeriesEditorRoute, putApiV3SeriesEditorRouteHandler)
  .openapi(deleteApiV3SeriesEditorRoute, deleteApiV3SeriesEditorRouteHandler)
  .openapi(getApiV3SeriesIdFolderRoute, getApiV3SeriesIdFolderRouteHandler)
  .openapi(postApiV3SeriesImportRoute, postApiV3SeriesImportRouteHandler)
  .openapi(getApiV3SeriesLookupRoute, getApiV3SeriesLookupRouteHandler)
  .openapi(getLoggedoutRoute, getLoggedoutRouteHandler)
  .openapi(getContentPathRoute, getContentPathRouteHandler)
  .openapi(getRoute, getRouteHandler)
  .openapi(getPathRoute, getPathRouteHandler)
  .openapi(getApiV3SystemStatusRoute, getApiV3SystemStatusRouteHandler)
  .openapi(getApiV3SystemRoutesRoute, getApiV3SystemRoutesRouteHandler)
  .openapi(getApiV3SystemRoutesDuplicateRoute, getApiV3SystemRoutesDuplicateRouteHandler)
  .openapi(postApiV3SystemShutdownRoute, postApiV3SystemShutdownRouteHandler)
  .openapi(postApiV3SystemRestartRoute, postApiV3SystemRestartRouteHandler)
  .openapi(getApiV3TagRoute, getApiV3TagRouteHandler)
  .openapi(postApiV3TagRoute, postApiV3TagRouteHandler)
  .openapi(putApiV3TagIdRoute, putApiV3TagIdRouteHandler)
  .openapi(deleteApiV3TagIdRoute, deleteApiV3TagIdRouteHandler)
  .openapi(getApiV3TagIdRoute, getApiV3TagIdRouteHandler)
  .openapi(getApiV3TagDetailRoute, getApiV3TagDetailRouteHandler)
  .openapi(getApiV3TagDetailIdRoute, getApiV3TagDetailIdRouteHandler)
  .openapi(getApiV3SystemTaskRoute, getApiV3SystemTaskRouteHandler)
  .openapi(getApiV3SystemTaskIdRoute, getApiV3SystemTaskIdRouteHandler)
  .openapi(putApiV3ConfigUiIdRoute, putApiV3ConfigUiIdRouteHandler)
  .openapi(getApiV3ConfigUiIdRoute, getApiV3ConfigUiIdRouteHandler)
  .openapi(getApiV3ConfigUiRoute, getApiV3ConfigUiRouteHandler)
  .openapi(getApiV3UpdateRoute, getApiV3UpdateRouteHandler)
  .openapi(getApiV3LogFileUpdateRoute, getApiV3LogFileUpdateRouteHandler)
  .openapi(getApiV3LogFileUpdateFilenameRoute, getApiV3LogFileUpdateFilenameRouteHandler)

export default app
