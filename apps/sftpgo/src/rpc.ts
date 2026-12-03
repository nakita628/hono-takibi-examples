import type { InferRequestType, ClientRequestOptions } from 'hono/client'
import { parseResponse } from 'hono/client'
import { client } from './client'

export async function getHealthz(options?: ClientRequestOptions) {
  return await parseResponse(client.healthz.$get(undefined, options))
}

export async function getSharesId(
  args: InferRequestType<(typeof client.shares)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.shares[':id'].$get(args, options))
}

export async function postSharesId(
  args: InferRequestType<(typeof client.shares)[':id']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.shares[':id'].$post(args, options))
}

export async function getSharesIdFiles(
  args: InferRequestType<(typeof client.shares)[':id']['files']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.shares[':id'].files.$get(args, options))
}

export async function getSharesIdDirs(
  args: InferRequestType<(typeof client.shares)[':id']['dirs']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.shares[':id'].dirs.$get(args, options))
}

export async function postSharesIdFileName(
  args: InferRequestType<(typeof client.shares)[':id'][':fileName']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.shares[':id'][':fileName'].$post(args, options))
}

export async function getToken(
  args: InferRequestType<typeof client.token.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.token.$get(args, options))
}

export async function getLogout(options?: ClientRequestOptions) {
  return await parseResponse(client.logout.$get(undefined, options))
}

export async function getUserToken(
  args: InferRequestType<typeof client.user.token.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.user.token.$get(args, options))
}

export async function getUserLogout(options?: ClientRequestOptions) {
  return await parseResponse(client.user.logout.$get(undefined, options))
}

export async function getVersion(options?: ClientRequestOptions) {
  return await parseResponse(client.version.$get(undefined, options))
}

export async function putAdminChangepwd(
  args: InferRequestType<typeof client.admin.changepwd.$put>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.admin.changepwd.$put(args, options))
}

export async function getAdminProfile(options?: ClientRequestOptions) {
  return await parseResponse(client.admin.profile.$get(undefined, options))
}

export async function putAdminProfile(
  args: InferRequestType<typeof client.admin.profile.$put>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.admin.profile.$put(args, options))
}

export async function getAdmin2faRecoverycodes(options?: ClientRequestOptions) {
  return await parseResponse(client.admin['2fa'].recoverycodes.$get(undefined, options))
}

export async function postAdmin2faRecoverycodes(options?: ClientRequestOptions) {
  return await parseResponse(client.admin['2fa'].recoverycodes.$post(undefined, options))
}

export async function getAdminTotpConfigs(options?: ClientRequestOptions) {
  return await parseResponse(client.admin.totp.configs.$get(undefined, options))
}

export async function postAdminTotpGenerate(
  args: InferRequestType<typeof client.admin.totp.generate.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.admin.totp.generate.$post(args, options))
}

export async function postAdminTotpValidate(
  args: InferRequestType<typeof client.admin.totp.validate.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.admin.totp.validate.$post(args, options))
}

export async function postAdminTotpSave(
  args: InferRequestType<typeof client.admin.totp.save.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.admin.totp.save.$post(args, options))
}

export async function getConnections(options?: ClientRequestOptions) {
  return await parseResponse(client.connections.$get(undefined, options))
}

export async function deleteConnectionsConnectionID(
  args: InferRequestType<(typeof client.connections)[':connectionID']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.connections[':connectionID'].$delete(args, options))
}

export async function getIplistsType(
  args: InferRequestType<(typeof client.iplists)[':type']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.iplists[':type'].$get(args, options))
}

export async function postIplistsType(
  args: InferRequestType<(typeof client.iplists)[':type']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.iplists[':type'].$post(args, options))
}

export async function getIplistsTypeIpornet(
  args: InferRequestType<(typeof client.iplists)[':type'][':ipornet']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.iplists[':type'][':ipornet'].$get(args, options))
}

export async function putIplistsTypeIpornet(
  args: InferRequestType<(typeof client.iplists)[':type'][':ipornet']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.iplists[':type'][':ipornet'].$put(args, options))
}

export async function deleteIplistsTypeIpornet(
  args: InferRequestType<(typeof client.iplists)[':type'][':ipornet']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.iplists[':type'][':ipornet'].$delete(args, options))
}

