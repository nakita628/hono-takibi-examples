import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getApiRoute,
  postLoginRoute,
  getLoginRoute,
  getLogoutRoute,
  getApiV1AuthorRoute,
  postApiV1AuthorRoute,
  putApiV1AuthorIdRoute,
  deleteApiV1AuthorIdRoute,
  getApiV1AuthorIdRoute,
  putApiV1AuthorEditorRoute,
  deleteApiV1AuthorEditorRoute,
  getApiV1AuthorLookupRoute,
  getApiV1SystemBackupRoute,
  deleteApiV1SystemBackupIdRoute,
  postApiV1SystemBackupRestoreIdRoute,
  postApiV1SystemBackupRestoreUploadRoute,
  getApiV1BlocklistRoute,
  deleteApiV1BlocklistIdRoute,
  deleteApiV1BlocklistBulkRoute,
  getApiV1BookRoute,
  postApiV1BookRoute,
  getApiV1BookIdOverviewRoute,
  putApiV1BookIdRoute,
  deleteApiV1BookIdRoute,
  getApiV1BookIdRoute,
  putApiV1BookMonitorRoute,
  putApiV1BookEditorRoute,
  deleteApiV1BookEditorRoute,
  getApiV1BookfileRoute,
  putApiV1BookfileIdRoute,
  deleteApiV1BookfileIdRoute,
  getApiV1BookfileIdRoute,
  putApiV1BookfileEditorRoute,
  deleteApiV1BookfileBulkRoute,
  getApiV1BookLookupRoute,
  postApiV1BookshelfRoute,
  getApiV1CalendarRoute,
  getApiV1CalendarIdRoute,
  getFeedV1CalendarReadarrIcsRoute,
  postApiV1CommandRoute,
  getApiV1CommandRoute,
  deleteApiV1CommandIdRoute,
  getApiV1CommandIdRoute,
  getApiV1CustomfilterRoute,
  postApiV1CustomfilterRoute,
  putApiV1CustomfilterIdRoute,
  deleteApiV1CustomfilterIdRoute,
  getApiV1CustomfilterIdRoute,
  postApiV1CustomformatRoute,
  getApiV1CustomformatRoute,
  putApiV1CustomformatIdRoute,
  deleteApiV1CustomformatIdRoute,
  getApiV1CustomformatIdRoute,
  getApiV1CustomformatSchemaRoute,
  getApiV1WantedCutoffRoute,
  getApiV1WantedCutoffIdRoute,
  postApiV1DelayprofileRoute,
  getApiV1DelayprofileRoute,
  deleteApiV1DelayprofileIdRoute,
  putApiV1DelayprofileIdRoute,
  getApiV1DelayprofileIdRoute,
  putApiV1DelayprofileReorderIdRoute,
  getApiV1ConfigDevelopmentRoute,
  putApiV1ConfigDevelopmentIdRoute,
  getApiV1ConfigDevelopmentIdRoute,
  getApiV1DiskspaceRoute,
  getApiV1DownloadclientRoute,
  postApiV1DownloadclientRoute,
  putApiV1DownloadclientIdRoute,
  deleteApiV1DownloadclientIdRoute,
  getApiV1DownloadclientIdRoute,
  putApiV1DownloadclientBulkRoute,
  deleteApiV1DownloadclientBulkRoute,
  getApiV1DownloadclientSchemaRoute,
  postApiV1DownloadclientTestRoute,
  postApiV1DownloadclientTestallRoute,
  postApiV1DownloadclientActionNameRoute,
  getApiV1ConfigDownloadclientRoute,
  putApiV1ConfigDownloadclientIdRoute,
  getApiV1ConfigDownloadclientIdRoute,
  getApiV1EditionRoute,
  getApiV1FilesystemRoute,
  getApiV1FilesystemTypeRoute,
  getApiV1FilesystemMediafilesRoute,
  getApiV1HealthRoute,
  getApiV1HistoryRoute,
  getApiV1HistorySinceRoute,
  getApiV1HistoryAuthorRoute,
  postApiV1HistoryFailedIdRoute,
  getApiV1ConfigHostRoute,
  putApiV1ConfigHostIdRoute,
  getApiV1ConfigHostIdRoute,
  getApiV1ImportlistRoute,
  postApiV1ImportlistRoute,
  putApiV1ImportlistIdRoute,
  deleteApiV1ImportlistIdRoute,
  getApiV1ImportlistIdRoute,
  putApiV1ImportlistBulkRoute,
  deleteApiV1ImportlistBulkRoute,
  getApiV1ImportlistSchemaRoute,
  postApiV1ImportlistTestRoute,
  postApiV1ImportlistTestallRoute,
  postApiV1ImportlistActionNameRoute,
  getApiV1ImportlistexclusionRoute,
  postApiV1ImportlistexclusionRoute,
  putApiV1ImportlistexclusionIdRoute,
  deleteApiV1ImportlistexclusionIdRoute,
  getApiV1ImportlistexclusionIdRoute,
  getApiV1IndexerRoute,
  postApiV1IndexerRoute,
  putApiV1IndexerIdRoute,
  deleteApiV1IndexerIdRoute,
  getApiV1IndexerIdRoute,
  putApiV1IndexerBulkRoute,
  deleteApiV1IndexerBulkRoute,
  getApiV1IndexerSchemaRoute,
  postApiV1IndexerTestRoute,
  postApiV1IndexerTestallRoute,
  postApiV1IndexerActionNameRoute,
  getApiV1ConfigIndexerRoute,
  putApiV1ConfigIndexerIdRoute,
  getApiV1ConfigIndexerIdRoute,
  getApiV1IndexerflagRoute,
  getApiV1LanguageRoute,
  getApiV1LanguageIdRoute,
  getApiV1LocalizationRoute,
  getApiV1LogRoute,
  getApiV1LogFileRoute,
  getApiV1LogFileFilenameRoute,
  postApiV1ManualimportRoute,
  getApiV1ManualimportRoute,
  getApiV1MediacoverAuthorAuthorIdFilenameRoute,
  getApiV1MediacoverBookBookIdFilenameRoute,
  getApiV1ConfigMediamanagementRoute,
  putApiV1ConfigMediamanagementIdRoute,
  getApiV1ConfigMediamanagementIdRoute,
  getApiV1MetadataRoute,
  postApiV1MetadataRoute,
  putApiV1MetadataIdRoute,
  deleteApiV1MetadataIdRoute,
  getApiV1MetadataIdRoute,
  getApiV1MetadataSchemaRoute,
  postApiV1MetadataTestRoute,
  postApiV1MetadataTestallRoute,
  postApiV1MetadataActionNameRoute,
  postApiV1MetadataprofileRoute,
  getApiV1MetadataprofileRoute,
  deleteApiV1MetadataprofileIdRoute,
  putApiV1MetadataprofileIdRoute,
  getApiV1MetadataprofileIdRoute,
  getApiV1MetadataprofileSchemaRoute,
  getApiV1ConfigMetadataproviderRoute,
  putApiV1ConfigMetadataproviderIdRoute,
  getApiV1ConfigMetadataproviderIdRoute,
  getApiV1WantedMissingRoute,
  getApiV1WantedMissingIdRoute,
  getApiV1ConfigNamingRoute,
  putApiV1ConfigNamingIdRoute,
  getApiV1ConfigNamingIdRoute,
  getApiV1ConfigNamingExamplesRoute,
  getApiV1NotificationRoute,
  postApiV1NotificationRoute,
  putApiV1NotificationIdRoute,
  deleteApiV1NotificationIdRoute,
  getApiV1NotificationIdRoute,
  getApiV1NotificationSchemaRoute,
  postApiV1NotificationTestRoute,
  postApiV1NotificationTestallRoute,
  postApiV1NotificationActionNameRoute,
  getApiV1ParseRoute,
  getPingRoute,
  headPingRoute,
  putApiV1QualitydefinitionIdRoute,
  getApiV1QualitydefinitionIdRoute,
  getApiV1QualitydefinitionRoute,
  putApiV1QualitydefinitionUpdateRoute,
  postApiV1QualityprofileRoute,
  getApiV1QualityprofileRoute,
  deleteApiV1QualityprofileIdRoute,
  putApiV1QualityprofileIdRoute,
  getApiV1QualityprofileIdRoute,
  getApiV1QualityprofileSchemaRoute,
  deleteApiV1QueueIdRoute,
  deleteApiV1QueueBulkRoute,
  getApiV1QueueRoute,
  postApiV1QueueGrabIdRoute,
  postApiV1QueueGrabBulkRoute,
  getApiV1QueueDetailsRoute,
  getApiV1QueueStatusRoute,
  postApiV1ReleaseRoute,
  getApiV1ReleaseRoute,
  getApiV1ReleaseprofileRoute,
  postApiV1ReleaseprofileRoute,
  putApiV1ReleaseprofileIdRoute,
  deleteApiV1ReleaseprofileIdRoute,
  getApiV1ReleaseprofileIdRoute,
  postApiV1ReleasePushRoute,
  postApiV1RemotepathmappingRoute,
  getApiV1RemotepathmappingRoute,
  deleteApiV1RemotepathmappingIdRoute,
  putApiV1RemotepathmappingIdRoute,
  getApiV1RemotepathmappingIdRoute,
  getApiV1RenameRoute,
  getApiV1RetagRoute,
  postApiV1RootfolderRoute,
  getApiV1RootfolderRoute,
  putApiV1RootfolderIdRoute,
  deleteApiV1RootfolderIdRoute,
  getApiV1RootfolderIdRoute,
  getApiV1SearchRoute,
  getApiV1SeriesRoute,
  getContentPathRoute,
  getRoute,
  getPathRoute,
  getApiV1SystemStatusRoute,
  getApiV1SystemRoutesRoute,
  getApiV1SystemRoutesDuplicateRoute,
  postApiV1SystemShutdownRoute,
  postApiV1SystemRestartRoute,
  getApiV1TagRoute,
  postApiV1TagRoute,
  putApiV1TagIdRoute,
  deleteApiV1TagIdRoute,
  getApiV1TagIdRoute,
  getApiV1TagDetailRoute,
  getApiV1TagDetailIdRoute,
  getApiV1SystemTaskRoute,
  getApiV1SystemTaskIdRoute,
  putApiV1ConfigUiIdRoute,
  getApiV1ConfigUiIdRoute,
  getApiV1ConfigUiRoute,
  getApiV1UpdateRoute,
  getApiV1LogFileUpdateRoute,
  getApiV1LogFileUpdateFilenameRoute,
} from './routes'
import {
  getApiRouteHandler,
  postLoginRouteHandler,
  getLoginRouteHandler,
  getLogoutRouteHandler,
  getApiV1AuthorRouteHandler,
  postApiV1AuthorRouteHandler,
  putApiV1AuthorIdRouteHandler,
  deleteApiV1AuthorIdRouteHandler,
  getApiV1AuthorIdRouteHandler,
  putApiV1AuthorEditorRouteHandler,
  deleteApiV1AuthorEditorRouteHandler,
  getApiV1AuthorLookupRouteHandler,
  getApiV1SystemBackupRouteHandler,
  deleteApiV1SystemBackupIdRouteHandler,
  postApiV1SystemBackupRestoreIdRouteHandler,
  postApiV1SystemBackupRestoreUploadRouteHandler,
  getApiV1BlocklistRouteHandler,
  deleteApiV1BlocklistIdRouteHandler,
  deleteApiV1BlocklistBulkRouteHandler,
  getApiV1BookRouteHandler,
  postApiV1BookRouteHandler,
  getApiV1BookIdOverviewRouteHandler,
  putApiV1BookIdRouteHandler,
  deleteApiV1BookIdRouteHandler,
  getApiV1BookIdRouteHandler,
  putApiV1BookMonitorRouteHandler,
  putApiV1BookEditorRouteHandler,
  deleteApiV1BookEditorRouteHandler,
  getApiV1BookfileRouteHandler,
  putApiV1BookfileIdRouteHandler,
  deleteApiV1BookfileIdRouteHandler,
  getApiV1BookfileIdRouteHandler,
  putApiV1BookfileEditorRouteHandler,
  deleteApiV1BookfileBulkRouteHandler,
  getApiV1BookLookupRouteHandler,
  postApiV1BookshelfRouteHandler,
  getApiV1CalendarRouteHandler,
  getApiV1CalendarIdRouteHandler,
  getFeedV1CalendarReadarrIcsRouteHandler,
  postApiV1CommandRouteHandler,
  getApiV1CommandRouteHandler,
  deleteApiV1CommandIdRouteHandler,
  getApiV1CommandIdRouteHandler,
  getApiV1CustomfilterRouteHandler,
  postApiV1CustomfilterRouteHandler,
  putApiV1CustomfilterIdRouteHandler,
  deleteApiV1CustomfilterIdRouteHandler,
  getApiV1CustomfilterIdRouteHandler,
  postApiV1CustomformatRouteHandler,
  getApiV1CustomformatRouteHandler,
  putApiV1CustomformatIdRouteHandler,
  deleteApiV1CustomformatIdRouteHandler,
  getApiV1CustomformatIdRouteHandler,
  getApiV1CustomformatSchemaRouteHandler,
  getApiV1WantedCutoffRouteHandler,
  getApiV1WantedCutoffIdRouteHandler,
  postApiV1DelayprofileRouteHandler,
  getApiV1DelayprofileRouteHandler,
  deleteApiV1DelayprofileIdRouteHandler,
  putApiV1DelayprofileIdRouteHandler,
  getApiV1DelayprofileIdRouteHandler,
  putApiV1DelayprofileReorderIdRouteHandler,
  getApiV1ConfigDevelopmentRouteHandler,
  putApiV1ConfigDevelopmentIdRouteHandler,
  getApiV1ConfigDevelopmentIdRouteHandler,
  getApiV1DiskspaceRouteHandler,
  getApiV1DownloadclientRouteHandler,
  postApiV1DownloadclientRouteHandler,
  putApiV1DownloadclientIdRouteHandler,
  deleteApiV1DownloadclientIdRouteHandler,
  getApiV1DownloadclientIdRouteHandler,
  putApiV1DownloadclientBulkRouteHandler,
  deleteApiV1DownloadclientBulkRouteHandler,
  getApiV1DownloadclientSchemaRouteHandler,
  postApiV1DownloadclientTestRouteHandler,
  postApiV1DownloadclientTestallRouteHandler,
  postApiV1DownloadclientActionNameRouteHandler,
  getApiV1ConfigDownloadclientRouteHandler,
  putApiV1ConfigDownloadclientIdRouteHandler,
  getApiV1ConfigDownloadclientIdRouteHandler,
  getApiV1EditionRouteHandler,
  getApiV1FilesystemRouteHandler,
  getApiV1FilesystemTypeRouteHandler,
  getApiV1FilesystemMediafilesRouteHandler,
  getApiV1HealthRouteHandler,
  getApiV1HistoryRouteHandler,
  getApiV1HistorySinceRouteHandler,
  getApiV1HistoryAuthorRouteHandler,
  postApiV1HistoryFailedIdRouteHandler,
  getApiV1ConfigHostRouteHandler,
  putApiV1ConfigHostIdRouteHandler,
  getApiV1ConfigHostIdRouteHandler,
  getApiV1ImportlistRouteHandler,
  postApiV1ImportlistRouteHandler,
  putApiV1ImportlistIdRouteHandler,
  deleteApiV1ImportlistIdRouteHandler,
  getApiV1ImportlistIdRouteHandler,
  putApiV1ImportlistBulkRouteHandler,
  deleteApiV1ImportlistBulkRouteHandler,
  getApiV1ImportlistSchemaRouteHandler,
  postApiV1ImportlistTestRouteHandler,
  postApiV1ImportlistTestallRouteHandler,
  postApiV1ImportlistActionNameRouteHandler,
  getApiV1ImportlistexclusionRouteHandler,
  postApiV1ImportlistexclusionRouteHandler,
  putApiV1ImportlistexclusionIdRouteHandler,
  deleteApiV1ImportlistexclusionIdRouteHandler,
  getApiV1ImportlistexclusionIdRouteHandler,
  getApiV1IndexerRouteHandler,
  postApiV1IndexerRouteHandler,
  putApiV1IndexerIdRouteHandler,
  deleteApiV1IndexerIdRouteHandler,
  getApiV1IndexerIdRouteHandler,
  putApiV1IndexerBulkRouteHandler,
  deleteApiV1IndexerBulkRouteHandler,
  getApiV1IndexerSchemaRouteHandler,
  postApiV1IndexerTestRouteHandler,
  postApiV1IndexerTestallRouteHandler,
  postApiV1IndexerActionNameRouteHandler,
  getApiV1ConfigIndexerRouteHandler,
  putApiV1ConfigIndexerIdRouteHandler,
  getApiV1ConfigIndexerIdRouteHandler,
  getApiV1IndexerflagRouteHandler,
  getApiV1LanguageRouteHandler,
  getApiV1LanguageIdRouteHandler,
  getApiV1LocalizationRouteHandler,
  getApiV1LogRouteHandler,
  getApiV1LogFileRouteHandler,
  getApiV1LogFileFilenameRouteHandler,
  postApiV1ManualimportRouteHandler,
  getApiV1ManualimportRouteHandler,
  getApiV1MediacoverAuthorAuthorIdFilenameRouteHandler,
  getApiV1MediacoverBookBookIdFilenameRouteHandler,
  getApiV1ConfigMediamanagementRouteHandler,
  putApiV1ConfigMediamanagementIdRouteHandler,
  getApiV1ConfigMediamanagementIdRouteHandler,
  getApiV1MetadataRouteHandler,
  postApiV1MetadataRouteHandler,
  putApiV1MetadataIdRouteHandler,
  deleteApiV1MetadataIdRouteHandler,
  getApiV1MetadataIdRouteHandler,
  getApiV1MetadataSchemaRouteHandler,
  postApiV1MetadataTestRouteHandler,
  postApiV1MetadataTestallRouteHandler,
  postApiV1MetadataActionNameRouteHandler,
  postApiV1MetadataprofileRouteHandler,
  getApiV1MetadataprofileRouteHandler,
  deleteApiV1MetadataprofileIdRouteHandler,
  putApiV1MetadataprofileIdRouteHandler,
  getApiV1MetadataprofileIdRouteHandler,
  getApiV1MetadataprofileSchemaRouteHandler,
  getApiV1ConfigMetadataproviderRouteHandler,
  putApiV1ConfigMetadataproviderIdRouteHandler,
  getApiV1ConfigMetadataproviderIdRouteHandler,
  getApiV1WantedMissingRouteHandler,
  getApiV1WantedMissingIdRouteHandler,
  getApiV1ConfigNamingRouteHandler,
  putApiV1ConfigNamingIdRouteHandler,
  getApiV1ConfigNamingIdRouteHandler,
  getApiV1ConfigNamingExamplesRouteHandler,
  getApiV1NotificationRouteHandler,
  postApiV1NotificationRouteHandler,
  putApiV1NotificationIdRouteHandler,
  deleteApiV1NotificationIdRouteHandler,
  getApiV1NotificationIdRouteHandler,
  getApiV1NotificationSchemaRouteHandler,
  postApiV1NotificationTestRouteHandler,
  postApiV1NotificationTestallRouteHandler,
  postApiV1NotificationActionNameRouteHandler,
  getApiV1ParseRouteHandler,
  getPingRouteHandler,
  headPingRouteHandler,
  putApiV1QualitydefinitionIdRouteHandler,
  getApiV1QualitydefinitionIdRouteHandler,
  getApiV1QualitydefinitionRouteHandler,
  putApiV1QualitydefinitionUpdateRouteHandler,
  postApiV1QualityprofileRouteHandler,
  getApiV1QualityprofileRouteHandler,
  deleteApiV1QualityprofileIdRouteHandler,
  putApiV1QualityprofileIdRouteHandler,
  getApiV1QualityprofileIdRouteHandler,
  getApiV1QualityprofileSchemaRouteHandler,
  deleteApiV1QueueIdRouteHandler,
  deleteApiV1QueueBulkRouteHandler,
  getApiV1QueueRouteHandler,
  postApiV1QueueGrabIdRouteHandler,
  postApiV1QueueGrabBulkRouteHandler,
  getApiV1QueueDetailsRouteHandler,
  getApiV1QueueStatusRouteHandler,
  postApiV1ReleaseRouteHandler,
  getApiV1ReleaseRouteHandler,
  getApiV1ReleaseprofileRouteHandler,
  postApiV1ReleaseprofileRouteHandler,
  putApiV1ReleaseprofileIdRouteHandler,
  deleteApiV1ReleaseprofileIdRouteHandler,
  getApiV1ReleaseprofileIdRouteHandler,
  postApiV1ReleasePushRouteHandler,
  postApiV1RemotepathmappingRouteHandler,
  getApiV1RemotepathmappingRouteHandler,
  deleteApiV1RemotepathmappingIdRouteHandler,
  putApiV1RemotepathmappingIdRouteHandler,
  getApiV1RemotepathmappingIdRouteHandler,
  getApiV1RenameRouteHandler,
  getApiV1RetagRouteHandler,
  postApiV1RootfolderRouteHandler,
  getApiV1RootfolderRouteHandler,
  putApiV1RootfolderIdRouteHandler,
  deleteApiV1RootfolderIdRouteHandler,
  getApiV1RootfolderIdRouteHandler,
  getApiV1SearchRouteHandler,
  getApiV1SeriesRouteHandler,
  getContentPathRouteHandler,
  getRouteHandler,
  getPathRouteHandler,
  getApiV1SystemStatusRouteHandler,
  getApiV1SystemRoutesRouteHandler,
  getApiV1SystemRoutesDuplicateRouteHandler,
  postApiV1SystemShutdownRouteHandler,
  postApiV1SystemRestartRouteHandler,
  getApiV1TagRouteHandler,
  postApiV1TagRouteHandler,
  putApiV1TagIdRouteHandler,
  deleteApiV1TagIdRouteHandler,
  getApiV1TagIdRouteHandler,
  getApiV1TagDetailRouteHandler,
  getApiV1TagDetailIdRouteHandler,
  getApiV1SystemTaskRouteHandler,
  getApiV1SystemTaskIdRouteHandler,
  putApiV1ConfigUiIdRouteHandler,
  getApiV1ConfigUiIdRouteHandler,
  getApiV1ConfigUiRouteHandler,
  getApiV1UpdateRouteHandler,
  getApiV1LogFileUpdateRouteHandler,
  getApiV1LogFileUpdateFilenameRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getApiRoute, getApiRouteHandler)
  .openapi(postLoginRoute, postLoginRouteHandler)
  .openapi(getLoginRoute, getLoginRouteHandler)
  .openapi(getLogoutRoute, getLogoutRouteHandler)
  .openapi(getApiV1AuthorRoute, getApiV1AuthorRouteHandler)
  .openapi(postApiV1AuthorRoute, postApiV1AuthorRouteHandler)
  .openapi(putApiV1AuthorIdRoute, putApiV1AuthorIdRouteHandler)
  .openapi(deleteApiV1AuthorIdRoute, deleteApiV1AuthorIdRouteHandler)
  .openapi(getApiV1AuthorIdRoute, getApiV1AuthorIdRouteHandler)
  .openapi(putApiV1AuthorEditorRoute, putApiV1AuthorEditorRouteHandler)
  .openapi(deleteApiV1AuthorEditorRoute, deleteApiV1AuthorEditorRouteHandler)
  .openapi(getApiV1AuthorLookupRoute, getApiV1AuthorLookupRouteHandler)
  .openapi(getApiV1SystemBackupRoute, getApiV1SystemBackupRouteHandler)
  .openapi(deleteApiV1SystemBackupIdRoute, deleteApiV1SystemBackupIdRouteHandler)
  .openapi(postApiV1SystemBackupRestoreIdRoute, postApiV1SystemBackupRestoreIdRouteHandler)
  .openapi(postApiV1SystemBackupRestoreUploadRoute, postApiV1SystemBackupRestoreUploadRouteHandler)
  .openapi(getApiV1BlocklistRoute, getApiV1BlocklistRouteHandler)
  .openapi(deleteApiV1BlocklistIdRoute, deleteApiV1BlocklistIdRouteHandler)
  .openapi(deleteApiV1BlocklistBulkRoute, deleteApiV1BlocklistBulkRouteHandler)
  .openapi(getApiV1BookRoute, getApiV1BookRouteHandler)
  .openapi(postApiV1BookRoute, postApiV1BookRouteHandler)
  .openapi(getApiV1BookIdOverviewRoute, getApiV1BookIdOverviewRouteHandler)
  .openapi(putApiV1BookIdRoute, putApiV1BookIdRouteHandler)
  .openapi(deleteApiV1BookIdRoute, deleteApiV1BookIdRouteHandler)
  .openapi(getApiV1BookIdRoute, getApiV1BookIdRouteHandler)
  .openapi(putApiV1BookMonitorRoute, putApiV1BookMonitorRouteHandler)
  .openapi(putApiV1BookEditorRoute, putApiV1BookEditorRouteHandler)
  .openapi(deleteApiV1BookEditorRoute, deleteApiV1BookEditorRouteHandler)
  .openapi(getApiV1BookfileRoute, getApiV1BookfileRouteHandler)
  .openapi(putApiV1BookfileIdRoute, putApiV1BookfileIdRouteHandler)
  .openapi(deleteApiV1BookfileIdRoute, deleteApiV1BookfileIdRouteHandler)
  .openapi(getApiV1BookfileIdRoute, getApiV1BookfileIdRouteHandler)
  .openapi(putApiV1BookfileEditorRoute, putApiV1BookfileEditorRouteHandler)
  .openapi(deleteApiV1BookfileBulkRoute, deleteApiV1BookfileBulkRouteHandler)
  .openapi(getApiV1BookLookupRoute, getApiV1BookLookupRouteHandler)
  .openapi(postApiV1BookshelfRoute, postApiV1BookshelfRouteHandler)
  .openapi(getApiV1CalendarRoute, getApiV1CalendarRouteHandler)
  .openapi(getApiV1CalendarIdRoute, getApiV1CalendarIdRouteHandler)
  .openapi(getFeedV1CalendarReadarrIcsRoute, getFeedV1CalendarReadarrIcsRouteHandler)
  .openapi(postApiV1CommandRoute, postApiV1CommandRouteHandler)
  .openapi(getApiV1CommandRoute, getApiV1CommandRouteHandler)
  .openapi(deleteApiV1CommandIdRoute, deleteApiV1CommandIdRouteHandler)
  .openapi(getApiV1CommandIdRoute, getApiV1CommandIdRouteHandler)
  .openapi(getApiV1CustomfilterRoute, getApiV1CustomfilterRouteHandler)
  .openapi(postApiV1CustomfilterRoute, postApiV1CustomfilterRouteHandler)
  .openapi(putApiV1CustomfilterIdRoute, putApiV1CustomfilterIdRouteHandler)
  .openapi(deleteApiV1CustomfilterIdRoute, deleteApiV1CustomfilterIdRouteHandler)
  .openapi(getApiV1CustomfilterIdRoute, getApiV1CustomfilterIdRouteHandler)
  .openapi(postApiV1CustomformatRoute, postApiV1CustomformatRouteHandler)
  .openapi(getApiV1CustomformatRoute, getApiV1CustomformatRouteHandler)
  .openapi(putApiV1CustomformatIdRoute, putApiV1CustomformatIdRouteHandler)
  .openapi(deleteApiV1CustomformatIdRoute, deleteApiV1CustomformatIdRouteHandler)
  .openapi(getApiV1CustomformatIdRoute, getApiV1CustomformatIdRouteHandler)
  .openapi(getApiV1CustomformatSchemaRoute, getApiV1CustomformatSchemaRouteHandler)
  .openapi(getApiV1WantedCutoffRoute, getApiV1WantedCutoffRouteHandler)
  .openapi(getApiV1WantedCutoffIdRoute, getApiV1WantedCutoffIdRouteHandler)
  .openapi(postApiV1DelayprofileRoute, postApiV1DelayprofileRouteHandler)
  .openapi(getApiV1DelayprofileRoute, getApiV1DelayprofileRouteHandler)
  .openapi(deleteApiV1DelayprofileIdRoute, deleteApiV1DelayprofileIdRouteHandler)
  .openapi(putApiV1DelayprofileIdRoute, putApiV1DelayprofileIdRouteHandler)
  .openapi(getApiV1DelayprofileIdRoute, getApiV1DelayprofileIdRouteHandler)
  .openapi(putApiV1DelayprofileReorderIdRoute, putApiV1DelayprofileReorderIdRouteHandler)
  .openapi(getApiV1ConfigDevelopmentRoute, getApiV1ConfigDevelopmentRouteHandler)
  .openapi(putApiV1ConfigDevelopmentIdRoute, putApiV1ConfigDevelopmentIdRouteHandler)
  .openapi(getApiV1ConfigDevelopmentIdRoute, getApiV1ConfigDevelopmentIdRouteHandler)
  .openapi(getApiV1DiskspaceRoute, getApiV1DiskspaceRouteHandler)
  .openapi(getApiV1DownloadclientRoute, getApiV1DownloadclientRouteHandler)
  .openapi(postApiV1DownloadclientRoute, postApiV1DownloadclientRouteHandler)
  .openapi(putApiV1DownloadclientIdRoute, putApiV1DownloadclientIdRouteHandler)
  .openapi(deleteApiV1DownloadclientIdRoute, deleteApiV1DownloadclientIdRouteHandler)
  .openapi(getApiV1DownloadclientIdRoute, getApiV1DownloadclientIdRouteHandler)
  .openapi(putApiV1DownloadclientBulkRoute, putApiV1DownloadclientBulkRouteHandler)
  .openapi(deleteApiV1DownloadclientBulkRoute, deleteApiV1DownloadclientBulkRouteHandler)
  .openapi(getApiV1DownloadclientSchemaRoute, getApiV1DownloadclientSchemaRouteHandler)
  .openapi(postApiV1DownloadclientTestRoute, postApiV1DownloadclientTestRouteHandler)
  .openapi(postApiV1DownloadclientTestallRoute, postApiV1DownloadclientTestallRouteHandler)
  .openapi(postApiV1DownloadclientActionNameRoute, postApiV1DownloadclientActionNameRouteHandler)
  .openapi(getApiV1ConfigDownloadclientRoute, getApiV1ConfigDownloadclientRouteHandler)
  .openapi(putApiV1ConfigDownloadclientIdRoute, putApiV1ConfigDownloadclientIdRouteHandler)
  .openapi(getApiV1ConfigDownloadclientIdRoute, getApiV1ConfigDownloadclientIdRouteHandler)
  .openapi(getApiV1EditionRoute, getApiV1EditionRouteHandler)
  .openapi(getApiV1FilesystemRoute, getApiV1FilesystemRouteHandler)
  .openapi(getApiV1FilesystemTypeRoute, getApiV1FilesystemTypeRouteHandler)
  .openapi(getApiV1FilesystemMediafilesRoute, getApiV1FilesystemMediafilesRouteHandler)
  .openapi(getApiV1HealthRoute, getApiV1HealthRouteHandler)
  .openapi(getApiV1HistoryRoute, getApiV1HistoryRouteHandler)
  .openapi(getApiV1HistorySinceRoute, getApiV1HistorySinceRouteHandler)
  .openapi(getApiV1HistoryAuthorRoute, getApiV1HistoryAuthorRouteHandler)
  .openapi(postApiV1HistoryFailedIdRoute, postApiV1HistoryFailedIdRouteHandler)
  .openapi(getApiV1ConfigHostRoute, getApiV1ConfigHostRouteHandler)
  .openapi(putApiV1ConfigHostIdRoute, putApiV1ConfigHostIdRouteHandler)
  .openapi(getApiV1ConfigHostIdRoute, getApiV1ConfigHostIdRouteHandler)
  .openapi(getApiV1ImportlistRoute, getApiV1ImportlistRouteHandler)
  .openapi(postApiV1ImportlistRoute, postApiV1ImportlistRouteHandler)
  .openapi(putApiV1ImportlistIdRoute, putApiV1ImportlistIdRouteHandler)
  .openapi(deleteApiV1ImportlistIdRoute, deleteApiV1ImportlistIdRouteHandler)
  .openapi(getApiV1ImportlistIdRoute, getApiV1ImportlistIdRouteHandler)
  .openapi(putApiV1ImportlistBulkRoute, putApiV1ImportlistBulkRouteHandler)
  .openapi(deleteApiV1ImportlistBulkRoute, deleteApiV1ImportlistBulkRouteHandler)
  .openapi(getApiV1ImportlistSchemaRoute, getApiV1ImportlistSchemaRouteHandler)
  .openapi(postApiV1ImportlistTestRoute, postApiV1ImportlistTestRouteHandler)
  .openapi(postApiV1ImportlistTestallRoute, postApiV1ImportlistTestallRouteHandler)
  .openapi(postApiV1ImportlistActionNameRoute, postApiV1ImportlistActionNameRouteHandler)
  .openapi(getApiV1ImportlistexclusionRoute, getApiV1ImportlistexclusionRouteHandler)
  .openapi(postApiV1ImportlistexclusionRoute, postApiV1ImportlistexclusionRouteHandler)
  .openapi(putApiV1ImportlistexclusionIdRoute, putApiV1ImportlistexclusionIdRouteHandler)
  .openapi(deleteApiV1ImportlistexclusionIdRoute, deleteApiV1ImportlistexclusionIdRouteHandler)
  .openapi(getApiV1ImportlistexclusionIdRoute, getApiV1ImportlistexclusionIdRouteHandler)
  .openapi(getApiV1IndexerRoute, getApiV1IndexerRouteHandler)
  .openapi(postApiV1IndexerRoute, postApiV1IndexerRouteHandler)
  .openapi(putApiV1IndexerIdRoute, putApiV1IndexerIdRouteHandler)
  .openapi(deleteApiV1IndexerIdRoute, deleteApiV1IndexerIdRouteHandler)
  .openapi(getApiV1IndexerIdRoute, getApiV1IndexerIdRouteHandler)
  .openapi(putApiV1IndexerBulkRoute, putApiV1IndexerBulkRouteHandler)
  .openapi(deleteApiV1IndexerBulkRoute, deleteApiV1IndexerBulkRouteHandler)
  .openapi(getApiV1IndexerSchemaRoute, getApiV1IndexerSchemaRouteHandler)
  .openapi(postApiV1IndexerTestRoute, postApiV1IndexerTestRouteHandler)
  .openapi(postApiV1IndexerTestallRoute, postApiV1IndexerTestallRouteHandler)
  .openapi(postApiV1IndexerActionNameRoute, postApiV1IndexerActionNameRouteHandler)
  .openapi(getApiV1ConfigIndexerRoute, getApiV1ConfigIndexerRouteHandler)
  .openapi(putApiV1ConfigIndexerIdRoute, putApiV1ConfigIndexerIdRouteHandler)
  .openapi(getApiV1ConfigIndexerIdRoute, getApiV1ConfigIndexerIdRouteHandler)
  .openapi(getApiV1IndexerflagRoute, getApiV1IndexerflagRouteHandler)
  .openapi(getApiV1LanguageRoute, getApiV1LanguageRouteHandler)
  .openapi(getApiV1LanguageIdRoute, getApiV1LanguageIdRouteHandler)
  .openapi(getApiV1LocalizationRoute, getApiV1LocalizationRouteHandler)
  .openapi(getApiV1LogRoute, getApiV1LogRouteHandler)
  .openapi(getApiV1LogFileRoute, getApiV1LogFileRouteHandler)
  .openapi(getApiV1LogFileFilenameRoute, getApiV1LogFileFilenameRouteHandler)
  .openapi(postApiV1ManualimportRoute, postApiV1ManualimportRouteHandler)
  .openapi(getApiV1ManualimportRoute, getApiV1ManualimportRouteHandler)
  .openapi(
    getApiV1MediacoverAuthorAuthorIdFilenameRoute,
    getApiV1MediacoverAuthorAuthorIdFilenameRouteHandler,
  )
  .openapi(
    getApiV1MediacoverBookBookIdFilenameRoute,
    getApiV1MediacoverBookBookIdFilenameRouteHandler,
  )
  .openapi(getApiV1ConfigMediamanagementRoute, getApiV1ConfigMediamanagementRouteHandler)
  .openapi(putApiV1ConfigMediamanagementIdRoute, putApiV1ConfigMediamanagementIdRouteHandler)
  .openapi(getApiV1ConfigMediamanagementIdRoute, getApiV1ConfigMediamanagementIdRouteHandler)
  .openapi(getApiV1MetadataRoute, getApiV1MetadataRouteHandler)
  .openapi(postApiV1MetadataRoute, postApiV1MetadataRouteHandler)
  .openapi(putApiV1MetadataIdRoute, putApiV1MetadataIdRouteHandler)
  .openapi(deleteApiV1MetadataIdRoute, deleteApiV1MetadataIdRouteHandler)
  .openapi(getApiV1MetadataIdRoute, getApiV1MetadataIdRouteHandler)
  .openapi(getApiV1MetadataSchemaRoute, getApiV1MetadataSchemaRouteHandler)
  .openapi(postApiV1MetadataTestRoute, postApiV1MetadataTestRouteHandler)
  .openapi(postApiV1MetadataTestallRoute, postApiV1MetadataTestallRouteHandler)
  .openapi(postApiV1MetadataActionNameRoute, postApiV1MetadataActionNameRouteHandler)
  .openapi(postApiV1MetadataprofileRoute, postApiV1MetadataprofileRouteHandler)
  .openapi(getApiV1MetadataprofileRoute, getApiV1MetadataprofileRouteHandler)
  .openapi(deleteApiV1MetadataprofileIdRoute, deleteApiV1MetadataprofileIdRouteHandler)
  .openapi(putApiV1MetadataprofileIdRoute, putApiV1MetadataprofileIdRouteHandler)
  .openapi(getApiV1MetadataprofileIdRoute, getApiV1MetadataprofileIdRouteHandler)
  .openapi(getApiV1MetadataprofileSchemaRoute, getApiV1MetadataprofileSchemaRouteHandler)
  .openapi(getApiV1ConfigMetadataproviderRoute, getApiV1ConfigMetadataproviderRouteHandler)
  .openapi(putApiV1ConfigMetadataproviderIdRoute, putApiV1ConfigMetadataproviderIdRouteHandler)
  .openapi(getApiV1ConfigMetadataproviderIdRoute, getApiV1ConfigMetadataproviderIdRouteHandler)
  .openapi(getApiV1WantedMissingRoute, getApiV1WantedMissingRouteHandler)
  .openapi(getApiV1WantedMissingIdRoute, getApiV1WantedMissingIdRouteHandler)
  .openapi(getApiV1ConfigNamingRoute, getApiV1ConfigNamingRouteHandler)
  .openapi(putApiV1ConfigNamingIdRoute, putApiV1ConfigNamingIdRouteHandler)
  .openapi(getApiV1ConfigNamingIdRoute, getApiV1ConfigNamingIdRouteHandler)
  .openapi(getApiV1ConfigNamingExamplesRoute, getApiV1ConfigNamingExamplesRouteHandler)
  .openapi(getApiV1NotificationRoute, getApiV1NotificationRouteHandler)
  .openapi(postApiV1NotificationRoute, postApiV1NotificationRouteHandler)
  .openapi(putApiV1NotificationIdRoute, putApiV1NotificationIdRouteHandler)
  .openapi(deleteApiV1NotificationIdRoute, deleteApiV1NotificationIdRouteHandler)
  .openapi(getApiV1NotificationIdRoute, getApiV1NotificationIdRouteHandler)
  .openapi(getApiV1NotificationSchemaRoute, getApiV1NotificationSchemaRouteHandler)
  .openapi(postApiV1NotificationTestRoute, postApiV1NotificationTestRouteHandler)
  .openapi(postApiV1NotificationTestallRoute, postApiV1NotificationTestallRouteHandler)
  .openapi(postApiV1NotificationActionNameRoute, postApiV1NotificationActionNameRouteHandler)
  .openapi(getApiV1ParseRoute, getApiV1ParseRouteHandler)
  .openapi(getPingRoute, getPingRouteHandler)
  .openapi(headPingRoute, headPingRouteHandler)
  .openapi(putApiV1QualitydefinitionIdRoute, putApiV1QualitydefinitionIdRouteHandler)
  .openapi(getApiV1QualitydefinitionIdRoute, getApiV1QualitydefinitionIdRouteHandler)
  .openapi(getApiV1QualitydefinitionRoute, getApiV1QualitydefinitionRouteHandler)
  .openapi(putApiV1QualitydefinitionUpdateRoute, putApiV1QualitydefinitionUpdateRouteHandler)
  .openapi(postApiV1QualityprofileRoute, postApiV1QualityprofileRouteHandler)
  .openapi(getApiV1QualityprofileRoute, getApiV1QualityprofileRouteHandler)
  .openapi(deleteApiV1QualityprofileIdRoute, deleteApiV1QualityprofileIdRouteHandler)
  .openapi(putApiV1QualityprofileIdRoute, putApiV1QualityprofileIdRouteHandler)
  .openapi(getApiV1QualityprofileIdRoute, getApiV1QualityprofileIdRouteHandler)
  .openapi(getApiV1QualityprofileSchemaRoute, getApiV1QualityprofileSchemaRouteHandler)
  .openapi(deleteApiV1QueueIdRoute, deleteApiV1QueueIdRouteHandler)
  .openapi(deleteApiV1QueueBulkRoute, deleteApiV1QueueBulkRouteHandler)
  .openapi(getApiV1QueueRoute, getApiV1QueueRouteHandler)
  .openapi(postApiV1QueueGrabIdRoute, postApiV1QueueGrabIdRouteHandler)
  .openapi(postApiV1QueueGrabBulkRoute, postApiV1QueueGrabBulkRouteHandler)
  .openapi(getApiV1QueueDetailsRoute, getApiV1QueueDetailsRouteHandler)
  .openapi(getApiV1QueueStatusRoute, getApiV1QueueStatusRouteHandler)
  .openapi(postApiV1ReleaseRoute, postApiV1ReleaseRouteHandler)
  .openapi(getApiV1ReleaseRoute, getApiV1ReleaseRouteHandler)
  .openapi(getApiV1ReleaseprofileRoute, getApiV1ReleaseprofileRouteHandler)
  .openapi(postApiV1ReleaseprofileRoute, postApiV1ReleaseprofileRouteHandler)
  .openapi(putApiV1ReleaseprofileIdRoute, putApiV1ReleaseprofileIdRouteHandler)
  .openapi(deleteApiV1ReleaseprofileIdRoute, deleteApiV1ReleaseprofileIdRouteHandler)
  .openapi(getApiV1ReleaseprofileIdRoute, getApiV1ReleaseprofileIdRouteHandler)
  .openapi(postApiV1ReleasePushRoute, postApiV1ReleasePushRouteHandler)
  .openapi(postApiV1RemotepathmappingRoute, postApiV1RemotepathmappingRouteHandler)
  .openapi(getApiV1RemotepathmappingRoute, getApiV1RemotepathmappingRouteHandler)
  .openapi(deleteApiV1RemotepathmappingIdRoute, deleteApiV1RemotepathmappingIdRouteHandler)
  .openapi(putApiV1RemotepathmappingIdRoute, putApiV1RemotepathmappingIdRouteHandler)
  .openapi(getApiV1RemotepathmappingIdRoute, getApiV1RemotepathmappingIdRouteHandler)
  .openapi(getApiV1RenameRoute, getApiV1RenameRouteHandler)
  .openapi(getApiV1RetagRoute, getApiV1RetagRouteHandler)
  .openapi(postApiV1RootfolderRoute, postApiV1RootfolderRouteHandler)
  .openapi(getApiV1RootfolderRoute, getApiV1RootfolderRouteHandler)
  .openapi(putApiV1RootfolderIdRoute, putApiV1RootfolderIdRouteHandler)
  .openapi(deleteApiV1RootfolderIdRoute, deleteApiV1RootfolderIdRouteHandler)
  .openapi(getApiV1RootfolderIdRoute, getApiV1RootfolderIdRouteHandler)
  .openapi(getApiV1SearchRoute, getApiV1SearchRouteHandler)
  .openapi(getApiV1SeriesRoute, getApiV1SeriesRouteHandler)
  .openapi(getContentPathRoute, getContentPathRouteHandler)
  .openapi(getRoute, getRouteHandler)
  .openapi(getPathRoute, getPathRouteHandler)
  .openapi(getApiV1SystemStatusRoute, getApiV1SystemStatusRouteHandler)
  .openapi(getApiV1SystemRoutesRoute, getApiV1SystemRoutesRouteHandler)
  .openapi(getApiV1SystemRoutesDuplicateRoute, getApiV1SystemRoutesDuplicateRouteHandler)
  .openapi(postApiV1SystemShutdownRoute, postApiV1SystemShutdownRouteHandler)
  .openapi(postApiV1SystemRestartRoute, postApiV1SystemRestartRouteHandler)
  .openapi(getApiV1TagRoute, getApiV1TagRouteHandler)
  .openapi(postApiV1TagRoute, postApiV1TagRouteHandler)
  .openapi(putApiV1TagIdRoute, putApiV1TagIdRouteHandler)
  .openapi(deleteApiV1TagIdRoute, deleteApiV1TagIdRouteHandler)
  .openapi(getApiV1TagIdRoute, getApiV1TagIdRouteHandler)
  .openapi(getApiV1TagDetailRoute, getApiV1TagDetailRouteHandler)
  .openapi(getApiV1TagDetailIdRoute, getApiV1TagDetailIdRouteHandler)
  .openapi(getApiV1SystemTaskRoute, getApiV1SystemTaskRouteHandler)
  .openapi(getApiV1SystemTaskIdRoute, getApiV1SystemTaskIdRouteHandler)
  .openapi(putApiV1ConfigUiIdRoute, putApiV1ConfigUiIdRouteHandler)
  .openapi(getApiV1ConfigUiIdRoute, getApiV1ConfigUiIdRouteHandler)
  .openapi(getApiV1ConfigUiRoute, getApiV1ConfigUiRouteHandler)
  .openapi(getApiV1UpdateRoute, getApiV1UpdateRouteHandler)
  .openapi(getApiV1LogFileUpdateRoute, getApiV1LogFileUpdateRouteHandler)
  .openapi(getApiV1LogFileUpdateFilenameRoute, getApiV1LogFileUpdateFilenameRouteHandler)

export default app
