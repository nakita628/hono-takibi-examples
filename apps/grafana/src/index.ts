import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getAccessControlRolesRoute,
  postAccessControlRolesRoute,
  deleteAccessControlRolesRoleUIDRoute,
  getAccessControlRolesRoleUIDRoute,
  putAccessControlRolesRoleUIDRoute,
  getAccessControlRolesRoleUIDAssignmentsRoute,
  putAccessControlRolesRoleUIDAssignmentsRoute,
  getAccessControlStatusRoute,
  postAccessControlTeamsRolesSearchRoute,
  getAccessControlTeamsTeamIdRolesRoute,
  postAccessControlTeamsTeamIdRolesRoute,
  putAccessControlTeamsTeamIdRolesRoute,
  deleteAccessControlTeamsTeamIdRolesRoleUIDRoute,
  postAccessControlUsersRolesSearchRoute,
  getAccessControlUsersUserIdRolesRoute,
  postAccessControlUsersUserIdRolesRoute,
  putAccessControlUsersUserIdRolesRoute,
  deleteAccessControlUsersUserIdRolesRoleUIDRoute,
  getAccessControlResourceDescriptionRoute,
  getAccessControlResourceResourceIDRoute,
  postAccessControlResourceResourceIDRoute,
  postAccessControlResourceResourceIDBuiltInRolesBuiltInRoleRoute,
  postAccessControlResourceResourceIDTeamsTeamIDRoute,
  postAccessControlResourceResourceIDUsersUserIDRoute,
  getAdminLdapSyncStatusRoute,
  postAdminLdapReloadRoute,
  getAdminLdapStatusRoute,
  postAdminLdapSyncUserIdRoute,
  getAdminLdapUserNameRoute,
  postAdminProvisioningAccessControlReloadRoute,
  postAdminProvisioningDashboardsReloadRoute,
  postAdminProvisioningDatasourcesReloadRoute,
  postAdminProvisioningPluginsReloadRoute,
  getAdminSettingsRoute,
  getAdminStatsRoute,
  postAdminUsersRoute,
  deleteAdminUsersUserIdRoute,
  getAdminUsersUserIdAuthTokensRoute,
  postAdminUsersUserIdDisableRoute,
  postAdminUsersUserIdEnableRoute,
  postAdminUsersUserIdLogoutRoute,
  putAdminUsersUserIdPasswordRoute,
  putAdminUsersUserIdPermissionsRoute,
  getAdminUsersUserIdQuotasRoute,
  putAdminUsersUserIdQuotasQuotaTargetRoute,
  postAdminUsersUserIdRevokeAuthTokenRoute,
  getAnnotationsRoute,
  postAnnotationsRoute,
  postAnnotationsGraphiteRoute,
  postAnnotationsMassDeleteRoute,
  getAnnotationsTagsRoute,
  deleteAnnotationsAnnotationIdRoute,
  getAnnotationsAnnotationIdRoute,
  patchAnnotationsAnnotationIdRoute,
  putAnnotationsAnnotationIdRoute,
  getAnonymousDevicesRoute,
  getAnonymousSearchRoute,
  getCloudmigrationMigrationRoute,
  postCloudmigrationMigrationRoute,
  deleteCloudmigrationMigrationUidRoute,
  getCloudmigrationMigrationUidRoute,
  postCloudmigrationMigrationUidSnapshotRoute,
  getCloudmigrationMigrationUidSnapshotSnapshotUidRoute,
  postCloudmigrationMigrationUidSnapshotSnapshotUidCancelRoute,
  postCloudmigrationMigrationUidSnapshotSnapshotUidUploadRoute,
  getCloudmigrationMigrationUidSnapshotsRoute,
  getCloudmigrationResourcesDependenciesRoute,
  getCloudmigrationTokenRoute,
  postCloudmigrationTokenRoute,
  deleteCloudmigrationTokenUidRoute,
  getConvertApiPromRulesRoute,
  postConvertApiPromRulesRoute,
  deleteConvertApiPromRulesNamespaceTitleRoute,
  getConvertApiPromRulesNamespaceTitleRoute,
  postConvertApiPromRulesNamespaceTitleRoute,
  deleteConvertApiPromRulesNamespaceTitleGroupRoute,
  getConvertApiPromRulesNamespaceTitleGroupRoute,
  getConvertPrometheusConfigV1RulesRoute,
  postConvertPrometheusConfigV1RulesRoute,
  deleteConvertPrometheusConfigV1RulesNamespaceTitleRoute,
  getConvertPrometheusConfigV1RulesNamespaceTitleRoute,
  postConvertPrometheusConfigV1RulesNamespaceTitleRoute,
  deleteConvertPrometheusConfigV1RulesNamespaceTitleGroupRoute,
  getConvertPrometheusConfigV1RulesNamespaceTitleGroupRoute,
  getDashboardSnapshotsRoute,
  postDashboardsDbRoute,
  getDashboardsHomeRoute,
  postDashboardsImportRoute,
  postDashboardsInterpolateRoute,
  getDashboardsPublicDashboardsRoute,
  getDashboardsTagsRoute,
  getDashboardsUidDashboardUidPublicDashboardsRoute,
  postDashboardsUidDashboardUidPublicDashboardsRoute,
  deleteDashboardsUidDashboardUidPublicDashboardsUidRoute,
  patchDashboardsUidDashboardUidPublicDashboardsUidRoute,
  deleteDashboardsUidUidRoute,
  getDashboardsUidUidRoute,
  getDashboardsUidUidPermissionsRoute,
  postDashboardsUidUidPermissionsRoute,
  postDashboardsUidUidRestoreRoute,
  getDashboardsUidUidVersionsRoute,
  getDashboardsUidUidVersionsDashboardVersionIDRoute,
  postDashboardsVariablesPromoteRoute,
  getDashboardsVariablesSharedClustersRoute,
  getDashboardsVariablesSharedClustersOccurrencesRoute,
  postDashboardsVariablesSharedClustersRescanRoute,
  getDatasourcesRoute,
  postDatasourcesRoute,
  getDatasourcesCorrelationsRoute,
  getDatasourcesIdNameRoute,
  deleteDatasourcesNameNameRoute,
  getDatasourcesNameNameRoute,
  deleteDatasourcesProxyUidUidDatasourceProxyRouteRoute,
  getDatasourcesProxyUidUidDatasourceProxyRouteRoute,
  postDatasourcesProxyUidUidDatasourceProxyRouteRoute,
  getDatasourcesUidSourceUIDCorrelationsRoute,
  postDatasourcesUidSourceUIDCorrelationsRoute,
  getDatasourcesUidSourceUIDCorrelationsCorrelationUIDRoute,
  patchDatasourcesUidSourceUIDCorrelationsCorrelationUIDRoute,
  deleteDatasourcesUidUidRoute,
  getDatasourcesUidUidRoute,
  putDatasourcesUidUidRoute,
  deleteDatasourcesUidUidCorrelationsCorrelationUIDRoute,
  getDatasourcesUidUidHealthRoute,
  getDatasourcesUidUidLbacTeamsRoute,
  putDatasourcesUidUidLbacTeamsRoute,
  getDatasourcesUidUidResourcesDatasourceProxyRouteRoute,
  getDatasourcesDataSourceUIDCacheRoute,
  postDatasourcesDataSourceUIDCacheRoute,
  postDatasourcesDataSourceUIDCacheCleanRoute,
  postDatasourcesDataSourceUIDCacheDisableRoute,
  postDatasourcesDataSourceUIDCacheEnableRoute,
  postDsQueryRoute,
  getFoldersRoute,
  postFoldersRoute,
  deleteFoldersFolderUidRoute,
  getFoldersFolderUidRoute,
  putFoldersFolderUidRoute,
  getFoldersFolderUidCountsRoute,
  postFoldersFolderUidMoveRoute,
  getFoldersFolderUidPermissionsRoute,
  postFoldersFolderUidPermissionsRoute,
  getHealthRoute,
  getLibraryElementsRoute,
  postLibraryElementsRoute,
  getLibraryElementsNameLibraryElementNameRoute,
  deleteLibraryElementsLibraryElementUidRoute,
  getLibraryElementsLibraryElementUidRoute,
  patchLibraryElementsLibraryElementUidRoute,
  getLibraryElementsLibraryElementUidConnectionsIndexRoute,
  getLicensingCheckRoute,
  getLicensingCustomPermissionsRoute,
  getLicensingCustomPermissionsCsvRoute,
  getLicensingRefreshStatsRoute,
  deleteLicensingTokenRoute,
  getLicensingTokenRoute,
  postLicensingTokenRoute,
  postLicensingTokenRenewRoute,
  getLogoutSamlRoute,
  getOrgRoute,
  putOrgRoute,
  putOrgAddressRoute,
  getOrgInvitesRoute,
  postOrgInvitesRoute,
  deleteOrgInvitesInvitationCodeRevokeRoute,
  getOrgPreferencesRoute,
  patchOrgPreferencesRoute,
  putOrgPreferencesRoute,
  getOrgQuotasRoute,
  getOrgUsersRoute,
  postOrgUsersRoute,
  getOrgUsersLookupRoute,
  deleteOrgUsersUserIdRoute,
  patchOrgUsersUserIdRoute,
  getOrgsRoute,
  postOrgsRoute,
  getOrgsNameOrgNameRoute,
  deleteOrgsOrgIdRoute,
  getOrgsOrgIdRoute,
  putOrgsOrgIdRoute,
  putOrgsOrgIdAddressRoute,
  getOrgsOrgIdQuotasRoute,
  putOrgsOrgIdQuotasQuotaTargetRoute,
  getOrgsOrgIdUsersRoute,
  postOrgsOrgIdUsersRoute,
  getOrgsOrgIdUsersSearchRoute,
  deleteOrgsOrgIdUsersUserIdRoute,
  patchOrgsOrgIdUsersUserIdRoute,
  getPlaylistsRoute,
  postPlaylistsRoute,
  deletePlaylistsUidRoute,
  getPlaylistsUidRoute,
  putPlaylistsUidRoute,
  getPlaylistsUidItemsRoute,
  getPublicDashboardsAccessTokenRoute,
  getPublicDashboardsAccessTokenAnnotationsRoute,
  postPublicDashboardsAccessTokenPanelsPanelIdQueryRoute,
  getQueryHistoryRoute,
  postQueryHistoryRoute,
  deleteQueryHistoryStarQueryHistoryUidRoute,
  postQueryHistoryStarQueryHistoryUidRoute,
  deleteQueryHistoryQueryHistoryUidRoute,
  patchQueryHistoryQueryHistoryUidRoute,
  getRecordingRulesRoute,
  postRecordingRulesRoute,
  putRecordingRulesRoute,
  postRecordingRulesTestRoute,
  deleteRecordingRulesWriterRoute,
  getRecordingRulesWriterRoute,
  postRecordingRulesWriterRoute,
  deleteRecordingRulesRecordingRuleIDRoute,
  getReportsRoute,
  postReportsRoute,
  getReportsDashboardsUidRoute,
  postReportsEmailRoute,
  getReportsImagesImageRoute,
  getReportsRenderCsvsRoute,
  getReportsRenderPdfsRoute,
  getReportsSettingsRoute,
  postReportsSettingsRoute,
  postReportsTestEmailRoute,
  deleteReportsIdRoute,
  getReportsIdRoute,
  putReportsIdRoute,
  postSamlAcsRoute,
  getSamlMetadataRoute,
  getSamlSloRoute,
  postSamlSloRoute,
  getSearchRoute,
  getSearchSortingRoute,
  postServiceaccountsRoute,
  getServiceaccountsSearchRoute,
  deleteServiceaccountsServiceAccountIdRoute,
  getServiceaccountsServiceAccountIdRoute,
  patchServiceaccountsServiceAccountIdRoute,
  getServiceaccountsServiceAccountIdTokensRoute,
  postServiceaccountsServiceAccountIdTokensRoute,
  deleteServiceaccountsServiceAccountIdTokensTokenIdRoute,
  getSigningKeysKeysRoute,
  getSnapshotSharedOptionsRoute,
  postSnapshotsRoute,
  getSnapshotsDeleteDeleteKeyRoute,
  deleteSnapshotsKeyRoute,
  getSnapshotsKeyRoute,
  postTeamsRoute,
  getTeamsSearchRoute,
  deleteTeamsTeamIdGroupsRoute,
  getTeamsTeamIdGroupsRoute,
  postTeamsTeamIdGroupsRoute,
  getTeamsTeamIdGroupsSearchRoute,
  deleteTeamsTeamIdRoute,
  getTeamsTeamIdRoute,
  putTeamsTeamIdRoute,
  getTeamsTeamIdMembersRoute,
  postTeamsTeamIdMembersRoute,
  putTeamsTeamIdMembersRoute,
  deleteTeamsTeamIdMembersUserIdRoute,
  putTeamsTeamIdMembersUserIdRoute,
  getTeamsTeamIdPreferencesRoute,
  putTeamsTeamIdPreferencesRoute,
  getUserRoute,
  putUserRoute,
  getUserAuthTokensRoute,
  getUserEmailUpdateRoute,
  getUserOrgsRoute,
  putUserPasswordRoute,
  getUserPreferencesRoute,
  patchUserPreferencesRoute,
  putUserPreferencesRoute,
  getUserQuotasRoute,
  postUserRevokeAuthTokenRoute,
  deleteUserStarsDashboardUidDashboardUidRoute,
  postUserStarsDashboardUidDashboardUidRoute,
  getUserTeamsRoute,
  postUserUsingOrgIdRoute,
  getUsersRoute,
  getUsersLookupRoute,
  getUsersSearchRoute,
  getUsersUserIdRoute,
  putUsersUserIdRoute,
  getUsersUserIdOrgsRoute,
  getUsersUserIdTeamsRoute,
  getV1ProvisioningAlertRulesRoute,
  postV1ProvisioningAlertRulesRoute,
  getV1ProvisioningAlertRulesExportRoute,
  deleteV1ProvisioningAlertRulesUIDRoute,
  getV1ProvisioningAlertRulesUIDRoute,
  putV1ProvisioningAlertRulesUIDRoute,
  getV1ProvisioningAlertRulesUIDExportRoute,
  getV1ProvisioningContactPointsRoute,
  postV1ProvisioningContactPointsRoute,
  getV1ProvisioningContactPointsExportRoute,
  deleteV1ProvisioningContactPointsUIDRoute,
  putV1ProvisioningContactPointsUIDRoute,
  deleteV1ProvisioningFolderFolderUIDRuleGroupsGroupRoute,
  getV1ProvisioningFolderFolderUIDRuleGroupsGroupRoute,
  putV1ProvisioningFolderFolderUIDRuleGroupsGroupRoute,
  getV1ProvisioningFolderFolderUIDRuleGroupsGroupExportRoute,
  getV1ProvisioningMuteTimingsRoute,
  postV1ProvisioningMuteTimingsRoute,
  getV1ProvisioningMuteTimingsExportRoute,
  deleteV1ProvisioningMuteTimingsNameRoute,
  getV1ProvisioningMuteTimingsNameRoute,
  putV1ProvisioningMuteTimingsNameRoute,
  getV1ProvisioningMuteTimingsNameExportRoute,
  deleteV1ProvisioningPoliciesRoute,
  getV1ProvisioningPoliciesRoute,
  putV1ProvisioningPoliciesRoute,
  getV1ProvisioningPoliciesExportRoute,
  getV1ProvisioningTemplatesRoute,
  deleteV1ProvisioningTemplatesNameRoute,
  getV1ProvisioningTemplatesNameRoute,
  putV1ProvisioningTemplatesNameRoute,
  getV1SsoSettingsRoute,
  deleteV1SsoSettingsKeyRoute,
  getV1SsoSettingsKeyRoute,
  patchV1SsoSettingsKeyRoute,
  putV1SsoSettingsKeyRoute,
} from './routes'
import {
  getAccessControlRolesRouteHandler,
  postAccessControlRolesRouteHandler,
  deleteAccessControlRolesRoleUIDRouteHandler,
  getAccessControlRolesRoleUIDRouteHandler,
  putAccessControlRolesRoleUIDRouteHandler,
  getAccessControlRolesRoleUIDAssignmentsRouteHandler,
  putAccessControlRolesRoleUIDAssignmentsRouteHandler,
  getAccessControlStatusRouteHandler,
  postAccessControlTeamsRolesSearchRouteHandler,
  getAccessControlTeamsTeamIdRolesRouteHandler,
  postAccessControlTeamsTeamIdRolesRouteHandler,
  putAccessControlTeamsTeamIdRolesRouteHandler,
  deleteAccessControlTeamsTeamIdRolesRoleUIDRouteHandler,
  postAccessControlUsersRolesSearchRouteHandler,
  getAccessControlUsersUserIdRolesRouteHandler,
  postAccessControlUsersUserIdRolesRouteHandler,
  putAccessControlUsersUserIdRolesRouteHandler,
  deleteAccessControlUsersUserIdRolesRoleUIDRouteHandler,
  getAccessControlResourceDescriptionRouteHandler,
  getAccessControlResourceResourceIDRouteHandler,
  postAccessControlResourceResourceIDRouteHandler,
  postAccessControlResourceResourceIDBuiltInRolesBuiltInRoleRouteHandler,
  postAccessControlResourceResourceIDTeamsTeamIDRouteHandler,
  postAccessControlResourceResourceIDUsersUserIDRouteHandler,
  getAdminLdapSyncStatusRouteHandler,
  postAdminLdapReloadRouteHandler,
  getAdminLdapStatusRouteHandler,
  postAdminLdapSyncUserIdRouteHandler,
  getAdminLdapUserNameRouteHandler,
  postAdminProvisioningAccessControlReloadRouteHandler,
  postAdminProvisioningDashboardsReloadRouteHandler,
  postAdminProvisioningDatasourcesReloadRouteHandler,
  postAdminProvisioningPluginsReloadRouteHandler,
  getAdminSettingsRouteHandler,
  getAdminStatsRouteHandler,
  postAdminUsersRouteHandler,
  deleteAdminUsersUserIdRouteHandler,
  getAdminUsersUserIdAuthTokensRouteHandler,
  postAdminUsersUserIdDisableRouteHandler,
  postAdminUsersUserIdEnableRouteHandler,
  postAdminUsersUserIdLogoutRouteHandler,
  putAdminUsersUserIdPasswordRouteHandler,
  putAdminUsersUserIdPermissionsRouteHandler,
  getAdminUsersUserIdQuotasRouteHandler,
  putAdminUsersUserIdQuotasQuotaTargetRouteHandler,
  postAdminUsersUserIdRevokeAuthTokenRouteHandler,
  getAnnotationsRouteHandler,
  postAnnotationsRouteHandler,
  postAnnotationsGraphiteRouteHandler,
  postAnnotationsMassDeleteRouteHandler,
  getAnnotationsTagsRouteHandler,
  deleteAnnotationsAnnotationIdRouteHandler,
  getAnnotationsAnnotationIdRouteHandler,
  patchAnnotationsAnnotationIdRouteHandler,
  putAnnotationsAnnotationIdRouteHandler,
  getAnonymousDevicesRouteHandler,
  getAnonymousSearchRouteHandler,
  getCloudmigrationMigrationRouteHandler,
  postCloudmigrationMigrationRouteHandler,
  deleteCloudmigrationMigrationUidRouteHandler,
  getCloudmigrationMigrationUidRouteHandler,
  postCloudmigrationMigrationUidSnapshotRouteHandler,
  getCloudmigrationMigrationUidSnapshotSnapshotUidRouteHandler,
  postCloudmigrationMigrationUidSnapshotSnapshotUidCancelRouteHandler,
  postCloudmigrationMigrationUidSnapshotSnapshotUidUploadRouteHandler,
  getCloudmigrationMigrationUidSnapshotsRouteHandler,
  getCloudmigrationResourcesDependenciesRouteHandler,
  getCloudmigrationTokenRouteHandler,
  postCloudmigrationTokenRouteHandler,
  deleteCloudmigrationTokenUidRouteHandler,
  getConvertApiPromRulesRouteHandler,
  postConvertApiPromRulesRouteHandler,
  deleteConvertApiPromRulesNamespaceTitleRouteHandler,
  getConvertApiPromRulesNamespaceTitleRouteHandler,
  postConvertApiPromRulesNamespaceTitleRouteHandler,
  deleteConvertApiPromRulesNamespaceTitleGroupRouteHandler,
  getConvertApiPromRulesNamespaceTitleGroupRouteHandler,
  getConvertPrometheusConfigV1RulesRouteHandler,
  postConvertPrometheusConfigV1RulesRouteHandler,
  deleteConvertPrometheusConfigV1RulesNamespaceTitleRouteHandler,
  getConvertPrometheusConfigV1RulesNamespaceTitleRouteHandler,
  postConvertPrometheusConfigV1RulesNamespaceTitleRouteHandler,
  deleteConvertPrometheusConfigV1RulesNamespaceTitleGroupRouteHandler,
  getConvertPrometheusConfigV1RulesNamespaceTitleGroupRouteHandler,
  getDashboardSnapshotsRouteHandler,
  postDashboardsDbRouteHandler,
  getDashboardsHomeRouteHandler,
  postDashboardsImportRouteHandler,
  postDashboardsInterpolateRouteHandler,
  getDashboardsPublicDashboardsRouteHandler,
  getDashboardsTagsRouteHandler,
  getDashboardsUidDashboardUidPublicDashboardsRouteHandler,
  postDashboardsUidDashboardUidPublicDashboardsRouteHandler,
  deleteDashboardsUidDashboardUidPublicDashboardsUidRouteHandler,
  patchDashboardsUidDashboardUidPublicDashboardsUidRouteHandler,
  deleteDashboardsUidUidRouteHandler,
  getDashboardsUidUidRouteHandler,
  getDashboardsUidUidPermissionsRouteHandler,
  postDashboardsUidUidPermissionsRouteHandler,
  postDashboardsUidUidRestoreRouteHandler,
  getDashboardsUidUidVersionsRouteHandler,
  getDashboardsUidUidVersionsDashboardVersionIDRouteHandler,
  postDashboardsVariablesPromoteRouteHandler,
  getDashboardsVariablesSharedClustersRouteHandler,
  getDashboardsVariablesSharedClustersOccurrencesRouteHandler,
  postDashboardsVariablesSharedClustersRescanRouteHandler,
  getDatasourcesRouteHandler,
  postDatasourcesRouteHandler,
  getDatasourcesCorrelationsRouteHandler,
  getDatasourcesIdNameRouteHandler,
  deleteDatasourcesNameNameRouteHandler,
  getDatasourcesNameNameRouteHandler,
  deleteDatasourcesProxyUidUidDatasourceProxyRouteRouteHandler,
  getDatasourcesProxyUidUidDatasourceProxyRouteRouteHandler,
  postDatasourcesProxyUidUidDatasourceProxyRouteRouteHandler,
  getDatasourcesUidSourceUIDCorrelationsRouteHandler,
  postDatasourcesUidSourceUIDCorrelationsRouteHandler,
  getDatasourcesUidSourceUIDCorrelationsCorrelationUIDRouteHandler,
  patchDatasourcesUidSourceUIDCorrelationsCorrelationUIDRouteHandler,
  deleteDatasourcesUidUidRouteHandler,
  getDatasourcesUidUidRouteHandler,
  putDatasourcesUidUidRouteHandler,
  deleteDatasourcesUidUidCorrelationsCorrelationUIDRouteHandler,
  getDatasourcesUidUidHealthRouteHandler,
  getDatasourcesUidUidLbacTeamsRouteHandler,
  putDatasourcesUidUidLbacTeamsRouteHandler,
  getDatasourcesUidUidResourcesDatasourceProxyRouteRouteHandler,
  getDatasourcesDataSourceUIDCacheRouteHandler,
  postDatasourcesDataSourceUIDCacheRouteHandler,
  postDatasourcesDataSourceUIDCacheCleanRouteHandler,
  postDatasourcesDataSourceUIDCacheDisableRouteHandler,
  postDatasourcesDataSourceUIDCacheEnableRouteHandler,
  postDsQueryRouteHandler,
  getFoldersRouteHandler,
  postFoldersRouteHandler,
  deleteFoldersFolderUidRouteHandler,
  getFoldersFolderUidRouteHandler,
  putFoldersFolderUidRouteHandler,
  getFoldersFolderUidCountsRouteHandler,
  postFoldersFolderUidMoveRouteHandler,
  getFoldersFolderUidPermissionsRouteHandler,
  postFoldersFolderUidPermissionsRouteHandler,
  getHealthRouteHandler,
  getLibraryElementsRouteHandler,
  postLibraryElementsRouteHandler,
  getLibraryElementsNameLibraryElementNameRouteHandler,
  deleteLibraryElementsLibraryElementUidRouteHandler,
  getLibraryElementsLibraryElementUidRouteHandler,
  patchLibraryElementsLibraryElementUidRouteHandler,
  getLibraryElementsLibraryElementUidConnectionsIndexRouteHandler,
  getLicensingCheckRouteHandler,
  getLicensingCustomPermissionsRouteHandler,
  getLicensingCustomPermissionsCsvRouteHandler,
  getLicensingRefreshStatsRouteHandler,
  deleteLicensingTokenRouteHandler,
  getLicensingTokenRouteHandler,
  postLicensingTokenRouteHandler,
  postLicensingTokenRenewRouteHandler,
  getLogoutSamlRouteHandler,
  getOrgRouteHandler,
  putOrgRouteHandler,
  putOrgAddressRouteHandler,
  getOrgInvitesRouteHandler,
  postOrgInvitesRouteHandler,
  deleteOrgInvitesInvitationCodeRevokeRouteHandler,
  getOrgPreferencesRouteHandler,
  patchOrgPreferencesRouteHandler,
  putOrgPreferencesRouteHandler,
  getOrgQuotasRouteHandler,
  getOrgUsersRouteHandler,
  postOrgUsersRouteHandler,
  getOrgUsersLookupRouteHandler,
  deleteOrgUsersUserIdRouteHandler,
  patchOrgUsersUserIdRouteHandler,
  getOrgsRouteHandler,
  postOrgsRouteHandler,
  getOrgsNameOrgNameRouteHandler,
  deleteOrgsOrgIdRouteHandler,
  getOrgsOrgIdRouteHandler,
  putOrgsOrgIdRouteHandler,
  putOrgsOrgIdAddressRouteHandler,
  getOrgsOrgIdQuotasRouteHandler,
  putOrgsOrgIdQuotasQuotaTargetRouteHandler,
  getOrgsOrgIdUsersRouteHandler,
  postOrgsOrgIdUsersRouteHandler,
  getOrgsOrgIdUsersSearchRouteHandler,
  deleteOrgsOrgIdUsersUserIdRouteHandler,
  patchOrgsOrgIdUsersUserIdRouteHandler,
  getPlaylistsRouteHandler,
  postPlaylistsRouteHandler,
  deletePlaylistsUidRouteHandler,
  getPlaylistsUidRouteHandler,
  putPlaylistsUidRouteHandler,
  getPlaylistsUidItemsRouteHandler,
  getPublicDashboardsAccessTokenRouteHandler,
  getPublicDashboardsAccessTokenAnnotationsRouteHandler,
  postPublicDashboardsAccessTokenPanelsPanelIdQueryRouteHandler,
  getQueryHistoryRouteHandler,
  postQueryHistoryRouteHandler,
  deleteQueryHistoryStarQueryHistoryUidRouteHandler,
  postQueryHistoryStarQueryHistoryUidRouteHandler,
  deleteQueryHistoryQueryHistoryUidRouteHandler,
  patchQueryHistoryQueryHistoryUidRouteHandler,
  getRecordingRulesRouteHandler,
  postRecordingRulesRouteHandler,
  putRecordingRulesRouteHandler,
  postRecordingRulesTestRouteHandler,
  deleteRecordingRulesWriterRouteHandler,
  getRecordingRulesWriterRouteHandler,
  postRecordingRulesWriterRouteHandler,
  deleteRecordingRulesRecordingRuleIDRouteHandler,
  getReportsRouteHandler,
  postReportsRouteHandler,
  getReportsDashboardsUidRouteHandler,
  postReportsEmailRouteHandler,
  getReportsImagesImageRouteHandler,
  getReportsRenderCsvsRouteHandler,
  getReportsRenderPdfsRouteHandler,
  getReportsSettingsRouteHandler,
  postReportsSettingsRouteHandler,
  postReportsTestEmailRouteHandler,
  deleteReportsIdRouteHandler,
  getReportsIdRouteHandler,
  putReportsIdRouteHandler,
  postSamlAcsRouteHandler,
  getSamlMetadataRouteHandler,
  getSamlSloRouteHandler,
  postSamlSloRouteHandler,
  getSearchRouteHandler,
  getSearchSortingRouteHandler,
  postServiceaccountsRouteHandler,
  getServiceaccountsSearchRouteHandler,
  deleteServiceaccountsServiceAccountIdRouteHandler,
  getServiceaccountsServiceAccountIdRouteHandler,
  patchServiceaccountsServiceAccountIdRouteHandler,
  getServiceaccountsServiceAccountIdTokensRouteHandler,
  postServiceaccountsServiceAccountIdTokensRouteHandler,
  deleteServiceaccountsServiceAccountIdTokensTokenIdRouteHandler,
  getSigningKeysKeysRouteHandler,
  getSnapshotSharedOptionsRouteHandler,
  postSnapshotsRouteHandler,
  getSnapshotsDeleteDeleteKeyRouteHandler,
  deleteSnapshotsKeyRouteHandler,
  getSnapshotsKeyRouteHandler,
  postTeamsRouteHandler,
  getTeamsSearchRouteHandler,
  deleteTeamsTeamIdGroupsRouteHandler,
  getTeamsTeamIdGroupsRouteHandler,
  postTeamsTeamIdGroupsRouteHandler,
  getTeamsTeamIdGroupsSearchRouteHandler,
  deleteTeamsTeamIdRouteHandler,
  getTeamsTeamIdRouteHandler,
  putTeamsTeamIdRouteHandler,
  getTeamsTeamIdMembersRouteHandler,
  postTeamsTeamIdMembersRouteHandler,
  putTeamsTeamIdMembersRouteHandler,
  deleteTeamsTeamIdMembersUserIdRouteHandler,
  putTeamsTeamIdMembersUserIdRouteHandler,
  getTeamsTeamIdPreferencesRouteHandler,
  putTeamsTeamIdPreferencesRouteHandler,
  getUserRouteHandler,
  putUserRouteHandler,
  getUserAuthTokensRouteHandler,
  getUserEmailUpdateRouteHandler,
  getUserOrgsRouteHandler,
  putUserPasswordRouteHandler,
  getUserPreferencesRouteHandler,
  patchUserPreferencesRouteHandler,
  putUserPreferencesRouteHandler,
  getUserQuotasRouteHandler,
  postUserRevokeAuthTokenRouteHandler,
  deleteUserStarsDashboardUidDashboardUidRouteHandler,
  postUserStarsDashboardUidDashboardUidRouteHandler,
  getUserTeamsRouteHandler,
  postUserUsingOrgIdRouteHandler,
  getUsersRouteHandler,
  getUsersLookupRouteHandler,
  getUsersSearchRouteHandler,
  getUsersUserIdRouteHandler,
  putUsersUserIdRouteHandler,
  getUsersUserIdOrgsRouteHandler,
  getUsersUserIdTeamsRouteHandler,
  getV1ProvisioningAlertRulesRouteHandler,
  postV1ProvisioningAlertRulesRouteHandler,
  getV1ProvisioningAlertRulesExportRouteHandler,
  deleteV1ProvisioningAlertRulesUIDRouteHandler,
  getV1ProvisioningAlertRulesUIDRouteHandler,
  putV1ProvisioningAlertRulesUIDRouteHandler,
  getV1ProvisioningAlertRulesUIDExportRouteHandler,
  getV1ProvisioningContactPointsRouteHandler,
  postV1ProvisioningContactPointsRouteHandler,
  getV1ProvisioningContactPointsExportRouteHandler,
  deleteV1ProvisioningContactPointsUIDRouteHandler,
  putV1ProvisioningContactPointsUIDRouteHandler,
  deleteV1ProvisioningFolderFolderUIDRuleGroupsGroupRouteHandler,
  getV1ProvisioningFolderFolderUIDRuleGroupsGroupRouteHandler,
  putV1ProvisioningFolderFolderUIDRuleGroupsGroupRouteHandler,
  getV1ProvisioningFolderFolderUIDRuleGroupsGroupExportRouteHandler,
  getV1ProvisioningMuteTimingsRouteHandler,
  postV1ProvisioningMuteTimingsRouteHandler,
  getV1ProvisioningMuteTimingsExportRouteHandler,
  deleteV1ProvisioningMuteTimingsNameRouteHandler,
  getV1ProvisioningMuteTimingsNameRouteHandler,
  putV1ProvisioningMuteTimingsNameRouteHandler,
  getV1ProvisioningMuteTimingsNameExportRouteHandler,
  deleteV1ProvisioningPoliciesRouteHandler,
  getV1ProvisioningPoliciesRouteHandler,
  putV1ProvisioningPoliciesRouteHandler,
  getV1ProvisioningPoliciesExportRouteHandler,
  getV1ProvisioningTemplatesRouteHandler,
  deleteV1ProvisioningTemplatesNameRouteHandler,
  getV1ProvisioningTemplatesNameRouteHandler,
  putV1ProvisioningTemplatesNameRouteHandler,
  getV1SsoSettingsRouteHandler,
  deleteV1SsoSettingsKeyRouteHandler,
  getV1SsoSettingsKeyRouteHandler,
  patchV1SsoSettingsKeyRouteHandler,
  putV1SsoSettingsKeyRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getAccessControlRolesRoute, getAccessControlRolesRouteHandler)
  .openapi(postAccessControlRolesRoute, postAccessControlRolesRouteHandler)
  .openapi(deleteAccessControlRolesRoleUIDRoute, deleteAccessControlRolesRoleUIDRouteHandler)
  .openapi(getAccessControlRolesRoleUIDRoute, getAccessControlRolesRoleUIDRouteHandler)
  .openapi(putAccessControlRolesRoleUIDRoute, putAccessControlRolesRoleUIDRouteHandler)
  .openapi(
    getAccessControlRolesRoleUIDAssignmentsRoute,
    getAccessControlRolesRoleUIDAssignmentsRouteHandler,
  )
  .openapi(
    putAccessControlRolesRoleUIDAssignmentsRoute,
    putAccessControlRolesRoleUIDAssignmentsRouteHandler,
  )
  .openapi(getAccessControlStatusRoute, getAccessControlStatusRouteHandler)
  .openapi(postAccessControlTeamsRolesSearchRoute, postAccessControlTeamsRolesSearchRouteHandler)
  .openapi(getAccessControlTeamsTeamIdRolesRoute, getAccessControlTeamsTeamIdRolesRouteHandler)
  .openapi(postAccessControlTeamsTeamIdRolesRoute, postAccessControlTeamsTeamIdRolesRouteHandler)
  .openapi(putAccessControlTeamsTeamIdRolesRoute, putAccessControlTeamsTeamIdRolesRouteHandler)
  .openapi(
    deleteAccessControlTeamsTeamIdRolesRoleUIDRoute,
    deleteAccessControlTeamsTeamIdRolesRoleUIDRouteHandler,
  )
  .openapi(postAccessControlUsersRolesSearchRoute, postAccessControlUsersRolesSearchRouteHandler)
  .openapi(getAccessControlUsersUserIdRolesRoute, getAccessControlUsersUserIdRolesRouteHandler)
  .openapi(postAccessControlUsersUserIdRolesRoute, postAccessControlUsersUserIdRolesRouteHandler)
  .openapi(putAccessControlUsersUserIdRolesRoute, putAccessControlUsersUserIdRolesRouteHandler)
  .openapi(
    deleteAccessControlUsersUserIdRolesRoleUIDRoute,
    deleteAccessControlUsersUserIdRolesRoleUIDRouteHandler,
  )
  .openapi(
    getAccessControlResourceDescriptionRoute,
    getAccessControlResourceDescriptionRouteHandler,
  )
  .openapi(getAccessControlResourceResourceIDRoute, getAccessControlResourceResourceIDRouteHandler)
  .openapi(
    postAccessControlResourceResourceIDRoute,
    postAccessControlResourceResourceIDRouteHandler,
  )
  .openapi(
    postAccessControlResourceResourceIDBuiltInRolesBuiltInRoleRoute,
    postAccessControlResourceResourceIDBuiltInRolesBuiltInRoleRouteHandler,
  )
  .openapi(
    postAccessControlResourceResourceIDTeamsTeamIDRoute,
    postAccessControlResourceResourceIDTeamsTeamIDRouteHandler,
  )
  .openapi(
    postAccessControlResourceResourceIDUsersUserIDRoute,
    postAccessControlResourceResourceIDUsersUserIDRouteHandler,
  )
  .openapi(getAdminLdapSyncStatusRoute, getAdminLdapSyncStatusRouteHandler)
  .openapi(postAdminLdapReloadRoute, postAdminLdapReloadRouteHandler)
  .openapi(getAdminLdapStatusRoute, getAdminLdapStatusRouteHandler)
  .openapi(postAdminLdapSyncUserIdRoute, postAdminLdapSyncUserIdRouteHandler)
  .openapi(getAdminLdapUserNameRoute, getAdminLdapUserNameRouteHandler)
  .openapi(
    postAdminProvisioningAccessControlReloadRoute,
    postAdminProvisioningAccessControlReloadRouteHandler,
  )
  .openapi(
    postAdminProvisioningDashboardsReloadRoute,
    postAdminProvisioningDashboardsReloadRouteHandler,
  )
  .openapi(
    postAdminProvisioningDatasourcesReloadRoute,
    postAdminProvisioningDatasourcesReloadRouteHandler,
  )
  .openapi(postAdminProvisioningPluginsReloadRoute, postAdminProvisioningPluginsReloadRouteHandler)
  .openapi(getAdminSettingsRoute, getAdminSettingsRouteHandler)
  .openapi(getAdminStatsRoute, getAdminStatsRouteHandler)
  .openapi(postAdminUsersRoute, postAdminUsersRouteHandler)
  .openapi(deleteAdminUsersUserIdRoute, deleteAdminUsersUserIdRouteHandler)
  .openapi(getAdminUsersUserIdAuthTokensRoute, getAdminUsersUserIdAuthTokensRouteHandler)
  .openapi(postAdminUsersUserIdDisableRoute, postAdminUsersUserIdDisableRouteHandler)
  .openapi(postAdminUsersUserIdEnableRoute, postAdminUsersUserIdEnableRouteHandler)
  .openapi(postAdminUsersUserIdLogoutRoute, postAdminUsersUserIdLogoutRouteHandler)
  .openapi(putAdminUsersUserIdPasswordRoute, putAdminUsersUserIdPasswordRouteHandler)
  .openapi(putAdminUsersUserIdPermissionsRoute, putAdminUsersUserIdPermissionsRouteHandler)
  .openapi(getAdminUsersUserIdQuotasRoute, getAdminUsersUserIdQuotasRouteHandler)
  .openapi(
    putAdminUsersUserIdQuotasQuotaTargetRoute,
    putAdminUsersUserIdQuotasQuotaTargetRouteHandler,
  )
  .openapi(
    postAdminUsersUserIdRevokeAuthTokenRoute,
    postAdminUsersUserIdRevokeAuthTokenRouteHandler,
  )
  .openapi(getAnnotationsRoute, getAnnotationsRouteHandler)
  .openapi(postAnnotationsRoute, postAnnotationsRouteHandler)
  .openapi(postAnnotationsGraphiteRoute, postAnnotationsGraphiteRouteHandler)
  .openapi(postAnnotationsMassDeleteRoute, postAnnotationsMassDeleteRouteHandler)
  .openapi(getAnnotationsTagsRoute, getAnnotationsTagsRouteHandler)
  .openapi(deleteAnnotationsAnnotationIdRoute, deleteAnnotationsAnnotationIdRouteHandler)
  .openapi(getAnnotationsAnnotationIdRoute, getAnnotationsAnnotationIdRouteHandler)
  .openapi(patchAnnotationsAnnotationIdRoute, patchAnnotationsAnnotationIdRouteHandler)
  .openapi(putAnnotationsAnnotationIdRoute, putAnnotationsAnnotationIdRouteHandler)
  .openapi(getAnonymousDevicesRoute, getAnonymousDevicesRouteHandler)
  .openapi(getAnonymousSearchRoute, getAnonymousSearchRouteHandler)
  .openapi(getCloudmigrationMigrationRoute, getCloudmigrationMigrationRouteHandler)
  .openapi(postCloudmigrationMigrationRoute, postCloudmigrationMigrationRouteHandler)
  .openapi(deleteCloudmigrationMigrationUidRoute, deleteCloudmigrationMigrationUidRouteHandler)
  .openapi(getCloudmigrationMigrationUidRoute, getCloudmigrationMigrationUidRouteHandler)
  .openapi(
    postCloudmigrationMigrationUidSnapshotRoute,
    postCloudmigrationMigrationUidSnapshotRouteHandler,
  )
  .openapi(
    getCloudmigrationMigrationUidSnapshotSnapshotUidRoute,
    getCloudmigrationMigrationUidSnapshotSnapshotUidRouteHandler,
  )
  .openapi(
    postCloudmigrationMigrationUidSnapshotSnapshotUidCancelRoute,
    postCloudmigrationMigrationUidSnapshotSnapshotUidCancelRouteHandler,
  )
  .openapi(
    postCloudmigrationMigrationUidSnapshotSnapshotUidUploadRoute,
    postCloudmigrationMigrationUidSnapshotSnapshotUidUploadRouteHandler,
  )
  .openapi(
    getCloudmigrationMigrationUidSnapshotsRoute,
    getCloudmigrationMigrationUidSnapshotsRouteHandler,
  )
  .openapi(
    getCloudmigrationResourcesDependenciesRoute,
    getCloudmigrationResourcesDependenciesRouteHandler,
  )
  .openapi(getCloudmigrationTokenRoute, getCloudmigrationTokenRouteHandler)
  .openapi(postCloudmigrationTokenRoute, postCloudmigrationTokenRouteHandler)
  .openapi(deleteCloudmigrationTokenUidRoute, deleteCloudmigrationTokenUidRouteHandler)
  .openapi(getConvertApiPromRulesRoute, getConvertApiPromRulesRouteHandler)
  .openapi(postConvertApiPromRulesRoute, postConvertApiPromRulesRouteHandler)
  .openapi(
    deleteConvertApiPromRulesNamespaceTitleRoute,
    deleteConvertApiPromRulesNamespaceTitleRouteHandler,
  )
  .openapi(
    getConvertApiPromRulesNamespaceTitleRoute,
    getConvertApiPromRulesNamespaceTitleRouteHandler,
  )
  .openapi(
    postConvertApiPromRulesNamespaceTitleRoute,
    postConvertApiPromRulesNamespaceTitleRouteHandler,
  )
  .openapi(
    deleteConvertApiPromRulesNamespaceTitleGroupRoute,
    deleteConvertApiPromRulesNamespaceTitleGroupRouteHandler,
  )
  .openapi(
    getConvertApiPromRulesNamespaceTitleGroupRoute,
    getConvertApiPromRulesNamespaceTitleGroupRouteHandler,
  )
  .openapi(getConvertPrometheusConfigV1RulesRoute, getConvertPrometheusConfigV1RulesRouteHandler)
  .openapi(postConvertPrometheusConfigV1RulesRoute, postConvertPrometheusConfigV1RulesRouteHandler)
  .openapi(
    deleteConvertPrometheusConfigV1RulesNamespaceTitleRoute,
    deleteConvertPrometheusConfigV1RulesNamespaceTitleRouteHandler,
  )
  .openapi(
    getConvertPrometheusConfigV1RulesNamespaceTitleRoute,
    getConvertPrometheusConfigV1RulesNamespaceTitleRouteHandler,
  )
  .openapi(
    postConvertPrometheusConfigV1RulesNamespaceTitleRoute,
    postConvertPrometheusConfigV1RulesNamespaceTitleRouteHandler,
  )
  .openapi(
    deleteConvertPrometheusConfigV1RulesNamespaceTitleGroupRoute,
    deleteConvertPrometheusConfigV1RulesNamespaceTitleGroupRouteHandler,
  )
  .openapi(
    getConvertPrometheusConfigV1RulesNamespaceTitleGroupRoute,
    getConvertPrometheusConfigV1RulesNamespaceTitleGroupRouteHandler,
  )
  .openapi(getDashboardSnapshotsRoute, getDashboardSnapshotsRouteHandler)
  .openapi(postDashboardsDbRoute, postDashboardsDbRouteHandler)
  .openapi(getDashboardsHomeRoute, getDashboardsHomeRouteHandler)
  .openapi(postDashboardsImportRoute, postDashboardsImportRouteHandler)
  .openapi(postDashboardsInterpolateRoute, postDashboardsInterpolateRouteHandler)
  .openapi(getDashboardsPublicDashboardsRoute, getDashboardsPublicDashboardsRouteHandler)
  .openapi(getDashboardsTagsRoute, getDashboardsTagsRouteHandler)
  .openapi(
    getDashboardsUidDashboardUidPublicDashboardsRoute,
    getDashboardsUidDashboardUidPublicDashboardsRouteHandler,
  )
  .openapi(
    postDashboardsUidDashboardUidPublicDashboardsRoute,
    postDashboardsUidDashboardUidPublicDashboardsRouteHandler,
  )
  .openapi(
    deleteDashboardsUidDashboardUidPublicDashboardsUidRoute,
    deleteDashboardsUidDashboardUidPublicDashboardsUidRouteHandler,
  )
  .openapi(
    patchDashboardsUidDashboardUidPublicDashboardsUidRoute,
    patchDashboardsUidDashboardUidPublicDashboardsUidRouteHandler,
  )
  .openapi(deleteDashboardsUidUidRoute, deleteDashboardsUidUidRouteHandler)
  .openapi(getDashboardsUidUidRoute, getDashboardsUidUidRouteHandler)
  .openapi(getDashboardsUidUidPermissionsRoute, getDashboardsUidUidPermissionsRouteHandler)
  .openapi(postDashboardsUidUidPermissionsRoute, postDashboardsUidUidPermissionsRouteHandler)
  .openapi(postDashboardsUidUidRestoreRoute, postDashboardsUidUidRestoreRouteHandler)
  .openapi(getDashboardsUidUidVersionsRoute, getDashboardsUidUidVersionsRouteHandler)
  .openapi(
    getDashboardsUidUidVersionsDashboardVersionIDRoute,
    getDashboardsUidUidVersionsDashboardVersionIDRouteHandler,
  )
  .openapi(postDashboardsVariablesPromoteRoute, postDashboardsVariablesPromoteRouteHandler)
  .openapi(
    getDashboardsVariablesSharedClustersRoute,
    getDashboardsVariablesSharedClustersRouteHandler,
  )
  .openapi(
    getDashboardsVariablesSharedClustersOccurrencesRoute,
    getDashboardsVariablesSharedClustersOccurrencesRouteHandler,
  )
  .openapi(
    postDashboardsVariablesSharedClustersRescanRoute,
    postDashboardsVariablesSharedClustersRescanRouteHandler,
  )
  .openapi(getDatasourcesRoute, getDatasourcesRouteHandler)
  .openapi(postDatasourcesRoute, postDatasourcesRouteHandler)
  .openapi(getDatasourcesCorrelationsRoute, getDatasourcesCorrelationsRouteHandler)
  .openapi(getDatasourcesIdNameRoute, getDatasourcesIdNameRouteHandler)
  .openapi(deleteDatasourcesNameNameRoute, deleteDatasourcesNameNameRouteHandler)
  .openapi(getDatasourcesNameNameRoute, getDatasourcesNameNameRouteHandler)
  .openapi(
    deleteDatasourcesProxyUidUidDatasourceProxyRouteRoute,
    deleteDatasourcesProxyUidUidDatasourceProxyRouteRouteHandler,
  )
  .openapi(
    getDatasourcesProxyUidUidDatasourceProxyRouteRoute,
    getDatasourcesProxyUidUidDatasourceProxyRouteRouteHandler,
  )
  .openapi(
    postDatasourcesProxyUidUidDatasourceProxyRouteRoute,
    postDatasourcesProxyUidUidDatasourceProxyRouteRouteHandler,
  )
  .openapi(
    getDatasourcesUidSourceUIDCorrelationsRoute,
    getDatasourcesUidSourceUIDCorrelationsRouteHandler,
  )
  .openapi(
    postDatasourcesUidSourceUIDCorrelationsRoute,
    postDatasourcesUidSourceUIDCorrelationsRouteHandler,
  )
  .openapi(
    getDatasourcesUidSourceUIDCorrelationsCorrelationUIDRoute,
    getDatasourcesUidSourceUIDCorrelationsCorrelationUIDRouteHandler,
  )
  .openapi(
    patchDatasourcesUidSourceUIDCorrelationsCorrelationUIDRoute,
    patchDatasourcesUidSourceUIDCorrelationsCorrelationUIDRouteHandler,
  )
  .openapi(deleteDatasourcesUidUidRoute, deleteDatasourcesUidUidRouteHandler)
  .openapi(getDatasourcesUidUidRoute, getDatasourcesUidUidRouteHandler)
  .openapi(putDatasourcesUidUidRoute, putDatasourcesUidUidRouteHandler)
  .openapi(
    deleteDatasourcesUidUidCorrelationsCorrelationUIDRoute,
    deleteDatasourcesUidUidCorrelationsCorrelationUIDRouteHandler,
  )
  .openapi(getDatasourcesUidUidHealthRoute, getDatasourcesUidUidHealthRouteHandler)
  .openapi(getDatasourcesUidUidLbacTeamsRoute, getDatasourcesUidUidLbacTeamsRouteHandler)
  .openapi(putDatasourcesUidUidLbacTeamsRoute, putDatasourcesUidUidLbacTeamsRouteHandler)
  .openapi(
    getDatasourcesUidUidResourcesDatasourceProxyRouteRoute,
    getDatasourcesUidUidResourcesDatasourceProxyRouteRouteHandler,
  )
  .openapi(getDatasourcesDataSourceUIDCacheRoute, getDatasourcesDataSourceUIDCacheRouteHandler)
  .openapi(postDatasourcesDataSourceUIDCacheRoute, postDatasourcesDataSourceUIDCacheRouteHandler)
  .openapi(
    postDatasourcesDataSourceUIDCacheCleanRoute,
    postDatasourcesDataSourceUIDCacheCleanRouteHandler,
  )
  .openapi(
    postDatasourcesDataSourceUIDCacheDisableRoute,
    postDatasourcesDataSourceUIDCacheDisableRouteHandler,
  )
  .openapi(
    postDatasourcesDataSourceUIDCacheEnableRoute,
    postDatasourcesDataSourceUIDCacheEnableRouteHandler,
  )
  .openapi(postDsQueryRoute, postDsQueryRouteHandler)
  .openapi(getFoldersRoute, getFoldersRouteHandler)
  .openapi(postFoldersRoute, postFoldersRouteHandler)
  .openapi(deleteFoldersFolderUidRoute, deleteFoldersFolderUidRouteHandler)
  .openapi(getFoldersFolderUidRoute, getFoldersFolderUidRouteHandler)
  .openapi(putFoldersFolderUidRoute, putFoldersFolderUidRouteHandler)
  .openapi(getFoldersFolderUidCountsRoute, getFoldersFolderUidCountsRouteHandler)
  .openapi(postFoldersFolderUidMoveRoute, postFoldersFolderUidMoveRouteHandler)
  .openapi(getFoldersFolderUidPermissionsRoute, getFoldersFolderUidPermissionsRouteHandler)
  .openapi(postFoldersFolderUidPermissionsRoute, postFoldersFolderUidPermissionsRouteHandler)
  .openapi(getHealthRoute, getHealthRouteHandler)
  .openapi(getLibraryElementsRoute, getLibraryElementsRouteHandler)
  .openapi(postLibraryElementsRoute, postLibraryElementsRouteHandler)
  .openapi(
    getLibraryElementsNameLibraryElementNameRoute,
    getLibraryElementsNameLibraryElementNameRouteHandler,
  )
  .openapi(
    deleteLibraryElementsLibraryElementUidRoute,
    deleteLibraryElementsLibraryElementUidRouteHandler,
  )
  .openapi(
    getLibraryElementsLibraryElementUidRoute,
    getLibraryElementsLibraryElementUidRouteHandler,
  )
  .openapi(
    patchLibraryElementsLibraryElementUidRoute,
    patchLibraryElementsLibraryElementUidRouteHandler,
  )
  .openapi(
    getLibraryElementsLibraryElementUidConnectionsIndexRoute,
    getLibraryElementsLibraryElementUidConnectionsIndexRouteHandler,
  )
  .openapi(getLicensingCheckRoute, getLicensingCheckRouteHandler)
  .openapi(getLicensingCustomPermissionsRoute, getLicensingCustomPermissionsRouteHandler)
  .openapi(getLicensingCustomPermissionsCsvRoute, getLicensingCustomPermissionsCsvRouteHandler)
  .openapi(getLicensingRefreshStatsRoute, getLicensingRefreshStatsRouteHandler)
  .openapi(deleteLicensingTokenRoute, deleteLicensingTokenRouteHandler)
  .openapi(getLicensingTokenRoute, getLicensingTokenRouteHandler)
  .openapi(postLicensingTokenRoute, postLicensingTokenRouteHandler)
  .openapi(postLicensingTokenRenewRoute, postLicensingTokenRenewRouteHandler)
  .openapi(getLogoutSamlRoute, getLogoutSamlRouteHandler)
  .openapi(getOrgRoute, getOrgRouteHandler)
  .openapi(putOrgRoute, putOrgRouteHandler)
  .openapi(putOrgAddressRoute, putOrgAddressRouteHandler)
  .openapi(getOrgInvitesRoute, getOrgInvitesRouteHandler)
  .openapi(postOrgInvitesRoute, postOrgInvitesRouteHandler)
  .openapi(
    deleteOrgInvitesInvitationCodeRevokeRoute,
    deleteOrgInvitesInvitationCodeRevokeRouteHandler,
  )
  .openapi(getOrgPreferencesRoute, getOrgPreferencesRouteHandler)
  .openapi(patchOrgPreferencesRoute, patchOrgPreferencesRouteHandler)
  .openapi(putOrgPreferencesRoute, putOrgPreferencesRouteHandler)
  .openapi(getOrgQuotasRoute, getOrgQuotasRouteHandler)
  .openapi(getOrgUsersRoute, getOrgUsersRouteHandler)
  .openapi(postOrgUsersRoute, postOrgUsersRouteHandler)
  .openapi(getOrgUsersLookupRoute, getOrgUsersLookupRouteHandler)
  .openapi(deleteOrgUsersUserIdRoute, deleteOrgUsersUserIdRouteHandler)
  .openapi(patchOrgUsersUserIdRoute, patchOrgUsersUserIdRouteHandler)
  .openapi(getOrgsRoute, getOrgsRouteHandler)
  .openapi(postOrgsRoute, postOrgsRouteHandler)
  .openapi(getOrgsNameOrgNameRoute, getOrgsNameOrgNameRouteHandler)
  .openapi(deleteOrgsOrgIdRoute, deleteOrgsOrgIdRouteHandler)
  .openapi(getOrgsOrgIdRoute, getOrgsOrgIdRouteHandler)
  .openapi(putOrgsOrgIdRoute, putOrgsOrgIdRouteHandler)
  .openapi(putOrgsOrgIdAddressRoute, putOrgsOrgIdAddressRouteHandler)
  .openapi(getOrgsOrgIdQuotasRoute, getOrgsOrgIdQuotasRouteHandler)
  .openapi(putOrgsOrgIdQuotasQuotaTargetRoute, putOrgsOrgIdQuotasQuotaTargetRouteHandler)
  .openapi(getOrgsOrgIdUsersRoute, getOrgsOrgIdUsersRouteHandler)
  .openapi(postOrgsOrgIdUsersRoute, postOrgsOrgIdUsersRouteHandler)
  .openapi(getOrgsOrgIdUsersSearchRoute, getOrgsOrgIdUsersSearchRouteHandler)
  .openapi(deleteOrgsOrgIdUsersUserIdRoute, deleteOrgsOrgIdUsersUserIdRouteHandler)
  .openapi(patchOrgsOrgIdUsersUserIdRoute, patchOrgsOrgIdUsersUserIdRouteHandler)
  .openapi(getPlaylistsRoute, getPlaylistsRouteHandler)
  .openapi(postPlaylistsRoute, postPlaylistsRouteHandler)
  .openapi(deletePlaylistsUidRoute, deletePlaylistsUidRouteHandler)
  .openapi(getPlaylistsUidRoute, getPlaylistsUidRouteHandler)
  .openapi(putPlaylistsUidRoute, putPlaylistsUidRouteHandler)
  .openapi(getPlaylistsUidItemsRoute, getPlaylistsUidItemsRouteHandler)
  .openapi(getPublicDashboardsAccessTokenRoute, getPublicDashboardsAccessTokenRouteHandler)
  .openapi(
    getPublicDashboardsAccessTokenAnnotationsRoute,
    getPublicDashboardsAccessTokenAnnotationsRouteHandler,
  )
  .openapi(
    postPublicDashboardsAccessTokenPanelsPanelIdQueryRoute,
    postPublicDashboardsAccessTokenPanelsPanelIdQueryRouteHandler,
  )
  .openapi(getQueryHistoryRoute, getQueryHistoryRouteHandler)
  .openapi(postQueryHistoryRoute, postQueryHistoryRouteHandler)
  .openapi(
    deleteQueryHistoryStarQueryHistoryUidRoute,
    deleteQueryHistoryStarQueryHistoryUidRouteHandler,
  )
  .openapi(
    postQueryHistoryStarQueryHistoryUidRoute,
    postQueryHistoryStarQueryHistoryUidRouteHandler,
  )
  .openapi(deleteQueryHistoryQueryHistoryUidRoute, deleteQueryHistoryQueryHistoryUidRouteHandler)
  .openapi(patchQueryHistoryQueryHistoryUidRoute, patchQueryHistoryQueryHistoryUidRouteHandler)
  .openapi(getRecordingRulesRoute, getRecordingRulesRouteHandler)
  .openapi(postRecordingRulesRoute, postRecordingRulesRouteHandler)
  .openapi(putRecordingRulesRoute, putRecordingRulesRouteHandler)
  .openapi(postRecordingRulesTestRoute, postRecordingRulesTestRouteHandler)
  .openapi(deleteRecordingRulesWriterRoute, deleteRecordingRulesWriterRouteHandler)
  .openapi(getRecordingRulesWriterRoute, getRecordingRulesWriterRouteHandler)
  .openapi(postRecordingRulesWriterRoute, postRecordingRulesWriterRouteHandler)
  .openapi(
    deleteRecordingRulesRecordingRuleIDRoute,
    deleteRecordingRulesRecordingRuleIDRouteHandler,
  )
  .openapi(getReportsRoute, getReportsRouteHandler)
  .openapi(postReportsRoute, postReportsRouteHandler)
  .openapi(getReportsDashboardsUidRoute, getReportsDashboardsUidRouteHandler)
  .openapi(postReportsEmailRoute, postReportsEmailRouteHandler)
  .openapi(getReportsImagesImageRoute, getReportsImagesImageRouteHandler)
  .openapi(getReportsRenderCsvsRoute, getReportsRenderCsvsRouteHandler)
  .openapi(getReportsRenderPdfsRoute, getReportsRenderPdfsRouteHandler)
  .openapi(getReportsSettingsRoute, getReportsSettingsRouteHandler)
  .openapi(postReportsSettingsRoute, postReportsSettingsRouteHandler)
  .openapi(postReportsTestEmailRoute, postReportsTestEmailRouteHandler)
  .openapi(deleteReportsIdRoute, deleteReportsIdRouteHandler)
  .openapi(getReportsIdRoute, getReportsIdRouteHandler)
  .openapi(putReportsIdRoute, putReportsIdRouteHandler)
  .openapi(postSamlAcsRoute, postSamlAcsRouteHandler)
  .openapi(getSamlMetadataRoute, getSamlMetadataRouteHandler)
  .openapi(getSamlSloRoute, getSamlSloRouteHandler)
  .openapi(postSamlSloRoute, postSamlSloRouteHandler)
  .openapi(getSearchRoute, getSearchRouteHandler)
  .openapi(getSearchSortingRoute, getSearchSortingRouteHandler)
  .openapi(postServiceaccountsRoute, postServiceaccountsRouteHandler)
  .openapi(getServiceaccountsSearchRoute, getServiceaccountsSearchRouteHandler)
  .openapi(
    deleteServiceaccountsServiceAccountIdRoute,
    deleteServiceaccountsServiceAccountIdRouteHandler,
  )
  .openapi(getServiceaccountsServiceAccountIdRoute, getServiceaccountsServiceAccountIdRouteHandler)
  .openapi(
    patchServiceaccountsServiceAccountIdRoute,
    patchServiceaccountsServiceAccountIdRouteHandler,
  )
  .openapi(
    getServiceaccountsServiceAccountIdTokensRoute,
    getServiceaccountsServiceAccountIdTokensRouteHandler,
  )
  .openapi(
    postServiceaccountsServiceAccountIdTokensRoute,
    postServiceaccountsServiceAccountIdTokensRouteHandler,
  )
  .openapi(
    deleteServiceaccountsServiceAccountIdTokensTokenIdRoute,
    deleteServiceaccountsServiceAccountIdTokensTokenIdRouteHandler,
  )
  .openapi(getSigningKeysKeysRoute, getSigningKeysKeysRouteHandler)
  .openapi(getSnapshotSharedOptionsRoute, getSnapshotSharedOptionsRouteHandler)
  .openapi(postSnapshotsRoute, postSnapshotsRouteHandler)
  .openapi(getSnapshotsDeleteDeleteKeyRoute, getSnapshotsDeleteDeleteKeyRouteHandler)
  .openapi(deleteSnapshotsKeyRoute, deleteSnapshotsKeyRouteHandler)
  .openapi(getSnapshotsKeyRoute, getSnapshotsKeyRouteHandler)
  .openapi(postTeamsRoute, postTeamsRouteHandler)
  .openapi(getTeamsSearchRoute, getTeamsSearchRouteHandler)
  .openapi(deleteTeamsTeamIdGroupsRoute, deleteTeamsTeamIdGroupsRouteHandler)
  .openapi(getTeamsTeamIdGroupsRoute, getTeamsTeamIdGroupsRouteHandler)
  .openapi(postTeamsTeamIdGroupsRoute, postTeamsTeamIdGroupsRouteHandler)
  .openapi(getTeamsTeamIdGroupsSearchRoute, getTeamsTeamIdGroupsSearchRouteHandler)
  .openapi(deleteTeamsTeamIdRoute, deleteTeamsTeamIdRouteHandler)
  .openapi(getTeamsTeamIdRoute, getTeamsTeamIdRouteHandler)
  .openapi(putTeamsTeamIdRoute, putTeamsTeamIdRouteHandler)
  .openapi(getTeamsTeamIdMembersRoute, getTeamsTeamIdMembersRouteHandler)
  .openapi(postTeamsTeamIdMembersRoute, postTeamsTeamIdMembersRouteHandler)
  .openapi(putTeamsTeamIdMembersRoute, putTeamsTeamIdMembersRouteHandler)
  .openapi(deleteTeamsTeamIdMembersUserIdRoute, deleteTeamsTeamIdMembersUserIdRouteHandler)
  .openapi(putTeamsTeamIdMembersUserIdRoute, putTeamsTeamIdMembersUserIdRouteHandler)
  .openapi(getTeamsTeamIdPreferencesRoute, getTeamsTeamIdPreferencesRouteHandler)
  .openapi(putTeamsTeamIdPreferencesRoute, putTeamsTeamIdPreferencesRouteHandler)
  .openapi(getUserRoute, getUserRouteHandler)
  .openapi(putUserRoute, putUserRouteHandler)
  .openapi(getUserAuthTokensRoute, getUserAuthTokensRouteHandler)
  .openapi(getUserEmailUpdateRoute, getUserEmailUpdateRouteHandler)
  .openapi(getUserOrgsRoute, getUserOrgsRouteHandler)
  .openapi(putUserPasswordRoute, putUserPasswordRouteHandler)
  .openapi(getUserPreferencesRoute, getUserPreferencesRouteHandler)
  .openapi(patchUserPreferencesRoute, patchUserPreferencesRouteHandler)
  .openapi(putUserPreferencesRoute, putUserPreferencesRouteHandler)
  .openapi(getUserQuotasRoute, getUserQuotasRouteHandler)
  .openapi(postUserRevokeAuthTokenRoute, postUserRevokeAuthTokenRouteHandler)
  .openapi(
    deleteUserStarsDashboardUidDashboardUidRoute,
    deleteUserStarsDashboardUidDashboardUidRouteHandler,
  )
  .openapi(
    postUserStarsDashboardUidDashboardUidRoute,
    postUserStarsDashboardUidDashboardUidRouteHandler,
  )
  .openapi(getUserTeamsRoute, getUserTeamsRouteHandler)
  .openapi(postUserUsingOrgIdRoute, postUserUsingOrgIdRouteHandler)
  .openapi(getUsersRoute, getUsersRouteHandler)
  .openapi(getUsersLookupRoute, getUsersLookupRouteHandler)
  .openapi(getUsersSearchRoute, getUsersSearchRouteHandler)
  .openapi(getUsersUserIdRoute, getUsersUserIdRouteHandler)
  .openapi(putUsersUserIdRoute, putUsersUserIdRouteHandler)
  .openapi(getUsersUserIdOrgsRoute, getUsersUserIdOrgsRouteHandler)
  .openapi(getUsersUserIdTeamsRoute, getUsersUserIdTeamsRouteHandler)
  .openapi(getV1ProvisioningAlertRulesRoute, getV1ProvisioningAlertRulesRouteHandler)
  .openapi(postV1ProvisioningAlertRulesRoute, postV1ProvisioningAlertRulesRouteHandler)
  .openapi(getV1ProvisioningAlertRulesExportRoute, getV1ProvisioningAlertRulesExportRouteHandler)
  .openapi(deleteV1ProvisioningAlertRulesUIDRoute, deleteV1ProvisioningAlertRulesUIDRouteHandler)
  .openapi(getV1ProvisioningAlertRulesUIDRoute, getV1ProvisioningAlertRulesUIDRouteHandler)
  .openapi(putV1ProvisioningAlertRulesUIDRoute, putV1ProvisioningAlertRulesUIDRouteHandler)
  .openapi(
    getV1ProvisioningAlertRulesUIDExportRoute,
    getV1ProvisioningAlertRulesUIDExportRouteHandler,
  )
  .openapi(getV1ProvisioningContactPointsRoute, getV1ProvisioningContactPointsRouteHandler)
  .openapi(postV1ProvisioningContactPointsRoute, postV1ProvisioningContactPointsRouteHandler)
  .openapi(
    getV1ProvisioningContactPointsExportRoute,
    getV1ProvisioningContactPointsExportRouteHandler,
  )
  .openapi(
    deleteV1ProvisioningContactPointsUIDRoute,
    deleteV1ProvisioningContactPointsUIDRouteHandler,
  )
  .openapi(putV1ProvisioningContactPointsUIDRoute, putV1ProvisioningContactPointsUIDRouteHandler)
  .openapi(
    deleteV1ProvisioningFolderFolderUIDRuleGroupsGroupRoute,
    deleteV1ProvisioningFolderFolderUIDRuleGroupsGroupRouteHandler,
  )
  .openapi(
    getV1ProvisioningFolderFolderUIDRuleGroupsGroupRoute,
    getV1ProvisioningFolderFolderUIDRuleGroupsGroupRouteHandler,
  )
  .openapi(
    putV1ProvisioningFolderFolderUIDRuleGroupsGroupRoute,
    putV1ProvisioningFolderFolderUIDRuleGroupsGroupRouteHandler,
  )
  .openapi(
    getV1ProvisioningFolderFolderUIDRuleGroupsGroupExportRoute,
    getV1ProvisioningFolderFolderUIDRuleGroupsGroupExportRouteHandler,
  )
  .openapi(getV1ProvisioningMuteTimingsRoute, getV1ProvisioningMuteTimingsRouteHandler)
  .openapi(postV1ProvisioningMuteTimingsRoute, postV1ProvisioningMuteTimingsRouteHandler)
  .openapi(getV1ProvisioningMuteTimingsExportRoute, getV1ProvisioningMuteTimingsExportRouteHandler)
  .openapi(
    deleteV1ProvisioningMuteTimingsNameRoute,
    deleteV1ProvisioningMuteTimingsNameRouteHandler,
  )
  .openapi(getV1ProvisioningMuteTimingsNameRoute, getV1ProvisioningMuteTimingsNameRouteHandler)
  .openapi(putV1ProvisioningMuteTimingsNameRoute, putV1ProvisioningMuteTimingsNameRouteHandler)
  .openapi(
    getV1ProvisioningMuteTimingsNameExportRoute,
    getV1ProvisioningMuteTimingsNameExportRouteHandler,
  )
  .openapi(deleteV1ProvisioningPoliciesRoute, deleteV1ProvisioningPoliciesRouteHandler)
  .openapi(getV1ProvisioningPoliciesRoute, getV1ProvisioningPoliciesRouteHandler)
  .openapi(putV1ProvisioningPoliciesRoute, putV1ProvisioningPoliciesRouteHandler)
  .openapi(getV1ProvisioningPoliciesExportRoute, getV1ProvisioningPoliciesExportRouteHandler)
  .openapi(getV1ProvisioningTemplatesRoute, getV1ProvisioningTemplatesRouteHandler)
  .openapi(deleteV1ProvisioningTemplatesNameRoute, deleteV1ProvisioningTemplatesNameRouteHandler)
  .openapi(getV1ProvisioningTemplatesNameRoute, getV1ProvisioningTemplatesNameRouteHandler)
  .openapi(putV1ProvisioningTemplatesNameRoute, putV1ProvisioningTemplatesNameRouteHandler)
  .openapi(getV1SsoSettingsRoute, getV1SsoSettingsRouteHandler)
  .openapi(deleteV1SsoSettingsKeyRoute, deleteV1SsoSettingsKeyRouteHandler)
  .openapi(getV1SsoSettingsKeyRoute, getV1SsoSettingsKeyRouteHandler)
  .openapi(patchV1SsoSettingsKeyRoute, patchV1SsoSettingsKeyRouteHandler)
  .openapi(putV1SsoSettingsKeyRoute, putV1SsoSettingsKeyRouteHandler)

export default app
