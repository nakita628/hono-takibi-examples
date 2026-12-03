import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getHealthzRoute,
  getSharesIdRoute,
  postSharesIdRoute,
  getSharesIdFilesRoute,
  getSharesIdDirsRoute,
  postSharesIdFileNameRoute,
  getTokenRoute,
  getLogoutRoute,
  getUserTokenRoute,
  getUserLogoutRoute,
  getVersionRoute,
  putAdminChangepwdRoute,
  getAdminProfileRoute,
  putAdminProfileRoute,
  getAdmin2faRecoverycodesRoute,
  postAdmin2faRecoverycodesRoute,
  getAdminTotpConfigsRoute,
  postAdminTotpGenerateRoute,
  postAdminTotpValidateRoute,
  postAdminTotpSaveRoute,
  getConnectionsRoute,
  deleteConnectionsConnectionIDRoute,
  getIplistsTypeRoute,
  postIplistsTypeRoute,
  getIplistsTypeIpornetRoute,
  putIplistsTypeIpornetRoute,
  deleteIplistsTypeIpornetRoute,
  getDefenderHostsRoute,
  getDefenderHostsIdRoute,
  deleteDefenderHostsIdRoute,
  getRetentionUsersChecksRoute,
  getQuotasUsersScansRoute,
  postQuotasUsersUsernameScanRoute,
  putQuotasUsersUsernameUsageRoute,
  putQuotasUsersUsernameTransferUsageRoute,
  getQuotasFoldersScansRoute,
  postQuotasFoldersNameScanRoute,
  putQuotasFoldersNameUsageRoute,
  getFoldersRoute,
  postFoldersRoute,
  getFoldersNameRoute,
  putFoldersNameRoute,
  deleteFoldersNameRoute,
  getGroupsRoute,
  postGroupsRoute,
  getGroupsNameRoute,
  putGroupsNameRoute,
  deleteGroupsNameRoute,
  getRolesRoute,
  postRolesRoute,
  getRolesNameRoute,
  putRolesNameRoute,
  deleteRolesNameRoute,
  getEventactionsRoute,
  postEventactionsRoute,
  getEventactionsNameRoute,
  putEventactionsNameRoute,
  deleteEventactionsNameRoute,
  getEventrulesRoute,
  postEventrulesRoute,
  getEventrulesNameRoute,
  putEventrulesNameRoute,
  deleteEventrulesNameRoute,
  postEventrulesRunNameRoute,
  getEventsFsRoute,
  getEventsProviderRoute,
  getEventsLogsRoute,
  getApikeysRoute,
  postApikeysRoute,
  getApikeysIdRoute,
  putApikeysIdRoute,
  deleteApikeysIdRoute,
  getAdminsRoute,
  postAdminsRoute,
  getAdminsUsernameRoute,
  putAdminsUsernameRoute,
  deleteAdminsUsernameRoute,
  putAdminsUsername2faDisableRoute,
  postAdminsUsernameForgotPasswordRoute,
  postAdminsUsernameResetPasswordRoute,
  getUsersRoute,
  postUsersRoute,
  getUsersUsernameRoute,
  putUsersUsernameRoute,
  deleteUsersUsernameRoute,
  putUsersUsername2faDisableRoute,
  postUsersUsernameForgotPasswordRoute,
  postUsersUsernameResetPasswordRoute,
  getStatusRoute,
  getDumpdataRoute,
  getLoaddataRoute,
  postLoaddataRoute,
  putUserChangepwdRoute,
  getUserProfileRoute,
  putUserProfileRoute,
  getUser2faRecoverycodesRoute,
  postUser2faRecoverycodesRoute,
  getUserTotpConfigsRoute,
  postUserTotpGenerateRoute,
  postUserTotpValidateRoute,
  postUserTotpSaveRoute,
  getUserSharesRoute,
  postUserSharesRoute,
  getUserSharesIdRoute,
  putUserSharesIdRoute,
  deleteUserSharesIdRoute,
  postUserFileActionsCopyRoute,
  postUserFileActionsMoveRoute,
  getUserDirsRoute,
  postUserDirsRoute,
  patchUserDirsRoute,
  deleteUserDirsRoute,
  getUserFilesRoute,
  postUserFilesRoute,
  patchUserFilesRoute,
  deleteUserFilesRoute,
  postUserFilesUploadRoute,
  patchUserFilesMetadataRoute,
  postUserStreamzipRoute,
} from './routes'
import {
  getHealthzRouteHandler,
  getSharesIdRouteHandler,
  postSharesIdRouteHandler,
  getSharesIdFilesRouteHandler,
  getSharesIdDirsRouteHandler,
  postSharesIdFileNameRouteHandler,
  getTokenRouteHandler,
  getLogoutRouteHandler,
  getUserTokenRouteHandler,
  getUserLogoutRouteHandler,
  getVersionRouteHandler,
  putAdminChangepwdRouteHandler,
  getAdminProfileRouteHandler,
  putAdminProfileRouteHandler,
  getAdmin2faRecoverycodesRouteHandler,
  postAdmin2faRecoverycodesRouteHandler,
  getAdminTotpConfigsRouteHandler,
  postAdminTotpGenerateRouteHandler,
  postAdminTotpValidateRouteHandler,
  postAdminTotpSaveRouteHandler,
  getConnectionsRouteHandler,
  deleteConnectionsConnectionIDRouteHandler,
  getIplistsTypeRouteHandler,
  postIplistsTypeRouteHandler,
  getIplistsTypeIpornetRouteHandler,
  putIplistsTypeIpornetRouteHandler,
  deleteIplistsTypeIpornetRouteHandler,
  getDefenderHostsRouteHandler,
  getDefenderHostsIdRouteHandler,
  deleteDefenderHostsIdRouteHandler,
  getRetentionUsersChecksRouteHandler,
  getQuotasUsersScansRouteHandler,
  postQuotasUsersUsernameScanRouteHandler,
  putQuotasUsersUsernameUsageRouteHandler,
  putQuotasUsersUsernameTransferUsageRouteHandler,
  getQuotasFoldersScansRouteHandler,
  postQuotasFoldersNameScanRouteHandler,
  putQuotasFoldersNameUsageRouteHandler,
  getFoldersRouteHandler,
  postFoldersRouteHandler,
  getFoldersNameRouteHandler,
  putFoldersNameRouteHandler,
  deleteFoldersNameRouteHandler,
  getGroupsRouteHandler,
  postGroupsRouteHandler,
  getGroupsNameRouteHandler,
  putGroupsNameRouteHandler,
  deleteGroupsNameRouteHandler,
  getRolesRouteHandler,
  postRolesRouteHandler,
  getRolesNameRouteHandler,
  putRolesNameRouteHandler,
  deleteRolesNameRouteHandler,
  getEventactionsRouteHandler,
  postEventactionsRouteHandler,
  getEventactionsNameRouteHandler,
  putEventactionsNameRouteHandler,
  deleteEventactionsNameRouteHandler,
  getEventrulesRouteHandler,
  postEventrulesRouteHandler,
  getEventrulesNameRouteHandler,
  putEventrulesNameRouteHandler,
  deleteEventrulesNameRouteHandler,
  postEventrulesRunNameRouteHandler,
  getEventsFsRouteHandler,
  getEventsProviderRouteHandler,
  getEventsLogsRouteHandler,
  getApikeysRouteHandler,
  postApikeysRouteHandler,
  getApikeysIdRouteHandler,
  putApikeysIdRouteHandler,
  deleteApikeysIdRouteHandler,
  getAdminsRouteHandler,
  postAdminsRouteHandler,
  getAdminsUsernameRouteHandler,
  putAdminsUsernameRouteHandler,
  deleteAdminsUsernameRouteHandler,
  putAdminsUsername2faDisableRouteHandler,
  postAdminsUsernameForgotPasswordRouteHandler,
  postAdminsUsernameResetPasswordRouteHandler,
  getUsersRouteHandler,
  postUsersRouteHandler,
  getUsersUsernameRouteHandler,
  putUsersUsernameRouteHandler,
  deleteUsersUsernameRouteHandler,
  putUsersUsername2faDisableRouteHandler,
  postUsersUsernameForgotPasswordRouteHandler,
  postUsersUsernameResetPasswordRouteHandler,
  getStatusRouteHandler,
  getDumpdataRouteHandler,
  getLoaddataRouteHandler,
  postLoaddataRouteHandler,
  putUserChangepwdRouteHandler,
  getUserProfileRouteHandler,
  putUserProfileRouteHandler,
  getUser2faRecoverycodesRouteHandler,
  postUser2faRecoverycodesRouteHandler,
  getUserTotpConfigsRouteHandler,
  postUserTotpGenerateRouteHandler,
  postUserTotpValidateRouteHandler,
  postUserTotpSaveRouteHandler,
  getUserSharesRouteHandler,
  postUserSharesRouteHandler,
  getUserSharesIdRouteHandler,
  putUserSharesIdRouteHandler,
  deleteUserSharesIdRouteHandler,
  postUserFileActionsCopyRouteHandler,
  postUserFileActionsMoveRouteHandler,
  getUserDirsRouteHandler,
  postUserDirsRouteHandler,
  patchUserDirsRouteHandler,
  deleteUserDirsRouteHandler,
  getUserFilesRouteHandler,
  postUserFilesRouteHandler,
  patchUserFilesRouteHandler,
  deleteUserFilesRouteHandler,
  postUserFilesUploadRouteHandler,
  patchUserFilesMetadataRouteHandler,
  postUserStreamzipRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getHealthzRoute, getHealthzRouteHandler)
  .openapi(getSharesIdRoute, getSharesIdRouteHandler)
  .openapi(postSharesIdRoute, postSharesIdRouteHandler)
  .openapi(getSharesIdFilesRoute, getSharesIdFilesRouteHandler)
  .openapi(getSharesIdDirsRoute, getSharesIdDirsRouteHandler)
  .openapi(postSharesIdFileNameRoute, postSharesIdFileNameRouteHandler)
  .openapi(getTokenRoute, getTokenRouteHandler)
  .openapi(getLogoutRoute, getLogoutRouteHandler)
  .openapi(getUserTokenRoute, getUserTokenRouteHandler)
  .openapi(getUserLogoutRoute, getUserLogoutRouteHandler)
  .openapi(getVersionRoute, getVersionRouteHandler)
  .openapi(putAdminChangepwdRoute, putAdminChangepwdRouteHandler)
  .openapi(getAdminProfileRoute, getAdminProfileRouteHandler)
  .openapi(putAdminProfileRoute, putAdminProfileRouteHandler)
  .openapi(getAdmin2faRecoverycodesRoute, getAdmin2faRecoverycodesRouteHandler)
  .openapi(postAdmin2faRecoverycodesRoute, postAdmin2faRecoverycodesRouteHandler)
  .openapi(getAdminTotpConfigsRoute, getAdminTotpConfigsRouteHandler)
  .openapi(postAdminTotpGenerateRoute, postAdminTotpGenerateRouteHandler)
  .openapi(postAdminTotpValidateRoute, postAdminTotpValidateRouteHandler)
  .openapi(postAdminTotpSaveRoute, postAdminTotpSaveRouteHandler)
  .openapi(getConnectionsRoute, getConnectionsRouteHandler)
  .openapi(deleteConnectionsConnectionIDRoute, deleteConnectionsConnectionIDRouteHandler)
  .openapi(getIplistsTypeRoute, getIplistsTypeRouteHandler)
  .openapi(postIplistsTypeRoute, postIplistsTypeRouteHandler)
  .openapi(getIplistsTypeIpornetRoute, getIplistsTypeIpornetRouteHandler)
  .openapi(putIplistsTypeIpornetRoute, putIplistsTypeIpornetRouteHandler)
  .openapi(deleteIplistsTypeIpornetRoute, deleteIplistsTypeIpornetRouteHandler)
  .openapi(getDefenderHostsRoute, getDefenderHostsRouteHandler)
  .openapi(getDefenderHostsIdRoute, getDefenderHostsIdRouteHandler)
  .openapi(deleteDefenderHostsIdRoute, deleteDefenderHostsIdRouteHandler)
  .openapi(getRetentionUsersChecksRoute, getRetentionUsersChecksRouteHandler)
  .openapi(getQuotasUsersScansRoute, getQuotasUsersScansRouteHandler)
  .openapi(postQuotasUsersUsernameScanRoute, postQuotasUsersUsernameScanRouteHandler)
  .openapi(putQuotasUsersUsernameUsageRoute, putQuotasUsersUsernameUsageRouteHandler)
  .openapi(
    putQuotasUsersUsernameTransferUsageRoute,
    putQuotasUsersUsernameTransferUsageRouteHandler,
  )
  .openapi(getQuotasFoldersScansRoute, getQuotasFoldersScansRouteHandler)
  .openapi(postQuotasFoldersNameScanRoute, postQuotasFoldersNameScanRouteHandler)
  .openapi(putQuotasFoldersNameUsageRoute, putQuotasFoldersNameUsageRouteHandler)
  .openapi(getFoldersRoute, getFoldersRouteHandler)
  .openapi(postFoldersRoute, postFoldersRouteHandler)
  .openapi(getFoldersNameRoute, getFoldersNameRouteHandler)
  .openapi(putFoldersNameRoute, putFoldersNameRouteHandler)
  .openapi(deleteFoldersNameRoute, deleteFoldersNameRouteHandler)
  .openapi(getGroupsRoute, getGroupsRouteHandler)
  .openapi(postGroupsRoute, postGroupsRouteHandler)
  .openapi(getGroupsNameRoute, getGroupsNameRouteHandler)
  .openapi(putGroupsNameRoute, putGroupsNameRouteHandler)
  .openapi(deleteGroupsNameRoute, deleteGroupsNameRouteHandler)
  .openapi(getRolesRoute, getRolesRouteHandler)
  .openapi(postRolesRoute, postRolesRouteHandler)
  .openapi(getRolesNameRoute, getRolesNameRouteHandler)
  .openapi(putRolesNameRoute, putRolesNameRouteHandler)
  .openapi(deleteRolesNameRoute, deleteRolesNameRouteHandler)
  .openapi(getEventactionsRoute, getEventactionsRouteHandler)
  .openapi(postEventactionsRoute, postEventactionsRouteHandler)
  .openapi(getEventactionsNameRoute, getEventactionsNameRouteHandler)
  .openapi(putEventactionsNameRoute, putEventactionsNameRouteHandler)
  .openapi(deleteEventactionsNameRoute, deleteEventactionsNameRouteHandler)
  .openapi(getEventrulesRoute, getEventrulesRouteHandler)
  .openapi(postEventrulesRoute, postEventrulesRouteHandler)
  .openapi(getEventrulesNameRoute, getEventrulesNameRouteHandler)
  .openapi(putEventrulesNameRoute, putEventrulesNameRouteHandler)
  .openapi(deleteEventrulesNameRoute, deleteEventrulesNameRouteHandler)
  .openapi(postEventrulesRunNameRoute, postEventrulesRunNameRouteHandler)
  .openapi(getEventsFsRoute, getEventsFsRouteHandler)
  .openapi(getEventsProviderRoute, getEventsProviderRouteHandler)
  .openapi(getEventsLogsRoute, getEventsLogsRouteHandler)
  .openapi(getApikeysRoute, getApikeysRouteHandler)
  .openapi(postApikeysRoute, postApikeysRouteHandler)
  .openapi(getApikeysIdRoute, getApikeysIdRouteHandler)
  .openapi(putApikeysIdRoute, putApikeysIdRouteHandler)
  .openapi(deleteApikeysIdRoute, deleteApikeysIdRouteHandler)
  .openapi(getAdminsRoute, getAdminsRouteHandler)
  .openapi(postAdminsRoute, postAdminsRouteHandler)
  .openapi(getAdminsUsernameRoute, getAdminsUsernameRouteHandler)
  .openapi(putAdminsUsernameRoute, putAdminsUsernameRouteHandler)
  .openapi(deleteAdminsUsernameRoute, deleteAdminsUsernameRouteHandler)
  .openapi(putAdminsUsername2faDisableRoute, putAdminsUsername2faDisableRouteHandler)
  .openapi(postAdminsUsernameForgotPasswordRoute, postAdminsUsernameForgotPasswordRouteHandler)
  .openapi(postAdminsUsernameResetPasswordRoute, postAdminsUsernameResetPasswordRouteHandler)
  .openapi(getUsersRoute, getUsersRouteHandler)
  .openapi(postUsersRoute, postUsersRouteHandler)
  .openapi(getUsersUsernameRoute, getUsersUsernameRouteHandler)
  .openapi(putUsersUsernameRoute, putUsersUsernameRouteHandler)
  .openapi(deleteUsersUsernameRoute, deleteUsersUsernameRouteHandler)
  .openapi(putUsersUsername2faDisableRoute, putUsersUsername2faDisableRouteHandler)
  .openapi(postUsersUsernameForgotPasswordRoute, postUsersUsernameForgotPasswordRouteHandler)
  .openapi(postUsersUsernameResetPasswordRoute, postUsersUsernameResetPasswordRouteHandler)
  .openapi(getStatusRoute, getStatusRouteHandler)
  .openapi(getDumpdataRoute, getDumpdataRouteHandler)
  .openapi(getLoaddataRoute, getLoaddataRouteHandler)
  .openapi(postLoaddataRoute, postLoaddataRouteHandler)
  .openapi(putUserChangepwdRoute, putUserChangepwdRouteHandler)
  .openapi(getUserProfileRoute, getUserProfileRouteHandler)
  .openapi(putUserProfileRoute, putUserProfileRouteHandler)
  .openapi(getUser2faRecoverycodesRoute, getUser2faRecoverycodesRouteHandler)
  .openapi(postUser2faRecoverycodesRoute, postUser2faRecoverycodesRouteHandler)
  .openapi(getUserTotpConfigsRoute, getUserTotpConfigsRouteHandler)
  .openapi(postUserTotpGenerateRoute, postUserTotpGenerateRouteHandler)
  .openapi(postUserTotpValidateRoute, postUserTotpValidateRouteHandler)
  .openapi(postUserTotpSaveRoute, postUserTotpSaveRouteHandler)
  .openapi(getUserSharesRoute, getUserSharesRouteHandler)
  .openapi(postUserSharesRoute, postUserSharesRouteHandler)
  .openapi(getUserSharesIdRoute, getUserSharesIdRouteHandler)
  .openapi(putUserSharesIdRoute, putUserSharesIdRouteHandler)
  .openapi(deleteUserSharesIdRoute, deleteUserSharesIdRouteHandler)
  .openapi(postUserFileActionsCopyRoute, postUserFileActionsCopyRouteHandler)
  .openapi(postUserFileActionsMoveRoute, postUserFileActionsMoveRouteHandler)
  .openapi(getUserDirsRoute, getUserDirsRouteHandler)
  .openapi(postUserDirsRoute, postUserDirsRouteHandler)
  .openapi(patchUserDirsRoute, patchUserDirsRouteHandler)
  .openapi(deleteUserDirsRoute, deleteUserDirsRouteHandler)
  .openapi(getUserFilesRoute, getUserFilesRouteHandler)
  .openapi(postUserFilesRoute, postUserFilesRouteHandler)
  .openapi(patchUserFilesRoute, patchUserFilesRouteHandler)
  .openapi(deleteUserFilesRoute, deleteUserFilesRouteHandler)
  .openapi(postUserFilesUploadRoute, postUserFilesUploadRouteHandler)
  .openapi(patchUserFilesMetadataRoute, patchUserFilesMetadataRouteHandler)
  .openapi(postUserStreamzipRoute, postUserStreamzipRouteHandler)

export default app
