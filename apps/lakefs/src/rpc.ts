import type { InferRequestType, ClientRequestOptions } from 'hono/client'
import { parseResponse } from 'hono/client'
import { client } from './client'

export async function postSetupCommPrefs(
  args: InferRequestType<typeof client.setup_comm_prefs.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.setup_comm_prefs.$post(args, options))
}

export async function getSetupLakefs(options?: ClientRequestOptions) {
  return await parseResponse(client.setup_lakefs.$get(undefined, options))
}

export async function postSetupLakefs(
  args: InferRequestType<typeof client.setup_lakefs.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.setup_lakefs.$post(args, options))
}

export async function getUser(options?: ClientRequestOptions) {
  return await parseResponse(client.user.$get(undefined, options))
}

export async function postAuthLogin(
  args: InferRequestType<typeof client.auth.login.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.auth.login.$post(args, options))
}

export async function postAuthExternalPrincipalLogin(
  args: InferRequestType<typeof client.auth.external.principal.login.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.auth.external.principal.login.$post(args, options))
}

export async function postStsLogin(
  args: InferRequestType<typeof client.sts.login.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.sts.login.$post(args, options))
}

export async function getAuthUsers(
  args: InferRequestType<typeof client.auth.users.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.auth.users.$get(args, options))
}

export async function postAuthUsers(
  args: InferRequestType<typeof client.auth.users.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.auth.users.$post(args, options))
}

export async function getAuthUsersUserId(
  args: InferRequestType<(typeof client.auth.users)[':userId']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.auth.users[':userId'].$get(args, options))
}

export async function deleteAuthUsersUserId(
  args: InferRequestType<(typeof client.auth.users)[':userId']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.auth.users[':userId'].$delete(args, options))
}

export async function getAuthGroups(
  args: InferRequestType<typeof client.auth.groups.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.auth.groups.$get(args, options))
}

export async function postAuthGroups(
  args: InferRequestType<typeof client.auth.groups.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.auth.groups.$post(args, options))
}

export async function getAuthGroupsGroupId(
  args: InferRequestType<(typeof client.auth.groups)[':groupId']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.auth.groups[':groupId'].$get(args, options))
}

export async function deleteAuthGroupsGroupId(
  args: InferRequestType<(typeof client.auth.groups)[':groupId']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.auth.groups[':groupId'].$delete(args, options))
}

export async function getAuthPolicies(
  args: InferRequestType<typeof client.auth.policies.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.auth.policies.$get(args, options))
}

export async function postAuthPolicies(
  args: InferRequestType<typeof client.auth.policies.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.auth.policies.$post(args, options))
}

export async function getAuthPoliciesPolicyId(
  args: InferRequestType<(typeof client.auth.policies)[':policyId']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.auth.policies[':policyId'].$get(args, options))
}

export async function putAuthPoliciesPolicyId(
  args: InferRequestType<(typeof client.auth.policies)[':policyId']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.auth.policies[':policyId'].$put(args, options))
}

export async function deleteAuthPoliciesPolicyId(
  args: InferRequestType<(typeof client.auth.policies)[':policyId']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.auth.policies[':policyId'].$delete(args, options))
}

export async function getAuthGroupsGroupIdMembers(
  args: InferRequestType<(typeof client.auth.groups)[':groupId']['members']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.auth.groups[':groupId'].members.$get(args, options))
}

export async function putAuthGroupsGroupIdMembersUserId(
  args: InferRequestType<(typeof client.auth.groups)[':groupId']['members'][':userId']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.auth.groups[':groupId'].members[':userId'].$put(args, options))
}

export async function deleteAuthGroupsGroupIdMembersUserId(
  args: InferRequestType<(typeof client.auth.groups)[':groupId']['members'][':userId']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.auth.groups[':groupId'].members[':userId'].$delete(args, options),
  )
}

export async function getAuthUsersUserIdCredentials(
  args: InferRequestType<(typeof client.auth.users)[':userId']['credentials']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.auth.users[':userId'].credentials.$get(args, options))
}

export async function postAuthUsersUserIdCredentials(
  args: InferRequestType<(typeof client.auth.users)[':userId']['credentials']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.auth.users[':userId'].credentials.$post(args, options))
}

export async function getAuthUsersUserIdCredentialsAccessKeyId(
  args: InferRequestType<
    (typeof client.auth.users)[':userId']['credentials'][':accessKeyId']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.auth.users[':userId'].credentials[':accessKeyId'].$get(args, options),
  )
}

