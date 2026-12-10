import type { InferRequestType, ClientRequestOptions } from 'hono/client'
import { parseResponse } from 'hono/client'
import { client } from './client'

export async function getComponents(
  args: InferRequestType<typeof client.components.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.components.$get(args, options))
}

export async function postComponents(
  args: InferRequestType<typeof client.components.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.components.$post(args, options))
}

export async function getExtensionPoints(options?: ClientRequestOptions) {
  return await parseResponse(client['extension-points'].$get(undefined, options))
}

export async function getExtensionPointsExtensionPointNameExtensions(
  args: InferRequestType<
    (typeof client)['extension-points'][':extension_point_name']['extensions']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client['extension-points'][':extension_point_name'].extensions.$get(args, options),
  )
}

export async function getExtensionPointsExtensionPointNameExtensionsExtensionNameConfig(
  args: InferRequestType<
    (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client['extension-points'][':extension_point_name'].extensions[':extension_name'].config.$get(
      args,
      options,
    ),
  )
}

export async function putExtensionPointsExtensionPointNameExtensionsExtensionNameConfig(
  args: InferRequestType<
    (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client['extension-points'][':extension_point_name'].extensions[':extension_name'].config.$put(
      args,
      options,
    ),
  )
}

export async function getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigSchema(
  args: InferRequestType<
    (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config-schema']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client['extension-points'][':extension_point_name'].extensions[':extension_name'][
      'config-schema'
    ].$get(args, options),
  )
}

export async function postExtensionPointsExtensionPointNameExtensionsExtensionNameTest(
  args: InferRequestType<
    (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['test']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client['extension-points'][':extension_point_name'].extensions[':extension_name'].test.$post(
      args,
      options,
    ),
  )
}

export async function postKevDataSourcesNameMirrorRuns(
  args: InferRequestType<(typeof client)['kev-data-sources'][':name']['mirror-runs']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client['kev-data-sources'][':name']['mirror-runs'].$post(args, options),
  )
}

export async function getKevDataSourcesNameMirrorRunsLatest(
  args: InferRequestType<
    (typeof client)['kev-data-sources'][':name']['mirror-runs']['latest']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client['kev-data-sources'][':name']['mirror-runs'].latest.$get(args, options),
  )
}

export async function postOauthToken(
  args: InferRequestType<typeof client.oauth.token.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.oauth.token.$post(args, options))
}

export async function getProjects(
  args: InferRequestType<typeof client.projects.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.projects.$get(args, options))
}

export async function postProjectsUuidClone(
  args: InferRequestType<(typeof client.projects)[':uuid']['clone']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.projects[':uuid'].clone.$post(args, options))
}

export async function getProjectsUuidComponents(
  args: InferRequestType<(typeof client.projects)[':uuid']['components']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.projects[':uuid'].components.$get(args, options))
}

export async function getProjectsUuidDependencyGraph(
  args: InferRequestType<(typeof client.projects)[':uuid']['dependency-graph']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.projects[':uuid']['dependency-graph'].$get(args, options))
}

export async function getSecrets(
  args: InferRequestType<typeof client.secrets.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.secrets.$get(args, options))
}

export async function postSecrets(
  args: InferRequestType<typeof client.secrets.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.secrets.$post(args, options))
}

export async function getSecretsName(
  args: InferRequestType<(typeof client.secrets)[':name']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.secrets[':name'].$get(args, options))
}

export async function deleteSecretsName(
  args: InferRequestType<(typeof client.secrets)[':name']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.secrets[':name'].$delete(args, options))
}

export async function patchSecretsName(
  args: InferRequestType<(typeof client.secrets)[':name']['$patch']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.secrets[':name'].$patch(args, options))
}

export async function getServiceAccounts(
  args: InferRequestType<(typeof client)['service-accounts']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client['service-accounts'].$get(args, options))
}

export async function postServiceAccounts(
  args: InferRequestType<(typeof client)['service-accounts']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client['service-accounts'].$post(args, options))
}

export async function getServiceAccountsName(
  args: InferRequestType<(typeof client)['service-accounts'][':name']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client['service-accounts'][':name'].$get(args, options))
}

export async function deleteServiceAccountsName(
  args: InferRequestType<(typeof client)['service-accounts'][':name']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client['service-accounts'][':name'].$delete(args, options))
}

export async function patchServiceAccountsName(
  args: InferRequestType<(typeof client)['service-accounts'][':name']['$patch']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client['service-accounts'][':name'].$patch(args, options))
}

export async function getServiceAccountsNameApiKeys(
  args: InferRequestType<(typeof client)['service-accounts'][':name']['api-keys']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client['service-accounts'][':name']['api-keys'].$get(args, options))
}

export async function postServiceAccountsNameApiKeys(
  args: InferRequestType<(typeof client)['service-accounts'][':name']['api-keys']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client['service-accounts'][':name']['api-keys'].$post(args, options))
}

export async function deleteServiceAccountsNameApiKeysPublicId(
  args: InferRequestType<
    (typeof client)['service-accounts'][':name']['api-keys'][':public_id']['$delete']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client['service-accounts'][':name']['api-keys'][':public_id'].$delete(args, options),
  )
}

export async function getServiceAccountsNameWorkloadIdentityBindings(
  args: InferRequestType<
    (typeof client)['service-accounts'][':name']['workload-identity-bindings']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client['service-accounts'][':name']['workload-identity-bindings'].$get(args, options),
  )
}

