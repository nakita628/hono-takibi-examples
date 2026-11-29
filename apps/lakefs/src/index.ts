import { OpenAPIHono } from '@hono/zod-openapi'
import {
  postSetupCommPrefsRoute,
  getSetupLakefsRoute,
  postSetupLakefsRoute,
  getUserRoute,
  postAuthLoginRoute,
  postAuthExternalPrincipalLoginRoute,
  postStsLoginRoute,
  getAuthUsersRoute,
  postAuthUsersRoute,
  getAuthUsersUserIdRoute,
  deleteAuthUsersUserIdRoute,
  getAuthGroupsRoute,
  postAuthGroupsRoute,
  getAuthGroupsGroupIdRoute,
  deleteAuthGroupsGroupIdRoute,
  getAuthPoliciesRoute,
  postAuthPoliciesRoute,
  getAuthPoliciesPolicyIdRoute,
  putAuthPoliciesPolicyIdRoute,
  deleteAuthPoliciesPolicyIdRoute,
  getAuthGroupsGroupIdMembersRoute,
  putAuthGroupsGroupIdMembersUserIdRoute,
  deleteAuthGroupsGroupIdMembersUserIdRoute,
  getAuthUsersUserIdCredentialsRoute,
  postAuthUsersUserIdCredentialsRoute,
  deleteAuthUsersUserIdCredentialsAccessKeyIdRoute,
  getAuthUsersUserIdCredentialsAccessKeyIdRoute,
  getAuthUsersUserIdGroupsRoute,
  getAuthUsersUserIdPoliciesRoute,
  putAuthUsersUserIdPoliciesPolicyIdRoute,
  deleteAuthUsersUserIdPoliciesPolicyIdRoute,
  postAuthUsersUserIdExternalPrincipalsRoute,
  deleteAuthUsersUserIdExternalPrincipalsRoute,
  getAuthUsersUserIdExternalPrincipalsLsRoute,
  getAuthExternalPrincipalsRoute,
  getAuthGroupsGroupIdPoliciesRoute,
  putAuthGroupsGroupIdPoliciesPolicyIdRoute,
  deleteAuthGroupsGroupIdPoliciesPolicyIdRoute,
  getRepositoriesRoute,
  postRepositoriesRoute,
  getRepositoriesRepositoryRoute,
  deleteRepositoriesRepositoryRoute,
  getRepositoriesRepositoryMetadataRoute,
  postRepositoriesRepositoryMetadataRoute,
  deleteRepositoriesRepositoryMetadataRoute,
  getRepositoriesRepositorySettingsGcRulesRoute,
  putRepositoriesRepositorySettingsGcRulesRoute,
  deleteRepositoriesRepositorySettingsGcRulesRoute,
  getRepositoriesRepositorySettingsBranchProtectionRoute,
  putRepositoriesRepositorySettingsBranchProtectionRoute,
  putRepositoriesRepositoryRefsDumpRoute,
  putRepositoriesRepositoryRefsRestoreRoute,
  postRepositoriesRepositoryDumpRoute,
  getRepositoriesRepositoryDumpRoute,
  postRepositoriesRepositoryRestoreRoute,
  getRepositoriesRepositoryRestoreRoute,
  getRepositoriesRepositoryTagsRoute,
  postRepositoriesRepositoryTagsRoute,
  getRepositoriesRepositoryTagsTagRoute,
  deleteRepositoriesRepositoryTagsTagRoute,
  getRepositoriesRepositoryBranchesRoute,
  postRepositoriesRepositoryBranchesRoute,
  getRepositoriesRepositoryRefsRefCommitsRoute,
  postRepositoriesRepositoryBranchesBranchCommitsRoute,
  postRepositoriesRepositoryCommitsRoute,
  getRepositoriesRepositoryBranchesBranchRoute,
  deleteRepositoriesRepositoryBranchesBranchRoute,
  putRepositoriesRepositoryBranchesBranchRoute,
  putRepositoriesRepositoryBranchesBranchHardResetRoute,
  postRepositoriesRepositoryBranchesBranchRevertRoute,
  postRepositoriesRepositoryBranchesBranchCherryPickRoute,
  postRepositoriesRepositoryRefsSourceRefMergeDestinationBranchRoute,
  getRepositoriesRepositoryRefsSourceRefMergeDestinationBranchRoute,
  getRepositoriesRepositoryBranchesBranchDiffRoute,
  getRepositoriesRepositoryRefsLeftRefDiffRightRefRoute,
  getRepositoriesRepositoryCommitsCommitIdRoute,
  getRepositoriesRepositoryRefsRefObjectsRoute,
  headRepositoriesRepositoryRefsRefObjectsRoute,
  postRepositoriesRepositoryBranchesBranchStagingPmpuRoute,
  putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdRoute,
  deleteRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdRoute,
  putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberRoute,
  putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberCopyRoute,
  getRepositoriesRepositoryBranchesBranchStagingBackingRoute,
  putRepositoriesRepositoryBranchesBranchStagingBackingRoute,
  getRepositoriesRepositoryBranchesBranchImportRoute,
  postRepositoriesRepositoryBranchesBranchImportRoute,
  deleteRepositoriesRepositoryBranchesBranchImportRoute,
  getRepositoriesRepositoryBranchesBranchObjectsStageAllowedRoute,
  putRepositoriesRepositoryBranchesBranchObjectsRoute,
  postRepositoriesRepositoryBranchesBranchObjectsRoute,
  deleteRepositoriesRepositoryBranchesBranchObjectsRoute,
  postRepositoriesRepositoryBranchesBranchObjectsDeleteRoute,
  postRepositoriesRepositoryBranchesBranchObjectsCopyRoute,
  getRepositoriesRepositoryRefsRefObjectsStatRoute,
  putRepositoriesRepositoryBranchesBranchObjectsStatUserMetadataRoute,
  getRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesRoute,
  getRepositoriesRepositoryRefsRefObjectsLsRoute,
  postRepositoriesRepositoryRefsBranchSymlinkRoute,
  getRepositoriesRepositoryActionsRunsRoute,
  getRepositoriesRepositoryActionsRunsRunIdRoute,
  getRepositoriesRepositoryActionsRunsRunIdHooksRoute,
  getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputRoute,
  getRepositoriesRepositoryMetadataObjectTypeObjectIdRoute,
  getRepositoriesRepositoryMetadataMetaRangeMetaRangeRoute,
  getRepositoriesRepositoryMetadataRangeRangeRoute,
  getRepositoriesRepositoryGcRulesSetAllowedRoute,
  getRepositoriesRepositoryGcRulesRoute,
  postRepositoriesRepositoryGcRulesRoute,
  deleteRepositoriesRepositoryGcRulesRoute,
  postRepositoriesRepositoryGcPrepareCommitsRoute,
  postRepositoriesRepositoryGcPrepareCommitsAsyncRoute,
  getRepositoriesRepositoryGcPrepareCommitsStatusRoute,
  postRepositoriesRepositoryGcPrepareUncommitedRoute,
  getRepositoriesRepositoryBranchProtectionSetAllowedRoute,
  getRepositoriesRepositoryBranchProtectionRoute,
  postRepositoriesRepositoryBranchProtectionRoute,
  deleteRepositoriesRepositoryBranchProtectionRoute,
  getRepositoriesRepositoryPullsRoute,
  postRepositoriesRepositoryPullsRoute,
  getRepositoriesRepositoryPullsPullRequestRoute,
  patchRepositoriesRepositoryPullsPullRequestRoute,
  putRepositoriesRepositoryPullsPullRequestMergeRoute,
  getHealthcheckRoute,
  getConfigRoute,
  getConfigVersionRoute,
  getConfigStorageRoute,
  getConfigGarbageCollectionRoute,
  postStatisticsRoute,
  getUsageReportSummaryRoute,
} from './routes'
import {
  postSetupCommPrefsRouteHandler,
  getSetupLakefsRouteHandler,
  postSetupLakefsRouteHandler,
  getUserRouteHandler,
  postAuthLoginRouteHandler,
  postAuthExternalPrincipalLoginRouteHandler,
  postStsLoginRouteHandler,
  getAuthUsersRouteHandler,
  postAuthUsersRouteHandler,
  getAuthUsersUserIdRouteHandler,
  deleteAuthUsersUserIdRouteHandler,
  getAuthGroupsRouteHandler,
  postAuthGroupsRouteHandler,
  getAuthGroupsGroupIdRouteHandler,
  deleteAuthGroupsGroupIdRouteHandler,
  getAuthPoliciesRouteHandler,
  postAuthPoliciesRouteHandler,
  getAuthPoliciesPolicyIdRouteHandler,
  putAuthPoliciesPolicyIdRouteHandler,
  deleteAuthPoliciesPolicyIdRouteHandler,
  getAuthGroupsGroupIdMembersRouteHandler,
  putAuthGroupsGroupIdMembersUserIdRouteHandler,
  deleteAuthGroupsGroupIdMembersUserIdRouteHandler,
  getAuthUsersUserIdCredentialsRouteHandler,
  postAuthUsersUserIdCredentialsRouteHandler,
  deleteAuthUsersUserIdCredentialsAccessKeyIdRouteHandler,
  getAuthUsersUserIdCredentialsAccessKeyIdRouteHandler,
  getAuthUsersUserIdGroupsRouteHandler,
  getAuthUsersUserIdPoliciesRouteHandler,
  putAuthUsersUserIdPoliciesPolicyIdRouteHandler,
  deleteAuthUsersUserIdPoliciesPolicyIdRouteHandler,
  postAuthUsersUserIdExternalPrincipalsRouteHandler,
  deleteAuthUsersUserIdExternalPrincipalsRouteHandler,
  getAuthUsersUserIdExternalPrincipalsLsRouteHandler,
  getAuthExternalPrincipalsRouteHandler,
  getAuthGroupsGroupIdPoliciesRouteHandler,
  putAuthGroupsGroupIdPoliciesPolicyIdRouteHandler,
  deleteAuthGroupsGroupIdPoliciesPolicyIdRouteHandler,
  getRepositoriesRouteHandler,
  postRepositoriesRouteHandler,
  getRepositoriesRepositoryRouteHandler,
  deleteRepositoriesRepositoryRouteHandler,
  getRepositoriesRepositoryMetadataRouteHandler,
  postRepositoriesRepositoryMetadataRouteHandler,
  deleteRepositoriesRepositoryMetadataRouteHandler,
  getRepositoriesRepositorySettingsGcRulesRouteHandler,
  putRepositoriesRepositorySettingsGcRulesRouteHandler,
  deleteRepositoriesRepositorySettingsGcRulesRouteHandler,
  getRepositoriesRepositorySettingsBranchProtectionRouteHandler,
  putRepositoriesRepositorySettingsBranchProtectionRouteHandler,
  putRepositoriesRepositoryRefsDumpRouteHandler,
  putRepositoriesRepositoryRefsRestoreRouteHandler,
  postRepositoriesRepositoryDumpRouteHandler,
  getRepositoriesRepositoryDumpRouteHandler,
  postRepositoriesRepositoryRestoreRouteHandler,
  getRepositoriesRepositoryRestoreRouteHandler,
  getRepositoriesRepositoryTagsRouteHandler,
  postRepositoriesRepositoryTagsRouteHandler,
  getRepositoriesRepositoryTagsTagRouteHandler,
  deleteRepositoriesRepositoryTagsTagRouteHandler,
  getRepositoriesRepositoryBranchesRouteHandler,
  postRepositoriesRepositoryBranchesRouteHandler,
  getRepositoriesRepositoryRefsRefCommitsRouteHandler,
  postRepositoriesRepositoryBranchesBranchCommitsRouteHandler,
  postRepositoriesRepositoryCommitsRouteHandler,
  getRepositoriesRepositoryBranchesBranchRouteHandler,
  deleteRepositoriesRepositoryBranchesBranchRouteHandler,
  putRepositoriesRepositoryBranchesBranchRouteHandler,
  putRepositoriesRepositoryBranchesBranchHardResetRouteHandler,
  postRepositoriesRepositoryBranchesBranchRevertRouteHandler,
  postRepositoriesRepositoryBranchesBranchCherryPickRouteHandler,
  postRepositoriesRepositoryRefsSourceRefMergeDestinationBranchRouteHandler,
  getRepositoriesRepositoryRefsSourceRefMergeDestinationBranchRouteHandler,
  getRepositoriesRepositoryBranchesBranchDiffRouteHandler,
  getRepositoriesRepositoryRefsLeftRefDiffRightRefRouteHandler,
  getRepositoriesRepositoryCommitsCommitIdRouteHandler,
  getRepositoriesRepositoryRefsRefObjectsRouteHandler,
  headRepositoriesRepositoryRefsRefObjectsRouteHandler,
  postRepositoriesRepositoryBranchesBranchStagingPmpuRouteHandler,
  putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdRouteHandler,
  deleteRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdRouteHandler,
  putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberRouteHandler,
  putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberCopyRouteHandler,
  getRepositoriesRepositoryBranchesBranchStagingBackingRouteHandler,
  putRepositoriesRepositoryBranchesBranchStagingBackingRouteHandler,
  getRepositoriesRepositoryBranchesBranchImportRouteHandler,
  postRepositoriesRepositoryBranchesBranchImportRouteHandler,
  deleteRepositoriesRepositoryBranchesBranchImportRouteHandler,
  getRepositoriesRepositoryBranchesBranchObjectsStageAllowedRouteHandler,
  putRepositoriesRepositoryBranchesBranchObjectsRouteHandler,
  postRepositoriesRepositoryBranchesBranchObjectsRouteHandler,
  deleteRepositoriesRepositoryBranchesBranchObjectsRouteHandler,
  postRepositoriesRepositoryBranchesBranchObjectsDeleteRouteHandler,
  postRepositoriesRepositoryBranchesBranchObjectsCopyRouteHandler,
  getRepositoriesRepositoryRefsRefObjectsStatRouteHandler,
  putRepositoriesRepositoryBranchesBranchObjectsStatUserMetadataRouteHandler,
  getRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesRouteHandler,
  getRepositoriesRepositoryRefsRefObjectsLsRouteHandler,
  postRepositoriesRepositoryRefsBranchSymlinkRouteHandler,
  getRepositoriesRepositoryActionsRunsRouteHandler,
  getRepositoriesRepositoryActionsRunsRunIdRouteHandler,
  getRepositoriesRepositoryActionsRunsRunIdHooksRouteHandler,
  getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputRouteHandler,
  getRepositoriesRepositoryMetadataObjectTypeObjectIdRouteHandler,
  getRepositoriesRepositoryMetadataMetaRangeMetaRangeRouteHandler,
  getRepositoriesRepositoryMetadataRangeRangeRouteHandler,
  getRepositoriesRepositoryGcRulesSetAllowedRouteHandler,
  getRepositoriesRepositoryGcRulesRouteHandler,
  postRepositoriesRepositoryGcRulesRouteHandler,
  deleteRepositoriesRepositoryGcRulesRouteHandler,
  postRepositoriesRepositoryGcPrepareCommitsRouteHandler,
  postRepositoriesRepositoryGcPrepareCommitsAsyncRouteHandler,
  getRepositoriesRepositoryGcPrepareCommitsStatusRouteHandler,
  postRepositoriesRepositoryGcPrepareUncommitedRouteHandler,
  getRepositoriesRepositoryBranchProtectionSetAllowedRouteHandler,
  getRepositoriesRepositoryBranchProtectionRouteHandler,
  postRepositoriesRepositoryBranchProtectionRouteHandler,
  deleteRepositoriesRepositoryBranchProtectionRouteHandler,
  getRepositoriesRepositoryPullsRouteHandler,
  postRepositoriesRepositoryPullsRouteHandler,
  getRepositoriesRepositoryPullsPullRequestRouteHandler,
  patchRepositoriesRepositoryPullsPullRequestRouteHandler,
  putRepositoriesRepositoryPullsPullRequestMergeRouteHandler,
  getHealthcheckRouteHandler,
  getConfigRouteHandler,
  getConfigVersionRouteHandler,
  getConfigStorageRouteHandler,
  getConfigGarbageCollectionRouteHandler,
  postStatisticsRouteHandler,
  getUsageReportSummaryRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(postSetupCommPrefsRoute, postSetupCommPrefsRouteHandler)
  .openapi(getSetupLakefsRoute, getSetupLakefsRouteHandler)
  .openapi(postSetupLakefsRoute, postSetupLakefsRouteHandler)
  .openapi(getUserRoute, getUserRouteHandler)
  .openapi(postAuthLoginRoute, postAuthLoginRouteHandler)
  .openapi(postAuthExternalPrincipalLoginRoute, postAuthExternalPrincipalLoginRouteHandler)
  .openapi(postStsLoginRoute, postStsLoginRouteHandler)
  .openapi(getAuthUsersRoute, getAuthUsersRouteHandler)
  .openapi(postAuthUsersRoute, postAuthUsersRouteHandler)
  .openapi(getAuthUsersUserIdRoute, getAuthUsersUserIdRouteHandler)
  .openapi(deleteAuthUsersUserIdRoute, deleteAuthUsersUserIdRouteHandler)
  .openapi(getAuthGroupsRoute, getAuthGroupsRouteHandler)
  .openapi(postAuthGroupsRoute, postAuthGroupsRouteHandler)
  .openapi(getAuthGroupsGroupIdRoute, getAuthGroupsGroupIdRouteHandler)
  .openapi(deleteAuthGroupsGroupIdRoute, deleteAuthGroupsGroupIdRouteHandler)
  .openapi(getAuthPoliciesRoute, getAuthPoliciesRouteHandler)
  .openapi(postAuthPoliciesRoute, postAuthPoliciesRouteHandler)
  .openapi(getAuthPoliciesPolicyIdRoute, getAuthPoliciesPolicyIdRouteHandler)
  .openapi(putAuthPoliciesPolicyIdRoute, putAuthPoliciesPolicyIdRouteHandler)
  .openapi(deleteAuthPoliciesPolicyIdRoute, deleteAuthPoliciesPolicyIdRouteHandler)
  .openapi(getAuthGroupsGroupIdMembersRoute, getAuthGroupsGroupIdMembersRouteHandler)
  .openapi(putAuthGroupsGroupIdMembersUserIdRoute, putAuthGroupsGroupIdMembersUserIdRouteHandler)
  .openapi(
    deleteAuthGroupsGroupIdMembersUserIdRoute,
    deleteAuthGroupsGroupIdMembersUserIdRouteHandler,
  )
  .openapi(getAuthUsersUserIdCredentialsRoute, getAuthUsersUserIdCredentialsRouteHandler)
  .openapi(postAuthUsersUserIdCredentialsRoute, postAuthUsersUserIdCredentialsRouteHandler)
  .openapi(
    deleteAuthUsersUserIdCredentialsAccessKeyIdRoute,
    deleteAuthUsersUserIdCredentialsAccessKeyIdRouteHandler,
  )
  .openapi(
    getAuthUsersUserIdCredentialsAccessKeyIdRoute,
    getAuthUsersUserIdCredentialsAccessKeyIdRouteHandler,
  )
  .openapi(getAuthUsersUserIdGroupsRoute, getAuthUsersUserIdGroupsRouteHandler)
  .openapi(getAuthUsersUserIdPoliciesRoute, getAuthUsersUserIdPoliciesRouteHandler)
  .openapi(putAuthUsersUserIdPoliciesPolicyIdRoute, putAuthUsersUserIdPoliciesPolicyIdRouteHandler)
  .openapi(
    deleteAuthUsersUserIdPoliciesPolicyIdRoute,
    deleteAuthUsersUserIdPoliciesPolicyIdRouteHandler,
  )
  .openapi(
    postAuthUsersUserIdExternalPrincipalsRoute,
    postAuthUsersUserIdExternalPrincipalsRouteHandler,
  )
  .openapi(
    deleteAuthUsersUserIdExternalPrincipalsRoute,
    deleteAuthUsersUserIdExternalPrincipalsRouteHandler,
  )
  .openapi(
    getAuthUsersUserIdExternalPrincipalsLsRoute,
    getAuthUsersUserIdExternalPrincipalsLsRouteHandler,
  )
  .openapi(getAuthExternalPrincipalsRoute, getAuthExternalPrincipalsRouteHandler)
  .openapi(getAuthGroupsGroupIdPoliciesRoute, getAuthGroupsGroupIdPoliciesRouteHandler)
  .openapi(
    putAuthGroupsGroupIdPoliciesPolicyIdRoute,
    putAuthGroupsGroupIdPoliciesPolicyIdRouteHandler,
  )
  .openapi(
    deleteAuthGroupsGroupIdPoliciesPolicyIdRoute,
    deleteAuthGroupsGroupIdPoliciesPolicyIdRouteHandler,
  )
  .openapi(getRepositoriesRoute, getRepositoriesRouteHandler)
  .openapi(postRepositoriesRoute, postRepositoriesRouteHandler)
  .openapi(getRepositoriesRepositoryRoute, getRepositoriesRepositoryRouteHandler)
  .openapi(deleteRepositoriesRepositoryRoute, deleteRepositoriesRepositoryRouteHandler)
  .openapi(getRepositoriesRepositoryMetadataRoute, getRepositoriesRepositoryMetadataRouteHandler)
  .openapi(postRepositoriesRepositoryMetadataRoute, postRepositoriesRepositoryMetadataRouteHandler)
  .openapi(
    deleteRepositoriesRepositoryMetadataRoute,
    deleteRepositoriesRepositoryMetadataRouteHandler,
  )
  .openapi(
    getRepositoriesRepositorySettingsGcRulesRoute,
    getRepositoriesRepositorySettingsGcRulesRouteHandler,
  )
  .openapi(
    putRepositoriesRepositorySettingsGcRulesRoute,
    putRepositoriesRepositorySettingsGcRulesRouteHandler,
  )
  .openapi(
    deleteRepositoriesRepositorySettingsGcRulesRoute,
    deleteRepositoriesRepositorySettingsGcRulesRouteHandler,
  )
  .openapi(
    getRepositoriesRepositorySettingsBranchProtectionRoute,
    getRepositoriesRepositorySettingsBranchProtectionRouteHandler,
  )
  .openapi(
    putRepositoriesRepositorySettingsBranchProtectionRoute,
    putRepositoriesRepositorySettingsBranchProtectionRouteHandler,
  )
  .openapi(putRepositoriesRepositoryRefsDumpRoute, putRepositoriesRepositoryRefsDumpRouteHandler)
  .openapi(
    putRepositoriesRepositoryRefsRestoreRoute,
    putRepositoriesRepositoryRefsRestoreRouteHandler,
  )
  .openapi(postRepositoriesRepositoryDumpRoute, postRepositoriesRepositoryDumpRouteHandler)
  .openapi(getRepositoriesRepositoryDumpRoute, getRepositoriesRepositoryDumpRouteHandler)
  .openapi(postRepositoriesRepositoryRestoreRoute, postRepositoriesRepositoryRestoreRouteHandler)
  .openapi(getRepositoriesRepositoryRestoreRoute, getRepositoriesRepositoryRestoreRouteHandler)
  .openapi(getRepositoriesRepositoryTagsRoute, getRepositoriesRepositoryTagsRouteHandler)
  .openapi(postRepositoriesRepositoryTagsRoute, postRepositoriesRepositoryTagsRouteHandler)
  .openapi(getRepositoriesRepositoryTagsTagRoute, getRepositoriesRepositoryTagsTagRouteHandler)
  .openapi(
    deleteRepositoriesRepositoryTagsTagRoute,
    deleteRepositoriesRepositoryTagsTagRouteHandler,
  )
  .openapi(getRepositoriesRepositoryBranchesRoute, getRepositoriesRepositoryBranchesRouteHandler)
  .openapi(postRepositoriesRepositoryBranchesRoute, postRepositoriesRepositoryBranchesRouteHandler)
  .openapi(
    getRepositoriesRepositoryRefsRefCommitsRoute,
    getRepositoriesRepositoryRefsRefCommitsRouteHandler,
  )
  .openapi(
    postRepositoriesRepositoryBranchesBranchCommitsRoute,
    postRepositoriesRepositoryBranchesBranchCommitsRouteHandler,
  )
  .openapi(postRepositoriesRepositoryCommitsRoute, postRepositoriesRepositoryCommitsRouteHandler)
  .openapi(
    getRepositoriesRepositoryBranchesBranchRoute,
    getRepositoriesRepositoryBranchesBranchRouteHandler,
  )
  .openapi(
    deleteRepositoriesRepositoryBranchesBranchRoute,
    deleteRepositoriesRepositoryBranchesBranchRouteHandler,
  )
  .openapi(
    putRepositoriesRepositoryBranchesBranchRoute,
    putRepositoriesRepositoryBranchesBranchRouteHandler,
  )
  .openapi(
    putRepositoriesRepositoryBranchesBranchHardResetRoute,
    putRepositoriesRepositoryBranchesBranchHardResetRouteHandler,
  )
  .openapi(
    postRepositoriesRepositoryBranchesBranchRevertRoute,
    postRepositoriesRepositoryBranchesBranchRevertRouteHandler,
  )
  .openapi(
    postRepositoriesRepositoryBranchesBranchCherryPickRoute,
    postRepositoriesRepositoryBranchesBranchCherryPickRouteHandler,
  )
  .openapi(
    postRepositoriesRepositoryRefsSourceRefMergeDestinationBranchRoute,
    postRepositoriesRepositoryRefsSourceRefMergeDestinationBranchRouteHandler,
  )
  .openapi(
    getRepositoriesRepositoryRefsSourceRefMergeDestinationBranchRoute,
    getRepositoriesRepositoryRefsSourceRefMergeDestinationBranchRouteHandler,
  )
  .openapi(
    getRepositoriesRepositoryBranchesBranchDiffRoute,
    getRepositoriesRepositoryBranchesBranchDiffRouteHandler,
  )
  .openapi(
    getRepositoriesRepositoryRefsLeftRefDiffRightRefRoute,
    getRepositoriesRepositoryRefsLeftRefDiffRightRefRouteHandler,
  )
  .openapi(
    getRepositoriesRepositoryCommitsCommitIdRoute,
    getRepositoriesRepositoryCommitsCommitIdRouteHandler,
  )
  .openapi(
    getRepositoriesRepositoryRefsRefObjectsRoute,
    getRepositoriesRepositoryRefsRefObjectsRouteHandler,
  )
  .openapi(
    headRepositoriesRepositoryRefsRefObjectsRoute,
    headRepositoriesRepositoryRefsRefObjectsRouteHandler,
  )
  .openapi(
    postRepositoriesRepositoryBranchesBranchStagingPmpuRoute,
    postRepositoriesRepositoryBranchesBranchStagingPmpuRouteHandler,
  )
  .openapi(
    putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdRoute,
    putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdRouteHandler,
  )
  .openapi(
    deleteRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdRoute,
    deleteRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdRouteHandler,
  )
  .openapi(
    putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberRoute,
    putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberRouteHandler,
  )
  .openapi(
    putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberCopyRoute,
    putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberCopyRouteHandler,
  )
  .openapi(
    getRepositoriesRepositoryBranchesBranchStagingBackingRoute,
    getRepositoriesRepositoryBranchesBranchStagingBackingRouteHandler,
  )
  .openapi(
    putRepositoriesRepositoryBranchesBranchStagingBackingRoute,
    putRepositoriesRepositoryBranchesBranchStagingBackingRouteHandler,
  )
  .openapi(
    getRepositoriesRepositoryBranchesBranchImportRoute,
    getRepositoriesRepositoryBranchesBranchImportRouteHandler,
  )
  .openapi(
    postRepositoriesRepositoryBranchesBranchImportRoute,
    postRepositoriesRepositoryBranchesBranchImportRouteHandler,
  )
  .openapi(
    deleteRepositoriesRepositoryBranchesBranchImportRoute,
    deleteRepositoriesRepositoryBranchesBranchImportRouteHandler,
  )
  .openapi(
    getRepositoriesRepositoryBranchesBranchObjectsStageAllowedRoute,
    getRepositoriesRepositoryBranchesBranchObjectsStageAllowedRouteHandler,
  )
  .openapi(
    putRepositoriesRepositoryBranchesBranchObjectsRoute,
    putRepositoriesRepositoryBranchesBranchObjectsRouteHandler,
  )
  .openapi(
    postRepositoriesRepositoryBranchesBranchObjectsRoute,
    postRepositoriesRepositoryBranchesBranchObjectsRouteHandler,
  )
  .openapi(
    deleteRepositoriesRepositoryBranchesBranchObjectsRoute,
    deleteRepositoriesRepositoryBranchesBranchObjectsRouteHandler,
  )
  .openapi(
    postRepositoriesRepositoryBranchesBranchObjectsDeleteRoute,
    postRepositoriesRepositoryBranchesBranchObjectsDeleteRouteHandler,
  )
  .openapi(
    postRepositoriesRepositoryBranchesBranchObjectsCopyRoute,
    postRepositoriesRepositoryBranchesBranchObjectsCopyRouteHandler,
  )
  .openapi(
    getRepositoriesRepositoryRefsRefObjectsStatRoute,
    getRepositoriesRepositoryRefsRefObjectsStatRouteHandler,
  )
  .openapi(
    putRepositoriesRepositoryBranchesBranchObjectsStatUserMetadataRoute,
    putRepositoriesRepositoryBranchesBranchObjectsStatUserMetadataRouteHandler,
  )
  .openapi(
    getRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesRoute,
    getRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesRouteHandler,
  )
  .openapi(
    getRepositoriesRepositoryRefsRefObjectsLsRoute,
    getRepositoriesRepositoryRefsRefObjectsLsRouteHandler,
  )
  .openapi(
    postRepositoriesRepositoryRefsBranchSymlinkRoute,
    postRepositoriesRepositoryRefsBranchSymlinkRouteHandler,
  )
  .openapi(
    getRepositoriesRepositoryActionsRunsRoute,
    getRepositoriesRepositoryActionsRunsRouteHandler,
  )
  .openapi(
    getRepositoriesRepositoryActionsRunsRunIdRoute,
    getRepositoriesRepositoryActionsRunsRunIdRouteHandler,
  )
  .openapi(
    getRepositoriesRepositoryActionsRunsRunIdHooksRoute,
    getRepositoriesRepositoryActionsRunsRunIdHooksRouteHandler,
  )
  .openapi(
    getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputRoute,
    getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputRouteHandler,
  )
  .openapi(
    getRepositoriesRepositoryMetadataObjectTypeObjectIdRoute,
    getRepositoriesRepositoryMetadataObjectTypeObjectIdRouteHandler,
  )
  .openapi(
    getRepositoriesRepositoryMetadataMetaRangeMetaRangeRoute,
    getRepositoriesRepositoryMetadataMetaRangeMetaRangeRouteHandler,
  )
  .openapi(
    getRepositoriesRepositoryMetadataRangeRangeRoute,
    getRepositoriesRepositoryMetadataRangeRangeRouteHandler,
  )
  .openapi(
    getRepositoriesRepositoryGcRulesSetAllowedRoute,
    getRepositoriesRepositoryGcRulesSetAllowedRouteHandler,
  )
  .openapi(getRepositoriesRepositoryGcRulesRoute, getRepositoriesRepositoryGcRulesRouteHandler)
  .openapi(postRepositoriesRepositoryGcRulesRoute, postRepositoriesRepositoryGcRulesRouteHandler)
  .openapi(
    deleteRepositoriesRepositoryGcRulesRoute,
    deleteRepositoriesRepositoryGcRulesRouteHandler,
  )
  .openapi(
    postRepositoriesRepositoryGcPrepareCommitsRoute,
    postRepositoriesRepositoryGcPrepareCommitsRouteHandler,
  )
  .openapi(
    postRepositoriesRepositoryGcPrepareCommitsAsyncRoute,
    postRepositoriesRepositoryGcPrepareCommitsAsyncRouteHandler,
  )
  .openapi(
    getRepositoriesRepositoryGcPrepareCommitsStatusRoute,
    getRepositoriesRepositoryGcPrepareCommitsStatusRouteHandler,
  )
  .openapi(
    postRepositoriesRepositoryGcPrepareUncommitedRoute,
    postRepositoriesRepositoryGcPrepareUncommitedRouteHandler,
  )
  .openapi(
    getRepositoriesRepositoryBranchProtectionSetAllowedRoute,
    getRepositoriesRepositoryBranchProtectionSetAllowedRouteHandler,
  )
  .openapi(
    getRepositoriesRepositoryBranchProtectionRoute,
    getRepositoriesRepositoryBranchProtectionRouteHandler,
  )
  .openapi(
    postRepositoriesRepositoryBranchProtectionRoute,
    postRepositoriesRepositoryBranchProtectionRouteHandler,
  )
  .openapi(
    deleteRepositoriesRepositoryBranchProtectionRoute,
    deleteRepositoriesRepositoryBranchProtectionRouteHandler,
  )
  .openapi(getRepositoriesRepositoryPullsRoute, getRepositoriesRepositoryPullsRouteHandler)
  .openapi(postRepositoriesRepositoryPullsRoute, postRepositoriesRepositoryPullsRouteHandler)
  .openapi(
    getRepositoriesRepositoryPullsPullRequestRoute,
    getRepositoriesRepositoryPullsPullRequestRouteHandler,
  )
  .openapi(
    patchRepositoriesRepositoryPullsPullRequestRoute,
    patchRepositoriesRepositoryPullsPullRequestRouteHandler,
  )
  .openapi(
    putRepositoriesRepositoryPullsPullRequestMergeRoute,
    putRepositoriesRepositoryPullsPullRequestMergeRouteHandler,
  )
  .openapi(getHealthcheckRoute, getHealthcheckRouteHandler)
  .openapi(getConfigRoute, getConfigRouteHandler)
  .openapi(getConfigVersionRoute, getConfigVersionRouteHandler)
  .openapi(getConfigStorageRoute, getConfigStorageRouteHandler)
  .openapi(getConfigGarbageCollectionRoute, getConfigGarbageCollectionRouteHandler)
  .openapi(postStatisticsRoute, postStatisticsRouteHandler)
  .openapi(getUsageReportSummaryRoute, getUsageReportSummaryRouteHandler)

export default app