export async function deleteAuthUsersUserIdCredentialsAccessKeyId(
  args: InferRequestType<
    (typeof client.auth.users)[':userId']['credentials'][':accessKeyId']['$delete']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.auth.users[':userId'].credentials[':accessKeyId'].$delete(args, options),
  )
}

export async function getAuthUsersUserIdGroups(
  args: InferRequestType<(typeof client.auth.users)[':userId']['groups']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.auth.users[':userId'].groups.$get(args, options))
}

export async function getAuthUsersUserIdPolicies(
  args: InferRequestType<(typeof client.auth.users)[':userId']['policies']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.auth.users[':userId'].policies.$get(args, options))
}

export async function putAuthUsersUserIdPoliciesPolicyId(
  args: InferRequestType<(typeof client.auth.users)[':userId']['policies'][':policyId']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.auth.users[':userId'].policies[':policyId'].$put(args, options))
}

export async function deleteAuthUsersUserIdPoliciesPolicyId(
  args: InferRequestType<(typeof client.auth.users)[':userId']['policies'][':policyId']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.auth.users[':userId'].policies[':policyId'].$delete(args, options),
  )
}

export async function postAuthUsersUserIdExternalPrincipals(
  args: InferRequestType<(typeof client.auth.users)[':userId']['external']['principals']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.auth.users[':userId'].external.principals.$post(args, options))
}

export async function deleteAuthUsersUserIdExternalPrincipals(
  args: InferRequestType<
    (typeof client.auth.users)[':userId']['external']['principals']['$delete']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.auth.users[':userId'].external.principals.$delete(args, options),
  )
}

export async function getAuthUsersUserIdExternalPrincipalsLs(
  args: InferRequestType<
    (typeof client.auth.users)[':userId']['external']['principals']['ls']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.auth.users[':userId'].external.principals.ls.$get(args, options),
  )
}

export async function getAuthExternalPrincipals(
  args: InferRequestType<typeof client.auth.external.principals.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.auth.external.principals.$get(args, options))
}

export async function getAuthGroupsGroupIdPolicies(
  args: InferRequestType<(typeof client.auth.groups)[':groupId']['policies']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.auth.groups[':groupId'].policies.$get(args, options))
}

export async function putAuthGroupsGroupIdPoliciesPolicyId(
  args: InferRequestType<(typeof client.auth.groups)[':groupId']['policies'][':policyId']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.auth.groups[':groupId'].policies[':policyId'].$put(args, options),
  )
}

export async function deleteAuthGroupsGroupIdPoliciesPolicyId(
  args: InferRequestType<
    (typeof client.auth.groups)[':groupId']['policies'][':policyId']['$delete']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.auth.groups[':groupId'].policies[':policyId'].$delete(args, options),
  )
}

export async function getRepositories(
  args: InferRequestType<typeof client.repositories.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.repositories.$get(args, options))
}

export async function postRepositories(
  args: InferRequestType<typeof client.repositories.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.repositories.$post(args, options))
}

export async function getRepositoriesRepository(
  args: InferRequestType<(typeof client.repositories)[':repository']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.repositories[':repository'].$get(args, options))
}

export async function deleteRepositoriesRepository(
  args: InferRequestType<(typeof client.repositories)[':repository']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.repositories[':repository'].$delete(args, options))
}

export async function getRepositoriesRepositoryMetadata(
  args: InferRequestType<(typeof client.repositories)[':repository']['metadata']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.repositories[':repository'].metadata.$get(args, options))
}

export async function postRepositoriesRepositoryMetadata(
  args: InferRequestType<(typeof client.repositories)[':repository']['metadata']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.repositories[':repository'].metadata.$post(args, options))
}

export async function deleteRepositoriesRepositoryMetadata(
  args: InferRequestType<(typeof client.repositories)[':repository']['metadata']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.repositories[':repository'].metadata.$delete(args, options))
}

export async function getRepositoriesRepositorySettingsGcRules(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['settings']['gc_rules']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].settings.gc_rules.$get(args, options),
  )
}

export async function putRepositoriesRepositorySettingsGcRules(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['settings']['gc_rules']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].settings.gc_rules.$put(args, options),
  )
}

export async function deleteRepositoriesRepositorySettingsGcRules(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['settings']['gc_rules']['$delete']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].settings.gc_rules.$delete(args, options),
  )
}

export async function getRepositoriesRepositorySettingsBranchProtection(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['settings']['branch_protection']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].settings.branch_protection.$get(args, options),
  )
}

export async function putRepositoriesRepositorySettingsBranchProtection(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['settings']['branch_protection']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].settings.branch_protection.$put(args, options),
  )
}

export async function putRepositoriesRepositoryRefsDump(
  args: InferRequestType<(typeof client.repositories)[':repository']['refs']['dump']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.repositories[':repository'].refs.dump.$put(args, options))
}

