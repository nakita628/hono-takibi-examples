import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getWikiRestApiAuditRoute,
  postWikiRestApiAuditRoute,
  getWikiRestApiAuditExportRoute,
  getWikiRestApiAuditRetentionRoute,
  putWikiRestApiAuditRetentionRoute,
  getWikiRestApiAuditSinceRoute,
  postWikiRestApiContentArchiveRoute,
  putWikiRestApiContentBlueprintInstanceDraftIdRoute,
  postWikiRestApiContentBlueprintInstanceDraftIdRoute,
  getWikiRestApiContentSearchRoute,
  deleteWikiRestApiContentIdPageTreeRoute,
  putWikiRestApiContentPageIdMovePositionTargetIdRoute,
  putWikiRestApiContentIdChildAttachmentRoute,
  postWikiRestApiContentIdChildAttachmentRoute,
  putWikiRestApiContentIdChildAttachmentAttachmentIdRoute,
  postWikiRestApiContentIdChildAttachmentAttachmentIdDataRoute,
  getWikiRestApiContentIdChildAttachmentAttachmentIdDownloadRoute,
  getWikiRestApiContentIdDescendantRoute,
  getWikiRestApiContentIdDescendantTypeRoute,
  getWikiRestApiContentIdHistoryVersionMacroIdMacroIdRoute,
  getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertToRoute,
  getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertAsyncToRoute,
  postWikiRestApiContentIdLabelRoute,
  deleteWikiRestApiContentIdLabelRoute,
  deleteWikiRestApiContentIdLabelLabelRoute,
  getWikiRestApiContentIdNotificationChildCreatedRoute,
  getWikiRestApiContentIdNotificationCreatedRoute,
  postWikiRestApiContentIdPagehierarchyCopyRoute,
  postWikiRestApiContentIdCopyRoute,
  postWikiRestApiContentIdPermissionCheckRoute,
  getWikiRestApiContentIdRestrictionRoute,
  putWikiRestApiContentIdRestrictionRoute,
  postWikiRestApiContentIdRestrictionRoute,
  deleteWikiRestApiContentIdRestrictionRoute,
  getWikiRestApiContentIdRestrictionByOperationRoute,
  getWikiRestApiContentIdRestrictionByOperationOperationKeyRoute,
  getWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdRoute,
  putWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdRoute,
  deleteWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdRoute,
  getWikiRestApiContentIdRestrictionByOperationOperationKeyUserRoute,
  putWikiRestApiContentIdRestrictionByOperationOperationKeyUserRoute,
  deleteWikiRestApiContentIdRestrictionByOperationOperationKeyUserRoute,
  getWikiRestApiContentIdStateRoute,
  putWikiRestApiContentIdStateRoute,
  deleteWikiRestApiContentIdStateRoute,
  getWikiRestApiContentIdStateAvailableRoute,
  postWikiRestApiContentIdVersionRoute,
  deleteWikiRestApiContentIdVersionVersionNumberRoute,
  getWikiRestApiContentStatesRoute,
  postWikiRestApiContentbodyConvertAsyncToRoute,
  getWikiRestApiContentbodyConvertAsyncIdRoute,
  postWikiRestApiContentbodyConvertAsyncBulkTasksRoute,
  getWikiRestApiContentbodyConvertAsyncBulkTasksRoute,
  getWikiRestApiLabelRoute,
  getWikiRestApiGroupRoute,
  postWikiRestApiGroupRoute,
  getWikiRestApiGroupByIdRoute,
  deleteWikiRestApiGroupByIdRoute,
  getWikiRestApiGroupPickerRoute,
  getWikiRestApiGroupGroupIdMembersByGroupIdRoute,
  postWikiRestApiGroupUserByGroupIdRoute,
  deleteWikiRestApiGroupUserByGroupIdRoute,
  getWikiRestApiLongtaskRoute,
  getWikiRestApiLongtaskIdRoute,
  getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeRoute,
  getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyRoute,
  putWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyRoute,
  deleteWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyRoute,
  getWikiRestApiRelationRelationNameToTargetTypeTargetKeyFromSourceTypeRoute,
  getWikiRestApiSearchRoute,
  getWikiRestApiSearchUserRoute,
  getWikiRestApiSettingsLookandfeelRoute,
  putWikiRestApiSettingsLookandfeelRoute,
  postWikiRestApiSettingsLookandfeelCustomRoute,
  deleteWikiRestApiSettingsLookandfeelCustomRoute,
  getWikiRestApiSettingsSystemInfoRoute,
  getWikiRestApiSettingsThemeRoute,
  getWikiRestApiSettingsThemeSelectedRoute,
  getWikiRestApiSettingsThemeThemeKeyRoute,
  postWikiRestApiSpaceRoute,
  postWikiRestApiSpacePrivateRoute,
  putWikiRestApiSpaceSpaceKeyRoute,
  deleteWikiRestApiSpaceSpaceKeyRoute,
  postWikiRestApiSpaceSpaceKeyPermissionRoute,
  postWikiRestApiSpaceSpaceKeyPermissionCustomContentRoute,
  deleteWikiRestApiSpaceSpaceKeyPermissionIdRoute,
  getWikiRestApiSpaceSpaceKeySettingsRoute,
  putWikiRestApiSpaceSpaceKeySettingsRoute,
  getWikiRestApiSpaceSpaceKeyStateRoute,
  getWikiRestApiSpaceSpaceKeyStateSettingsRoute,
  getWikiRestApiSpaceSpaceKeyStateContentRoute,
  getWikiRestApiSpaceSpaceKeyThemeRoute,
  putWikiRestApiSpaceSpaceKeyThemeRoute,
  deleteWikiRestApiSpaceSpaceKeyThemeRoute,
  getWikiRestApiSpaceSpaceKeyWatchRoute,
  getWikiRestApiSpaceSpaceKeyLabelRoute,
  postWikiRestApiSpaceSpaceKeyLabelRoute,
  deleteWikiRestApiSpaceSpaceKeyLabelRoute,
  putWikiRestApiTemplateRoute,
  postWikiRestApiTemplateRoute,
  getWikiRestApiTemplateBlueprintRoute,
  getWikiRestApiTemplatePageRoute,
  getWikiRestApiTemplateContentTemplateIdRoute,
  deleteWikiRestApiTemplateContentTemplateIdRoute,
  getWikiRestApiUserRoute,
  getWikiRestApiUserAnonymousRoute,
  getWikiRestApiUserCurrentRoute,
  getWikiRestApiUserMemberofRoute,
  getWikiRestApiUserBulkRoute,
  getWikiRestApiUserWatchContentContentIdRoute,
  postWikiRestApiUserWatchContentContentIdRoute,
  deleteWikiRestApiUserWatchContentContentIdRoute,
  getWikiRestApiUserWatchLabelLabelNameRoute,
  postWikiRestApiUserWatchLabelLabelNameRoute,
  deleteWikiRestApiUserWatchLabelLabelNameRoute,
  getWikiRestApiUserWatchSpaceSpaceKeyRoute,
  postWikiRestApiUserWatchSpaceSpaceKeyRoute,
  deleteWikiRestApiUserWatchSpaceSpaceKeyRoute,
  getWikiRestApiUserEmailRoute,
  getWikiRestApiUserEmailBulkRoute,
  getWikiRestAtlassianConnect1AppModuleDynamicRoute,
  postWikiRestAtlassianConnect1AppModuleDynamicRoute,
  deleteWikiRestAtlassianConnect1AppModuleDynamicRoute,
  getWikiRestApiAnalyticsContentContentIdViewsRoute,
  getWikiRestApiAnalyticsContentContentIdViewersRoute,
  getWikiRestApiUserUserIdPropertyRoute,
  getWikiRestApiUserUserIdPropertyKeyRoute,
  putWikiRestApiUserUserIdPropertyKeyRoute,
  postWikiRestApiUserUserIdPropertyKeyRoute,
  deleteWikiRestApiUserUserIdPropertyKeyRoute,
} from './routes'
import {
  getWikiRestApiAuditRouteHandler,
  postWikiRestApiAuditRouteHandler,
  getWikiRestApiAuditExportRouteHandler,
  getWikiRestApiAuditRetentionRouteHandler,
  putWikiRestApiAuditRetentionRouteHandler,
  getWikiRestApiAuditSinceRouteHandler,
  postWikiRestApiContentArchiveRouteHandler,
  putWikiRestApiContentBlueprintInstanceDraftIdRouteHandler,
  postWikiRestApiContentBlueprintInstanceDraftIdRouteHandler,
  getWikiRestApiContentSearchRouteHandler,
  deleteWikiRestApiContentIdPageTreeRouteHandler,
  putWikiRestApiContentPageIdMovePositionTargetIdRouteHandler,
  putWikiRestApiContentIdChildAttachmentRouteHandler,
  postWikiRestApiContentIdChildAttachmentRouteHandler,
  putWikiRestApiContentIdChildAttachmentAttachmentIdRouteHandler,
  postWikiRestApiContentIdChildAttachmentAttachmentIdDataRouteHandler,
  getWikiRestApiContentIdChildAttachmentAttachmentIdDownloadRouteHandler,
  getWikiRestApiContentIdDescendantRouteHandler,
  getWikiRestApiContentIdDescendantTypeRouteHandler,
  getWikiRestApiContentIdHistoryVersionMacroIdMacroIdRouteHandler,
  getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertToRouteHandler,
  getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertAsyncToRouteHandler,
  postWikiRestApiContentIdLabelRouteHandler,
  deleteWikiRestApiContentIdLabelRouteHandler,
  deleteWikiRestApiContentIdLabelLabelRouteHandler,
  getWikiRestApiContentIdNotificationChildCreatedRouteHandler,
  getWikiRestApiContentIdNotificationCreatedRouteHandler,
  postWikiRestApiContentIdPagehierarchyCopyRouteHandler,
  postWikiRestApiContentIdCopyRouteHandler,
  postWikiRestApiContentIdPermissionCheckRouteHandler,
  getWikiRestApiContentIdRestrictionRouteHandler,
  putWikiRestApiContentIdRestrictionRouteHandler,
  postWikiRestApiContentIdRestrictionRouteHandler,
  deleteWikiRestApiContentIdRestrictionRouteHandler,
  getWikiRestApiContentIdRestrictionByOperationRouteHandler,
  getWikiRestApiContentIdRestrictionByOperationOperationKeyRouteHandler,
  getWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdRouteHandler,
  putWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdRouteHandler,
  deleteWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdRouteHandler,
  getWikiRestApiContentIdRestrictionByOperationOperationKeyUserRouteHandler,
  putWikiRestApiContentIdRestrictionByOperationOperationKeyUserRouteHandler,
  deleteWikiRestApiContentIdRestrictionByOperationOperationKeyUserRouteHandler,
  getWikiRestApiContentIdStateRouteHandler,
  putWikiRestApiContentIdStateRouteHandler,
  deleteWikiRestApiContentIdStateRouteHandler,
  getWikiRestApiContentIdStateAvailableRouteHandler,
  postWikiRestApiContentIdVersionRouteHandler,
  deleteWikiRestApiContentIdVersionVersionNumberRouteHandler,
  getWikiRestApiContentStatesRouteHandler,
  postWikiRestApiContentbodyConvertAsyncToRouteHandler,
  getWikiRestApiContentbodyConvertAsyncIdRouteHandler,
  postWikiRestApiContentbodyConvertAsyncBulkTasksRouteHandler,
  getWikiRestApiContentbodyConvertAsyncBulkTasksRouteHandler,
  getWikiRestApiLabelRouteHandler,
  getWikiRestApiGroupRouteHandler,
  postWikiRestApiGroupRouteHandler,
  getWikiRestApiGroupByIdRouteHandler,
  deleteWikiRestApiGroupByIdRouteHandler,
  getWikiRestApiGroupPickerRouteHandler,
  getWikiRestApiGroupGroupIdMembersByGroupIdRouteHandler,
  postWikiRestApiGroupUserByGroupIdRouteHandler,
  deleteWikiRestApiGroupUserByGroupIdRouteHandler,
  getWikiRestApiLongtaskRouteHandler,
  getWikiRestApiLongtaskIdRouteHandler,
  getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeRouteHandler,
  getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyRouteHandler,
  putWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyRouteHandler,
  deleteWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyRouteHandler,
  getWikiRestApiRelationRelationNameToTargetTypeTargetKeyFromSourceTypeRouteHandler,
  getWikiRestApiSearchRouteHandler,
  getWikiRestApiSearchUserRouteHandler,
  getWikiRestApiSettingsLookandfeelRouteHandler,
  putWikiRestApiSettingsLookandfeelRouteHandler,
  postWikiRestApiSettingsLookandfeelCustomRouteHandler,
  deleteWikiRestApiSettingsLookandfeelCustomRouteHandler,
  getWikiRestApiSettingsSystemInfoRouteHandler,
  getWikiRestApiSettingsThemeRouteHandler,
  getWikiRestApiSettingsThemeSelectedRouteHandler,
  getWikiRestApiSettingsThemeThemeKeyRouteHandler,
  postWikiRestApiSpaceRouteHandler,
  postWikiRestApiSpacePrivateRouteHandler,
  putWikiRestApiSpaceSpaceKeyRouteHandler,
  deleteWikiRestApiSpaceSpaceKeyRouteHandler,
  postWikiRestApiSpaceSpaceKeyPermissionRouteHandler,
  postWikiRestApiSpaceSpaceKeyPermissionCustomContentRouteHandler,
  deleteWikiRestApiSpaceSpaceKeyPermissionIdRouteHandler,
  getWikiRestApiSpaceSpaceKeySettingsRouteHandler,
  putWikiRestApiSpaceSpaceKeySettingsRouteHandler,
  getWikiRestApiSpaceSpaceKeyStateRouteHandler,
  getWikiRestApiSpaceSpaceKeyStateSettingsRouteHandler,
  getWikiRestApiSpaceSpaceKeyStateContentRouteHandler,
  getWikiRestApiSpaceSpaceKeyThemeRouteHandler,
  putWikiRestApiSpaceSpaceKeyThemeRouteHandler,
  deleteWikiRestApiSpaceSpaceKeyThemeRouteHandler,
  getWikiRestApiSpaceSpaceKeyWatchRouteHandler,
  getWikiRestApiSpaceSpaceKeyLabelRouteHandler,
  postWikiRestApiSpaceSpaceKeyLabelRouteHandler,
  deleteWikiRestApiSpaceSpaceKeyLabelRouteHandler,
  putWikiRestApiTemplateRouteHandler,
  postWikiRestApiTemplateRouteHandler,
  getWikiRestApiTemplateBlueprintRouteHandler,
  getWikiRestApiTemplatePageRouteHandler,
  getWikiRestApiTemplateContentTemplateIdRouteHandler,
  deleteWikiRestApiTemplateContentTemplateIdRouteHandler,
  getWikiRestApiUserRouteHandler,
  getWikiRestApiUserAnonymousRouteHandler,
  getWikiRestApiUserCurrentRouteHandler,
  getWikiRestApiUserMemberofRouteHandler,
  getWikiRestApiUserBulkRouteHandler,
  getWikiRestApiUserWatchContentContentIdRouteHandler,
  postWikiRestApiUserWatchContentContentIdRouteHandler,
  deleteWikiRestApiUserWatchContentContentIdRouteHandler,
  getWikiRestApiUserWatchLabelLabelNameRouteHandler,
  postWikiRestApiUserWatchLabelLabelNameRouteHandler,
  deleteWikiRestApiUserWatchLabelLabelNameRouteHandler,
  getWikiRestApiUserWatchSpaceSpaceKeyRouteHandler,
  postWikiRestApiUserWatchSpaceSpaceKeyRouteHandler,
  deleteWikiRestApiUserWatchSpaceSpaceKeyRouteHandler,
  getWikiRestApiUserEmailRouteHandler,
  getWikiRestApiUserEmailBulkRouteHandler,
  getWikiRestAtlassianConnect1AppModuleDynamicRouteHandler,
  postWikiRestAtlassianConnect1AppModuleDynamicRouteHandler,
  deleteWikiRestAtlassianConnect1AppModuleDynamicRouteHandler,
  getWikiRestApiAnalyticsContentContentIdViewsRouteHandler,
  getWikiRestApiAnalyticsContentContentIdViewersRouteHandler,
  getWikiRestApiUserUserIdPropertyRouteHandler,
  getWikiRestApiUserUserIdPropertyKeyRouteHandler,
  putWikiRestApiUserUserIdPropertyKeyRouteHandler,
  postWikiRestApiUserUserIdPropertyKeyRouteHandler,
  deleteWikiRestApiUserUserIdPropertyKeyRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getWikiRestApiAuditRoute, getWikiRestApiAuditRouteHandler)
  .openapi(postWikiRestApiAuditRoute, postWikiRestApiAuditRouteHandler)
  .openapi(getWikiRestApiAuditExportRoute, getWikiRestApiAuditExportRouteHandler)
  .openapi(getWikiRestApiAuditRetentionRoute, getWikiRestApiAuditRetentionRouteHandler)
  .openapi(putWikiRestApiAuditRetentionRoute, putWikiRestApiAuditRetentionRouteHandler)
  .openapi(getWikiRestApiAuditSinceRoute, getWikiRestApiAuditSinceRouteHandler)
  .openapi(postWikiRestApiContentArchiveRoute, postWikiRestApiContentArchiveRouteHandler)
  .openapi(
    putWikiRestApiContentBlueprintInstanceDraftIdRoute,
    putWikiRestApiContentBlueprintInstanceDraftIdRouteHandler,
  )
  .openapi(
    postWikiRestApiContentBlueprintInstanceDraftIdRoute,
    postWikiRestApiContentBlueprintInstanceDraftIdRouteHandler,
  )
  .openapi(getWikiRestApiContentSearchRoute, getWikiRestApiContentSearchRouteHandler)
  .openapi(deleteWikiRestApiContentIdPageTreeRoute, deleteWikiRestApiContentIdPageTreeRouteHandler)
  .openapi(
    putWikiRestApiContentPageIdMovePositionTargetIdRoute,
    putWikiRestApiContentPageIdMovePositionTargetIdRouteHandler,
  )
  .openapi(
    putWikiRestApiContentIdChildAttachmentRoute,
    putWikiRestApiContentIdChildAttachmentRouteHandler,
  )
  .openapi(
    postWikiRestApiContentIdChildAttachmentRoute,
    postWikiRestApiContentIdChildAttachmentRouteHandler,
  )
  .openapi(
    putWikiRestApiContentIdChildAttachmentAttachmentIdRoute,
    putWikiRestApiContentIdChildAttachmentAttachmentIdRouteHandler,
  )
  .openapi(
    postWikiRestApiContentIdChildAttachmentAttachmentIdDataRoute,
    postWikiRestApiContentIdChildAttachmentAttachmentIdDataRouteHandler,
  )
  .openapi(
    getWikiRestApiContentIdChildAttachmentAttachmentIdDownloadRoute,
    getWikiRestApiContentIdChildAttachmentAttachmentIdDownloadRouteHandler,
  )
  .openapi(getWikiRestApiContentIdDescendantRoute, getWikiRestApiContentIdDescendantRouteHandler)
  .openapi(
    getWikiRestApiContentIdDescendantTypeRoute,
    getWikiRestApiContentIdDescendantTypeRouteHandler,
  )
  .openapi(
    getWikiRestApiContentIdHistoryVersionMacroIdMacroIdRoute,
    getWikiRestApiContentIdHistoryVersionMacroIdMacroIdRouteHandler,
  )
  .openapi(
    getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertToRoute,
    getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertToRouteHandler,
  )
  .openapi(
    getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertAsyncToRoute,
    getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertAsyncToRouteHandler,
  )
  .openapi(postWikiRestApiContentIdLabelRoute, postWikiRestApiContentIdLabelRouteHandler)
  .openapi(deleteWikiRestApiContentIdLabelRoute, deleteWikiRestApiContentIdLabelRouteHandler)
  .openapi(
    deleteWikiRestApiContentIdLabelLabelRoute,
    deleteWikiRestApiContentIdLabelLabelRouteHandler,
  )
  .openapi(
    getWikiRestApiContentIdNotificationChildCreatedRoute,
    getWikiRestApiContentIdNotificationChildCreatedRouteHandler,
  )
  .openapi(
    getWikiRestApiContentIdNotificationCreatedRoute,
    getWikiRestApiContentIdNotificationCreatedRouteHandler,
  )
  .openapi(
    postWikiRestApiContentIdPagehierarchyCopyRoute,
    postWikiRestApiContentIdPagehierarchyCopyRouteHandler,
  )
  .openapi(postWikiRestApiContentIdCopyRoute, postWikiRestApiContentIdCopyRouteHandler)
  .openapi(
    postWikiRestApiContentIdPermissionCheckRoute,
    postWikiRestApiContentIdPermissionCheckRouteHandler,
  )
  .openapi(getWikiRestApiContentIdRestrictionRoute, getWikiRestApiContentIdRestrictionRouteHandler)
  .openapi(putWikiRestApiContentIdRestrictionRoute, putWikiRestApiContentIdRestrictionRouteHandler)
  .openapi(
    postWikiRestApiContentIdRestrictionRoute,
    postWikiRestApiContentIdRestrictionRouteHandler,
  )
  .openapi(
    deleteWikiRestApiContentIdRestrictionRoute,
    deleteWikiRestApiContentIdRestrictionRouteHandler,
  )
  .openapi(
    getWikiRestApiContentIdRestrictionByOperationRoute,
    getWikiRestApiContentIdRestrictionByOperationRouteHandler,
  )
  .openapi(
    getWikiRestApiContentIdRestrictionByOperationOperationKeyRoute,
    getWikiRestApiContentIdRestrictionByOperationOperationKeyRouteHandler,
  )
  .openapi(
    getWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdRoute,
    getWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdRouteHandler,
  )
  .openapi(
    putWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdRoute,
    putWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdRouteHandler,
  )
  .openapi(
    deleteWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdRoute,
    deleteWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdRouteHandler,
  )
  .openapi(
    getWikiRestApiContentIdRestrictionByOperationOperationKeyUserRoute,
    getWikiRestApiContentIdRestrictionByOperationOperationKeyUserRouteHandler,
  )
  .openapi(
    putWikiRestApiContentIdRestrictionByOperationOperationKeyUserRoute,
    putWikiRestApiContentIdRestrictionByOperationOperationKeyUserRouteHandler,
  )
  .openapi(
    deleteWikiRestApiContentIdRestrictionByOperationOperationKeyUserRoute,
    deleteWikiRestApiContentIdRestrictionByOperationOperationKeyUserRouteHandler,
  )
  .openapi(getWikiRestApiContentIdStateRoute, getWikiRestApiContentIdStateRouteHandler)
  .openapi(putWikiRestApiContentIdStateRoute, putWikiRestApiContentIdStateRouteHandler)
  .openapi(deleteWikiRestApiContentIdStateRoute, deleteWikiRestApiContentIdStateRouteHandler)
  .openapi(
    getWikiRestApiContentIdStateAvailableRoute,
    getWikiRestApiContentIdStateAvailableRouteHandler,
  )
  .openapi(postWikiRestApiContentIdVersionRoute, postWikiRestApiContentIdVersionRouteHandler)
  .openapi(
    deleteWikiRestApiContentIdVersionVersionNumberRoute,
    deleteWikiRestApiContentIdVersionVersionNumberRouteHandler,
  )
  .openapi(getWikiRestApiContentStatesRoute, getWikiRestApiContentStatesRouteHandler)
  .openapi(
    postWikiRestApiContentbodyConvertAsyncToRoute,
    postWikiRestApiContentbodyConvertAsyncToRouteHandler,
  )
  .openapi(
    getWikiRestApiContentbodyConvertAsyncIdRoute,
    getWikiRestApiContentbodyConvertAsyncIdRouteHandler,
  )
  .openapi(
    postWikiRestApiContentbodyConvertAsyncBulkTasksRoute,
    postWikiRestApiContentbodyConvertAsyncBulkTasksRouteHandler,
  )
  .openapi(
    getWikiRestApiContentbodyConvertAsyncBulkTasksRoute,
    getWikiRestApiContentbodyConvertAsyncBulkTasksRouteHandler,
  )
  .openapi(getWikiRestApiLabelRoute, getWikiRestApiLabelRouteHandler)
  .openapi(getWikiRestApiGroupRoute, getWikiRestApiGroupRouteHandler)
  .openapi(postWikiRestApiGroupRoute, postWikiRestApiGroupRouteHandler)
  .openapi(getWikiRestApiGroupByIdRoute, getWikiRestApiGroupByIdRouteHandler)
  .openapi(deleteWikiRestApiGroupByIdRoute, deleteWikiRestApiGroupByIdRouteHandler)
  .openapi(getWikiRestApiGroupPickerRoute, getWikiRestApiGroupPickerRouteHandler)
  .openapi(
    getWikiRestApiGroupGroupIdMembersByGroupIdRoute,
    getWikiRestApiGroupGroupIdMembersByGroupIdRouteHandler,
  )
  .openapi(postWikiRestApiGroupUserByGroupIdRoute, postWikiRestApiGroupUserByGroupIdRouteHandler)
  .openapi(
    deleteWikiRestApiGroupUserByGroupIdRoute,
    deleteWikiRestApiGroupUserByGroupIdRouteHandler,
  )
  .openapi(getWikiRestApiLongtaskRoute, getWikiRestApiLongtaskRouteHandler)
  .openapi(getWikiRestApiLongtaskIdRoute, getWikiRestApiLongtaskIdRouteHandler)
  .openapi(
    getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeRoute,
    getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeRouteHandler,
  )
  .openapi(
    getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyRoute,
    getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyRouteHandler,
  )
  .openapi(
    putWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyRoute,
    putWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyRouteHandler,
  )
  .openapi(
    deleteWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyRoute,
    deleteWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyRouteHandler,
  )
  .openapi(
    getWikiRestApiRelationRelationNameToTargetTypeTargetKeyFromSourceTypeRoute,
    getWikiRestApiRelationRelationNameToTargetTypeTargetKeyFromSourceTypeRouteHandler,
  )
  .openapi(getWikiRestApiSearchRoute, getWikiRestApiSearchRouteHandler)
  .openapi(getWikiRestApiSearchUserRoute, getWikiRestApiSearchUserRouteHandler)
  .openapi(getWikiRestApiSettingsLookandfeelRoute, getWikiRestApiSettingsLookandfeelRouteHandler)
  .openapi(putWikiRestApiSettingsLookandfeelRoute, putWikiRestApiSettingsLookandfeelRouteHandler)
  .openapi(
    postWikiRestApiSettingsLookandfeelCustomRoute,
    postWikiRestApiSettingsLookandfeelCustomRouteHandler,
  )
  .openapi(
    deleteWikiRestApiSettingsLookandfeelCustomRoute,
    deleteWikiRestApiSettingsLookandfeelCustomRouteHandler,
  )
  .openapi(getWikiRestApiSettingsSystemInfoRoute, getWikiRestApiSettingsSystemInfoRouteHandler)
  .openapi(getWikiRestApiSettingsThemeRoute, getWikiRestApiSettingsThemeRouteHandler)
  .openapi(
    getWikiRestApiSettingsThemeSelectedRoute,
    getWikiRestApiSettingsThemeSelectedRouteHandler,
  )
  .openapi(
    getWikiRestApiSettingsThemeThemeKeyRoute,
    getWikiRestApiSettingsThemeThemeKeyRouteHandler,
  )
  .openapi(postWikiRestApiSpaceRoute, postWikiRestApiSpaceRouteHandler)
  .openapi(postWikiRestApiSpacePrivateRoute, postWikiRestApiSpacePrivateRouteHandler)
  .openapi(putWikiRestApiSpaceSpaceKeyRoute, putWikiRestApiSpaceSpaceKeyRouteHandler)
  .openapi(deleteWikiRestApiSpaceSpaceKeyRoute, deleteWikiRestApiSpaceSpaceKeyRouteHandler)
  .openapi(
    postWikiRestApiSpaceSpaceKeyPermissionRoute,
    postWikiRestApiSpaceSpaceKeyPermissionRouteHandler,
  )
  .openapi(
    postWikiRestApiSpaceSpaceKeyPermissionCustomContentRoute,
    postWikiRestApiSpaceSpaceKeyPermissionCustomContentRouteHandler,
  )
  .openapi(
    deleteWikiRestApiSpaceSpaceKeyPermissionIdRoute,
    deleteWikiRestApiSpaceSpaceKeyPermissionIdRouteHandler,
  )
  .openapi(
    getWikiRestApiSpaceSpaceKeySettingsRoute,
    getWikiRestApiSpaceSpaceKeySettingsRouteHandler,
  )
  .openapi(
    putWikiRestApiSpaceSpaceKeySettingsRoute,
    putWikiRestApiSpaceSpaceKeySettingsRouteHandler,
  )
  .openapi(getWikiRestApiSpaceSpaceKeyStateRoute, getWikiRestApiSpaceSpaceKeyStateRouteHandler)
  .openapi(
    getWikiRestApiSpaceSpaceKeyStateSettingsRoute,
    getWikiRestApiSpaceSpaceKeyStateSettingsRouteHandler,
  )
  .openapi(
    getWikiRestApiSpaceSpaceKeyStateContentRoute,
    getWikiRestApiSpaceSpaceKeyStateContentRouteHandler,
  )
  .openapi(getWikiRestApiSpaceSpaceKeyThemeRoute, getWikiRestApiSpaceSpaceKeyThemeRouteHandler)
  .openapi(putWikiRestApiSpaceSpaceKeyThemeRoute, putWikiRestApiSpaceSpaceKeyThemeRouteHandler)
  .openapi(
    deleteWikiRestApiSpaceSpaceKeyThemeRoute,
    deleteWikiRestApiSpaceSpaceKeyThemeRouteHandler,
  )
  .openapi(getWikiRestApiSpaceSpaceKeyWatchRoute, getWikiRestApiSpaceSpaceKeyWatchRouteHandler)
  .openapi(getWikiRestApiSpaceSpaceKeyLabelRoute, getWikiRestApiSpaceSpaceKeyLabelRouteHandler)
  .openapi(postWikiRestApiSpaceSpaceKeyLabelRoute, postWikiRestApiSpaceSpaceKeyLabelRouteHandler)
  .openapi(
    deleteWikiRestApiSpaceSpaceKeyLabelRoute,
    deleteWikiRestApiSpaceSpaceKeyLabelRouteHandler,
  )
  .openapi(putWikiRestApiTemplateRoute, putWikiRestApiTemplateRouteHandler)
  .openapi(postWikiRestApiTemplateRoute, postWikiRestApiTemplateRouteHandler)
  .openapi(getWikiRestApiTemplateBlueprintRoute, getWikiRestApiTemplateBlueprintRouteHandler)
  .openapi(getWikiRestApiTemplatePageRoute, getWikiRestApiTemplatePageRouteHandler)
  .openapi(
    getWikiRestApiTemplateContentTemplateIdRoute,
    getWikiRestApiTemplateContentTemplateIdRouteHandler,
  )
  .openapi(
    deleteWikiRestApiTemplateContentTemplateIdRoute,
    deleteWikiRestApiTemplateContentTemplateIdRouteHandler,
  )
  .openapi(getWikiRestApiUserRoute, getWikiRestApiUserRouteHandler)
  .openapi(getWikiRestApiUserAnonymousRoute, getWikiRestApiUserAnonymousRouteHandler)
  .openapi(getWikiRestApiUserCurrentRoute, getWikiRestApiUserCurrentRouteHandler)
  .openapi(getWikiRestApiUserMemberofRoute, getWikiRestApiUserMemberofRouteHandler)
  .openapi(getWikiRestApiUserBulkRoute, getWikiRestApiUserBulkRouteHandler)
  .openapi(
    getWikiRestApiUserWatchContentContentIdRoute,
    getWikiRestApiUserWatchContentContentIdRouteHandler,
  )
  .openapi(
    postWikiRestApiUserWatchContentContentIdRoute,
    postWikiRestApiUserWatchContentContentIdRouteHandler,
  )
  .openapi(
    deleteWikiRestApiUserWatchContentContentIdRoute,
    deleteWikiRestApiUserWatchContentContentIdRouteHandler,
  )
  .openapi(
    getWikiRestApiUserWatchLabelLabelNameRoute,
    getWikiRestApiUserWatchLabelLabelNameRouteHandler,
  )
  .openapi(
    postWikiRestApiUserWatchLabelLabelNameRoute,
    postWikiRestApiUserWatchLabelLabelNameRouteHandler,
  )
  .openapi(
    deleteWikiRestApiUserWatchLabelLabelNameRoute,
    deleteWikiRestApiUserWatchLabelLabelNameRouteHandler,
  )
  .openapi(
    getWikiRestApiUserWatchSpaceSpaceKeyRoute,
    getWikiRestApiUserWatchSpaceSpaceKeyRouteHandler,
  )
  .openapi(
    postWikiRestApiUserWatchSpaceSpaceKeyRoute,
    postWikiRestApiUserWatchSpaceSpaceKeyRouteHandler,
  )
  .openapi(
    deleteWikiRestApiUserWatchSpaceSpaceKeyRoute,
    deleteWikiRestApiUserWatchSpaceSpaceKeyRouteHandler,
  )
  .openapi(getWikiRestApiUserEmailRoute, getWikiRestApiUserEmailRouteHandler)
  .openapi(getWikiRestApiUserEmailBulkRoute, getWikiRestApiUserEmailBulkRouteHandler)
  .openapi(
    getWikiRestAtlassianConnect1AppModuleDynamicRoute,
    getWikiRestAtlassianConnect1AppModuleDynamicRouteHandler,
  )
  .openapi(
    postWikiRestAtlassianConnect1AppModuleDynamicRoute,
    postWikiRestAtlassianConnect1AppModuleDynamicRouteHandler,
  )
  .openapi(
    deleteWikiRestAtlassianConnect1AppModuleDynamicRoute,
    deleteWikiRestAtlassianConnect1AppModuleDynamicRouteHandler,
  )
  .openapi(
    getWikiRestApiAnalyticsContentContentIdViewsRoute,
    getWikiRestApiAnalyticsContentContentIdViewsRouteHandler,
  )
  .openapi(
    getWikiRestApiAnalyticsContentContentIdViewersRoute,
    getWikiRestApiAnalyticsContentContentIdViewersRouteHandler,
  )
  .openapi(getWikiRestApiUserUserIdPropertyRoute, getWikiRestApiUserUserIdPropertyRouteHandler)
  .openapi(
    getWikiRestApiUserUserIdPropertyKeyRoute,
    getWikiRestApiUserUserIdPropertyKeyRouteHandler,
  )
  .openapi(
    putWikiRestApiUserUserIdPropertyKeyRoute,
    putWikiRestApiUserUserIdPropertyKeyRouteHandler,
  )
  .openapi(
    postWikiRestApiUserUserIdPropertyKeyRoute,
    postWikiRestApiUserUserIdPropertyKeyRouteHandler,
  )
  .openapi(
    deleteWikiRestApiUserUserIdPropertyKeyRoute,
    deleteWikiRestApiUserUserIdPropertyKeyRouteHandler,
  )

export default app