export async function getDefenderHosts(options?: ClientRequestOptions) {
  return await parseResponse(client.defender.hosts.$get(undefined, options))
}

export async function getDefenderHostsId(
  args: InferRequestType<(typeof client.defender.hosts)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.defender.hosts[':id'].$get(args, options))
}

export async function deleteDefenderHostsId(
  args: InferRequestType<(typeof client.defender.hosts)[':id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.defender.hosts[':id'].$delete(args, options))
}

export async function getRetentionUsersChecks(options?: ClientRequestOptions) {
  return await parseResponse(client.retention.users.checks.$get(undefined, options))
}

export async function getQuotasUsersScans(options?: ClientRequestOptions) {
  return await parseResponse(client.quotas.users.scans.$get(undefined, options))
}

export async function postQuotasUsersUsernameScan(
  args: InferRequestType<(typeof client.quotas.users)[':username']['scan']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.quotas.users[':username'].scan.$post(args, options))
}

export async function putQuotasUsersUsernameUsage(
  args: InferRequestType<(typeof client.quotas.users)[':username']['usage']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.quotas.users[':username'].usage.$put(args, options))
}

export async function putQuotasUsersUsernameTransferUsage(
  args: InferRequestType<(typeof client.quotas.users)[':username']['transfer-usage']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.quotas.users[':username']['transfer-usage'].$put(args, options))
}

export async function getQuotasFoldersScans(options?: ClientRequestOptions) {
  return await parseResponse(client.quotas.folders.scans.$get(undefined, options))
}

export async function postQuotasFoldersNameScan(
  args: InferRequestType<(typeof client.quotas.folders)[':name']['scan']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.quotas.folders[':name'].scan.$post(args, options))
}

export async function putQuotasFoldersNameUsage(
  args: InferRequestType<(typeof client.quotas.folders)[':name']['usage']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.quotas.folders[':name'].usage.$put(args, options))
}

export async function getFolders(
  args: InferRequestType<typeof client.folders.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.folders.$get(args, options))
}

export async function postFolders(
  args: InferRequestType<typeof client.folders.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.folders.$post(args, options))
}

export async function getFoldersName(
  args: InferRequestType<(typeof client.folders)[':name']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.folders[':name'].$get(args, options))
}

export async function putFoldersName(
  args: InferRequestType<(typeof client.folders)[':name']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.folders[':name'].$put(args, options))
}

export async function deleteFoldersName(
  args: InferRequestType<(typeof client.folders)[':name']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.folders[':name'].$delete(args, options))
}

export async function getGroups(
  args: InferRequestType<typeof client.groups.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.groups.$get(args, options))
}

export async function postGroups(
  args: InferRequestType<typeof client.groups.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.groups.$post(args, options))
}

export async function getGroupsName(
  args: InferRequestType<(typeof client.groups)[':name']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.groups[':name'].$get(args, options))
}

export async function putGroupsName(
  args: InferRequestType<(typeof client.groups)[':name']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.groups[':name'].$put(args, options))
}

export async function deleteGroupsName(
  args: InferRequestType<(typeof client.groups)[':name']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.groups[':name'].$delete(args, options))
}

export async function getRoles(
  args: InferRequestType<typeof client.roles.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.roles.$get(args, options))
}

export async function postRoles(
  args: InferRequestType<typeof client.roles.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.roles.$post(args, options))
}

export async function getRolesName(
  args: InferRequestType<(typeof client.roles)[':name']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.roles[':name'].$get(args, options))
}

export async function putRolesName(
  args: InferRequestType<(typeof client.roles)[':name']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.roles[':name'].$put(args, options))
}

export async function deleteRolesName(
  args: InferRequestType<(typeof client.roles)[':name']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.roles[':name'].$delete(args, options))
}

export async function getEventactions(
  args: InferRequestType<typeof client.eventactions.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.eventactions.$get(args, options))
}

export async function postEventactions(
  args: InferRequestType<typeof client.eventactions.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.eventactions.$post(args, options))
}

export async function getEventactionsName(
  args: InferRequestType<(typeof client.eventactions)[':name']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.eventactions[':name'].$get(args, options))
}

export async function putEventactionsName(
  args: InferRequestType<(typeof client.eventactions)[':name']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.eventactions[':name'].$put(args, options))
}