export async function putRepositoriesRepositoryRefsRestore(
  args: InferRequestType<(typeof client.repositories)[':repository']['refs']['restore']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.repositories[':repository'].refs.restore.$put(args, options))
}

export async function getRepositoriesRepositoryDump(
  args: InferRequestType<(typeof client.repositories)[':repository']['dump']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.repositories[':repository'].dump.$get(args, options))
}

export async function postRepositoriesRepositoryDump(
  args: InferRequestType<(typeof client.repositories)[':repository']['dump']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.repositories[':repository'].dump.$post(args, options))
}

export async function getRepositoriesRepositoryRestore(
  args: InferRequestType<(typeof client.repositories)[':repository']['restore']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.repositories[':repository'].restore.$get(args, options))
}

export async function postRepositoriesRepositoryRestore(
  args: InferRequestType<(typeof client.repositories)[':repository']['restore']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.repositories[':repository'].restore.$post(args, options))
}

export async function getRepositoriesRepositoryTags(
  args: InferRequestType<(typeof client.repositories)[':repository']['tags']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.repositories[':repository'].tags.$get(args, options))
}

export async function postRepositoriesRepositoryTags(
  args: InferRequestType<(typeof client.repositories)[':repository']['tags']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.repositories[':repository'].tags.$post(args, options))
}

export async function getRepositoriesRepositoryTagsTag(
  args: InferRequestType<(typeof client.repositories)[':repository']['tags'][':tag']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.repositories[':repository'].tags[':tag'].$get(args, options))
}

export async function deleteRepositoriesRepositoryTagsTag(
  args: InferRequestType<(typeof client.repositories)[':repository']['tags'][':tag']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.repositories[':repository'].tags[':tag'].$delete(args, options))
}

export async function getRepositoriesRepositoryBranches(
  args: InferRequestType<(typeof client.repositories)[':repository']['branches']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.repositories[':repository'].branches.$get(args, options))
}

export async function postRepositoriesRepositoryBranches(
  args: InferRequestType<(typeof client.repositories)[':repository']['branches']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.repositories[':repository'].branches.$post(args, options))
}

export async function getRepositoriesRepositoryRefsRefCommits(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['commits']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].refs[':ref'].commits.$get(args, options),
  )
}

export async function postRepositoriesRepositoryBranchesBranchCommits(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['commits']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].branches[':branch'].commits.$post(args, options),
  )
}

export async function postRepositoriesRepositoryCommits(
  args: InferRequestType<(typeof client.repositories)[':repository']['commits']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.repositories[':repository'].commits.$post(args, options))
}

export async function getRepositoriesRepositoryBranchesBranch(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].branches[':branch'].$get(args, options),
  )
}

export async function putRepositoriesRepositoryBranchesBranch(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].branches[':branch'].$put(args, options),
  )
}

export async function deleteRepositoriesRepositoryBranchesBranch(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['$delete']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].branches[':branch'].$delete(args, options),
  )
}

export async function putRepositoriesRepositoryBranchesBranchHardReset(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['hard_reset']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].branches[':branch'].hard_reset.$put(args, options),
  )
}

export async function postRepositoriesRepositoryBranchesBranchRevert(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['revert']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].branches[':branch'].revert.$post(args, options),
  )
}

export async function postRepositoriesRepositoryBranchesBranchCherryPick(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['cherry-pick']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].branches[':branch']['cherry-pick'].$post(args, options),
  )
}

export async function getRepositoriesRepositoryRefsSourceRefMergeDestinationBranch(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':sourceRef']['merge'][':destinationBranch']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].refs[':sourceRef'].merge[':destinationBranch'].$get(
      args,
      options,
    ),
  )
}

export async function postRepositoriesRepositoryRefsSourceRefMergeDestinationBranch(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':sourceRef']['merge'][':destinationBranch']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].refs[':sourceRef'].merge[':destinationBranch'].$post(
      args,
      options,
    ),
  )
}

export async function getRepositoriesRepositoryBranchesBranchDiff(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['diff']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].branches[':branch'].diff.$get(args, options),
  )
}

export async function getRepositoriesRepositoryRefsLeftRefDiffRightRef(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':leftRef']['diff'][':rightRef']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].refs[':leftRef'].diff[':rightRef'].$get(args, options),
  )
}

export async function getRepositoriesRepositoryCommitsCommitId(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['commits'][':commitId']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].commits[':commitId'].$get(args, options),
  )
}

export async function getRepositoriesRepositoryRefsRefObjects(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].refs[':ref'].objects.$get(args, options),
  )
}