export async function postServiceAccountsNameWorkloadIdentityBindings(
  args: InferRequestType<
    (typeof client)['service-accounts'][':name']['workload-identity-bindings']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client['service-accounts'][':name']['workload-identity-bindings'].$post(args, options),
  )
}

export async function deleteServiceAccountsNameWorkloadIdentityBindingsBindingId(
  args: InferRequestType<
    (typeof client)['service-accounts'][':name']['workload-identity-bindings'][':binding_id']['$delete']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client['service-accounts'][':name']['workload-identity-bindings'][':binding_id'].$delete(
      args,
      options,
    ),
  )
}

export async function getWorkloadIdentityProviders(
  args: InferRequestType<(typeof client)['workload-identity-providers']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client['workload-identity-providers'].$get(args, options))
}

export async function postWorkloadIdentityProviders(
  args: InferRequestType<(typeof client)['workload-identity-providers']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client['workload-identity-providers'].$post(args, options))
}

export async function getWorkloadIdentityProvidersName(
  args: InferRequestType<(typeof client)['workload-identity-providers'][':name']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client['workload-identity-providers'][':name'].$get(args, options))
}

export async function deleteWorkloadIdentityProvidersName(
  args: InferRequestType<(typeof client)['workload-identity-providers'][':name']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client['workload-identity-providers'][':name'].$delete(args, options))
}

export async function patchWorkloadIdentityProvidersName(
  args: InferRequestType<(typeof client)['workload-identity-providers'][':name']['$patch']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client['workload-identity-providers'][':name'].$patch(args, options))
}

export async function getVulnPolicies(
  args: InferRequestType<(typeof client)['vuln-policies']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client['vuln-policies'].$get(args, options))
}

export async function postVulnPolicies(
  args: InferRequestType<(typeof client)['vuln-policies']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client['vuln-policies'].$post(args, options))
}

export async function getVulnPoliciesUuid(
  args: InferRequestType<(typeof client)['vuln-policies'][':uuid']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client['vuln-policies'][':uuid'].$get(args, options))
}

export async function putVulnPoliciesUuid(
  args: InferRequestType<(typeof client)['vuln-policies'][':uuid']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client['vuln-policies'][':uuid'].$put(args, options))
}

export async function deleteVulnPoliciesUuid(
  args: InferRequestType<(typeof client)['vuln-policies'][':uuid']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client['vuln-policies'][':uuid'].$delete(args, options))
}

export async function getVulnPolicyBundles(options?: ClientRequestOptions) {
  return await parseResponse(client['vuln-policy-bundles'].$get(undefined, options))
}

export async function deleteVulnPolicyBundlesUuid(
  args: InferRequestType<(typeof client)['vuln-policy-bundles'][':uuid']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client['vuln-policy-bundles'][':uuid'].$delete(args, options))
}

export async function postVulnPolicyBundlesUuidSyncRuns(
  args: InferRequestType<(typeof client)['vuln-policy-bundles'][':uuid']['sync-runs']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client['vuln-policy-bundles'][':uuid']['sync-runs'].$post(args, options),
  )
}

export async function getVulnPolicyBundlesUuidSyncRunsLatest(
  args: InferRequestType<
    (typeof client)['vuln-policy-bundles'][':uuid']['sync-runs']['latest']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client['vuln-policy-bundles'][':uuid']['sync-runs'].latest.$get(args, options),
  )
}

export async function postVulnDataSourcesNameMirrorRuns(
  args: InferRequestType<(typeof client)['vuln-data-sources'][':name']['mirror-runs']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client['vuln-data-sources'][':name']['mirror-runs'].$post(args, options),
  )
}

export async function getVulnDataSourcesNameMirrorRunsLatest(
  args: InferRequestType<
    (typeof client)['vuln-data-sources'][':name']['mirror-runs']['latest']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client['vuln-data-sources'][':name']['mirror-runs'].latest.$get(args, options),
  )
}

export async function getVulnsSourceVulnIdKevAssertions(
  args: InferRequestType<(typeof client.vulns)[':source'][':vuln_id']['kev-assertions']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.vulns[':source'][':vuln_id']['kev-assertions'].$get(args, options),
  )
}

export async function getInternalSystemCapabilities(options?: ClientRequestOptions) {
  return await parseResponse(client.internal['system-capabilities'].$get(undefined, options))
}

export async function getInternalSystemCapabilitiesPublic(options?: ClientRequestOptions) {
  return await parseResponse(client.internal['system-capabilities'].public.$get(undefined, options))
}

export async function getInternalTaskQueuesType(
  args: InferRequestType<(typeof client.internal)['task-queues'][':type']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.internal['task-queues'][':type'].$get(args, options))
}

export async function patchInternalTaskQueuesTypeName(
  args: InferRequestType<(typeof client.internal)['task-queues'][':type'][':name']['$patch']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.internal['task-queues'][':type'][':name'].$patch(args, options))
}

export async function getInternalWorkflowInstancesId(
  args: InferRequestType<(typeof client.internal)['workflow-instances'][':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.internal['workflow-instances'][':id'].$get(args, options))
}

export async function getInternalWorkflowRuns(
  args: InferRequestType<(typeof client.internal)['workflow-runs']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.internal['workflow-runs'].$get(args, options))
}

export async function getInternalWorkflowRunsId(
  args: InferRequestType<(typeof client.internal)['workflow-runs'][':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.internal['workflow-runs'][':id'].$get(args, options))
}

export async function getInternalWorkflowRunsIdEvents(
  args: InferRequestType<(typeof client.internal)['workflow-runs'][':id']['events']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.internal['workflow-runs'][':id'].events.$get(args, options))
}
