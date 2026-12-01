import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getAuthorizeRoute,
  postOauth2TokenRoute,
  postOauth2TokenRefreshRoute,
  postOauth2RevokeRoute,
  getFilesFileIdRoute,
  postFilesFileIdRoute,
  putFilesFileIdRoute,
  deleteFilesFileIdRoute,
  getFilesFileIdAppItemAssociationsRoute,
  getFilesFileIdContentRoute,
  postFilesFileIdContentRoute,
  optionsFilesContentRoute,
  postFilesContentRoute,
  postFilesUploadSessionsRoute,
  postFilesFileIdUploadSessionsRoute,
  getFilesUploadSessionsUploadSessionIdRoute,
  putFilesUploadSessionsUploadSessionIdRoute,
  deleteFilesUploadSessionsUploadSessionIdRoute,
  getFilesUploadSessionsUploadSessionIdPartsRoute,
  postFilesUploadSessionsUploadSessionIdPlanRoute,
  postFilesUploadSessionsUploadSessionIdCommitRoute,
  postFilesFileIdCopyRoute,
  getFilesFileIdThumbnailExtensionRoute,
  getFilesFileIdCollaborationsRoute,
  getFilesFileIdCommentsRoute,
  getFilesFileIdTasksRoute,
  getFilesFileIdTrashRoute,
  deleteFilesFileIdTrashRoute,
  getFilesFileIdVersionsRoute,
  getFilesFileIdVersionsFileVersionIdRoute,
  deleteFilesFileIdVersionsFileVersionIdRoute,
  putFilesFileIdVersionsFileVersionIdRoute,
  postFilesFileIdVersionsCurrentRoute,
  getFilesFileIdMetadataRoute,
  getFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoRoute,
  postFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoRoute,
  putFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoRoute,
  deleteFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoRoute,
  getFilesFileIdMetadataScopeTemplateKeyRoute,
  postFilesFileIdMetadataScopeTemplateKeyRoute,
  putFilesFileIdMetadataScopeTemplateKeyRoute,
  deleteFilesFileIdMetadataScopeTemplateKeyRoute,
  getFilesFileIdMetadataGlobalBoxSkillsCardsRoute,
  postFilesFileIdMetadataGlobalBoxSkillsCardsRoute,
  putFilesFileIdMetadataGlobalBoxSkillsCardsRoute,
  deleteFilesFileIdMetadataGlobalBoxSkillsCardsRoute,
  getFilesFileIdWatermarkRoute,
  putFilesFileIdWatermarkRoute,
  deleteFilesFileIdWatermarkRoute,
  getFileRequestsFileRequestIdRoute,
  putFileRequestsFileRequestIdRoute,
  deleteFileRequestsFileRequestIdRoute,
  postFileRequestsFileRequestIdCopyRoute,
  getFoldersFolderIdRoute,
  postFoldersFolderIdRoute,
  putFoldersFolderIdRoute,
  deleteFoldersFolderIdRoute,
  getFoldersFolderIdAppItemAssociationsRoute,
  getFoldersFolderIdItemsRoute,
  postFoldersRoute,
  postFoldersFolderIdCopyRoute,
  getFoldersFolderIdCollaborationsRoute,
  getFoldersFolderIdTrashRoute,
  deleteFoldersFolderIdTrashRoute,
  getFoldersFolderIdMetadataRoute,
  getFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoRoute,
  postFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoRoute,
  putFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoRoute,
  deleteFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoRoute,
  getFoldersFolderIdMetadataScopeTemplateKeyRoute,
  postFoldersFolderIdMetadataScopeTemplateKeyRoute,
  putFoldersFolderIdMetadataScopeTemplateKeyRoute,
  deleteFoldersFolderIdMetadataScopeTemplateKeyRoute,
  getFoldersTrashItemsRoute,
  getFoldersFolderIdWatermarkRoute,
  putFoldersFolderIdWatermarkRoute,
  deleteFoldersFolderIdWatermarkRoute,
  getFolderLocksRoute,
  postFolderLocksRoute,
  deleteFolderLocksFolderLockIdRoute,
  getMetadataTemplatesRoute,
  getMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaRoute,
  putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaAddRoute,
  putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaUpdateRoute,
  getMetadataTemplatesScopeTemplateKeySchemaRoute,
  putMetadataTemplatesScopeTemplateKeySchemaRoute,
  deleteMetadataTemplatesScopeTemplateKeySchemaRoute,
  getMetadataTemplatesTemplateIdRoute,
  getMetadataTemplatesGlobalRoute,
  getMetadataTemplatesEnterpriseRoute,
  postMetadataTemplatesSchemaRoute,
  postMetadataTemplatesSchemaClassificationsRoute,
  getMetadataCascadePoliciesRoute,
  postMetadataCascadePoliciesRoute,
  getMetadataCascadePoliciesMetadataCascadePolicyIdRoute,
  deleteMetadataCascadePoliciesMetadataCascadePolicyIdRoute,
  postMetadataCascadePoliciesMetadataCascadePolicyIdApplyRoute,
  postMetadataQueriesExecuteReadRoute,
  getCommentsCommentIdRoute,
  putCommentsCommentIdRoute,
  deleteCommentsCommentIdRoute,
  postCommentsRoute,
  getCollaborationsCollaborationIdRoute,
  putCollaborationsCollaborationIdRoute,
  deleteCollaborationsCollaborationIdRoute,
  getCollaborationsRoute,
  postCollaborationsRoute,
  getSearchRoute,
  postTasksRoute,
  getTasksTaskIdRoute,
  putTasksTaskIdRoute,
  deleteTasksTaskIdRoute,
  getTasksTaskIdAssignmentsRoute,
  postTaskAssignmentsRoute,
  getTaskAssignmentsTaskAssignmentIdRoute,
  putTaskAssignmentsTaskAssignmentIdRoute,
  deleteTaskAssignmentsTaskAssignmentIdRoute,
  getSharedItemsRoute,
  getFilesFileIdGetSharedLinkRoute,
  putFilesFileIdAddSharedLinkRoute,
  putFilesFileIdUpdateSharedLinkRoute,
  putFilesFileIdRemoveSharedLinkRoute,
  getSharedItemsFoldersRoute,
  getFoldersFolderIdGetSharedLinkRoute,
  putFoldersFolderIdAddSharedLinkRoute,
  putFoldersFolderIdUpdateSharedLinkRoute,
  putFoldersFolderIdRemoveSharedLinkRoute,
  postWebLinksRoute,
  getWebLinksWebLinkIdRoute,
  postWebLinksWebLinkIdRoute,
  putWebLinksWebLinkIdRoute,
  deleteWebLinksWebLinkIdRoute,
  getWebLinksWebLinkIdTrashRoute,
  deleteWebLinksWebLinkIdTrashRoute,
  getSharedItemsWebLinksRoute,
  getWebLinksWebLinkIdGetSharedLinkRoute,
  putWebLinksWebLinkIdAddSharedLinkRoute,
  putWebLinksWebLinkIdUpdateSharedLinkRoute,
  putWebLinksWebLinkIdRemoveSharedLinkRoute,
  getSharedItemsAppItemsRoute,
  getUsersRoute,
  postUsersRoute,
  getUsersMeRoute,
  postUsersTerminateSessionsRoute,
  getUsersUserIdRoute,
  putUsersUserIdRoute,
  deleteUsersUserIdRoute,
  getUsersUserIdAvatarRoute,
  postUsersUserIdAvatarRoute,
  deleteUsersUserIdAvatarRoute,
  putUsersUserIdFolders0Route,
  getUsersUserIdEmailAliasesRoute,
  postUsersUserIdEmailAliasesRoute,
  deleteUsersUserIdEmailAliasesEmailAliasIdRoute,
  getUsersUserIdMembershipsRoute,
  postInvitesRoute,
  getInvitesInviteIdRoute,
  getGroupsRoute,
  postGroupsRoute,
  postGroupsTerminateSessionsRoute,
  getGroupsGroupIdRoute,
  putGroupsGroupIdRoute,
  deleteGroupsGroupIdRoute,
  getGroupsGroupIdMembershipsRoute,
  getGroupsGroupIdCollaborationsRoute,
  postGroupMembershipsRoute,
  getGroupMembershipsGroupMembershipIdRoute,
  putGroupMembershipsGroupMembershipIdRoute,
  deleteGroupMembershipsGroupMembershipIdRoute,
  getWebhooksRoute,
  postWebhooksRoute,
  getWebhooksWebhookIdRoute,
  putWebhooksWebhookIdRoute,
  deleteWebhooksWebhookIdRoute,
  putSkillInvocationsSkillIdRoute,
  optionsEventsRoute,
  getEventsRoute,
  getCollectionsRoute,
  getCollectionsCollectionIdItemsRoute,
  getCollectionsCollectionIdRoute,
  getRecentItemsRoute,
  getRetentionPoliciesRoute,
  postRetentionPoliciesRoute,
  getRetentionPoliciesRetentionPolicyIdRoute,
  putRetentionPoliciesRetentionPolicyIdRoute,
  deleteRetentionPoliciesRetentionPolicyIdRoute,
  getRetentionPoliciesRetentionPolicyIdAssignmentsRoute,
  postRetentionPolicyAssignmentsRoute,
  getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdRoute,
  deleteRetentionPolicyAssignmentsRetentionPolicyAssignmentIdRoute,
  getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetentionRoute,
  getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetentionRoute,
  getLegalHoldPoliciesRoute,
  postLegalHoldPoliciesRoute,
  getLegalHoldPoliciesLegalHoldPolicyIdRoute,
  putLegalHoldPoliciesLegalHoldPolicyIdRoute,
  deleteLegalHoldPoliciesLegalHoldPolicyIdRoute,
  getLegalHoldPolicyAssignmentsRoute,
  postLegalHoldPolicyAssignmentsRoute,
  getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdRoute,
  deleteLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdRoute,
  getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFilesOnHoldRoute,
  getFileVersionRetentionsRoute,
  getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFileVersionsOnHoldRoute,
  getFileVersionRetentionsFileVersionRetentionIdRoute,
  getFileVersionLegalHoldsFileVersionLegalHoldIdRoute,
  getFileVersionLegalHoldsRoute,
  getShieldInformationBarriersShieldInformationBarrierIdRoute,
  postShieldInformationBarriersChangeStatusRoute,
  getShieldInformationBarriersRoute,
  postShieldInformationBarriersRoute,
  getShieldInformationBarrierReportsRoute,
  postShieldInformationBarrierReportsRoute,
  getShieldInformationBarrierReportsShieldInformationBarrierReportIdRoute,
  getShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdRoute,
  deleteShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdRoute,
  putShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdRoute,
  getShieldInformationBarrierSegmentsRoute,
  postShieldInformationBarrierSegmentsRoute,
  getShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdRoute,
  deleteShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdRoute,
  getShieldInformationBarrierSegmentMembersRoute,
  postShieldInformationBarrierSegmentMembersRoute,
  getShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdRoute,
  deleteShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdRoute,
  getShieldInformationBarrierSegmentRestrictionsRoute,
  postShieldInformationBarrierSegmentRestrictionsRoute,
  getDevicePinnersDevicePinnerIdRoute,
  deleteDevicePinnersDevicePinnerIdRoute,
  getEnterprisesEnterpriseIdDevicePinnersRoute,
  getTermsOfServicesRoute,
  postTermsOfServicesRoute,
  getTermsOfServicesTermsOfServiceIdRoute,
  putTermsOfServicesTermsOfServiceIdRoute,
  getTermsOfServiceUserStatusesRoute,
  postTermsOfServiceUserStatusesRoute,
  putTermsOfServiceUserStatusesTermsOfServiceUserStatusIdRoute,
  getCollaborationWhitelistEntriesRoute,
  postCollaborationWhitelistEntriesRoute,
  getCollaborationWhitelistEntriesCollaborationWhitelistEntryIdRoute,
  deleteCollaborationWhitelistEntriesCollaborationWhitelistEntryIdRoute,
  getCollaborationWhitelistExemptTargetsRoute,
  postCollaborationWhitelistExemptTargetsRoute,
  getCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdRoute,
  deleteCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdRoute,
  getStoragePoliciesRoute,
  getStoragePoliciesStoragePolicyIdRoute,
  getStoragePolicyAssignmentsRoute,
  postStoragePolicyAssignmentsRoute,
  getStoragePolicyAssignmentsStoragePolicyAssignmentIdRoute,
  putStoragePolicyAssignmentsStoragePolicyAssignmentIdRoute,
  deleteStoragePolicyAssignmentsStoragePolicyAssignmentIdRoute,
  postZipDownloadsRoute,
  getZipDownloadsZipDownloadIdContentRoute,
  getZipDownloadsZipDownloadIdStatusRoute,
  postSignRequestsSignRequestIdCancelRoute,
  postSignRequestsSignRequestIdResendRoute,
  getSignRequestsSignRequestIdRoute,
  getSignRequestsRoute,
  postSignRequestsRoute,
  getWorkflowsRoute,
  postWorkflowsWorkflowIdStartRoute,
  getSignTemplatesRoute,
  getSignTemplatesTemplateIdRoute,
  getIntegrationMappingsSlackRoute,
  postIntegrationMappingsSlackRoute,
  putIntegrationMappingsSlackIntegrationMappingIdRoute,
  deleteIntegrationMappingsSlackIntegrationMappingIdRoute,
  getIntegrationMappingsTeamsRoute,
  postIntegrationMappingsTeamsRoute,
  putIntegrationMappingsTeamsIntegrationMappingIdRoute,
  deleteIntegrationMappingsTeamsIntegrationMappingIdRoute,
  postAiAskRoute,
  postAiTextGenRoute,
  getAiAgentDefaultRoute,
  postAiExtractRoute,
  postAiExtractStructuredRoute,
  getAiAgentsRoute,
  postAiAgentsRoute,
  putAiAgentsAgentIdRoute,
  getAiAgentsAgentIdRoute,
  deleteAiAgentsAgentIdRoute,
  postMetadataTaxonomiesRoute,
  getMetadataTaxonomiesNamespaceRoute,
  getMetadataTaxonomiesNamespaceTaxonomyKeyRoute,
  patchMetadataTaxonomiesNamespaceTaxonomyKeyRoute,
  deleteMetadataTaxonomiesNamespaceTaxonomyKeyRoute,
  postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsRoute,
  patchMetadataTaxonomiesNamespaceTaxonomyKeyLevelsLevelIndexRoute,
  postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsAppendRoute,
  postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsTrimRoute,
  getMetadataTaxonomiesNamespaceTaxonomyKeyNodesRoute,
  postMetadataTaxonomiesNamespaceTaxonomyKeyNodesRoute,
  getMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdRoute,
  patchMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdRoute,
  deleteMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdRoute,
  getMetadataTemplatesNamespaceTemplateKeyFieldsFieldKeyOptionsRoute,
} from './routes'
import {
  getAuthorizeRouteHandler,
  postOauth2TokenRouteHandler,
  postOauth2TokenRefreshRouteHandler,
  postOauth2RevokeRouteHandler,
  getFilesFileIdRouteHandler,
  postFilesFileIdRouteHandler,
  putFilesFileIdRouteHandler,
  deleteFilesFileIdRouteHandler,
  getFilesFileIdAppItemAssociationsRouteHandler,
  getFilesFileIdContentRouteHandler,
  postFilesFileIdContentRouteHandler,
  optionsFilesContentRouteHandler,
  postFilesContentRouteHandler,
  postFilesUploadSessionsRouteHandler,
  postFilesFileIdUploadSessionsRouteHandler,
  getFilesUploadSessionsUploadSessionIdRouteHandler,
  putFilesUploadSessionsUploadSessionIdRouteHandler,
  deleteFilesUploadSessionsUploadSessionIdRouteHandler,
  getFilesUploadSessionsUploadSessionIdPartsRouteHandler,
  postFilesUploadSessionsUploadSessionIdPlanRouteHandler,
  postFilesUploadSessionsUploadSessionIdCommitRouteHandler,
  postFilesFileIdCopyRouteHandler,
  getFilesFileIdThumbnailExtensionRouteHandler,
  getFilesFileIdCollaborationsRouteHandler,
  getFilesFileIdCommentsRouteHandler,
  getFilesFileIdTasksRouteHandler,
  getFilesFileIdTrashRouteHandler,
  deleteFilesFileIdTrashRouteHandler,
  getFilesFileIdVersionsRouteHandler,
  getFilesFileIdVersionsFileVersionIdRouteHandler,
  deleteFilesFileIdVersionsFileVersionIdRouteHandler,
  putFilesFileIdVersionsFileVersionIdRouteHandler,
  postFilesFileIdVersionsCurrentRouteHandler,
  getFilesFileIdMetadataRouteHandler,
  getFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoRouteHandler,
  postFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoRouteHandler,
  putFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoRouteHandler,
  deleteFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoRouteHandler,
  getFilesFileIdMetadataScopeTemplateKeyRouteHandler,
  postFilesFileIdMetadataScopeTemplateKeyRouteHandler,
  putFilesFileIdMetadataScopeTemplateKeyRouteHandler,
  deleteFilesFileIdMetadataScopeTemplateKeyRouteHandler,
  getFilesFileIdMetadataGlobalBoxSkillsCardsRouteHandler,
  postFilesFileIdMetadataGlobalBoxSkillsCardsRouteHandler,
  putFilesFileIdMetadataGlobalBoxSkillsCardsRouteHandler,
  deleteFilesFileIdMetadataGlobalBoxSkillsCardsRouteHandler,
  getFilesFileIdWatermarkRouteHandler,
  putFilesFileIdWatermarkRouteHandler,
  deleteFilesFileIdWatermarkRouteHandler,
  getFileRequestsFileRequestIdRouteHandler,
  putFileRequestsFileRequestIdRouteHandler,
  deleteFileRequestsFileRequestIdRouteHandler,
  postFileRequestsFileRequestIdCopyRouteHandler,
  getFoldersFolderIdRouteHandler,
  postFoldersFolderIdRouteHandler,
  putFoldersFolderIdRouteHandler,
  deleteFoldersFolderIdRouteHandler,
  getFoldersFolderIdAppItemAssociationsRouteHandler,
  getFoldersFolderIdItemsRouteHandler,
  postFoldersRouteHandler,
  postFoldersFolderIdCopyRouteHandler,
  getFoldersFolderIdCollaborationsRouteHandler,
  getFoldersFolderIdTrashRouteHandler,
  deleteFoldersFolderIdTrashRouteHandler,
  getFoldersFolderIdMetadataRouteHandler,
  getFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoRouteHandler,
  postFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoRouteHandler,
  putFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoRouteHandler,
  deleteFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoRouteHandler,
  getFoldersFolderIdMetadataScopeTemplateKeyRouteHandler,
  postFoldersFolderIdMetadataScopeTemplateKeyRouteHandler,
  putFoldersFolderIdMetadataScopeTemplateKeyRouteHandler,
  deleteFoldersFolderIdMetadataScopeTemplateKeyRouteHandler,
  getFoldersTrashItemsRouteHandler,
  getFoldersFolderIdWatermarkRouteHandler,
  putFoldersFolderIdWatermarkRouteHandler,
  deleteFoldersFolderIdWatermarkRouteHandler,
  getFolderLocksRouteHandler,
  postFolderLocksRouteHandler,
  deleteFolderLocksFolderLockIdRouteHandler,
  getMetadataTemplatesRouteHandler,
  getMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaRouteHandler,
  putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaAddRouteHandler,
  putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaUpdateRouteHandler,
  getMetadataTemplatesScopeTemplateKeySchemaRouteHandler,
  putMetadataTemplatesScopeTemplateKeySchemaRouteHandler,
  deleteMetadataTemplatesScopeTemplateKeySchemaRouteHandler,
  getMetadataTemplatesTemplateIdRouteHandler,
  getMetadataTemplatesGlobalRouteHandler,
  getMetadataTemplatesEnterpriseRouteHandler,
  postMetadataTemplatesSchemaRouteHandler,
  postMetadataTemplatesSchemaClassificationsRouteHandler,
  getMetadataCascadePoliciesRouteHandler,
  postMetadataCascadePoliciesRouteHandler,
  getMetadataCascadePoliciesMetadataCascadePolicyIdRouteHandler,
  deleteMetadataCascadePoliciesMetadataCascadePolicyIdRouteHandler,
  postMetadataCascadePoliciesMetadataCascadePolicyIdApplyRouteHandler,
  postMetadataQueriesExecuteReadRouteHandler,
  getCommentsCommentIdRouteHandler,
  putCommentsCommentIdRouteHandler,
  deleteCommentsCommentIdRouteHandler,
  postCommentsRouteHandler,
  getCollaborationsCollaborationIdRouteHandler,
  putCollaborationsCollaborationIdRouteHandler,
  deleteCollaborationsCollaborationIdRouteHandler,
  getCollaborationsRouteHandler,
  postCollaborationsRouteHandler,
  getSearchRouteHandler,
  postTasksRouteHandler,
  getTasksTaskIdRouteHandler,
  putTasksTaskIdRouteHandler,
  deleteTasksTaskIdRouteHandler,
  getTasksTaskIdAssignmentsRouteHandler,
  postTaskAssignmentsRouteHandler,
  getTaskAssignmentsTaskAssignmentIdRouteHandler,
  putTaskAssignmentsTaskAssignmentIdRouteHandler,
  deleteTaskAssignmentsTaskAssignmentIdRouteHandler,
  getSharedItemsRouteHandler,
  getFilesFileIdGetSharedLinkRouteHandler,
  putFilesFileIdAddSharedLinkRouteHandler,
  putFilesFileIdUpdateSharedLinkRouteHandler,
  putFilesFileIdRemoveSharedLinkRouteHandler,
  getSharedItemsFoldersRouteHandler,
  getFoldersFolderIdGetSharedLinkRouteHandler,
  putFoldersFolderIdAddSharedLinkRouteHandler,
  putFoldersFolderIdUpdateSharedLinkRouteHandler,
  putFoldersFolderIdRemoveSharedLinkRouteHandler,
  postWebLinksRouteHandler,
  getWebLinksWebLinkIdRouteHandler,
  postWebLinksWebLinkIdRouteHandler,
  putWebLinksWebLinkIdRouteHandler,
  deleteWebLinksWebLinkIdRouteHandler,
  getWebLinksWebLinkIdTrashRouteHandler,
  deleteWebLinksWebLinkIdTrashRouteHandler,
  getSharedItemsWebLinksRouteHandler,
  getWebLinksWebLinkIdGetSharedLinkRouteHandler,
  putWebLinksWebLinkIdAddSharedLinkRouteHandler,
  putWebLinksWebLinkIdUpdateSharedLinkRouteHandler,
  putWebLinksWebLinkIdRemoveSharedLinkRouteHandler,
  getSharedItemsAppItemsRouteHandler,
  getUsersRouteHandler,
  postUsersRouteHandler,
  getUsersMeRouteHandler,
  postUsersTerminateSessionsRouteHandler,
  getUsersUserIdRouteHandler,
  putUsersUserIdRouteHandler,
  deleteUsersUserIdRouteHandler,
  getUsersUserIdAvatarRouteHandler,
  postUsersUserIdAvatarRouteHandler,
  deleteUsersUserIdAvatarRouteHandler,
  putUsersUserIdFolders0RouteHandler,
  getUsersUserIdEmailAliasesRouteHandler,
  postUsersUserIdEmailAliasesRouteHandler,
  deleteUsersUserIdEmailAliasesEmailAliasIdRouteHandler,
  getUsersUserIdMembershipsRouteHandler,
  postInvitesRouteHandler,
  getInvitesInviteIdRouteHandler,
  getGroupsRouteHandler,
  postGroupsRouteHandler,
  postGroupsTerminateSessionsRouteHandler,
  getGroupsGroupIdRouteHandler,
  putGroupsGroupIdRouteHandler,
  deleteGroupsGroupIdRouteHandler,
  getGroupsGroupIdMembershipsRouteHandler,
  getGroupsGroupIdCollaborationsRouteHandler,
  postGroupMembershipsRouteHandler,
  getGroupMembershipsGroupMembershipIdRouteHandler,
  putGroupMembershipsGroupMembershipIdRouteHandler,
  deleteGroupMembershipsGroupMembershipIdRouteHandler,
  getWebhooksRouteHandler,
  postWebhooksRouteHandler,
  getWebhooksWebhookIdRouteHandler,
  putWebhooksWebhookIdRouteHandler,
  deleteWebhooksWebhookIdRouteHandler,
  putSkillInvocationsSkillIdRouteHandler,
  optionsEventsRouteHandler,
  getEventsRouteHandler,
  getCollectionsRouteHandler,
  getCollectionsCollectionIdItemsRouteHandler,
  getCollectionsCollectionIdRouteHandler,
  getRecentItemsRouteHandler,
  getRetentionPoliciesRouteHandler,
  postRetentionPoliciesRouteHandler,
  getRetentionPoliciesRetentionPolicyIdRouteHandler,
  putRetentionPoliciesRetentionPolicyIdRouteHandler,
  deleteRetentionPoliciesRetentionPolicyIdRouteHandler,
  getRetentionPoliciesRetentionPolicyIdAssignmentsRouteHandler,
  postRetentionPolicyAssignmentsRouteHandler,
  getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdRouteHandler,
  deleteRetentionPolicyAssignmentsRetentionPolicyAssignmentIdRouteHandler,
  getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetentionRouteHandler,
  getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetentionRouteHandler,
  getLegalHoldPoliciesRouteHandler,
  postLegalHoldPoliciesRouteHandler,
  getLegalHoldPoliciesLegalHoldPolicyIdRouteHandler,
  putLegalHoldPoliciesLegalHoldPolicyIdRouteHandler,
  deleteLegalHoldPoliciesLegalHoldPolicyIdRouteHandler,
  getLegalHoldPolicyAssignmentsRouteHandler,
  postLegalHoldPolicyAssignmentsRouteHandler,
  getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdRouteHandler,
  deleteLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdRouteHandler,
  getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFilesOnHoldRouteHandler,
  getFileVersionRetentionsRouteHandler,
  getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFileVersionsOnHoldRouteHandler,
  getFileVersionRetentionsFileVersionRetentionIdRouteHandler,
  getFileVersionLegalHoldsFileVersionLegalHoldIdRouteHandler,
  getFileVersionLegalHoldsRouteHandler,
  getShieldInformationBarriersShieldInformationBarrierIdRouteHandler,
  postShieldInformationBarriersChangeStatusRouteHandler,
  getShieldInformationBarriersRouteHandler,
  postShieldInformationBarriersRouteHandler,
  getShieldInformationBarrierReportsRouteHandler,
  postShieldInformationBarrierReportsRouteHandler,
  getShieldInformationBarrierReportsShieldInformationBarrierReportIdRouteHandler,
  getShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdRouteHandler,
  deleteShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdRouteHandler,
  putShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdRouteHandler,
  getShieldInformationBarrierSegmentsRouteHandler,
  postShieldInformationBarrierSegmentsRouteHandler,
  getShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdRouteHandler,
  deleteShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdRouteHandler,
  getShieldInformationBarrierSegmentMembersRouteHandler,
  postShieldInformationBarrierSegmentMembersRouteHandler,
  getShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdRouteHandler,
  deleteShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdRouteHandler,
  getShieldInformationBarrierSegmentRestrictionsRouteHandler,
  postShieldInformationBarrierSegmentRestrictionsRouteHandler,
  getDevicePinnersDevicePinnerIdRouteHandler,
  deleteDevicePinnersDevicePinnerIdRouteHandler,
  getEnterprisesEnterpriseIdDevicePinnersRouteHandler,
  getTermsOfServicesRouteHandler,
  postTermsOfServicesRouteHandler,
  getTermsOfServicesTermsOfServiceIdRouteHandler,
  putTermsOfServicesTermsOfServiceIdRouteHandler,
  getTermsOfServiceUserStatusesRouteHandler,
  postTermsOfServiceUserStatusesRouteHandler,
  putTermsOfServiceUserStatusesTermsOfServiceUserStatusIdRouteHandler,
  getCollaborationWhitelistEntriesRouteHandler,
  postCollaborationWhitelistEntriesRouteHandler,
  getCollaborationWhitelistEntriesCollaborationWhitelistEntryIdRouteHandler,
  deleteCollaborationWhitelistEntriesCollaborationWhitelistEntryIdRouteHandler,
  getCollaborationWhitelistExemptTargetsRouteHandler,
  postCollaborationWhitelistExemptTargetsRouteHandler,
  getCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdRouteHandler,
  deleteCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdRouteHandler,
  getStoragePoliciesRouteHandler,
  getStoragePoliciesStoragePolicyIdRouteHandler,
  getStoragePolicyAssignmentsRouteHandler,
  postStoragePolicyAssignmentsRouteHandler,
  getStoragePolicyAssignmentsStoragePolicyAssignmentIdRouteHandler,
  putStoragePolicyAssignmentsStoragePolicyAssignmentIdRouteHandler,
  deleteStoragePolicyAssignmentsStoragePolicyAssignmentIdRouteHandler,
  postZipDownloadsRouteHandler,
  getZipDownloadsZipDownloadIdContentRouteHandler,
  getZipDownloadsZipDownloadIdStatusRouteHandler,
  postSignRequestsSignRequestIdCancelRouteHandler,
  postSignRequestsSignRequestIdResendRouteHandler,
  getSignRequestsSignRequestIdRouteHandler,
  getSignRequestsRouteHandler,
  postSignRequestsRouteHandler,
  getWorkflowsRouteHandler,
  postWorkflowsWorkflowIdStartRouteHandler,
  getSignTemplatesRouteHandler,
  getSignTemplatesTemplateIdRouteHandler,
  getIntegrationMappingsSlackRouteHandler,
  postIntegrationMappingsSlackRouteHandler,
  putIntegrationMappingsSlackIntegrationMappingIdRouteHandler,
  deleteIntegrationMappingsSlackIntegrationMappingIdRouteHandler,
  getIntegrationMappingsTeamsRouteHandler,
  postIntegrationMappingsTeamsRouteHandler,
  putIntegrationMappingsTeamsIntegrationMappingIdRouteHandler,
  deleteIntegrationMappingsTeamsIntegrationMappingIdRouteHandler,
  postAiAskRouteHandler,
  postAiTextGenRouteHandler,
  getAiAgentDefaultRouteHandler,
  postAiExtractRouteHandler,
  postAiExtractStructuredRouteHandler,
  getAiAgentsRouteHandler,
  postAiAgentsRouteHandler,
  putAiAgentsAgentIdRouteHandler,
  getAiAgentsAgentIdRouteHandler,
  deleteAiAgentsAgentIdRouteHandler,
  postMetadataTaxonomiesRouteHandler,
  getMetadataTaxonomiesNamespaceRouteHandler,
  getMetadataTaxonomiesNamespaceTaxonomyKeyRouteHandler,
  patchMetadataTaxonomiesNamespaceTaxonomyKeyRouteHandler,
  deleteMetadataTaxonomiesNamespaceTaxonomyKeyRouteHandler,
  postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsRouteHandler,
  patchMetadataTaxonomiesNamespaceTaxonomyKeyLevelsLevelIndexRouteHandler,
  postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsAppendRouteHandler,
  postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsTrimRouteHandler,
  getMetadataTaxonomiesNamespaceTaxonomyKeyNodesRouteHandler,
  postMetadataTaxonomiesNamespaceTaxonomyKeyNodesRouteHandler,
  getMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdRouteHandler,
  patchMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdRouteHandler,
  deleteMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdRouteHandler,
  getMetadataTemplatesNamespaceTemplateKeyFieldsFieldKeyOptionsRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getAuthorizeRoute, getAuthorizeRouteHandler)
  .openapi(postOauth2TokenRoute, postOauth2TokenRouteHandler)
  .openapi(postOauth2TokenRefreshRoute, postOauth2TokenRefreshRouteHandler)
  .openapi(postOauth2RevokeRoute, postOauth2RevokeRouteHandler)
  .openapi(getFilesFileIdRoute, getFilesFileIdRouteHandler)
  .openapi(postFilesFileIdRoute, postFilesFileIdRouteHandler)
  .openapi(putFilesFileIdRoute, putFilesFileIdRouteHandler)
  .openapi(deleteFilesFileIdRoute, deleteFilesFileIdRouteHandler)
  .openapi(getFilesFileIdAppItemAssociationsRoute, getFilesFileIdAppItemAssociationsRouteHandler)
  .openapi(getFilesFileIdContentRoute, getFilesFileIdContentRouteHandler)
  .openapi(postFilesFileIdContentRoute, postFilesFileIdContentRouteHandler)
  .openapi(optionsFilesContentRoute, optionsFilesContentRouteHandler)
  .openapi(postFilesContentRoute, postFilesContentRouteHandler)
  .openapi(postFilesUploadSessionsRoute, postFilesUploadSessionsRouteHandler)
  .openapi(postFilesFileIdUploadSessionsRoute, postFilesFileIdUploadSessionsRouteHandler)
  .openapi(
    getFilesUploadSessionsUploadSessionIdRoute,
    getFilesUploadSessionsUploadSessionIdRouteHandler,
  )
  .openapi(
    putFilesUploadSessionsUploadSessionIdRoute,
    putFilesUploadSessionsUploadSessionIdRouteHandler,
  )
  .openapi(
    deleteFilesUploadSessionsUploadSessionIdRoute,
    deleteFilesUploadSessionsUploadSessionIdRouteHandler,
  )
  .openapi(
    getFilesUploadSessionsUploadSessionIdPartsRoute,
    getFilesUploadSessionsUploadSessionIdPartsRouteHandler,
  )
  .openapi(
    postFilesUploadSessionsUploadSessionIdPlanRoute,
    postFilesUploadSessionsUploadSessionIdPlanRouteHandler,
  )
  .openapi(
    postFilesUploadSessionsUploadSessionIdCommitRoute,
    postFilesUploadSessionsUploadSessionIdCommitRouteHandler,
  )
  .openapi(postFilesFileIdCopyRoute, postFilesFileIdCopyRouteHandler)
  .openapi(getFilesFileIdThumbnailExtensionRoute, getFilesFileIdThumbnailExtensionRouteHandler)
  .openapi(getFilesFileIdCollaborationsRoute, getFilesFileIdCollaborationsRouteHandler)
  .openapi(getFilesFileIdCommentsRoute, getFilesFileIdCommentsRouteHandler)
  .openapi(getFilesFileIdTasksRoute, getFilesFileIdTasksRouteHandler)
  .openapi(getFilesFileIdTrashRoute, getFilesFileIdTrashRouteHandler)
  .openapi(deleteFilesFileIdTrashRoute, deleteFilesFileIdTrashRouteHandler)
  .openapi(getFilesFileIdVersionsRoute, getFilesFileIdVersionsRouteHandler)
  .openapi(
    getFilesFileIdVersionsFileVersionIdRoute,
    getFilesFileIdVersionsFileVersionIdRouteHandler,
  )
  .openapi(
    deleteFilesFileIdVersionsFileVersionIdRoute,
    deleteFilesFileIdVersionsFileVersionIdRouteHandler,
  )
  .openapi(
    putFilesFileIdVersionsFileVersionIdRoute,
    putFilesFileIdVersionsFileVersionIdRouteHandler,
  )
  .openapi(postFilesFileIdVersionsCurrentRoute, postFilesFileIdVersionsCurrentRouteHandler)
  .openapi(getFilesFileIdMetadataRoute, getFilesFileIdMetadataRouteHandler)
  .openapi(
    getFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoRoute,
    getFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoRouteHandler,
  )
  .openapi(
    postFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoRoute,
    postFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoRouteHandler,
  )
  .openapi(
    putFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoRoute,
    putFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoRouteHandler,
  )
  .openapi(
    deleteFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoRoute,
    deleteFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoRouteHandler,
  )
  .openapi(
    getFilesFileIdMetadataScopeTemplateKeyRoute,
    getFilesFileIdMetadataScopeTemplateKeyRouteHandler,
  )
  .openapi(
    postFilesFileIdMetadataScopeTemplateKeyRoute,
    postFilesFileIdMetadataScopeTemplateKeyRouteHandler,
  )
  .openapi(
    putFilesFileIdMetadataScopeTemplateKeyRoute,
    putFilesFileIdMetadataScopeTemplateKeyRouteHandler,
  )
  .openapi(
    deleteFilesFileIdMetadataScopeTemplateKeyRoute,
    deleteFilesFileIdMetadataScopeTemplateKeyRouteHandler,
  )
  .openapi(
    getFilesFileIdMetadataGlobalBoxSkillsCardsRoute,
    getFilesFileIdMetadataGlobalBoxSkillsCardsRouteHandler,
  )
  .openapi(
    postFilesFileIdMetadataGlobalBoxSkillsCardsRoute,
    postFilesFileIdMetadataGlobalBoxSkillsCardsRouteHandler,
  )
  .openapi(
    putFilesFileIdMetadataGlobalBoxSkillsCardsRoute,
    putFilesFileIdMetadataGlobalBoxSkillsCardsRouteHandler,
  )
  .openapi(
    deleteFilesFileIdMetadataGlobalBoxSkillsCardsRoute,
    deleteFilesFileIdMetadataGlobalBoxSkillsCardsRouteHandler,
  )
  .openapi(getFilesFileIdWatermarkRoute, getFilesFileIdWatermarkRouteHandler)
  .openapi(putFilesFileIdWatermarkRoute, putFilesFileIdWatermarkRouteHandler)
  .openapi(deleteFilesFileIdWatermarkRoute, deleteFilesFileIdWatermarkRouteHandler)
  .openapi(getFileRequestsFileRequestIdRoute, getFileRequestsFileRequestIdRouteHandler)
  .openapi(putFileRequestsFileRequestIdRoute, putFileRequestsFileRequestIdRouteHandler)
  .openapi(deleteFileRequestsFileRequestIdRoute, deleteFileRequestsFileRequestIdRouteHandler)
  .openapi(postFileRequestsFileRequestIdCopyRoute, postFileRequestsFileRequestIdCopyRouteHandler)
  .openapi(getFoldersFolderIdRoute, getFoldersFolderIdRouteHandler)
  .openapi(postFoldersFolderIdRoute, postFoldersFolderIdRouteHandler)
  .openapi(putFoldersFolderIdRoute, putFoldersFolderIdRouteHandler)
  .openapi(deleteFoldersFolderIdRoute, deleteFoldersFolderIdRouteHandler)
  .openapi(
    getFoldersFolderIdAppItemAssociationsRoute,
    getFoldersFolderIdAppItemAssociationsRouteHandler,
  )
  .openapi(getFoldersFolderIdItemsRoute, getFoldersFolderIdItemsRouteHandler)
  .openapi(postFoldersRoute, postFoldersRouteHandler)
  .openapi(postFoldersFolderIdCopyRoute, postFoldersFolderIdCopyRouteHandler)
  .openapi(getFoldersFolderIdCollaborationsRoute, getFoldersFolderIdCollaborationsRouteHandler)
  .openapi(getFoldersFolderIdTrashRoute, getFoldersFolderIdTrashRouteHandler)
  .openapi(deleteFoldersFolderIdTrashRoute, deleteFoldersFolderIdTrashRouteHandler)
  .openapi(getFoldersFolderIdMetadataRoute, getFoldersFolderIdMetadataRouteHandler)
  .openapi(
    getFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoRoute,
    getFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoRouteHandler,
  )
  .openapi(
    postFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoRoute,
    postFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoRouteHandler,
  )
  .openapi(
    putFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoRoute,
    putFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoRouteHandler,
  )
  .openapi(
    deleteFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoRoute,
    deleteFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoRouteHandler,
  )
  .openapi(
    getFoldersFolderIdMetadataScopeTemplateKeyRoute,
    getFoldersFolderIdMetadataScopeTemplateKeyRouteHandler,
  )
  .openapi(
    postFoldersFolderIdMetadataScopeTemplateKeyRoute,
    postFoldersFolderIdMetadataScopeTemplateKeyRouteHandler,
  )
  .openapi(
    putFoldersFolderIdMetadataScopeTemplateKeyRoute,
    putFoldersFolderIdMetadataScopeTemplateKeyRouteHandler,
  )
  .openapi(
    deleteFoldersFolderIdMetadataScopeTemplateKeyRoute,
    deleteFoldersFolderIdMetadataScopeTemplateKeyRouteHandler,
  )
  .openapi(getFoldersTrashItemsRoute, getFoldersTrashItemsRouteHandler)
  .openapi(getFoldersFolderIdWatermarkRoute, getFoldersFolderIdWatermarkRouteHandler)
  .openapi(putFoldersFolderIdWatermarkRoute, putFoldersFolderIdWatermarkRouteHandler)
  .openapi(deleteFoldersFolderIdWatermarkRoute, deleteFoldersFolderIdWatermarkRouteHandler)
  .openapi(getFolderLocksRoute, getFolderLocksRouteHandler)
  .openapi(postFolderLocksRoute, postFolderLocksRouteHandler)
  .openapi(deleteFolderLocksFolderLockIdRoute, deleteFolderLocksFolderLockIdRouteHandler)
  .openapi(getMetadataTemplatesRoute, getMetadataTemplatesRouteHandler)
  .openapi(
    getMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaRoute,
    getMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaRouteHandler,
  )
  .openapi(
    putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaAddRoute,
    putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaAddRouteHandler,
  )
  .openapi(
    putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaUpdateRoute,
    putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaUpdateRouteHandler,
  )
  .openapi(
    getMetadataTemplatesScopeTemplateKeySchemaRoute,
    getMetadataTemplatesScopeTemplateKeySchemaRouteHandler,
  )
  .openapi(
    putMetadataTemplatesScopeTemplateKeySchemaRoute,
    putMetadataTemplatesScopeTemplateKeySchemaRouteHandler,
  )
  .openapi(
    deleteMetadataTemplatesScopeTemplateKeySchemaRoute,
    deleteMetadataTemplatesScopeTemplateKeySchemaRouteHandler,
  )
  .openapi(getMetadataTemplatesTemplateIdRoute, getMetadataTemplatesTemplateIdRouteHandler)
  .openapi(getMetadataTemplatesGlobalRoute, getMetadataTemplatesGlobalRouteHandler)
  .openapi(getMetadataTemplatesEnterpriseRoute, getMetadataTemplatesEnterpriseRouteHandler)
  .openapi(postMetadataTemplatesSchemaRoute, postMetadataTemplatesSchemaRouteHandler)
  .openapi(
    postMetadataTemplatesSchemaClassificationsRoute,
    postMetadataTemplatesSchemaClassificationsRouteHandler,
  )
  .openapi(getMetadataCascadePoliciesRoute, getMetadataCascadePoliciesRouteHandler)
  .openapi(postMetadataCascadePoliciesRoute, postMetadataCascadePoliciesRouteHandler)
  .openapi(
    getMetadataCascadePoliciesMetadataCascadePolicyIdRoute,
    getMetadataCascadePoliciesMetadataCascadePolicyIdRouteHandler,
  )
  .openapi(
    deleteMetadataCascadePoliciesMetadataCascadePolicyIdRoute,
    deleteMetadataCascadePoliciesMetadataCascadePolicyIdRouteHandler,
  )
  .openapi(
    postMetadataCascadePoliciesMetadataCascadePolicyIdApplyRoute,
    postMetadataCascadePoliciesMetadataCascadePolicyIdApplyRouteHandler,
  )
  .openapi(postMetadataQueriesExecuteReadRoute, postMetadataQueriesExecuteReadRouteHandler)
  .openapi(getCommentsCommentIdRoute, getCommentsCommentIdRouteHandler)
  .openapi(putCommentsCommentIdRoute, putCommentsCommentIdRouteHandler)
  .openapi(deleteCommentsCommentIdRoute, deleteCommentsCommentIdRouteHandler)
  .openapi(postCommentsRoute, postCommentsRouteHandler)
  .openapi(getCollaborationsCollaborationIdRoute, getCollaborationsCollaborationIdRouteHandler)
  .openapi(putCollaborationsCollaborationIdRoute, putCollaborationsCollaborationIdRouteHandler)
  .openapi(
    deleteCollaborationsCollaborationIdRoute,
    deleteCollaborationsCollaborationIdRouteHandler,
  )
  .openapi(getCollaborationsRoute, getCollaborationsRouteHandler)
  .openapi(postCollaborationsRoute, postCollaborationsRouteHandler)
  .openapi(getSearchRoute, getSearchRouteHandler)
  .openapi(postTasksRoute, postTasksRouteHandler)
  .openapi(getTasksTaskIdRoute, getTasksTaskIdRouteHandler)
  .openapi(putTasksTaskIdRoute, putTasksTaskIdRouteHandler)
  .openapi(deleteTasksTaskIdRoute, deleteTasksTaskIdRouteHandler)
  .openapi(getTasksTaskIdAssignmentsRoute, getTasksTaskIdAssignmentsRouteHandler)
  .openapi(postTaskAssignmentsRoute, postTaskAssignmentsRouteHandler)
  .openapi(getTaskAssignmentsTaskAssignmentIdRoute, getTaskAssignmentsTaskAssignmentIdRouteHandler)
  .openapi(putTaskAssignmentsTaskAssignmentIdRoute, putTaskAssignmentsTaskAssignmentIdRouteHandler)
  .openapi(
    deleteTaskAssignmentsTaskAssignmentIdRoute,
    deleteTaskAssignmentsTaskAssignmentIdRouteHandler,
  )
  .openapi(getSharedItemsRoute, getSharedItemsRouteHandler)
  .openapi(getFilesFileIdGetSharedLinkRoute, getFilesFileIdGetSharedLinkRouteHandler)
  .openapi(putFilesFileIdAddSharedLinkRoute, putFilesFileIdAddSharedLinkRouteHandler)
  .openapi(putFilesFileIdUpdateSharedLinkRoute, putFilesFileIdUpdateSharedLinkRouteHandler)
  .openapi(putFilesFileIdRemoveSharedLinkRoute, putFilesFileIdRemoveSharedLinkRouteHandler)
  .openapi(getSharedItemsFoldersRoute, getSharedItemsFoldersRouteHandler)
  .openapi(getFoldersFolderIdGetSharedLinkRoute, getFoldersFolderIdGetSharedLinkRouteHandler)
  .openapi(putFoldersFolderIdAddSharedLinkRoute, putFoldersFolderIdAddSharedLinkRouteHandler)
  .openapi(putFoldersFolderIdUpdateSharedLinkRoute, putFoldersFolderIdUpdateSharedLinkRouteHandler)
  .openapi(putFoldersFolderIdRemoveSharedLinkRoute, putFoldersFolderIdRemoveSharedLinkRouteHandler)
  .openapi(postWebLinksRoute, postWebLinksRouteHandler)
  .openapi(getWebLinksWebLinkIdRoute, getWebLinksWebLinkIdRouteHandler)
  .openapi(postWebLinksWebLinkIdRoute, postWebLinksWebLinkIdRouteHandler)
  .openapi(putWebLinksWebLinkIdRoute, putWebLinksWebLinkIdRouteHandler)
  .openapi(deleteWebLinksWebLinkIdRoute, deleteWebLinksWebLinkIdRouteHandler)
  .openapi(getWebLinksWebLinkIdTrashRoute, getWebLinksWebLinkIdTrashRouteHandler)
  .openapi(deleteWebLinksWebLinkIdTrashRoute, deleteWebLinksWebLinkIdTrashRouteHandler)
  .openapi(getSharedItemsWebLinksRoute, getSharedItemsWebLinksRouteHandler)
  .openapi(getWebLinksWebLinkIdGetSharedLinkRoute, getWebLinksWebLinkIdGetSharedLinkRouteHandler)
  .openapi(putWebLinksWebLinkIdAddSharedLinkRoute, putWebLinksWebLinkIdAddSharedLinkRouteHandler)
  .openapi(
    putWebLinksWebLinkIdUpdateSharedLinkRoute,
    putWebLinksWebLinkIdUpdateSharedLinkRouteHandler,
  )
  .openapi(
    putWebLinksWebLinkIdRemoveSharedLinkRoute,
    putWebLinksWebLinkIdRemoveSharedLinkRouteHandler,
  )
  .openapi(getSharedItemsAppItemsRoute, getSharedItemsAppItemsRouteHandler)
  .openapi(getUsersRoute, getUsersRouteHandler)
  .openapi(postUsersRoute, postUsersRouteHandler)
  .openapi(getUsersMeRoute, getUsersMeRouteHandler)
  .openapi(postUsersTerminateSessionsRoute, postUsersTerminateSessionsRouteHandler)
  .openapi(getUsersUserIdRoute, getUsersUserIdRouteHandler)
  .openapi(putUsersUserIdRoute, putUsersUserIdRouteHandler)
  .openapi(deleteUsersUserIdRoute, deleteUsersUserIdRouteHandler)
  .openapi(getUsersUserIdAvatarRoute, getUsersUserIdAvatarRouteHandler)
  .openapi(postUsersUserIdAvatarRoute, postUsersUserIdAvatarRouteHandler)
  .openapi(deleteUsersUserIdAvatarRoute, deleteUsersUserIdAvatarRouteHandler)
  .openapi(putUsersUserIdFolders0Route, putUsersUserIdFolders0RouteHandler)
  .openapi(getUsersUserIdEmailAliasesRoute, getUsersUserIdEmailAliasesRouteHandler)
  .openapi(postUsersUserIdEmailAliasesRoute, postUsersUserIdEmailAliasesRouteHandler)
  .openapi(
    deleteUsersUserIdEmailAliasesEmailAliasIdRoute,
    deleteUsersUserIdEmailAliasesEmailAliasIdRouteHandler,
  )
  .openapi(getUsersUserIdMembershipsRoute, getUsersUserIdMembershipsRouteHandler)
  .openapi(postInvitesRoute, postInvitesRouteHandler)
  .openapi(getInvitesInviteIdRoute, getInvitesInviteIdRouteHandler)
  .openapi(getGroupsRoute, getGroupsRouteHandler)
  .openapi(postGroupsRoute, postGroupsRouteHandler)
  .openapi(postGroupsTerminateSessionsRoute, postGroupsTerminateSessionsRouteHandler)
  .openapi(getGroupsGroupIdRoute, getGroupsGroupIdRouteHandler)
  .openapi(putGroupsGroupIdRoute, putGroupsGroupIdRouteHandler)
  .openapi(deleteGroupsGroupIdRoute, deleteGroupsGroupIdRouteHandler)
  .openapi(getGroupsGroupIdMembershipsRoute, getGroupsGroupIdMembershipsRouteHandler)
  .openapi(getGroupsGroupIdCollaborationsRoute, getGroupsGroupIdCollaborationsRouteHandler)
  .openapi(postGroupMembershipsRoute, postGroupMembershipsRouteHandler)
  .openapi(
    getGroupMembershipsGroupMembershipIdRoute,
    getGroupMembershipsGroupMembershipIdRouteHandler,
  )
  .openapi(
    putGroupMembershipsGroupMembershipIdRoute,
    putGroupMembershipsGroupMembershipIdRouteHandler,
  )
  .openapi(
    deleteGroupMembershipsGroupMembershipIdRoute,
    deleteGroupMembershipsGroupMembershipIdRouteHandler,
  )
  .openapi(getWebhooksRoute, getWebhooksRouteHandler)
  .openapi(postWebhooksRoute, postWebhooksRouteHandler)
  .openapi(getWebhooksWebhookIdRoute, getWebhooksWebhookIdRouteHandler)
  .openapi(putWebhooksWebhookIdRoute, putWebhooksWebhookIdRouteHandler)
  .openapi(deleteWebhooksWebhookIdRoute, deleteWebhooksWebhookIdRouteHandler)
  .openapi(putSkillInvocationsSkillIdRoute, putSkillInvocationsSkillIdRouteHandler)
  .openapi(optionsEventsRoute, optionsEventsRouteHandler)
  .openapi(getEventsRoute, getEventsRouteHandler)
  .openapi(getCollectionsRoute, getCollectionsRouteHandler)
  .openapi(getCollectionsCollectionIdItemsRoute, getCollectionsCollectionIdItemsRouteHandler)
  .openapi(getCollectionsCollectionIdRoute, getCollectionsCollectionIdRouteHandler)
  .openapi(getRecentItemsRoute, getRecentItemsRouteHandler)
  .openapi(getRetentionPoliciesRoute, getRetentionPoliciesRouteHandler)
  .openapi(postRetentionPoliciesRoute, postRetentionPoliciesRouteHandler)
  .openapi(
    getRetentionPoliciesRetentionPolicyIdRoute,
    getRetentionPoliciesRetentionPolicyIdRouteHandler,
  )
  .openapi(
    putRetentionPoliciesRetentionPolicyIdRoute,
    putRetentionPoliciesRetentionPolicyIdRouteHandler,
  )
  .openapi(
    deleteRetentionPoliciesRetentionPolicyIdRoute,
    deleteRetentionPoliciesRetentionPolicyIdRouteHandler,
  )
  .openapi(
    getRetentionPoliciesRetentionPolicyIdAssignmentsRoute,
    getRetentionPoliciesRetentionPolicyIdAssignmentsRouteHandler,
  )
  .openapi(postRetentionPolicyAssignmentsRoute, postRetentionPolicyAssignmentsRouteHandler)
  .openapi(
    getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdRoute,
    getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdRouteHandler,
  )
  .openapi(
    deleteRetentionPolicyAssignmentsRetentionPolicyAssignmentIdRoute,
    deleteRetentionPolicyAssignmentsRetentionPolicyAssignmentIdRouteHandler,
  )
  .openapi(
    getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetentionRoute,
    getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetentionRouteHandler,
  )
  .openapi(
    getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetentionRoute,
    getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetentionRouteHandler,
  )
  .openapi(getLegalHoldPoliciesRoute, getLegalHoldPoliciesRouteHandler)
  .openapi(postLegalHoldPoliciesRoute, postLegalHoldPoliciesRouteHandler)
  .openapi(
    getLegalHoldPoliciesLegalHoldPolicyIdRoute,
    getLegalHoldPoliciesLegalHoldPolicyIdRouteHandler,
  )
  .openapi(
    putLegalHoldPoliciesLegalHoldPolicyIdRoute,
    putLegalHoldPoliciesLegalHoldPolicyIdRouteHandler,
  )
  .openapi(
    deleteLegalHoldPoliciesLegalHoldPolicyIdRoute,
    deleteLegalHoldPoliciesLegalHoldPolicyIdRouteHandler,
  )
  .openapi(getLegalHoldPolicyAssignmentsRoute, getLegalHoldPolicyAssignmentsRouteHandler)
  .openapi(postLegalHoldPolicyAssignmentsRoute, postLegalHoldPolicyAssignmentsRouteHandler)
  .openapi(
    getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdRoute,
    getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdRouteHandler,
  )
  .openapi(
    deleteLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdRoute,
    deleteLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdRouteHandler,
  )
  .openapi(
    getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFilesOnHoldRoute,
    getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFilesOnHoldRouteHandler,
  )
  .openapi(getFileVersionRetentionsRoute, getFileVersionRetentionsRouteHandler)
  .openapi(
    getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFileVersionsOnHoldRoute,
    getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFileVersionsOnHoldRouteHandler,
  )
  .openapi(
    getFileVersionRetentionsFileVersionRetentionIdRoute,
    getFileVersionRetentionsFileVersionRetentionIdRouteHandler,
  )
  .openapi(
    getFileVersionLegalHoldsFileVersionLegalHoldIdRoute,
    getFileVersionLegalHoldsFileVersionLegalHoldIdRouteHandler,
  )
  .openapi(getFileVersionLegalHoldsRoute, getFileVersionLegalHoldsRouteHandler)
  .openapi(
    getShieldInformationBarriersShieldInformationBarrierIdRoute,
    getShieldInformationBarriersShieldInformationBarrierIdRouteHandler,
  )
  .openapi(
    postShieldInformationBarriersChangeStatusRoute,
    postShieldInformationBarriersChangeStatusRouteHandler,
  )
  .openapi(getShieldInformationBarriersRoute, getShieldInformationBarriersRouteHandler)
  .openapi(postShieldInformationBarriersRoute, postShieldInformationBarriersRouteHandler)
  .openapi(getShieldInformationBarrierReportsRoute, getShieldInformationBarrierReportsRouteHandler)
  .openapi(
    postShieldInformationBarrierReportsRoute,
    postShieldInformationBarrierReportsRouteHandler,
  )
  .openapi(
    getShieldInformationBarrierReportsShieldInformationBarrierReportIdRoute,
    getShieldInformationBarrierReportsShieldInformationBarrierReportIdRouteHandler,
  )
  .openapi(
    getShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdRoute,
    getShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdRouteHandler,
  )
  .openapi(
    deleteShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdRoute,
    deleteShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdRouteHandler,
  )
  .openapi(
    putShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdRoute,
    putShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdRouteHandler,
  )
  .openapi(
    getShieldInformationBarrierSegmentsRoute,
    getShieldInformationBarrierSegmentsRouteHandler,
  )
  .openapi(
    postShieldInformationBarrierSegmentsRoute,
    postShieldInformationBarrierSegmentsRouteHandler,
  )
  .openapi(
    getShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdRoute,
    getShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdRouteHandler,
  )
  .openapi(
    deleteShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdRoute,
    deleteShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdRouteHandler,
  )
  .openapi(
    getShieldInformationBarrierSegmentMembersRoute,
    getShieldInformationBarrierSegmentMembersRouteHandler,
  )
  .openapi(
    postShieldInformationBarrierSegmentMembersRoute,
    postShieldInformationBarrierSegmentMembersRouteHandler,
  )
  .openapi(
    getShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdRoute,
    getShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdRouteHandler,
  )
  .openapi(
    deleteShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdRoute,
    deleteShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdRouteHandler,
  )
  .openapi(
    getShieldInformationBarrierSegmentRestrictionsRoute,
    getShieldInformationBarrierSegmentRestrictionsRouteHandler,
  )
  .openapi(
    postShieldInformationBarrierSegmentRestrictionsRoute,
    postShieldInformationBarrierSegmentRestrictionsRouteHandler,
  )
  .openapi(getDevicePinnersDevicePinnerIdRoute, getDevicePinnersDevicePinnerIdRouteHandler)
  .openapi(deleteDevicePinnersDevicePinnerIdRoute, deleteDevicePinnersDevicePinnerIdRouteHandler)
  .openapi(
    getEnterprisesEnterpriseIdDevicePinnersRoute,
    getEnterprisesEnterpriseIdDevicePinnersRouteHandler,
  )
  .openapi(getTermsOfServicesRoute, getTermsOfServicesRouteHandler)
  .openapi(postTermsOfServicesRoute, postTermsOfServicesRouteHandler)
  .openapi(getTermsOfServicesTermsOfServiceIdRoute, getTermsOfServicesTermsOfServiceIdRouteHandler)
  .openapi(putTermsOfServicesTermsOfServiceIdRoute, putTermsOfServicesTermsOfServiceIdRouteHandler)
  .openapi(getTermsOfServiceUserStatusesRoute, getTermsOfServiceUserStatusesRouteHandler)
  .openapi(postTermsOfServiceUserStatusesRoute, postTermsOfServiceUserStatusesRouteHandler)
  .openapi(
    putTermsOfServiceUserStatusesTermsOfServiceUserStatusIdRoute,
    putTermsOfServiceUserStatusesTermsOfServiceUserStatusIdRouteHandler,
  )
  .openapi(getCollaborationWhitelistEntriesRoute, getCollaborationWhitelistEntriesRouteHandler)
  .openapi(postCollaborationWhitelistEntriesRoute, postCollaborationWhitelistEntriesRouteHandler)
  .openapi(
    getCollaborationWhitelistEntriesCollaborationWhitelistEntryIdRoute,
    getCollaborationWhitelistEntriesCollaborationWhitelistEntryIdRouteHandler,
  )
  .openapi(
    deleteCollaborationWhitelistEntriesCollaborationWhitelistEntryIdRoute,
    deleteCollaborationWhitelistEntriesCollaborationWhitelistEntryIdRouteHandler,
  )
  .openapi(
    getCollaborationWhitelistExemptTargetsRoute,
    getCollaborationWhitelistExemptTargetsRouteHandler,
  )
  .openapi(
    postCollaborationWhitelistExemptTargetsRoute,
    postCollaborationWhitelistExemptTargetsRouteHandler,
  )
  .openapi(
    getCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdRoute,
    getCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdRouteHandler,
  )
  .openapi(
    deleteCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdRoute,
    deleteCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdRouteHandler,
  )
  .openapi(getStoragePoliciesRoute, getStoragePoliciesRouteHandler)
  .openapi(getStoragePoliciesStoragePolicyIdRoute, getStoragePoliciesStoragePolicyIdRouteHandler)
  .openapi(getStoragePolicyAssignmentsRoute, getStoragePolicyAssignmentsRouteHandler)
  .openapi(postStoragePolicyAssignmentsRoute, postStoragePolicyAssignmentsRouteHandler)
  .openapi(
    getStoragePolicyAssignmentsStoragePolicyAssignmentIdRoute,
    getStoragePolicyAssignmentsStoragePolicyAssignmentIdRouteHandler,
  )
  .openapi(
    putStoragePolicyAssignmentsStoragePolicyAssignmentIdRoute,
    putStoragePolicyAssignmentsStoragePolicyAssignmentIdRouteHandler,
  )
  .openapi(
    deleteStoragePolicyAssignmentsStoragePolicyAssignmentIdRoute,
    deleteStoragePolicyAssignmentsStoragePolicyAssignmentIdRouteHandler,
  )
  .openapi(postZipDownloadsRoute, postZipDownloadsRouteHandler)
  .openapi(
    getZipDownloadsZipDownloadIdContentRoute,
    getZipDownloadsZipDownloadIdContentRouteHandler,
  )
  .openapi(getZipDownloadsZipDownloadIdStatusRoute, getZipDownloadsZipDownloadIdStatusRouteHandler)
  .openapi(
    postSignRequestsSignRequestIdCancelRoute,
    postSignRequestsSignRequestIdCancelRouteHandler,
  )
  .openapi(
    postSignRequestsSignRequestIdResendRoute,
    postSignRequestsSignRequestIdResendRouteHandler,
  )
  .openapi(getSignRequestsSignRequestIdRoute, getSignRequestsSignRequestIdRouteHandler)
  .openapi(getSignRequestsRoute, getSignRequestsRouteHandler)
  .openapi(postSignRequestsRoute, postSignRequestsRouteHandler)
  .openapi(getWorkflowsRoute, getWorkflowsRouteHandler)
  .openapi(postWorkflowsWorkflowIdStartRoute, postWorkflowsWorkflowIdStartRouteHandler)
  .openapi(getSignTemplatesRoute, getSignTemplatesRouteHandler)
  .openapi(getSignTemplatesTemplateIdRoute, getSignTemplatesTemplateIdRouteHandler)
  .openapi(getIntegrationMappingsSlackRoute, getIntegrationMappingsSlackRouteHandler)
  .openapi(postIntegrationMappingsSlackRoute, postIntegrationMappingsSlackRouteHandler)
  .openapi(
    putIntegrationMappingsSlackIntegrationMappingIdRoute,
    putIntegrationMappingsSlackIntegrationMappingIdRouteHandler,
  )
  .openapi(
    deleteIntegrationMappingsSlackIntegrationMappingIdRoute,
    deleteIntegrationMappingsSlackIntegrationMappingIdRouteHandler,
  )
  .openapi(getIntegrationMappingsTeamsRoute, getIntegrationMappingsTeamsRouteHandler)
  .openapi(postIntegrationMappingsTeamsRoute, postIntegrationMappingsTeamsRouteHandler)
  .openapi(
    putIntegrationMappingsTeamsIntegrationMappingIdRoute,
    putIntegrationMappingsTeamsIntegrationMappingIdRouteHandler,
  )
  .openapi(
    deleteIntegrationMappingsTeamsIntegrationMappingIdRoute,
    deleteIntegrationMappingsTeamsIntegrationMappingIdRouteHandler,
  )
  .openapi(postAiAskRoute, postAiAskRouteHandler)
  .openapi(postAiTextGenRoute, postAiTextGenRouteHandler)
  .openapi(getAiAgentDefaultRoute, getAiAgentDefaultRouteHandler)
  .openapi(postAiExtractRoute, postAiExtractRouteHandler)
  .openapi(postAiExtractStructuredRoute, postAiExtractStructuredRouteHandler)
  .openapi(getAiAgentsRoute, getAiAgentsRouteHandler)
  .openapi(postAiAgentsRoute, postAiAgentsRouteHandler)
  .openapi(putAiAgentsAgentIdRoute, putAiAgentsAgentIdRouteHandler)
  .openapi(getAiAgentsAgentIdRoute, getAiAgentsAgentIdRouteHandler)
  .openapi(deleteAiAgentsAgentIdRoute, deleteAiAgentsAgentIdRouteHandler)
  .openapi(postMetadataTaxonomiesRoute, postMetadataTaxonomiesRouteHandler)
  .openapi(getMetadataTaxonomiesNamespaceRoute, getMetadataTaxonomiesNamespaceRouteHandler)
  .openapi(
    getMetadataTaxonomiesNamespaceTaxonomyKeyRoute,
    getMetadataTaxonomiesNamespaceTaxonomyKeyRouteHandler,
  )
  .openapi(
    patchMetadataTaxonomiesNamespaceTaxonomyKeyRoute,
    patchMetadataTaxonomiesNamespaceTaxonomyKeyRouteHandler,
  )
  .openapi(
    deleteMetadataTaxonomiesNamespaceTaxonomyKeyRoute,
    deleteMetadataTaxonomiesNamespaceTaxonomyKeyRouteHandler,
  )
  .openapi(
    postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsRoute,
    postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsRouteHandler,
  )
  .openapi(
    patchMetadataTaxonomiesNamespaceTaxonomyKeyLevelsLevelIndexRoute,
    patchMetadataTaxonomiesNamespaceTaxonomyKeyLevelsLevelIndexRouteHandler,
  )
  .openapi(
    postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsAppendRoute,
    postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsAppendRouteHandler,
  )
  .openapi(
    postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsTrimRoute,
    postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsTrimRouteHandler,
  )
  .openapi(
    getMetadataTaxonomiesNamespaceTaxonomyKeyNodesRoute,
    getMetadataTaxonomiesNamespaceTaxonomyKeyNodesRouteHandler,
  )
  .openapi(
    postMetadataTaxonomiesNamespaceTaxonomyKeyNodesRoute,
    postMetadataTaxonomiesNamespaceTaxonomyKeyNodesRouteHandler,
  )
  .openapi(
    getMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdRoute,
    getMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdRouteHandler,
  )
  .openapi(
    patchMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdRoute,
    patchMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdRouteHandler,
  )
  .openapi(
    deleteMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdRoute,
    deleteMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdRouteHandler,
  )
  .openapi(
    getMetadataTemplatesNamespaceTemplateKeyFieldsFieldKeyOptionsRoute,
    getMetadataTemplatesNamespaceTemplateKeyFieldsFieldKeyOptionsRouteHandler,
  )

export default app