export async function headRepositoriesRepositoryRefsRefObjects(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['$head']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].refs[':ref'].objects.$head(args, options),
  )
}

export async function postRepositoriesRepositoryBranchesBranchStagingPmpu(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].branches[':branch'].staging.pmpu.$post(args, options),
  )
}

export async function putRepositoriesRepositoryBranchesBranchStagingPmpuUploadId(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu'][':uploadId']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].branches[':branch'].staging.pmpu[':uploadId'].$put(
      args,
      options,
    ),
  )
}

export async function deleteRepositoriesRepositoryBranchesBranchStagingPmpuUploadId(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu'][':uploadId']['$delete']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].branches[':branch'].staging.pmpu[':uploadId'].$delete(
      args,
      options,
    ),
  )
}

export async function putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumber(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu'][':uploadId']['parts'][':partNumber']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].branches[':branch'].staging.pmpu[':uploadId'].parts[
      ':partNumber'
    ].$put(args, options),
  )
}

export async function putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberCopy(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu'][':uploadId']['parts'][':partNumber']['copy']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].branches[':branch'].staging.pmpu[':uploadId'].parts[
      ':partNumber'
    ].copy.$put(args, options),
  )
}

export async function getRepositoriesRepositoryBranchesBranchStagingBacking(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['staging']['backing']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].branches[':branch'].staging.backing.$get(args, options),
  )
}

export async function putRepositoriesRepositoryBranchesBranchStagingBacking(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['staging']['backing']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].branches[':branch'].staging.backing.$put(args, options),
  )
}

export async function getRepositoriesRepositoryBranchesBranchImport(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['import']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].branches[':branch'].import.$get(args, options),
  )
}

export async function postRepositoriesRepositoryBranchesBranchImport(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['import']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].branches[':branch'].import.$post(args, options),
  )
}

export async function deleteRepositoriesRepositoryBranchesBranchImport(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['import']['$delete']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].branches[':branch'].import.$delete(args, options),
  )
}

export async function getRepositoriesRepositoryBranchesBranchObjectsStageAllowed(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['objects']['stage_allowed']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].branches[':branch'].objects.stage_allowed.$get(
      args,
      options,
    ),
  )
}

export async function putRepositoriesRepositoryBranchesBranchObjects(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['objects']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].branches[':branch'].objects.$put(args, options),
  )
}

export async function postRepositoriesRepositoryBranchesBranchObjects(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['objects']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].branches[':branch'].objects.$post(args, options),
  )
}

export async function deleteRepositoriesRepositoryBranchesBranchObjects(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['objects']['$delete']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].branches[':branch'].objects.$delete(args, options),
  )
}

export async function postRepositoriesRepositoryBranchesBranchObjectsDelete(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['objects']['delete']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].branches[':branch'].objects.delete.$post(args, options),
  )
}

export async function postRepositoriesRepositoryBranchesBranchObjectsCopy(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['objects']['copy']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].branches[':branch'].objects.copy.$post(args, options),
  )
}

export async function getRepositoriesRepositoryRefsRefObjectsStat(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['stat']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].refs[':ref'].objects.stat.$get(args, options),
  )
}

export async function putRepositoriesRepositoryBranchesBranchObjectsStatUserMetadata(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['objects']['stat']['user_metadata']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].branches[':branch'].objects.stat.user_metadata.$put(
      args,
      options,
    ),
  )
}

export async function getRepositoriesRepositoryRefsRefObjectsUnderlyingProperties(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['underlyingProperties']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].refs[':ref'].objects.underlyingProperties.$get(
      args,
      options,
    ),
  )
}

export async function getRepositoriesRepositoryRefsRefObjectsLs(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['ls']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].refs[':ref'].objects.ls.$get(args, options),
  )
}

export async function postRepositoriesRepositoryRefsBranchSymlink(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':branch']['symlink']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].refs[':branch'].symlink.$post(args, options),
  )
}

export async function getRepositoriesRepositoryActionsRuns(
  args: InferRequestType<(typeof client.repositories)[':repository']['actions']['runs']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.repositories[':repository'].actions.runs.$get(args, options))
}

export async function getRepositoriesRepositoryActionsRunsRunId(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].actions.runs[':run_id'].$get(args, options),
  )
}

export async function getRepositoriesRepositoryActionsRunsRunIdHooks(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['hooks']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].actions.runs[':run_id'].hooks.$get(args, options),
  )
}

export async function getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutput(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['hooks'][':hook_run_id']['output']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].actions.runs[':run_id'].hooks[':hook_run_id'].output.$get(
      args,
      options,
    ),
  )
}