export async function deleteEventactionsName(
  args: InferRequestType<(typeof client.eventactions)[':name']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.eventactions[':name'].$delete(args, options))
}

export async function getEventrules(
  args: InferRequestType<typeof client.eventrules.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.eventrules.$get(args, options))
}

export async function postEventrules(
  args: InferRequestType<typeof client.eventrules.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.eventrules.$post(args, options))
}

export async function getEventrulesName(
  args: InferRequestType<(typeof client.eventrules)[':name']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.eventrules[':name'].$get(args, options))
}

export async function putEventrulesName(
  args: InferRequestType<(typeof client.eventrules)[':name']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.eventrules[':name'].$put(args, options))
}

export async function deleteEventrulesName(
  args: InferRequestType<(typeof client.eventrules)[':name']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.eventrules[':name'].$delete(args, options))
}

export async function postEventrulesRunName(
  args: InferRequestType<(typeof client.eventrules.run)[':name']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.eventrules.run[':name'].$post(args, options))
}

export async function getEventsFs(
  args: InferRequestType<typeof client.events.fs.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.events.fs.$get(args, options))
}

export async function getEventsProvider(
  args: InferRequestType<typeof client.events.provider.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.events.provider.$get(args, options))
}

export async function getEventsLogs(
  args: InferRequestType<typeof client.events.logs.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.events.logs.$get(args, options))
}

export async function getApikeys(
  args: InferRequestType<typeof client.apikeys.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.apikeys.$get(args, options))
}

export async function postApikeys(
  args: InferRequestType<typeof client.apikeys.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.apikeys.$post(args, options))
}

export async function getApikeysId(
  args: InferRequestType<(typeof client.apikeys)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.apikeys[':id'].$get(args, options))
}

export async function putApikeysId(
  args: InferRequestType<(typeof client.apikeys)[':id']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.apikeys[':id'].$put(args, options))
}

export async function deleteApikeysId(
  args: InferRequestType<(typeof client.apikeys)[':id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.apikeys[':id'].$delete(args, options))
}

export async function getAdmins(
  args: InferRequestType<typeof client.admins.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.admins.$get(args, options))
}

export async function postAdmins(
  args: InferRequestType<typeof client.admins.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.admins.$post(args, options))
}

export async function getAdminsUsername(
  args: InferRequestType<(typeof client.admins)[':username']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.admins[':username'].$get(args, options))
}

export async function putAdminsUsername(
  args: InferRequestType<(typeof client.admins)[':username']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.admins[':username'].$put(args, options))
}

export async function deleteAdminsUsername(
  args: InferRequestType<(typeof client.admins)[':username']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.admins[':username'].$delete(args, options))
}

export async function putAdminsUsername2faDisable(
  args: InferRequestType<(typeof client.admins)[':username']['2fa']['disable']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.admins[':username']['2fa'].disable.$put(args, options))
}

export async function postAdminsUsernameForgotPassword(
  args: InferRequestType<(typeof client.admins)[':username']['forgot-password']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.admins[':username']['forgot-password'].$post(args, options))
}

export async function postAdminsUsernameResetPassword(
  args: InferRequestType<(typeof client.admins)[':username']['reset-password']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.admins[':username']['reset-password'].$post(args, options))
}

export async function getUsers(
  args: InferRequestType<typeof client.users.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.users.$get(args, options))
}

export async function postUsers(
  args: InferRequestType<typeof client.users.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.users.$post(args, options))
}

export async function getUsersUsername(
  args: InferRequestType<(typeof client.users)[':username']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.users[':username'].$get(args, options))
}

export async function putUsersUsername(
  args: InferRequestType<(typeof client.users)[':username']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.users[':username'].$put(args, options))
}

export async function deleteUsersUsername(
  args: InferRequestType<(typeof client.users)[':username']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.users[':username'].$delete(args, options))
}

export async function putUsersUsername2faDisable(
  args: InferRequestType<(typeof client.users)[':username']['2fa']['disable']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.users[':username']['2fa'].disable.$put(args, options))
}

export async function postUsersUsernameForgotPassword(
  args: InferRequestType<(typeof client.users)[':username']['forgot-password']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.users[':username']['forgot-password'].$post(args, options))
}

export async function postUsersUsernameResetPassword(
  args: InferRequestType<(typeof client.users)[':username']['reset-password']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.users[':username']['reset-password'].$post(args, options))
}

