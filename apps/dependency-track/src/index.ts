import { OpenAPIHono } from '@hono/zod-openapi'
import {
  postComponentsRoute,
  getComponentsRoute,
  getExtensionPointsRoute,
  getExtensionPointsExtensionPointNameExtensionsRoute,
  getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigRoute,
  putExtensionPointsExtensionPointNameExtensionsExtensionNameConfigRoute,
  getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigSchemaRoute,
  postExtensionPointsExtensionPointNameExtensionsExtensionNameTestRoute,
  postKevDataSourcesNameMirrorRunsRoute,
  getKevDataSourcesNameMirrorRunsLatestRoute,
  postOauthTokenRoute,
  getProjectsRoute,
  postProjectsUuidCloneRoute,
  getProjectsUuidComponentsRoute,
  getProjectsUuidDependencyGraphRoute,
  getSecretsRoute,
  postSecretsRoute,
  getSecretsNameRoute,
  patchSecretsNameRoute,
  deleteSecretsNameRoute,
  getServiceAccountsRoute,
  postServiceAccountsRoute,
  getServiceAccountsNameRoute,
  patchServiceAccountsNameRoute,
  deleteServiceAccountsNameRoute,
  getServiceAccountsNameApiKeysRoute,
  postServiceAccountsNameApiKeysRoute,
  deleteServiceAccountsNameApiKeysPublicIdRoute,
  getServiceAccountsNameWorkloadIdentityBindingsRoute,
  postServiceAccountsNameWorkloadIdentityBindingsRoute,
  deleteServiceAccountsNameWorkloadIdentityBindingsBindingIdRoute,
  getWorkloadIdentityProvidersRoute,
  postWorkloadIdentityProvidersRoute,
  getWorkloadIdentityProvidersNameRoute,
  patchWorkloadIdentityProvidersNameRoute,
  deleteWorkloadIdentityProvidersNameRoute,
  getVulnPoliciesRoute,
  postVulnPoliciesRoute,
  getVulnPoliciesUuidRoute,
  putVulnPoliciesUuidRoute,
  deleteVulnPoliciesUuidRoute,
  getVulnPolicyBundlesRoute,
  deleteVulnPolicyBundlesUuidRoute,
  postVulnPolicyBundlesUuidSyncRunsRoute,
  getVulnPolicyBundlesUuidSyncRunsLatestRoute,
  postVulnDataSourcesNameMirrorRunsRoute,
  getVulnDataSourcesNameMirrorRunsLatestRoute,
  getVulnsSourceVulnIdKevAssertionsRoute,
  getInternalSystemCapabilitiesRoute,
  getInternalSystemCapabilitiesPublicRoute,
  getInternalTaskQueuesTypeRoute,
  patchInternalTaskQueuesTypeNameRoute,
  getInternalWorkflowInstancesIdRoute,
  getInternalWorkflowRunsRoute,
  getInternalWorkflowRunsIdRoute,
  getInternalWorkflowRunsIdEventsRoute,
} from './routes'
import {
  postComponentsRouteHandler,
  getComponentsRouteHandler,
  getExtensionPointsRouteHandler,
  getExtensionPointsExtensionPointNameExtensionsRouteHandler,
  getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigRouteHandler,
  putExtensionPointsExtensionPointNameExtensionsExtensionNameConfigRouteHandler,
  getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigSchemaRouteHandler,
  postExtensionPointsExtensionPointNameExtensionsExtensionNameTestRouteHandler,
  postKevDataSourcesNameMirrorRunsRouteHandler,
  getKevDataSourcesNameMirrorRunsLatestRouteHandler,
  postOauthTokenRouteHandler,
  getProjectsRouteHandler,
  postProjectsUuidCloneRouteHandler,
  getProjectsUuidComponentsRouteHandler,
  getProjectsUuidDependencyGraphRouteHandler,
  getSecretsRouteHandler,
  postSecretsRouteHandler,
  getSecretsNameRouteHandler,
  patchSecretsNameRouteHandler,
  deleteSecretsNameRouteHandler,
  getServiceAccountsRouteHandler,
  postServiceAccountsRouteHandler,
  getServiceAccountsNameRouteHandler,
  patchServiceAccountsNameRouteHandler,
  deleteServiceAccountsNameRouteHandler,
  getServiceAccountsNameApiKeysRouteHandler,
  postServiceAccountsNameApiKeysRouteHandler,
  deleteServiceAccountsNameApiKeysPublicIdRouteHandler,
  getServiceAccountsNameWorkloadIdentityBindingsRouteHandler,
  postServiceAccountsNameWorkloadIdentityBindingsRouteHandler,
  deleteServiceAccountsNameWorkloadIdentityBindingsBindingIdRouteHandler,
  getWorkloadIdentityProvidersRouteHandler,
  postWorkloadIdentityProvidersRouteHandler,
  getWorkloadIdentityProvidersNameRouteHandler,
  patchWorkloadIdentityProvidersNameRouteHandler,
  deleteWorkloadIdentityProvidersNameRouteHandler,
  getVulnPoliciesRouteHandler,
  postVulnPoliciesRouteHandler,
  getVulnPoliciesUuidRouteHandler,
  putVulnPoliciesUuidRouteHandler,
  deleteVulnPoliciesUuidRouteHandler,
  getVulnPolicyBundlesRouteHandler,
  deleteVulnPolicyBundlesUuidRouteHandler,
  postVulnPolicyBundlesUuidSyncRunsRouteHandler,
  getVulnPolicyBundlesUuidSyncRunsLatestRouteHandler,
  postVulnDataSourcesNameMirrorRunsRouteHandler,
  getVulnDataSourcesNameMirrorRunsLatestRouteHandler,
  getVulnsSourceVulnIdKevAssertionsRouteHandler,
  getInternalSystemCapabilitiesRouteHandler,
  getInternalSystemCapabilitiesPublicRouteHandler,
  getInternalTaskQueuesTypeRouteHandler,
  patchInternalTaskQueuesTypeNameRouteHandler,
  getInternalWorkflowInstancesIdRouteHandler,
  getInternalWorkflowRunsRouteHandler,
  getInternalWorkflowRunsIdRouteHandler,
  getInternalWorkflowRunsIdEventsRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(postComponentsRoute, postComponentsRouteHandler)
  .openapi(getComponentsRoute, getComponentsRouteHandler)
  .openapi(getExtensionPointsRoute, getExtensionPointsRouteHandler)
  .openapi(
    getExtensionPointsExtensionPointNameExtensionsRoute,
    getExtensionPointsExtensionPointNameExtensionsRouteHandler,
  )
  .openapi(
    getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigRoute,
    getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigRouteHandler,
  )
  .openapi(
    putExtensionPointsExtensionPointNameExtensionsExtensionNameConfigRoute,
    putExtensionPointsExtensionPointNameExtensionsExtensionNameConfigRouteHandler,
  )
  .openapi(
    getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigSchemaRoute,
    getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigSchemaRouteHandler,
  )
  .openapi(
    postExtensionPointsExtensionPointNameExtensionsExtensionNameTestRoute,
    postExtensionPointsExtensionPointNameExtensionsExtensionNameTestRouteHandler,
  )
  .openapi(postKevDataSourcesNameMirrorRunsRoute, postKevDataSourcesNameMirrorRunsRouteHandler)
  .openapi(
    getKevDataSourcesNameMirrorRunsLatestRoute,
    getKevDataSourcesNameMirrorRunsLatestRouteHandler,
  )
  .openapi(postOauthTokenRoute, postOauthTokenRouteHandler)
  .openapi(getProjectsRoute, getProjectsRouteHandler)
  .openapi(postProjectsUuidCloneRoute, postProjectsUuidCloneRouteHandler)
  .openapi(getProjectsUuidComponentsRoute, getProjectsUuidComponentsRouteHandler)
  .openapi(getProjectsUuidDependencyGraphRoute, getProjectsUuidDependencyGraphRouteHandler)
  .openapi(getSecretsRoute, getSecretsRouteHandler)
  .openapi(postSecretsRoute, postSecretsRouteHandler)
  .openapi(getSecretsNameRoute, getSecretsNameRouteHandler)
  .openapi(patchSecretsNameRoute, patchSecretsNameRouteHandler)
  .openapi(deleteSecretsNameRoute, deleteSecretsNameRouteHandler)
  .openapi(getServiceAccountsRoute, getServiceAccountsRouteHandler)
  .openapi(postServiceAccountsRoute, postServiceAccountsRouteHandler)
  .openapi(getServiceAccountsNameRoute, getServiceAccountsNameRouteHandler)
  .openapi(patchServiceAccountsNameRoute, patchServiceAccountsNameRouteHandler)
  .openapi(deleteServiceAccountsNameRoute, deleteServiceAccountsNameRouteHandler)
  .openapi(getServiceAccountsNameApiKeysRoute, getServiceAccountsNameApiKeysRouteHandler)
  .openapi(postServiceAccountsNameApiKeysRoute, postServiceAccountsNameApiKeysRouteHandler)
  .openapi(
    deleteServiceAccountsNameApiKeysPublicIdRoute,
    deleteServiceAccountsNameApiKeysPublicIdRouteHandler,
  )
  .openapi(
    getServiceAccountsNameWorkloadIdentityBindingsRoute,
    getServiceAccountsNameWorkloadIdentityBindingsRouteHandler,
  )
  .openapi(
    postServiceAccountsNameWorkloadIdentityBindingsRoute,
    postServiceAccountsNameWorkloadIdentityBindingsRouteHandler,
  )
  .openapi(
    deleteServiceAccountsNameWorkloadIdentityBindingsBindingIdRoute,
    deleteServiceAccountsNameWorkloadIdentityBindingsBindingIdRouteHandler,
  )
  .openapi(getWorkloadIdentityProvidersRoute, getWorkloadIdentityProvidersRouteHandler)
  .openapi(postWorkloadIdentityProvidersRoute, postWorkloadIdentityProvidersRouteHandler)
  .openapi(getWorkloadIdentityProvidersNameRoute, getWorkloadIdentityProvidersNameRouteHandler)
  .openapi(patchWorkloadIdentityProvidersNameRoute, patchWorkloadIdentityProvidersNameRouteHandler)
  .openapi(
    deleteWorkloadIdentityProvidersNameRoute,
    deleteWorkloadIdentityProvidersNameRouteHandler,
  )
  .openapi(getVulnPoliciesRoute, getVulnPoliciesRouteHandler)
  .openapi(postVulnPoliciesRoute, postVulnPoliciesRouteHandler)
  .openapi(getVulnPoliciesUuidRoute, getVulnPoliciesUuidRouteHandler)
  .openapi(putVulnPoliciesUuidRoute, putVulnPoliciesUuidRouteHandler)
  .openapi(deleteVulnPoliciesUuidRoute, deleteVulnPoliciesUuidRouteHandler)
  .openapi(getVulnPolicyBundlesRoute, getVulnPolicyBundlesRouteHandler)
  .openapi(deleteVulnPolicyBundlesUuidRoute, deleteVulnPolicyBundlesUuidRouteHandler)
  .openapi(postVulnPolicyBundlesUuidSyncRunsRoute, postVulnPolicyBundlesUuidSyncRunsRouteHandler)
  .openapi(
    getVulnPolicyBundlesUuidSyncRunsLatestRoute,
    getVulnPolicyBundlesUuidSyncRunsLatestRouteHandler,
  )
  .openapi(postVulnDataSourcesNameMirrorRunsRoute, postVulnDataSourcesNameMirrorRunsRouteHandler)
  .openapi(
    getVulnDataSourcesNameMirrorRunsLatestRoute,
    getVulnDataSourcesNameMirrorRunsLatestRouteHandler,
  )
  .openapi(getVulnsSourceVulnIdKevAssertionsRoute, getVulnsSourceVulnIdKevAssertionsRouteHandler)
  .openapi(getInternalSystemCapabilitiesRoute, getInternalSystemCapabilitiesRouteHandler)
  .openapi(
    getInternalSystemCapabilitiesPublicRoute,
    getInternalSystemCapabilitiesPublicRouteHandler,
  )
  .openapi(getInternalTaskQueuesTypeRoute, getInternalTaskQueuesTypeRouteHandler)
  .openapi(patchInternalTaskQueuesTypeNameRoute, patchInternalTaskQueuesTypeNameRouteHandler)
  .openapi(getInternalWorkflowInstancesIdRoute, getInternalWorkflowInstancesIdRouteHandler)
  .openapi(getInternalWorkflowRunsRoute, getInternalWorkflowRunsRouteHandler)
  .openapi(getInternalWorkflowRunsIdRoute, getInternalWorkflowRunsIdRouteHandler)
  .openapi(getInternalWorkflowRunsIdEventsRoute, getInternalWorkflowRunsIdEventsRouteHandler)

export default app