export async function getRepositoriesRepositoryMetadataObjectTypeObjectId(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['metadata']['object'][':type'][':object_id']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].metadata.object[':type'][':object_id'].$get(args, options),
  )
}

export async function getRepositoriesRepositoryMetadataMetaRangeMetaRange(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['metadata']['meta_range'][':meta_range']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].metadata.meta_range[':meta_range'].$get(args, options),
  )
}

export async function getRepositoriesRepositoryMetadataRangeRange(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['metadata']['range'][':range']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].metadata.range[':range'].$get(args, options),
  )
}

export async function getRepositoriesRepositoryGcRulesSetAllowed(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['gc']['rules']['set_allowed']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].gc.rules.set_allowed.$get(args, options),
  )
}

export async function getRepositoriesRepositoryGcRules(
  args: InferRequestType<(typeof client.repositories)[':repository']['gc']['rules']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.repositories[':repository'].gc.rules.$get(args, options))
}

export async function postRepositoriesRepositoryGcRules(
  args: InferRequestType<(typeof client.repositories)[':repository']['gc']['rules']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.repositories[':repository'].gc.rules.$post(args, options))
}

export async function deleteRepositoriesRepositoryGcRules(
  args: InferRequestType<(typeof client.repositories)[':repository']['gc']['rules']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.repositories[':repository'].gc.rules.$delete(args, options))
}

export async function postRepositoriesRepositoryGcPrepareCommits(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['gc']['prepare_commits']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].gc.prepare_commits.$post(args, options),
  )
}

export async function postRepositoriesRepositoryGcPrepareCommitsAsync(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['gc']['prepare_commits']['async']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].gc.prepare_commits.async.$post(args, options),
  )
}

export async function getRepositoriesRepositoryGcPrepareCommitsStatus(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['gc']['prepare_commits']['status']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].gc.prepare_commits.status.$get(args, options),
  )
}

export async function postRepositoriesRepositoryGcPrepareUncommited(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['gc']['prepare_uncommited']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].gc.prepare_uncommited.$post(args, options),
  )
}

export async function getRepositoriesRepositoryBranchProtectionSetAllowed(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branch_protection']['set_allowed']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].branch_protection.set_allowed.$get(args, options),
  )
}

export async function getRepositoriesRepositoryBranchProtection(
  args: InferRequestType<(typeof client.repositories)[':repository']['branch_protection']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].branch_protection.$get(args, options),
  )
}

export async function postRepositoriesRepositoryBranchProtection(
  args: InferRequestType<(typeof client.repositories)[':repository']['branch_protection']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].branch_protection.$post(args, options),
  )
}

export async function deleteRepositoriesRepositoryBranchProtection(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branch_protection']['$delete']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].branch_protection.$delete(args, options),
  )
}

export async function getRepositoriesRepositoryPulls(
  args: InferRequestType<(typeof client.repositories)[':repository']['pulls']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.repositories[':repository'].pulls.$get(args, options))
}

export async function postRepositoriesRepositoryPulls(
  args: InferRequestType<(typeof client.repositories)[':repository']['pulls']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.repositories[':repository'].pulls.$post(args, options))
}

export async function getRepositoriesRepositoryPullsPullRequest(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['pulls'][':pull_request']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].pulls[':pull_request'].$get(args, options),
  )
}

export async function patchRepositoriesRepositoryPullsPullRequest(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['pulls'][':pull_request']['$patch']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].pulls[':pull_request'].$patch(args, options),
  )
}

export async function putRepositoriesRepositoryPullsPullRequestMerge(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['pulls'][':pull_request']['merge']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.repositories[':repository'].pulls[':pull_request'].merge.$put(args, options),
  )
}

export async function getHealthcheck(options?: ClientRequestOptions) {
  return await parseResponse(client.healthcheck.$get(undefined, options))
}

export async function getConfig(options?: ClientRequestOptions) {
  return await parseResponse(client.config.$get(undefined, options))
}

export async function getConfigVersion(options?: ClientRequestOptions) {
  return await parseResponse(client.config.version.$get(undefined, options))
}

export async function getConfigStorage(options?: ClientRequestOptions) {
  return await parseResponse(client.config.storage.$get(undefined, options))
}

export async function getConfigGarbageCollection(options?: ClientRequestOptions) {
  return await parseResponse(client.config['garbage-collection'].$get(undefined, options))
}

export async function postStatistics(
  args: InferRequestType<typeof client.statistics.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.statistics.$post(args, options))
}

export async function getUsageReportSummary(options?: ClientRequestOptions) {
  return await parseResponse(client['usage-report'].summary.$get(undefined, options))
}