export async function getStatus(options?: ClientRequestOptions) {
  return await parseResponse(client.status.$get(undefined, options))
}

export async function getDumpdata(
  args: InferRequestType<typeof client.dumpdata.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.dumpdata.$get(args, options))
}

export async function getLoaddata(
  args: InferRequestType<typeof client.loaddata.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.loaddata.$get(args, options))
}

export async function postLoaddata(
  args: InferRequestType<typeof client.loaddata.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.loaddata.$post(args, options))
}

export async function putUserChangepwd(
  args: InferRequestType<typeof client.user.changepwd.$put>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.user.changepwd.$put(args, options))
}

export async function getUserProfile(options?: ClientRequestOptions) {
  return await parseResponse(client.user.profile.$get(undefined, options))
}

export async function putUserProfile(
  args: InferRequestType<typeof client.user.profile.$put>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.user.profile.$put(args, options))
}

export async function getUser2faRecoverycodes(options?: ClientRequestOptions) {
  return await parseResponse(client.user['2fa'].recoverycodes.$get(undefined, options))
}

export async function postUser2faRecoverycodes(options?: ClientRequestOptions) {
  return await parseResponse(client.user['2fa'].recoverycodes.$post(undefined, options))
}

export async function getUserTotpConfigs(options?: ClientRequestOptions) {
  return await parseResponse(client.user.totp.configs.$get(undefined, options))
}

export async function postUserTotpGenerate(
  args: InferRequestType<typeof client.user.totp.generate.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.user.totp.generate.$post(args, options))
}

export async function postUserTotpValidate(
  args: InferRequestType<typeof client.user.totp.validate.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.user.totp.validate.$post(args, options))
}

export async function postUserTotpSave(
  args: InferRequestType<typeof client.user.totp.save.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.user.totp.save.$post(args, options))
}

export async function getUserShares(
  args: InferRequestType<typeof client.user.shares.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.user.shares.$get(args, options))
}

export async function postUserShares(
  args: InferRequestType<typeof client.user.shares.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.user.shares.$post(args, options))
}

export async function getUserSharesId(
  args: InferRequestType<(typeof client.user.shares)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.user.shares[':id'].$get(args, options))
}

export async function putUserSharesId(
  args: InferRequestType<(typeof client.user.shares)[':id']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.user.shares[':id'].$put(args, options))
}

export async function deleteUserSharesId(
  args: InferRequestType<(typeof client.user.shares)[':id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.user.shares[':id'].$delete(args, options))
}

export async function postUserFileActionsCopy(
  args: InferRequestType<(typeof client.user)['file-actions']['copy']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.user['file-actions'].copy.$post(args, options))
}

export async function postUserFileActionsMove(
  args: InferRequestType<(typeof client.user)['file-actions']['move']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.user['file-actions'].move.$post(args, options))
}

export async function getUserDirs(
  args: InferRequestType<typeof client.user.dirs.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.user.dirs.$get(args, options))
}

export async function postUserDirs(
  args: InferRequestType<typeof client.user.dirs.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.user.dirs.$post(args, options))
}

export async function deleteUserDirs(
  args: InferRequestType<typeof client.user.dirs.$delete>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.user.dirs.$delete(args, options))
}

export async function patchUserDirs(
  args: InferRequestType<typeof client.user.dirs.$patch>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.user.dirs.$patch(args, options))
}

export async function getUserFiles(
  args: InferRequestType<typeof client.user.files.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.user.files.$get(args, options))
}

export async function postUserFiles(
  args: InferRequestType<typeof client.user.files.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.user.files.$post(args, options))
}

export async function deleteUserFiles(
  args: InferRequestType<typeof client.user.files.$delete>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.user.files.$delete(args, options))
}

export async function patchUserFiles(
  args: InferRequestType<typeof client.user.files.$patch>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.user.files.$patch(args, options))
}

export async function postUserFilesUpload(
  args: InferRequestType<typeof client.user.files.upload.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.user.files.upload.$post(args, options))
}

export async function patchUserFilesMetadata(
  args: InferRequestType<typeof client.user.files.metadata.$patch>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.user.files.metadata.$patch(args, options))
}

export async function postUserStreamzip(
  args: InferRequestType<typeof client.user.streamzip.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.user.streamzip.$post(args, options))
}
