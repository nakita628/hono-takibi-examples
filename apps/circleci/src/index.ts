import { OpenAPIHono } from '@hono/zod-openapi'
import {
  postInsightsPagesProjectSlugSummaryRoute,
  getInsightsPagesProjectSlugSummaryRoute,
  getInsightsTimeSeriesProjectSlugWorkflowsWorkflowNameJobsRoute,
  getInsightsOrgSlugSummaryRoute,
  getInsightsProjectSlugBranchesRoute,
  getInsightsProjectSlugFlakyTestsRoute,
  getInsightsProjectSlugWorkflowsRoute,
  getInsightsProjectSlugWorkflowsWorkflowNameRoute,
  getInsightsProjectSlugWorkflowsWorkflowNameJobsRoute,
  getInsightsProjectSlugWorkflowsWorkflowNameSummaryRoute,
  getInsightsProjectSlugWorkflowsWorkflowNameTestMetricsRoute,
  postJobsJobIdCancelRoute,
  getMeRoute,
  getMeCollaborationsRoute,
  postOrganizationRoute,
  getOrganizationOrgSlugOrIdRoute,
  deleteOrganizationOrgSlugOrIdRoute,
  postOrganizationOrgSlugOrIdProjectRoute,
  getOrganizationOrgSlugOrIdUrlOrbAllowListRoute,
  postOrganizationOrgSlugOrIdUrlOrbAllowListRoute,
  deleteOrganizationOrgSlugOrIdUrlOrbAllowListAllowListEntryIdRoute,
  getPipelineRoute,
  postPipelineContinueRoute,
  getPipelinePipelineIdRoute,
  getPipelinePipelineIdConfigRoute,
  getPipelinePipelineIdWorkflowRoute,
  getProjectProjectSlugRoute,
  deleteProjectProjectSlugRoute,
  getProjectProjectSlugCheckoutKeyRoute,
  postProjectProjectSlugCheckoutKeyRoute,
  getProjectProjectSlugCheckoutKeyFingerprintRoute,
  deleteProjectProjectSlugCheckoutKeyFingerprintRoute,
  getProjectProjectSlugEnvvarRoute,
  postProjectProjectSlugEnvvarRoute,
  getProjectProjectSlugEnvvarNameRoute,
  deleteProjectProjectSlugEnvvarNameRoute,
  postProjectProjectSlugJobJobNumberCancelRoute,
  getProjectProjectSlugPipelineRoute,
  postProjectProjectSlugPipelineRoute,
  getProjectProjectSlugPipelineMineRoute,
  getProjectProjectSlugPipelinePipelineNumberRoute,
  getProjectProjectSlugScheduleRoute,
  postProjectProjectSlugScheduleRoute,
  deleteScheduleScheduleIdRoute,
  getScheduleScheduleIdRoute,
  patchScheduleScheduleIdRoute,
  getUserIdRoute,
  postWorkflowIdApproveApprovalRequestIdRoute,
  postWorkflowIdCancelRoute,
  getWorkflowIdJobRoute,
  postWorkflowIdRerunRoute,
  getOrgOrgIDOidcCustomClaimsRoute,
  deleteOrgOrgIDOidcCustomClaimsRoute,
  patchOrgOrgIDOidcCustomClaimsRoute,
  getOrgOrgIDProjectProjectIDOidcCustomClaimsRoute,
  deleteOrgOrgIDProjectProjectIDOidcCustomClaimsRoute,
  patchOrgOrgIDProjectProjectIDOidcCustomClaimsRoute,
  getOwnerOwnerIDContextContextDecisionRoute,
  postOwnerOwnerIDContextContextDecisionRoute,
  getOwnerOwnerIDContextContextDecisionSettingsRoute,
  patchOwnerOwnerIDContextContextDecisionSettingsRoute,
  getOwnerOwnerIDContextContextDecisionDecisionIDRoute,
  getOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundleRoute,
  getOwnerOwnerIDContextContextPolicyBundleRoute,
  postOwnerOwnerIDContextContextPolicyBundleRoute,
  getOwnerOwnerIDContextContextPolicyBundlePolicyNameRoute,
  postContextRoute,
  getContextRoute,
  getContextContextIdRoute,
  deleteContextContextIdRoute,
  getContextContextIdEnvironmentVariableRoute,
  putContextContextIdEnvironmentVariableEnvVarNameRoute,
  deleteContextContextIdEnvironmentVariableEnvVarNameRoute,
  getContextContextIdRestrictionsRoute,
  postContextContextIdRestrictionsRoute,
  deleteContextContextIdRestrictionsRestrictionIdRoute,
  getProjectProviderOrganizationProjectSettingsRoute,
  patchProjectProviderOrganizationProjectSettingsRoute,
  getOrganizationsOrgIdGroupsRoute,
  postOrganizationsOrgIdGroupsRoute,
  getOrganizationsOrgIdGroupsGroupIdRoute,
  deleteOrganizationsOrgIdGroupsGroupIdRoute,
  postOrganizationsOrgIdUsageExportJobRoute,
  getOrganizationsOrgIdUsageExportJobUsageExportJobIdRoute,
  postProjectProviderOrganizationProjectPipelineRunRoute,
  getProjectsProjectIdPipelineDefinitionsRoute,
  postProjectsProjectIdPipelineDefinitionsRoute,
  getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdRoute,
  patchProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdRoute,
  deleteProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdRoute,
  getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersRoute,
  postProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersRoute,
  getProjectsProjectIdTriggersTriggerIdRoute,
  patchProjectsProjectIdTriggersTriggerIdRoute,
  deleteProjectsProjectIdTriggersTriggerIdRoute,
  postProjectsProjectIdRollbackRoute,
  getDeployEnvironmentsRoute,
  getDeployEnvironmentsEnvironmentIdRoute,
  getDeployComponentsRoute,
  getDeployComponentsComponentIdRoute,
  getDeployComponentsComponentIdVersionsRoute,
  getWebhookRoute,
  postWebhookRoute,
  getWebhookWebhookIdRoute,
  putWebhookWebhookIdRoute,
  deleteWebhookWebhookIdRoute,
  getOtelExportersRoute,
  postOtelExportersRoute,
  deleteOtelExportersOtelExporterIdRoute,
  getPipelinePipelineIdValuesRoute,
  getWorkflowIdRoute,
  getJobsJobIdRoute,
} from './routes'
import {
  postInsightsPagesProjectSlugSummaryRouteHandler,
  getInsightsPagesProjectSlugSummaryRouteHandler,
  getInsightsTimeSeriesProjectSlugWorkflowsWorkflowNameJobsRouteHandler,
  getInsightsOrgSlugSummaryRouteHandler,
  getInsightsProjectSlugBranchesRouteHandler,
  getInsightsProjectSlugFlakyTestsRouteHandler,
  getInsightsProjectSlugWorkflowsRouteHandler,
  getInsightsProjectSlugWorkflowsWorkflowNameRouteHandler,
  getInsightsProjectSlugWorkflowsWorkflowNameJobsRouteHandler,
  getInsightsProjectSlugWorkflowsWorkflowNameSummaryRouteHandler,
  getInsightsProjectSlugWorkflowsWorkflowNameTestMetricsRouteHandler,
  postJobsJobIdCancelRouteHandler,
  getMeRouteHandler,
  getMeCollaborationsRouteHandler,
  postOrganizationRouteHandler,
  getOrganizationOrgSlugOrIdRouteHandler,
  deleteOrganizationOrgSlugOrIdRouteHandler,
  postOrganizationOrgSlugOrIdProjectRouteHandler,
  getOrganizationOrgSlugOrIdUrlOrbAllowListRouteHandler,
  postOrganizationOrgSlugOrIdUrlOrbAllowListRouteHandler,
  deleteOrganizationOrgSlugOrIdUrlOrbAllowListAllowListEntryIdRouteHandler,
  getPipelineRouteHandler,
  postPipelineContinueRouteHandler,
  getPipelinePipelineIdRouteHandler,
  getPipelinePipelineIdConfigRouteHandler,
  getPipelinePipelineIdWorkflowRouteHandler,
  getProjectProjectSlugRouteHandler,
  deleteProjectProjectSlugRouteHandler,
  getProjectProjectSlugCheckoutKeyRouteHandler,
  postProjectProjectSlugCheckoutKeyRouteHandler,
  getProjectProjectSlugCheckoutKeyFingerprintRouteHandler,
  deleteProjectProjectSlugCheckoutKeyFingerprintRouteHandler,
  getProjectProjectSlugEnvvarRouteHandler,
  postProjectProjectSlugEnvvarRouteHandler,
  getProjectProjectSlugEnvvarNameRouteHandler,
  deleteProjectProjectSlugEnvvarNameRouteHandler,
  postProjectProjectSlugJobJobNumberCancelRouteHandler,
  getProjectProjectSlugPipelineRouteHandler,
  postProjectProjectSlugPipelineRouteHandler,
  getProjectProjectSlugPipelineMineRouteHandler,
  getProjectProjectSlugPipelinePipelineNumberRouteHandler,
  getProjectProjectSlugScheduleRouteHandler,
  postProjectProjectSlugScheduleRouteHandler,
  deleteScheduleScheduleIdRouteHandler,
  getScheduleScheduleIdRouteHandler,
  patchScheduleScheduleIdRouteHandler,
  getUserIdRouteHandler,
  postWorkflowIdApproveApprovalRequestIdRouteHandler,
  postWorkflowIdCancelRouteHandler,
  getWorkflowIdJobRouteHandler,
  postWorkflowIdRerunRouteHandler,
  getOrgOrgIDOidcCustomClaimsRouteHandler,
  deleteOrgOrgIDOidcCustomClaimsRouteHandler,
  patchOrgOrgIDOidcCustomClaimsRouteHandler,
  getOrgOrgIDProjectProjectIDOidcCustomClaimsRouteHandler,
  deleteOrgOrgIDProjectProjectIDOidcCustomClaimsRouteHandler,
  patchOrgOrgIDProjectProjectIDOidcCustomClaimsRouteHandler,
  getOwnerOwnerIDContextContextDecisionRouteHandler,
  postOwnerOwnerIDContextContextDecisionRouteHandler,
  getOwnerOwnerIDContextContextDecisionSettingsRouteHandler,
  patchOwnerOwnerIDContextContextDecisionSettingsRouteHandler,
  getOwnerOwnerIDContextContextDecisionDecisionIDRouteHandler,
  getOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundleRouteHandler,
  getOwnerOwnerIDContextContextPolicyBundleRouteHandler,
  postOwnerOwnerIDContextContextPolicyBundleRouteHandler,
  getOwnerOwnerIDContextContextPolicyBundlePolicyNameRouteHandler,
  postContextRouteHandler,
  getContextRouteHandler,
  getContextContextIdRouteHandler,
  deleteContextContextIdRouteHandler,
  getContextContextIdEnvironmentVariableRouteHandler,
  putContextContextIdEnvironmentVariableEnvVarNameRouteHandler,
  deleteContextContextIdEnvironmentVariableEnvVarNameRouteHandler,
  getContextContextIdRestrictionsRouteHandler,
  postContextContextIdRestrictionsRouteHandler,
  deleteContextContextIdRestrictionsRestrictionIdRouteHandler,
  getProjectProviderOrganizationProjectSettingsRouteHandler,
  patchProjectProviderOrganizationProjectSettingsRouteHandler,
  getOrganizationsOrgIdGroupsRouteHandler,
  postOrganizationsOrgIdGroupsRouteHandler,
  getOrganizationsOrgIdGroupsGroupIdRouteHandler,
  deleteOrganizationsOrgIdGroupsGroupIdRouteHandler,
  postOrganizationsOrgIdUsageExportJobRouteHandler,
  getOrganizationsOrgIdUsageExportJobUsageExportJobIdRouteHandler,
  postProjectProviderOrganizationProjectPipelineRunRouteHandler,
  getProjectsProjectIdPipelineDefinitionsRouteHandler,
  postProjectsProjectIdPipelineDefinitionsRouteHandler,
  getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdRouteHandler,
  patchProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdRouteHandler,
  deleteProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdRouteHandler,
  getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersRouteHandler,
  postProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersRouteHandler,
  getProjectsProjectIdTriggersTriggerIdRouteHandler,
  patchProjectsProjectIdTriggersTriggerIdRouteHandler,
  deleteProjectsProjectIdTriggersTriggerIdRouteHandler,
  postProjectsProjectIdRollbackRouteHandler,
  getDeployEnvironmentsRouteHandler,
  getDeployEnvironmentsEnvironmentIdRouteHandler,
  getDeployComponentsRouteHandler,
  getDeployComponentsComponentIdRouteHandler,
  getDeployComponentsComponentIdVersionsRouteHandler,
  getWebhookRouteHandler,
  postWebhookRouteHandler,
  getWebhookWebhookIdRouteHandler,
  putWebhookWebhookIdRouteHandler,
  deleteWebhookWebhookIdRouteHandler,
  getOtelExportersRouteHandler,
  postOtelExportersRouteHandler,
  deleteOtelExportersOtelExporterIdRouteHandler,
  getPipelinePipelineIdValuesRouteHandler,
  getWorkflowIdRouteHandler,
  getJobsJobIdRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(
    postInsightsPagesProjectSlugSummaryRoute,
    postInsightsPagesProjectSlugSummaryRouteHandler,
  )
  .openapi(getInsightsPagesProjectSlugSummaryRoute, getInsightsPagesProjectSlugSummaryRouteHandler)
  .openapi(
    getInsightsTimeSeriesProjectSlugWorkflowsWorkflowNameJobsRoute,
    getInsightsTimeSeriesProjectSlugWorkflowsWorkflowNameJobsRouteHandler,
  )
  .openapi(getInsightsOrgSlugSummaryRoute, getInsightsOrgSlugSummaryRouteHandler)
  .openapi(getInsightsProjectSlugBranchesRoute, getInsightsProjectSlugBranchesRouteHandler)
  .openapi(getInsightsProjectSlugFlakyTestsRoute, getInsightsProjectSlugFlakyTestsRouteHandler)
  .openapi(getInsightsProjectSlugWorkflowsRoute, getInsightsProjectSlugWorkflowsRouteHandler)
  .openapi(
    getInsightsProjectSlugWorkflowsWorkflowNameRoute,
    getInsightsProjectSlugWorkflowsWorkflowNameRouteHandler,
  )
  .openapi(
    getInsightsProjectSlugWorkflowsWorkflowNameJobsRoute,
    getInsightsProjectSlugWorkflowsWorkflowNameJobsRouteHandler,
  )
  .openapi(
    getInsightsProjectSlugWorkflowsWorkflowNameSummaryRoute,
    getInsightsProjectSlugWorkflowsWorkflowNameSummaryRouteHandler,
  )
  .openapi(
    getInsightsProjectSlugWorkflowsWorkflowNameTestMetricsRoute,
    getInsightsProjectSlugWorkflowsWorkflowNameTestMetricsRouteHandler,
  )
  .openapi(postJobsJobIdCancelRoute, postJobsJobIdCancelRouteHandler)
  .openapi(getMeRoute, getMeRouteHandler)
  .openapi(getMeCollaborationsRoute, getMeCollaborationsRouteHandler)
  .openapi(postOrganizationRoute, postOrganizationRouteHandler)
  .openapi(getOrganizationOrgSlugOrIdRoute, getOrganizationOrgSlugOrIdRouteHandler)
  .openapi(deleteOrganizationOrgSlugOrIdRoute, deleteOrganizationOrgSlugOrIdRouteHandler)
  .openapi(postOrganizationOrgSlugOrIdProjectRoute, postOrganizationOrgSlugOrIdProjectRouteHandler)
  .openapi(
    getOrganizationOrgSlugOrIdUrlOrbAllowListRoute,
    getOrganizationOrgSlugOrIdUrlOrbAllowListRouteHandler,
  )
  .openapi(
    postOrganizationOrgSlugOrIdUrlOrbAllowListRoute,
    postOrganizationOrgSlugOrIdUrlOrbAllowListRouteHandler,
  )
  .openapi(
    deleteOrganizationOrgSlugOrIdUrlOrbAllowListAllowListEntryIdRoute,
    deleteOrganizationOrgSlugOrIdUrlOrbAllowListAllowListEntryIdRouteHandler,
  )
  .openapi(getPipelineRoute, getPipelineRouteHandler)
  .openapi(postPipelineContinueRoute, postPipelineContinueRouteHandler)
  .openapi(getPipelinePipelineIdRoute, getPipelinePipelineIdRouteHandler)
  .openapi(getPipelinePipelineIdConfigRoute, getPipelinePipelineIdConfigRouteHandler)
  .openapi(getPipelinePipelineIdWorkflowRoute, getPipelinePipelineIdWorkflowRouteHandler)
  .openapi(getProjectProjectSlugRoute, getProjectProjectSlugRouteHandler)
  .openapi(deleteProjectProjectSlugRoute, deleteProjectProjectSlugRouteHandler)
  .openapi(getProjectProjectSlugCheckoutKeyRoute, getProjectProjectSlugCheckoutKeyRouteHandler)
  .openapi(postProjectProjectSlugCheckoutKeyRoute, postProjectProjectSlugCheckoutKeyRouteHandler)
  .openapi(
    getProjectProjectSlugCheckoutKeyFingerprintRoute,
    getProjectProjectSlugCheckoutKeyFingerprintRouteHandler,
  )
  .openapi(
    deleteProjectProjectSlugCheckoutKeyFingerprintRoute,
    deleteProjectProjectSlugCheckoutKeyFingerprintRouteHandler,
  )
  .openapi(getProjectProjectSlugEnvvarRoute, getProjectProjectSlugEnvvarRouteHandler)
  .openapi(postProjectProjectSlugEnvvarRoute, postProjectProjectSlugEnvvarRouteHandler)
  .openapi(getProjectProjectSlugEnvvarNameRoute, getProjectProjectSlugEnvvarNameRouteHandler)
  .openapi(deleteProjectProjectSlugEnvvarNameRoute, deleteProjectProjectSlugEnvvarNameRouteHandler)
  .openapi(
    postProjectProjectSlugJobJobNumberCancelRoute,
    postProjectProjectSlugJobJobNumberCancelRouteHandler,
  )
  .openapi(getProjectProjectSlugPipelineRoute, getProjectProjectSlugPipelineRouteHandler)
  .openapi(postProjectProjectSlugPipelineRoute, postProjectProjectSlugPipelineRouteHandler)
  .openapi(getProjectProjectSlugPipelineMineRoute, getProjectProjectSlugPipelineMineRouteHandler)
  .openapi(
    getProjectProjectSlugPipelinePipelineNumberRoute,
    getProjectProjectSlugPipelinePipelineNumberRouteHandler,
  )
  .openapi(getProjectProjectSlugScheduleRoute, getProjectProjectSlugScheduleRouteHandler)
  .openapi(postProjectProjectSlugScheduleRoute, postProjectProjectSlugScheduleRouteHandler)
  .openapi(deleteScheduleScheduleIdRoute, deleteScheduleScheduleIdRouteHandler)
  .openapi(getScheduleScheduleIdRoute, getScheduleScheduleIdRouteHandler)
  .openapi(patchScheduleScheduleIdRoute, patchScheduleScheduleIdRouteHandler)
  .openapi(getUserIdRoute, getUserIdRouteHandler)
  .openapi(
    postWorkflowIdApproveApprovalRequestIdRoute,
    postWorkflowIdApproveApprovalRequestIdRouteHandler,
  )
  .openapi(postWorkflowIdCancelRoute, postWorkflowIdCancelRouteHandler)
  .openapi(getWorkflowIdJobRoute, getWorkflowIdJobRouteHandler)
  .openapi(postWorkflowIdRerunRoute, postWorkflowIdRerunRouteHandler)
  .openapi(getOrgOrgIDOidcCustomClaimsRoute, getOrgOrgIDOidcCustomClaimsRouteHandler)
  .openapi(deleteOrgOrgIDOidcCustomClaimsRoute, deleteOrgOrgIDOidcCustomClaimsRouteHandler)
  .openapi(patchOrgOrgIDOidcCustomClaimsRoute, patchOrgOrgIDOidcCustomClaimsRouteHandler)
  .openapi(
    getOrgOrgIDProjectProjectIDOidcCustomClaimsRoute,
    getOrgOrgIDProjectProjectIDOidcCustomClaimsRouteHandler,
  )
  .openapi(
    deleteOrgOrgIDProjectProjectIDOidcCustomClaimsRoute,
    deleteOrgOrgIDProjectProjectIDOidcCustomClaimsRouteHandler,
  )
  .openapi(
    patchOrgOrgIDProjectProjectIDOidcCustomClaimsRoute,
    patchOrgOrgIDProjectProjectIDOidcCustomClaimsRouteHandler,
  )
  .openapi(
    getOwnerOwnerIDContextContextDecisionRoute,
    getOwnerOwnerIDContextContextDecisionRouteHandler,
  )
  .openapi(
    postOwnerOwnerIDContextContextDecisionRoute,
    postOwnerOwnerIDContextContextDecisionRouteHandler,
  )
  .openapi(
    getOwnerOwnerIDContextContextDecisionSettingsRoute,
    getOwnerOwnerIDContextContextDecisionSettingsRouteHandler,
  )
  .openapi(
    patchOwnerOwnerIDContextContextDecisionSettingsRoute,
    patchOwnerOwnerIDContextContextDecisionSettingsRouteHandler,
  )
  .openapi(
    getOwnerOwnerIDContextContextDecisionDecisionIDRoute,
    getOwnerOwnerIDContextContextDecisionDecisionIDRouteHandler,
  )
  .openapi(
    getOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundleRoute,
    getOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundleRouteHandler,
  )
  .openapi(
    getOwnerOwnerIDContextContextPolicyBundleRoute,
    getOwnerOwnerIDContextContextPolicyBundleRouteHandler,
  )
  .openapi(
    postOwnerOwnerIDContextContextPolicyBundleRoute,
    postOwnerOwnerIDContextContextPolicyBundleRouteHandler,
  )
  .openapi(
    getOwnerOwnerIDContextContextPolicyBundlePolicyNameRoute,
    getOwnerOwnerIDContextContextPolicyBundlePolicyNameRouteHandler,
  )
  .openapi(postContextRoute, postContextRouteHandler)
  .openapi(getContextRoute, getContextRouteHandler)
  .openapi(getContextContextIdRoute, getContextContextIdRouteHandler)
  .openapi(deleteContextContextIdRoute, deleteContextContextIdRouteHandler)
  .openapi(
    getContextContextIdEnvironmentVariableRoute,
    getContextContextIdEnvironmentVariableRouteHandler,
  )
  .openapi(
    putContextContextIdEnvironmentVariableEnvVarNameRoute,
    putContextContextIdEnvironmentVariableEnvVarNameRouteHandler,
  )
  .openapi(
    deleteContextContextIdEnvironmentVariableEnvVarNameRoute,
    deleteContextContextIdEnvironmentVariableEnvVarNameRouteHandler,
  )
  .openapi(getContextContextIdRestrictionsRoute, getContextContextIdRestrictionsRouteHandler)
  .openapi(postContextContextIdRestrictionsRoute, postContextContextIdRestrictionsRouteHandler)
  .openapi(
    deleteContextContextIdRestrictionsRestrictionIdRoute,
    deleteContextContextIdRestrictionsRestrictionIdRouteHandler,
  )
  .openapi(
    getProjectProviderOrganizationProjectSettingsRoute,
    getProjectProviderOrganizationProjectSettingsRouteHandler,
  )
  .openapi(
    patchProjectProviderOrganizationProjectSettingsRoute,
    patchProjectProviderOrganizationProjectSettingsRouteHandler,
  )
  .openapi(getOrganizationsOrgIdGroupsRoute, getOrganizationsOrgIdGroupsRouteHandler)
  .openapi(postOrganizationsOrgIdGroupsRoute, postOrganizationsOrgIdGroupsRouteHandler)
  .openapi(getOrganizationsOrgIdGroupsGroupIdRoute, getOrganizationsOrgIdGroupsGroupIdRouteHandler)
  .openapi(
    deleteOrganizationsOrgIdGroupsGroupIdRoute,
    deleteOrganizationsOrgIdGroupsGroupIdRouteHandler,
  )
  .openapi(
    postOrganizationsOrgIdUsageExportJobRoute,
    postOrganizationsOrgIdUsageExportJobRouteHandler,
  )
  .openapi(
    getOrganizationsOrgIdUsageExportJobUsageExportJobIdRoute,
    getOrganizationsOrgIdUsageExportJobUsageExportJobIdRouteHandler,
  )
  .openapi(
    postProjectProviderOrganizationProjectPipelineRunRoute,
    postProjectProviderOrganizationProjectPipelineRunRouteHandler,
  )
  .openapi(
    getProjectsProjectIdPipelineDefinitionsRoute,
    getProjectsProjectIdPipelineDefinitionsRouteHandler,
  )
  .openapi(
    postProjectsProjectIdPipelineDefinitionsRoute,
    postProjectsProjectIdPipelineDefinitionsRouteHandler,
  )
  .openapi(
    getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdRoute,
    getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdRouteHandler,
  )
  .openapi(
    patchProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdRoute,
    patchProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdRouteHandler,
  )
  .openapi(
    deleteProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdRoute,
    deleteProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdRouteHandler,
  )
  .openapi(
    getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersRoute,
    getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersRouteHandler,
  )
  .openapi(
    postProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersRoute,
    postProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersRouteHandler,
  )
  .openapi(
    getProjectsProjectIdTriggersTriggerIdRoute,
    getProjectsProjectIdTriggersTriggerIdRouteHandler,
  )
  .openapi(
    patchProjectsProjectIdTriggersTriggerIdRoute,
    patchProjectsProjectIdTriggersTriggerIdRouteHandler,
  )
  .openapi(
    deleteProjectsProjectIdTriggersTriggerIdRoute,
    deleteProjectsProjectIdTriggersTriggerIdRouteHandler,
  )
  .openapi(postProjectsProjectIdRollbackRoute, postProjectsProjectIdRollbackRouteHandler)
  .openapi(getDeployEnvironmentsRoute, getDeployEnvironmentsRouteHandler)
  .openapi(getDeployEnvironmentsEnvironmentIdRoute, getDeployEnvironmentsEnvironmentIdRouteHandler)
  .openapi(getDeployComponentsRoute, getDeployComponentsRouteHandler)
  .openapi(getDeployComponentsComponentIdRoute, getDeployComponentsComponentIdRouteHandler)
  .openapi(
    getDeployComponentsComponentIdVersionsRoute,
    getDeployComponentsComponentIdVersionsRouteHandler,
  )
  .openapi(getWebhookRoute, getWebhookRouteHandler)
  .openapi(postWebhookRoute, postWebhookRouteHandler)
  .openapi(getWebhookWebhookIdRoute, getWebhookWebhookIdRouteHandler)
  .openapi(putWebhookWebhookIdRoute, putWebhookWebhookIdRouteHandler)
  .openapi(deleteWebhookWebhookIdRoute, deleteWebhookWebhookIdRouteHandler)
  .openapi(getOtelExportersRoute, getOtelExportersRouteHandler)
  .openapi(postOtelExportersRoute, postOtelExportersRouteHandler)
  .openapi(deleteOtelExportersOtelExporterIdRoute, deleteOtelExportersOtelExporterIdRouteHandler)
  .openapi(getPipelinePipelineIdValuesRoute, getPipelinePipelineIdValuesRouteHandler)
  .openapi(getWorkflowIdRoute, getWorkflowIdRouteHandler)
  .openapi(getJobsJobIdRoute, getJobsJobIdRouteHandler)

export default app
