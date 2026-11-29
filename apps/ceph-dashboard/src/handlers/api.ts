import type { RouteHandler } from '@hono/zod-openapi'
import type {
  postApiAuthRoute,
  postApiAuthCheckRoute,
  postApiAuthLogoutRoute,
  getApiBlockImageRoute,
  postApiBlockImageRoute,
  getApiBlockImageCloneFormatVersionRoute,
  getApiBlockImageDefaultFeaturesRoute,
  getApiBlockImageTrashRoute,
  postApiBlockImageTrashPurgeRoute,
  deleteApiBlockImageTrashImageIdSpecRoute,
  postApiBlockImageTrashImageIdSpecRestoreRoute,
  deleteApiBlockImageImageSpecRoute,
  getApiBlockImageImageSpecRoute,
  putApiBlockImageImageSpecRoute,
  postApiBlockImageImageSpecCopyRoute,
  postApiBlockImageImageSpecFlattenRoute,
  postApiBlockImageImageSpecMoveTrashRoute,
  postApiBlockImageImageSpecSnapRoute,
  deleteApiBlockImageImageSpecSnapSnapshotNameRoute,
  putApiBlockImageImageSpecSnapSnapshotNameRoute,
  postApiBlockImageImageSpecSnapSnapshotNameCloneRoute,
  postApiBlockImageImageSpecSnapSnapshotNameRollbackRoute,
  getApiBlockMirroringPoolPoolNameRoute,
  putApiBlockMirroringPoolPoolNameRoute,
  postApiBlockMirroringPoolPoolNameBootstrapPeerRoute,
  postApiBlockMirroringPoolPoolNameBootstrapTokenRoute,
  getApiBlockMirroringPoolPoolNamePeerRoute,
  postApiBlockMirroringPoolPoolNamePeerRoute,
  deleteApiBlockMirroringPoolPoolNamePeerPeerUuidRoute,
  getApiBlockMirroringPoolPoolNamePeerPeerUuidRoute,
  putApiBlockMirroringPoolPoolNamePeerPeerUuidRoute,
  getApiBlockMirroringSiteNameRoute,
  putApiBlockMirroringSiteNameRoute,
  getApiBlockMirroringSummaryRoute,
  getApiBlockMirroringPoolNameImageNameSummaryRoute,
  getApiBlockPoolPoolNameGroupRoute,
  postApiBlockPoolPoolNameGroupRoute,
  deleteApiBlockPoolPoolNameGroupGroupNameRoute,
  getApiBlockPoolPoolNameGroupGroupNameRoute,
  putApiBlockPoolPoolNameGroupGroupNameRoute,
  deleteApiBlockPoolPoolNameGroupGroupNameImageRoute,
  postApiBlockPoolPoolNameGroupGroupNameImageRoute,
  getApiBlockPoolPoolNameGroupGroupNameSnapRoute,
  postApiBlockPoolPoolNameGroupGroupNameSnapRoute,
  deleteApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRoute,
  getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRoute,
  putApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRoute,
  postApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRollbackRoute,
  getApiBlockPoolPoolNameNamespaceRoute,
  postApiBlockPoolPoolNameNamespaceRoute,
  deleteApiBlockPoolPoolNameNamespaceNamespaceRoute,
  getApiCephfsRoute,
  postApiCephfsRoute,
  putApiCephfsAuthRoute,
  postApiCephfsMirrorRoute,
  getApiCephfsMirrorDaemonStatusRoute,
  deleteApiCephfsMirrorDirectoryRoute,
  postApiCephfsMirrorDirectoryRoute,
  getApiCephfsMirrorDirectoryFsNameRoute,
  postApiCephfsMirrorDisableRoute,
  postApiCephfsMirrorEnableRoute,
  postApiCephfsMirrorTokenRoute,
  getApiCephfsMirrorFsNameRoute,
  deleteApiCephfsMirrorFsNameCheckpointRoute,
  getApiCephfsMirrorFsNameCheckpointRoute,
  postApiCephfsMirrorFsNameCheckpointRoute,
  postApiCephfsMirrorFsNameCheckpointNowRoute,
  getApiCephfsMirrorFsNameStatusRoute,
  deleteApiCephfsMirrorFsNamePeerUuidRoute,
  deleteApiCephfsRemoveNameRoute,
  putApiCephfsRenameRoute,
  postApiCephfsSnapshotScheduleRoute,
  getApiCephfsSnapshotScheduleFsRoute,
  putApiCephfsSnapshotScheduleFsPathRoute,
  postApiCephfsSnapshotScheduleFsPathActivateRoute,
  postApiCephfsSnapshotScheduleFsPathDeactivateRoute,
  deleteApiCephfsSnapshotScheduleFsPathDeleteSnapshotRoute,
  postApiCephfsSubvolumeRoute,
  postApiCephfsSubvolumeGroupRoute,
  deleteApiCephfsSubvolumeGroupVolNameRoute,
  getApiCephfsSubvolumeGroupVolNameRoute,
  putApiCephfsSubvolumeGroupVolNameRoute,
  getApiCephfsSubvolumeGroupVolNameInfoRoute,
  postApiCephfsSubvolumeSnapshotRoute,
  postApiCephfsSubvolumeSnapshotCloneRoute,
  deleteApiCephfsSubvolumeSnapshotVolNameSubvolNameRoute,
  getApiCephfsSubvolumeSnapshotVolNameSubvolNameRoute,
  getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfoRoute,
  deleteApiCephfsSubvolumeVolNameRoute,
  getApiCephfsSubvolumeVolNameRoute,
  putApiCephfsSubvolumeVolNameRoute,
  getApiCephfsSubvolumeVolNameExistsRoute,
  getApiCephfsSubvolumeVolNameInfoRoute,
  getApiCephfsSubvolumeVolNameSnapshotVisibilityRoute,
  putApiCephfsSubvolumeVolNameSnapshotVisibilityRoute,
  getApiCephfsFsIdRoute,
  deleteApiCephfsFsIdClientClientIdRoute,
  getApiCephfsFsIdClientsRoute,
  getApiCephfsFsIdGetRootDirectoryRoute,
  getApiCephfsFsIdLsDirRoute,
  getApiCephfsFsIdMdsCountersRoute,
  getApiCephfsFsIdQuotaRoute,
  putApiCephfsFsIdQuotaRoute,
  putApiCephfsFsIdRenamePathRoute,
  deleteApiCephfsFsIdSnapshotRoute,
  postApiCephfsFsIdSnapshotRoute,
  getApiCephfsFsIdStatfsRoute,
  deleteApiCephfsFsIdTreeRoute,
  postApiCephfsFsIdTreeRoute,
  deleteApiCephfsFsIdUnlinkRoute,
  postApiCephfsFsIdWriteToFileRoute,
  getApiClusterRoute,
  putApiClusterRoute,
  getApiClusterUpgradeRoute,
  putApiClusterUpgradePauseRoute,
  putApiClusterUpgradeResumeRoute,
  postApiClusterUpgradeStartRoute,
  getApiClusterUpgradeStatusRoute,
  putApiClusterUpgradeStopRoute,
  getApiClusterUserRoute,
  postApiClusterUserRoute,
  putApiClusterUserRoute,
  postApiClusterUserExportRoute,
  deleteApiClusterUserUserEntitiesRoute,
  getApiClusterConfRoute,
  postApiClusterConfRoute,
  putApiClusterConfRoute,
  getApiClusterConfFilterRoute,
  deleteApiClusterConfNameRoute,
  getApiClusterConfNameRoute,
  getApiCrushRuleRoute,
  postApiCrushRuleRoute,
  deleteApiCrushRuleNameRoute,
  getApiCrushRuleNameRoute,
  getApiDaemonRoute,
  putApiDaemonDaemonNameRoute,
  getApiErasureCodeProfileRoute,
  postApiErasureCodeProfileRoute,
  deleteApiErasureCodeProfileNameRoute,
  getApiErasureCodeProfileNameRoute,
  getApiFeatureTogglesRoute,
  getApiFeedbackRoute,
  postApiFeedbackRoute,
  deleteApiFeedbackApiKeyRoute,
  getApiFeedbackApiKeyRoute,
  postApiFeedbackApiKeyRoute,
  postApiGrafanaDashboardsRoute,
  getApiGrafanaUrlRoute,
  getApiGrafanaValidationParamsRoute,
  getApiHardwareCompressionRoute,
  getApiHardwareHostsRoute,
  getApiHardwareHostsHostnameRoute,
  getApiHardwareSummaryRoute,
  getApiHealthFullRoute,
  getApiHealthGetClusterCapacityRoute,
  getApiHealthGetClusterFsidRoute,
  getApiHealthGetTelemetryStatusRoute,
  getApiHealthMinimalRoute,
  getApiHealthSnapshotRoute,
  getApiHostRoute,
  postApiHostRoute,
  deleteApiHostHostnameRoute,
  getApiHostHostnameRoute,
  putApiHostHostnameRoute,
  getApiHostHostnameDaemonsRoute,
  getApiHostHostnameDevicesRoute,
  postApiHostHostnameIdentifyDeviceRoute,
  getApiHostHostnameInventoryRoute,
  getApiHostHostnameSmartRoute,
  getApiIscsiDiscoveryauthRoute,
  putApiIscsiDiscoveryauthRoute,
  getApiIscsiTargetRoute,
  postApiIscsiTargetRoute,
  deleteApiIscsiTargetTargetIqnRoute,
  getApiIscsiTargetTargetIqnRoute,
  putApiIscsiTargetTargetIqnRoute,
  getApiLogsAllRoute,
  getApiLokiLabelNameValuesRoute,
  getApiLokiLabelsRoute,
  getApiLokiQueryRoute,
  getApiLokiQueryRangeRoute,
  getApiMgrModuleRoute,
  getApiMgrModuleModuleNameRoute,
  putApiMgrModuleModuleNameRoute,
  postApiMgrModuleModuleNameDisableRoute,
  postApiMgrModuleModuleNameEnableRoute,
  getApiMgrModuleModuleNameOptionsRoute,
  getApiMonitorRoute,
  postApiMotdRoute,
  deleteApiMotdClearRoute,
  postApiMultiClusterAuthRoute,
  getApiMultiClusterCheckTokenStatusRoute,
  deleteApiMultiClusterDeleteClusterClusterNameClusterUserRoute,
  putApiMultiClusterEditClusterRoute,
  getApiMultiClusterGetConfigRoute,
  getApiMultiClusterGetPrometheusApiUrlRoute,
  putApiMultiClusterReconnectClusterRoute,
  getApiMultiClusterSecurityConfigRoute,
  putApiMultiClusterSetConfigRoute,
  getApiNfsGaneshaClusterRoute,
  postApiNfsGaneshaClusterRoute,
  deleteApiNfsGaneshaClusterClusterIdRoute,
  getApiNfsGaneshaClusterClusterIdRoute,
  getApiNfsGaneshaExportRoute,
  postApiNfsGaneshaExportRoute,
  deleteApiNfsGaneshaExportClusterIdExportIdRoute,
  getApiNfsGaneshaExportClusterIdExportIdRoute,
  putApiNfsGaneshaExportClusterIdExportIdRoute,
  getApiNvmeofGatewayRoute,
  getApiNvmeofGatewayGroupRoute,
  putApiNvmeofGatewayIoStatsRoute,
  getApiNvmeofGatewayListenerInfoNqnRoute,
  getApiNvmeofGatewayLogLevelRoute,
  putApiNvmeofGatewayLogLevelRoute,
  putApiNvmeofGatewayRefreshNetworkRoute,
  getApiNvmeofGatewayStatsRoute,
  getApiNvmeofGatewayThreadStatsRoute,
  getApiNvmeofGatewayVersionRoute,
  getApiNvmeofSpdkLogLevelRoute,
  putApiNvmeofSpdkLogLevelRoute,
  putApiNvmeofSpdkLogLevelDisableRoute,
  getApiNvmeofSubsystemRoute,
  postApiNvmeofSubsystemRoute,
  deleteApiNvmeofSubsystemNqnRoute,
  getApiNvmeofSubsystemNqnRoute,
  putApiNvmeofSubsystemNqnChangeKeyRoute,
  getApiNvmeofSubsystemNqnConnectionRoute,
  getApiNvmeofSubsystemNqnHostRoute,
  postApiNvmeofSubsystemNqnHostRoute,
  deleteApiNvmeofSubsystemNqnHostHostNqnRoute,
  putApiNvmeofSubsystemNqnHostHostNqnChangeControllerKeyRoute,
  putApiNvmeofSubsystemNqnHostHostNqnChangeKeyRoute,
  putApiNvmeofSubsystemNqnHostHostNqnDelControllerKeyRoute,
  putApiNvmeofSubsystemNqnHostHostNqnDelKeyRoute,
  getApiNvmeofSubsystemNqnListenerRoute,
  postApiNvmeofSubsystemNqnListenerRoute,
  deleteApiNvmeofSubsystemNqnListenerHostNameTraddrTrsvcidRoute,
  getApiNvmeofSubsystemNqnNamespaceRoute,
  postApiNvmeofSubsystemNqnNamespaceRoute,
  getApiNvmeofSubsystemNqnNamespaceListHostsRoute,
  getApiNvmeofSubsystemNqnNamespaceListLocationsRoute,
  deleteApiNvmeofSubsystemNqnNamespaceNsidRoute,
  getApiNvmeofSubsystemNqnNamespaceNsidRoute,
  patchApiNvmeofSubsystemNqnNamespaceNsidRoute,
  putApiNvmeofSubsystemNqnNamespaceNsidAddHostRoute,
  putApiNvmeofSubsystemNqnNamespaceNsidChangeLoadBalancingGroupRoute,
  putApiNvmeofSubsystemNqnNamespaceNsidChangeLocationRoute,
  putApiNvmeofSubsystemNqnNamespaceNsidChangeVisibilityRoute,
  putApiNvmeofSubsystemNqnNamespaceNsidDelHostRoute,
  getApiNvmeofSubsystemNqnNamespaceNsidIoStatsRoute,
  putApiNvmeofSubsystemNqnNamespaceNsidRefreshSizeRoute,
  putApiNvmeofSubsystemNqnNamespaceNsidResizeRoute,
  putApiNvmeofSubsystemNqnNamespaceNsidSetAutoResizeRoute,
  putApiNvmeofSubsystemNqnNamespaceNsidSetQosRoute,
  putApiNvmeofSubsystemNqnNamespaceNsidSetRbdTrashImageRoute,
  putApiNvmeofSubsystemNqnNamespaceNsidUnpinRoute,
  putApiNvmeofSubsystemNqnUseGroupConfigNetworkMasksRoute,
  getApiOsdRoute,
  postApiOsdRoute,
  getApiOsdFlagsRoute,
  putApiOsdFlagsRoute,
  getApiOsdFlagsIndividualRoute,
  putApiOsdFlagsIndividualRoute,
  getApiOsdSafeToDeleteRoute,
  getApiOsdSafeToDestroyRoute,
  getApiOsdSettingsRoute,
  deleteApiOsdSvcIdRoute,
  getApiOsdSvcIdRoute,
  putApiOsdSvcIdRoute,
  postApiOsdSvcIdDestroyRoute,
  getApiOsdSvcIdDevicesRoute,
  getApiOsdSvcIdHistogramRoute,
  putApiOsdSvcIdMarkRoute,
  postApiOsdSvcIdPurgeRoute,
  postApiOsdSvcIdReweightRoute,
  postApiOsdSvcIdScrubRoute,
  getApiOsdSvcIdSmartRoute,
  getApiPerfCountersRoute,
  getApiPerfCountersMdsServiceIdRoute,
  getApiPerfCountersMgrServiceIdRoute,
  getApiPerfCountersMonServiceIdRoute,
  getApiPerfCountersOsdServiceIdRoute,
  getApiPerfCountersRbdMirrorServiceIdRoute,
  getApiPerfCountersRgwServiceIdRoute,
  getApiPerfCountersTcmuRunnerServiceIdRoute,
  getApiPoolRoute,
  postApiPoolRoute,
  deleteApiPoolPoolNameRoute,
  getApiPoolPoolNameRoute,
  putApiPoolPoolNameRoute,
  getApiPoolPoolNameConfigurationRoute,
  postApiPoolPoolNameMigrateRoute,
  getApiPrometheusRoute,
  getApiPrometheusAlertgroupRoute,
  getApiPrometheusDataRoute,
  getApiPrometheusNotificationsRoute,
  getApiPrometheusPrometheusQueryDataRoute,
  putApiPrometheusRemoveRemoteWriteRoute,
  getApiPrometheusRulesRoute,
  putApiPrometheusSetRemoteWriteRoute,
  postApiPrometheusSilenceRoute,
  deleteApiPrometheusSilenceSIdRoute,
  getApiPrometheusSilencesRoute,
  getApiRgwAccountsRoute,
  postApiRgwAccountsRoute,
  getApiRgwAccountsExistsRoute,
  deleteApiRgwAccountsAccountIdRoute,
  getApiRgwAccountsAccountIdRoute,
  putApiRgwAccountsAccountIdRoute,
  putApiRgwAccountsAccountIdQuotaRoute,
  putApiRgwAccountsAccountIdQuotaStatusRoute,
  getApiRgwAccountsAccountIdRolesRoute,
  postApiRgwAccountsAccountIdRolesRoute,
  putApiRgwAccountsAccountIdRolesRoute,
  deleteApiRgwAccountsAccountIdRolesRoleNameRoute,
  getApiRgwAccountsAccountIdRolesRoleNameRoute,
  getApiRgwAccountsAccountIdRolesRoleNamePolicyRoute,
  postApiRgwAccountsAccountIdRolesRoleNamePolicyRoute,
  deleteApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameRoute,
  getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameRoute,
  getApiRgwBucketRoute,
  postApiRgwBucketRoute,
  deleteApiRgwBucketDeleteEncryptionRoute,
  getApiRgwBucketGetEncryptionRoute,
  getApiRgwBucketGetEncryptionConfigRoute,
  getApiRgwBucketLifecycleRoute,
  putApiRgwBucketLifecycleRoute,
  deleteApiRgwBucketNotificationRoute,
  getApiRgwBucketNotificationRoute,
  putApiRgwBucketNotificationRoute,
  getApiRgwBucketRatelimitRoute,
  putApiRgwBucketSetEncryptionConfigRoute,
  deleteApiRgwBucketBucketRoute,
  getApiRgwBucketBucketRoute,
  putApiRgwBucketBucketRoute,
  getApiRgwBucketUidRatelimitRoute,
  putApiRgwBucketUidRatelimitRoute,
  getApiRgwDaemonRoute,
  putApiRgwDaemonSetMultisiteConfigRoute,
  getApiRgwDaemonSvcIdRoute,
  putApiRgwMultisiteSyncFlowRoute,
  deleteApiRgwMultisiteSyncFlowFlowIdFlowTypeGroupIdRoute,
  putApiRgwMultisiteSyncPipeRoute,
  deleteApiRgwMultisiteSyncPipeGroupIdPipeIdRoute,
  getApiRgwMultisiteSyncPolicyRoute,
  postApiRgwMultisiteSyncPolicyGroupRoute,
  putApiRgwMultisiteSyncPolicyGroupRoute,
  deleteApiRgwMultisiteSyncPolicyGroupGroupIdRoute,
  getApiRgwMultisiteSyncPolicyGroupGroupIdRoute,
  getApiRgwMultisiteSyncStatusRoute,
  getApiRgwRealmRoute,
  postApiRgwRealmRoute,
  getApiRgwRealmGetAllRealmsInfoRoute,
  getApiRgwRealmGetRealmTokensRoute,
  postApiRgwRealmImportRealmTokenRoute,
  deleteApiRgwRealmRealmNameRoute,
  getApiRgwRealmRealmNameRoute,
  putApiRgwRealmRealmNameRoute,
  getApiRgwSiteRoute,
  getApiRgwTopicRoute,
  postApiRgwTopicRoute,
  deleteApiRgwTopicKeyRoute,
  getApiRgwTopicKeyRoute,
  getApiRgwUserRoute,
  postApiRgwUserRoute,
  getApiRgwUserGetEmailsRoute,
  getApiRgwUserRatelimitRoute,
  deleteApiRgwUserUidRoute,
  getApiRgwUserUidRoute,
  putApiRgwUserUidRoute,
  deleteApiRgwUserUidCapabilityRoute,
  postApiRgwUserUidCapabilityRoute,
  deleteApiRgwUserUidKeyRoute,
  postApiRgwUserUidKeyRoute,
  getApiRgwUserUidQuotaRoute,
  putApiRgwUserUidQuotaRoute,
  getApiRgwUserUidRatelimitRoute,
  putApiRgwUserUidRatelimitRoute,
  postApiRgwUserUidSubuserRoute,
  deleteApiRgwUserUidSubuserSubuserRoute,
  getApiRgwZoneRoute,
  postApiRgwZoneRoute,
  putApiRgwZoneCreateSystemUserRoute,
  getApiRgwZoneGetAllZonesInfoRoute,
  getApiRgwZoneGetPoolNamesRoute,
  getApiRgwZoneGetUserListRoute,
  postApiRgwZoneStorageClassRoute,
  putApiRgwZoneStorageClassRoute,
  deleteApiRgwZoneZoneNameRoute,
  getApiRgwZoneZoneNameRoute,
  putApiRgwZoneZoneNameRoute,
  getApiRgwZonegroupRoute,
  postApiRgwZonegroupRoute,
  getApiRgwZonegroupGetAllZonegroupsInfoRoute,
  getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementIdRoute,
  postApiRgwZonegroupStorageClassRoute,
  putApiRgwZonegroupStorageClassRoute,
  deleteApiRgwZonegroupStorageClassPlacementIdStorageClassRoute,
  deleteApiRgwZonegroupZonegroupNameRoute,
  getApiRgwZonegroupZonegroupNameRoute,
  putApiRgwZonegroupZonegroupNameRoute,
  getApiRoleRoute,
  postApiRoleRoute,
  deleteApiRoleNameRoute,
  getApiRoleNameRoute,
  putApiRoleNameRoute,
  postApiRoleNameCloneRoute,
  getApiServiceRoute,
  postApiServiceRoute,
  getApiServiceCertificateRoute,
  getApiServiceCertificateRootCaRoute,
  getApiServiceCertificateServiceNameRoute,
  getApiServiceKnownTypesRoute,
  deleteApiServiceServiceNameRoute,
  getApiServiceServiceNameRoute,
  putApiServiceServiceNameRoute,
  getApiServiceServiceNameDaemonsRoute,
  getApiSettingsRoute,
  putApiSettingsRoute,
  deleteApiSettingsNameRoute,
  getApiSettingsNameRoute,
  putApiSettingsNameRoute,
  getApiSmbClusterRoute,
  postApiSmbClusterRoute,
  deleteApiSmbClusterClusterIdRoute,
  getApiSmbClusterClusterIdRoute,
  getApiSmbJoinauthRoute,
  postApiSmbJoinauthRoute,
  deleteApiSmbJoinauthAuthIdRoute,
  getApiSmbJoinauthAuthIdRoute,
  getApiSmbShareRoute,
  postApiSmbShareRoute,
  putApiSmbShareQosRoute,
  deleteApiSmbShareClusterIdShareIdRoute,
  getApiSmbShareClusterIdShareIdRoute,
  getApiSmbUsersgroupsRoute,
  postApiSmbUsersgroupsRoute,
  deleteApiSmbUsersgroupsUsersGroupsIdRoute,
  getApiSmbUsersgroupsUsersGroupsIdRoute,
  getApiSummaryRoute,
  getApiTaskRoute,
  putApiTelemetryRoute,
  getApiTelemetryReportRoute,
  getApiUserRoute,
  postApiUserRoute,
  postApiUserValidatePasswordRoute,
  deleteApiUserUsernameRoute,
  getApiUserUsernameRoute,
  putApiUserUsernameRoute,
  postApiUserUsernameChangePasswordRoute,
} from '../routes'

export const postApiAuthRouteHandler: RouteHandler<typeof postApiAuthRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiAuthCheckRouteHandler: RouteHandler<typeof postApiAuthCheckRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postApiAuthLogoutRouteHandler: RouteHandler<typeof postApiAuthLogoutRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getApiBlockImageRouteHandler: RouteHandler<typeof getApiBlockImageRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postApiBlockImageRouteHandler: RouteHandler<typeof postApiBlockImageRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getApiBlockImageCloneFormatVersionRouteHandler: RouteHandler<
  typeof getApiBlockImageCloneFormatVersionRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiBlockImageDefaultFeaturesRouteHandler: RouteHandler<
  typeof getApiBlockImageDefaultFeaturesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiBlockImageTrashRouteHandler: RouteHandler<
  typeof getApiBlockImageTrashRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiBlockImageTrashPurgeRouteHandler: RouteHandler<
  typeof postApiBlockImageTrashPurgeRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiBlockImageTrashImageIdSpecRouteHandler: RouteHandler<
  typeof deleteApiBlockImageTrashImageIdSpecRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiBlockImageTrashImageIdSpecRestoreRouteHandler: RouteHandler<
  typeof postApiBlockImageTrashImageIdSpecRestoreRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiBlockImageImageSpecRouteHandler: RouteHandler<
  typeof deleteApiBlockImageImageSpecRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiBlockImageImageSpecRouteHandler: RouteHandler<
  typeof getApiBlockImageImageSpecRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiBlockImageImageSpecRouteHandler: RouteHandler<
  typeof putApiBlockImageImageSpecRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiBlockImageImageSpecCopyRouteHandler: RouteHandler<
  typeof postApiBlockImageImageSpecCopyRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiBlockImageImageSpecFlattenRouteHandler: RouteHandler<
  typeof postApiBlockImageImageSpecFlattenRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiBlockImageImageSpecMoveTrashRouteHandler: RouteHandler<
  typeof postApiBlockImageImageSpecMoveTrashRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiBlockImageImageSpecSnapRouteHandler: RouteHandler<
  typeof postApiBlockImageImageSpecSnapRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiBlockImageImageSpecSnapSnapshotNameRouteHandler: RouteHandler<
  typeof deleteApiBlockImageImageSpecSnapSnapshotNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiBlockImageImageSpecSnapSnapshotNameRouteHandler: RouteHandler<
  typeof putApiBlockImageImageSpecSnapSnapshotNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiBlockImageImageSpecSnapSnapshotNameCloneRouteHandler: RouteHandler<
  typeof postApiBlockImageImageSpecSnapSnapshotNameCloneRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiBlockImageImageSpecSnapSnapshotNameRollbackRouteHandler: RouteHandler<
  typeof postApiBlockImageImageSpecSnapSnapshotNameRollbackRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiBlockMirroringPoolPoolNameRouteHandler: RouteHandler<
  typeof getApiBlockMirroringPoolPoolNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiBlockMirroringPoolPoolNameRouteHandler: RouteHandler<
  typeof putApiBlockMirroringPoolPoolNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiBlockMirroringPoolPoolNameBootstrapPeerRouteHandler: RouteHandler<
  typeof postApiBlockMirroringPoolPoolNameBootstrapPeerRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiBlockMirroringPoolPoolNameBootstrapTokenRouteHandler: RouteHandler<
  typeof postApiBlockMirroringPoolPoolNameBootstrapTokenRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiBlockMirroringPoolPoolNamePeerRouteHandler: RouteHandler<
  typeof getApiBlockMirroringPoolPoolNamePeerRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiBlockMirroringPoolPoolNamePeerRouteHandler: RouteHandler<
  typeof postApiBlockMirroringPoolPoolNamePeerRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiBlockMirroringPoolPoolNamePeerPeerUuidRouteHandler: RouteHandler<
  typeof deleteApiBlockMirroringPoolPoolNamePeerPeerUuidRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiBlockMirroringPoolPoolNamePeerPeerUuidRouteHandler: RouteHandler<
  typeof getApiBlockMirroringPoolPoolNamePeerPeerUuidRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiBlockMirroringPoolPoolNamePeerPeerUuidRouteHandler: RouteHandler<
  typeof putApiBlockMirroringPoolPoolNamePeerPeerUuidRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiBlockMirroringSiteNameRouteHandler: RouteHandler<
  typeof getApiBlockMirroringSiteNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiBlockMirroringSiteNameRouteHandler: RouteHandler<
  typeof putApiBlockMirroringSiteNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiBlockMirroringSummaryRouteHandler: RouteHandler<
  typeof getApiBlockMirroringSummaryRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiBlockMirroringPoolNameImageNameSummaryRouteHandler: RouteHandler<
  typeof getApiBlockMirroringPoolNameImageNameSummaryRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiBlockPoolPoolNameGroupRouteHandler: RouteHandler<
  typeof getApiBlockPoolPoolNameGroupRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiBlockPoolPoolNameGroupRouteHandler: RouteHandler<
  typeof postApiBlockPoolPoolNameGroupRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiBlockPoolPoolNameGroupGroupNameRouteHandler: RouteHandler<
  typeof deleteApiBlockPoolPoolNameGroupGroupNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiBlockPoolPoolNameGroupGroupNameRouteHandler: RouteHandler<
  typeof getApiBlockPoolPoolNameGroupGroupNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiBlockPoolPoolNameGroupGroupNameRouteHandler: RouteHandler<
  typeof putApiBlockPoolPoolNameGroupGroupNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiBlockPoolPoolNameGroupGroupNameImageRouteHandler: RouteHandler<
  typeof deleteApiBlockPoolPoolNameGroupGroupNameImageRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiBlockPoolPoolNameGroupGroupNameImageRouteHandler: RouteHandler<
  typeof postApiBlockPoolPoolNameGroupGroupNameImageRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiBlockPoolPoolNameGroupGroupNameSnapRouteHandler: RouteHandler<
  typeof getApiBlockPoolPoolNameGroupGroupNameSnapRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiBlockPoolPoolNameGroupGroupNameSnapRouteHandler: RouteHandler<
  typeof postApiBlockPoolPoolNameGroupGroupNameSnapRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRouteHandler: RouteHandler<
  typeof deleteApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRouteHandler: RouteHandler<
  typeof getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRouteHandler: RouteHandler<
  typeof putApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRollbackRouteHandler: RouteHandler<
  typeof postApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRollbackRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiBlockPoolPoolNameNamespaceRouteHandler: RouteHandler<
  typeof getApiBlockPoolPoolNameNamespaceRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiBlockPoolPoolNameNamespaceRouteHandler: RouteHandler<
  typeof postApiBlockPoolPoolNameNamespaceRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiBlockPoolPoolNameNamespaceNamespaceRouteHandler: RouteHandler<
  typeof deleteApiBlockPoolPoolNameNamespaceNamespaceRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiCephfsRouteHandler: RouteHandler<typeof getApiCephfsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiCephfsRouteHandler: RouteHandler<typeof postApiCephfsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiCephfsAuthRouteHandler: RouteHandler<typeof putApiCephfsAuthRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postApiCephfsMirrorRouteHandler: RouteHandler<
  typeof postApiCephfsMirrorRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiCephfsMirrorDaemonStatusRouteHandler: RouteHandler<
  typeof getApiCephfsMirrorDaemonStatusRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiCephfsMirrorDirectoryRouteHandler: RouteHandler<
  typeof deleteApiCephfsMirrorDirectoryRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiCephfsMirrorDirectoryRouteHandler: RouteHandler<
  typeof postApiCephfsMirrorDirectoryRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiCephfsMirrorDirectoryFsNameRouteHandler: RouteHandler<
  typeof getApiCephfsMirrorDirectoryFsNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiCephfsMirrorDisableRouteHandler: RouteHandler<
  typeof postApiCephfsMirrorDisableRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiCephfsMirrorEnableRouteHandler: RouteHandler<
  typeof postApiCephfsMirrorEnableRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiCephfsMirrorTokenRouteHandler: RouteHandler<
  typeof postApiCephfsMirrorTokenRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiCephfsMirrorFsNameRouteHandler: RouteHandler<
  typeof getApiCephfsMirrorFsNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiCephfsMirrorFsNameCheckpointRouteHandler: RouteHandler<
  typeof deleteApiCephfsMirrorFsNameCheckpointRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiCephfsMirrorFsNameCheckpointRouteHandler: RouteHandler<
  typeof getApiCephfsMirrorFsNameCheckpointRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiCephfsMirrorFsNameCheckpointRouteHandler: RouteHandler<
  typeof postApiCephfsMirrorFsNameCheckpointRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiCephfsMirrorFsNameCheckpointNowRouteHandler: RouteHandler<
  typeof postApiCephfsMirrorFsNameCheckpointNowRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiCephfsMirrorFsNameStatusRouteHandler: RouteHandler<
  typeof getApiCephfsMirrorFsNameStatusRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiCephfsMirrorFsNamePeerUuidRouteHandler: RouteHandler<
  typeof deleteApiCephfsMirrorFsNamePeerUuidRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiCephfsRemoveNameRouteHandler: RouteHandler<
  typeof deleteApiCephfsRemoveNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiCephfsRenameRouteHandler: RouteHandler<typeof putApiCephfsRenameRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postApiCephfsSnapshotScheduleRouteHandler: RouteHandler<
  typeof postApiCephfsSnapshotScheduleRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiCephfsSnapshotScheduleFsRouteHandler: RouteHandler<
  typeof getApiCephfsSnapshotScheduleFsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiCephfsSnapshotScheduleFsPathRouteHandler: RouteHandler<
  typeof putApiCephfsSnapshotScheduleFsPathRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiCephfsSnapshotScheduleFsPathActivateRouteHandler: RouteHandler<
  typeof postApiCephfsSnapshotScheduleFsPathActivateRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiCephfsSnapshotScheduleFsPathDeactivateRouteHandler: RouteHandler<
  typeof postApiCephfsSnapshotScheduleFsPathDeactivateRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiCephfsSnapshotScheduleFsPathDeleteSnapshotRouteHandler: RouteHandler<
  typeof deleteApiCephfsSnapshotScheduleFsPathDeleteSnapshotRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiCephfsSubvolumeRouteHandler: RouteHandler<
  typeof postApiCephfsSubvolumeRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiCephfsSubvolumeGroupRouteHandler: RouteHandler<
  typeof postApiCephfsSubvolumeGroupRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiCephfsSubvolumeGroupVolNameRouteHandler: RouteHandler<
  typeof deleteApiCephfsSubvolumeGroupVolNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiCephfsSubvolumeGroupVolNameRouteHandler: RouteHandler<
  typeof getApiCephfsSubvolumeGroupVolNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiCephfsSubvolumeGroupVolNameRouteHandler: RouteHandler<
  typeof putApiCephfsSubvolumeGroupVolNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiCephfsSubvolumeGroupVolNameInfoRouteHandler: RouteHandler<
  typeof getApiCephfsSubvolumeGroupVolNameInfoRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiCephfsSubvolumeSnapshotRouteHandler: RouteHandler<
  typeof postApiCephfsSubvolumeSnapshotRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiCephfsSubvolumeSnapshotCloneRouteHandler: RouteHandler<
  typeof postApiCephfsSubvolumeSnapshotCloneRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiCephfsSubvolumeSnapshotVolNameSubvolNameRouteHandler: RouteHandler<
  typeof deleteApiCephfsSubvolumeSnapshotVolNameSubvolNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiCephfsSubvolumeSnapshotVolNameSubvolNameRouteHandler: RouteHandler<
  typeof getApiCephfsSubvolumeSnapshotVolNameSubvolNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfoRouteHandler: RouteHandler<
  typeof getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfoRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiCephfsSubvolumeVolNameRouteHandler: RouteHandler<
  typeof deleteApiCephfsSubvolumeVolNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiCephfsSubvolumeVolNameRouteHandler: RouteHandler<
  typeof getApiCephfsSubvolumeVolNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiCephfsSubvolumeVolNameRouteHandler: RouteHandler<
  typeof putApiCephfsSubvolumeVolNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiCephfsSubvolumeVolNameExistsRouteHandler: RouteHandler<
  typeof getApiCephfsSubvolumeVolNameExistsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiCephfsSubvolumeVolNameInfoRouteHandler: RouteHandler<
  typeof getApiCephfsSubvolumeVolNameInfoRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiCephfsSubvolumeVolNameSnapshotVisibilityRouteHandler: RouteHandler<
  typeof getApiCephfsSubvolumeVolNameSnapshotVisibilityRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiCephfsSubvolumeVolNameSnapshotVisibilityRouteHandler: RouteHandler<
  typeof putApiCephfsSubvolumeVolNameSnapshotVisibilityRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiCephfsFsIdRouteHandler: RouteHandler<typeof getApiCephfsFsIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteApiCephfsFsIdClientClientIdRouteHandler: RouteHandler<
  typeof deleteApiCephfsFsIdClientClientIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiCephfsFsIdClientsRouteHandler: RouteHandler<
  typeof getApiCephfsFsIdClientsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiCephfsFsIdGetRootDirectoryRouteHandler: RouteHandler<
  typeof getApiCephfsFsIdGetRootDirectoryRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiCephfsFsIdLsDirRouteHandler: RouteHandler<
  typeof getApiCephfsFsIdLsDirRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiCephfsFsIdMdsCountersRouteHandler: RouteHandler<
  typeof getApiCephfsFsIdMdsCountersRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiCephfsFsIdQuotaRouteHandler: RouteHandler<
  typeof getApiCephfsFsIdQuotaRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiCephfsFsIdQuotaRouteHandler: RouteHandler<
  typeof putApiCephfsFsIdQuotaRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiCephfsFsIdRenamePathRouteHandler: RouteHandler<
  typeof putApiCephfsFsIdRenamePathRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiCephfsFsIdSnapshotRouteHandler: RouteHandler<
  typeof deleteApiCephfsFsIdSnapshotRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiCephfsFsIdSnapshotRouteHandler: RouteHandler<
  typeof postApiCephfsFsIdSnapshotRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiCephfsFsIdStatfsRouteHandler: RouteHandler<
  typeof getApiCephfsFsIdStatfsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiCephfsFsIdTreeRouteHandler: RouteHandler<
  typeof deleteApiCephfsFsIdTreeRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiCephfsFsIdTreeRouteHandler: RouteHandler<
  typeof postApiCephfsFsIdTreeRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiCephfsFsIdUnlinkRouteHandler: RouteHandler<
  typeof deleteApiCephfsFsIdUnlinkRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiCephfsFsIdWriteToFileRouteHandler: RouteHandler<
  typeof postApiCephfsFsIdWriteToFileRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiClusterRouteHandler: RouteHandler<typeof getApiClusterRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiClusterRouteHandler: RouteHandler<typeof putApiClusterRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiClusterUpgradeRouteHandler: RouteHandler<
  typeof getApiClusterUpgradeRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiClusterUpgradePauseRouteHandler: RouteHandler<
  typeof putApiClusterUpgradePauseRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiClusterUpgradeResumeRouteHandler: RouteHandler<
  typeof putApiClusterUpgradeResumeRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiClusterUpgradeStartRouteHandler: RouteHandler<
  typeof postApiClusterUpgradeStartRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiClusterUpgradeStatusRouteHandler: RouteHandler<
  typeof getApiClusterUpgradeStatusRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiClusterUpgradeStopRouteHandler: RouteHandler<
  typeof putApiClusterUpgradeStopRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiClusterUserRouteHandler: RouteHandler<typeof getApiClusterUserRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postApiClusterUserRouteHandler: RouteHandler<typeof postApiClusterUserRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const putApiClusterUserRouteHandler: RouteHandler<typeof putApiClusterUserRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postApiClusterUserExportRouteHandler: RouteHandler<
  typeof postApiClusterUserExportRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiClusterUserUserEntitiesRouteHandler: RouteHandler<
  typeof deleteApiClusterUserUserEntitiesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiClusterConfRouteHandler: RouteHandler<typeof getApiClusterConfRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postApiClusterConfRouteHandler: RouteHandler<typeof postApiClusterConfRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const putApiClusterConfRouteHandler: RouteHandler<typeof putApiClusterConfRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getApiClusterConfFilterRouteHandler: RouteHandler<
  typeof getApiClusterConfFilterRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiClusterConfNameRouteHandler: RouteHandler<
  typeof deleteApiClusterConfNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiClusterConfNameRouteHandler: RouteHandler<
  typeof getApiClusterConfNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiCrushRuleRouteHandler: RouteHandler<typeof getApiCrushRuleRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiCrushRuleRouteHandler: RouteHandler<typeof postApiCrushRuleRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteApiCrushRuleNameRouteHandler: RouteHandler<
  typeof deleteApiCrushRuleNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiCrushRuleNameRouteHandler: RouteHandler<
  typeof getApiCrushRuleNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiDaemonRouteHandler: RouteHandler<typeof getApiDaemonRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiDaemonDaemonNameRouteHandler: RouteHandler<
  typeof putApiDaemonDaemonNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiErasureCodeProfileRouteHandler: RouteHandler<
  typeof getApiErasureCodeProfileRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiErasureCodeProfileRouteHandler: RouteHandler<
  typeof postApiErasureCodeProfileRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiErasureCodeProfileNameRouteHandler: RouteHandler<
  typeof deleteApiErasureCodeProfileNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiErasureCodeProfileNameRouteHandler: RouteHandler<
  typeof getApiErasureCodeProfileNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiFeatureTogglesRouteHandler: RouteHandler<
  typeof getApiFeatureTogglesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiFeedbackRouteHandler: RouteHandler<typeof getApiFeedbackRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiFeedbackRouteHandler: RouteHandler<typeof postApiFeedbackRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiFeedbackApiKeyRouteHandler: RouteHandler<
  typeof deleteApiFeedbackApiKeyRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiFeedbackApiKeyRouteHandler: RouteHandler<
  typeof getApiFeedbackApiKeyRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiFeedbackApiKeyRouteHandler: RouteHandler<
  typeof postApiFeedbackApiKeyRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiGrafanaDashboardsRouteHandler: RouteHandler<
  typeof postApiGrafanaDashboardsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiGrafanaUrlRouteHandler: RouteHandler<typeof getApiGrafanaUrlRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getApiGrafanaValidationParamsRouteHandler: RouteHandler<
  typeof getApiGrafanaValidationParamsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiHardwareCompressionRouteHandler: RouteHandler<
  typeof getApiHardwareCompressionRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiHardwareHostsRouteHandler: RouteHandler<
  typeof getApiHardwareHostsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiHardwareHostsHostnameRouteHandler: RouteHandler<
  typeof getApiHardwareHostsHostnameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiHardwareSummaryRouteHandler: RouteHandler<
  typeof getApiHardwareSummaryRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiHealthFullRouteHandler: RouteHandler<typeof getApiHealthFullRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getApiHealthGetClusterCapacityRouteHandler: RouteHandler<
  typeof getApiHealthGetClusterCapacityRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiHealthGetClusterFsidRouteHandler: RouteHandler<
  typeof getApiHealthGetClusterFsidRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiHealthGetTelemetryStatusRouteHandler: RouteHandler<
  typeof getApiHealthGetTelemetryStatusRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiHealthMinimalRouteHandler: RouteHandler<
  typeof getApiHealthMinimalRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiHealthSnapshotRouteHandler: RouteHandler<
  typeof getApiHealthSnapshotRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiHostRouteHandler: RouteHandler<typeof getApiHostRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiHostRouteHandler: RouteHandler<typeof postApiHostRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiHostHostnameRouteHandler: RouteHandler<
  typeof deleteApiHostHostnameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiHostHostnameRouteHandler: RouteHandler<typeof getApiHostHostnameRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const putApiHostHostnameRouteHandler: RouteHandler<typeof putApiHostHostnameRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getApiHostHostnameDaemonsRouteHandler: RouteHandler<
  typeof getApiHostHostnameDaemonsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiHostHostnameDevicesRouteHandler: RouteHandler<
  typeof getApiHostHostnameDevicesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiHostHostnameIdentifyDeviceRouteHandler: RouteHandler<
  typeof postApiHostHostnameIdentifyDeviceRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiHostHostnameInventoryRouteHandler: RouteHandler<
  typeof getApiHostHostnameInventoryRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiHostHostnameSmartRouteHandler: RouteHandler<
  typeof getApiHostHostnameSmartRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiIscsiDiscoveryauthRouteHandler: RouteHandler<
  typeof getApiIscsiDiscoveryauthRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiIscsiDiscoveryauthRouteHandler: RouteHandler<
  typeof putApiIscsiDiscoveryauthRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiIscsiTargetRouteHandler: RouteHandler<typeof getApiIscsiTargetRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postApiIscsiTargetRouteHandler: RouteHandler<typeof postApiIscsiTargetRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteApiIscsiTargetTargetIqnRouteHandler: RouteHandler<
  typeof deleteApiIscsiTargetTargetIqnRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiIscsiTargetTargetIqnRouteHandler: RouteHandler<
  typeof getApiIscsiTargetTargetIqnRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiIscsiTargetTargetIqnRouteHandler: RouteHandler<
  typeof putApiIscsiTargetTargetIqnRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiLogsAllRouteHandler: RouteHandler<typeof getApiLogsAllRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiLokiLabelNameValuesRouteHandler: RouteHandler<
  typeof getApiLokiLabelNameValuesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiLokiLabelsRouteHandler: RouteHandler<typeof getApiLokiLabelsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getApiLokiQueryRouteHandler: RouteHandler<typeof getApiLokiQueryRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiLokiQueryRangeRouteHandler: RouteHandler<
  typeof getApiLokiQueryRangeRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiMgrModuleRouteHandler: RouteHandler<typeof getApiMgrModuleRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiMgrModuleModuleNameRouteHandler: RouteHandler<
  typeof getApiMgrModuleModuleNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiMgrModuleModuleNameRouteHandler: RouteHandler<
  typeof putApiMgrModuleModuleNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiMgrModuleModuleNameDisableRouteHandler: RouteHandler<
  typeof postApiMgrModuleModuleNameDisableRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiMgrModuleModuleNameEnableRouteHandler: RouteHandler<
  typeof postApiMgrModuleModuleNameEnableRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiMgrModuleModuleNameOptionsRouteHandler: RouteHandler<
  typeof getApiMgrModuleModuleNameOptionsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiMonitorRouteHandler: RouteHandler<typeof getApiMonitorRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiMotdRouteHandler: RouteHandler<typeof postApiMotdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiMotdClearRouteHandler: RouteHandler<typeof deleteApiMotdClearRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postApiMultiClusterAuthRouteHandler: RouteHandler<
  typeof postApiMultiClusterAuthRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiMultiClusterCheckTokenStatusRouteHandler: RouteHandler<
  typeof getApiMultiClusterCheckTokenStatusRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiMultiClusterDeleteClusterClusterNameClusterUserRouteHandler: RouteHandler<
  typeof deleteApiMultiClusterDeleteClusterClusterNameClusterUserRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiMultiClusterEditClusterRouteHandler: RouteHandler<
  typeof putApiMultiClusterEditClusterRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiMultiClusterGetConfigRouteHandler: RouteHandler<
  typeof getApiMultiClusterGetConfigRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiMultiClusterGetPrometheusApiUrlRouteHandler: RouteHandler<
  typeof getApiMultiClusterGetPrometheusApiUrlRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiMultiClusterReconnectClusterRouteHandler: RouteHandler<
  typeof putApiMultiClusterReconnectClusterRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiMultiClusterSecurityConfigRouteHandler: RouteHandler<
  typeof getApiMultiClusterSecurityConfigRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiMultiClusterSetConfigRouteHandler: RouteHandler<
  typeof putApiMultiClusterSetConfigRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiNfsGaneshaClusterRouteHandler: RouteHandler<
  typeof getApiNfsGaneshaClusterRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiNfsGaneshaClusterRouteHandler: RouteHandler<
  typeof postApiNfsGaneshaClusterRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiNfsGaneshaClusterClusterIdRouteHandler: RouteHandler<
  typeof deleteApiNfsGaneshaClusterClusterIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiNfsGaneshaClusterClusterIdRouteHandler: RouteHandler<
  typeof getApiNfsGaneshaClusterClusterIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiNfsGaneshaExportRouteHandler: RouteHandler<
  typeof getApiNfsGaneshaExportRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiNfsGaneshaExportRouteHandler: RouteHandler<
  typeof postApiNfsGaneshaExportRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiNfsGaneshaExportClusterIdExportIdRouteHandler: RouteHandler<
  typeof deleteApiNfsGaneshaExportClusterIdExportIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiNfsGaneshaExportClusterIdExportIdRouteHandler: RouteHandler<
  typeof getApiNfsGaneshaExportClusterIdExportIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiNfsGaneshaExportClusterIdExportIdRouteHandler: RouteHandler<
  typeof putApiNfsGaneshaExportClusterIdExportIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiNvmeofGatewayRouteHandler: RouteHandler<
  typeof getApiNvmeofGatewayRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiNvmeofGatewayGroupRouteHandler: RouteHandler<
  typeof getApiNvmeofGatewayGroupRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiNvmeofGatewayIoStatsRouteHandler: RouteHandler<
  typeof putApiNvmeofGatewayIoStatsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiNvmeofGatewayListenerInfoNqnRouteHandler: RouteHandler<
  typeof getApiNvmeofGatewayListenerInfoNqnRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiNvmeofGatewayLogLevelRouteHandler: RouteHandler<
  typeof getApiNvmeofGatewayLogLevelRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiNvmeofGatewayLogLevelRouteHandler: RouteHandler<
  typeof putApiNvmeofGatewayLogLevelRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiNvmeofGatewayRefreshNetworkRouteHandler: RouteHandler<
  typeof putApiNvmeofGatewayRefreshNetworkRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiNvmeofGatewayStatsRouteHandler: RouteHandler<
  typeof getApiNvmeofGatewayStatsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiNvmeofGatewayThreadStatsRouteHandler: RouteHandler<
  typeof getApiNvmeofGatewayThreadStatsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiNvmeofGatewayVersionRouteHandler: RouteHandler<
  typeof getApiNvmeofGatewayVersionRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiNvmeofSpdkLogLevelRouteHandler: RouteHandler<
  typeof getApiNvmeofSpdkLogLevelRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiNvmeofSpdkLogLevelRouteHandler: RouteHandler<
  typeof putApiNvmeofSpdkLogLevelRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiNvmeofSpdkLogLevelDisableRouteHandler: RouteHandler<
  typeof putApiNvmeofSpdkLogLevelDisableRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiNvmeofSubsystemRouteHandler: RouteHandler<
  typeof getApiNvmeofSubsystemRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiNvmeofSubsystemRouteHandler: RouteHandler<
  typeof postApiNvmeofSubsystemRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiNvmeofSubsystemNqnRouteHandler: RouteHandler<
  typeof deleteApiNvmeofSubsystemNqnRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiNvmeofSubsystemNqnRouteHandler: RouteHandler<
  typeof getApiNvmeofSubsystemNqnRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiNvmeofSubsystemNqnChangeKeyRouteHandler: RouteHandler<
  typeof putApiNvmeofSubsystemNqnChangeKeyRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiNvmeofSubsystemNqnConnectionRouteHandler: RouteHandler<
  typeof getApiNvmeofSubsystemNqnConnectionRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiNvmeofSubsystemNqnHostRouteHandler: RouteHandler<
  typeof getApiNvmeofSubsystemNqnHostRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiNvmeofSubsystemNqnHostRouteHandler: RouteHandler<
  typeof postApiNvmeofSubsystemNqnHostRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiNvmeofSubsystemNqnHostHostNqnRouteHandler: RouteHandler<
  typeof deleteApiNvmeofSubsystemNqnHostHostNqnRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiNvmeofSubsystemNqnHostHostNqnChangeControllerKeyRouteHandler: RouteHandler<
  typeof putApiNvmeofSubsystemNqnHostHostNqnChangeControllerKeyRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiNvmeofSubsystemNqnHostHostNqnChangeKeyRouteHandler: RouteHandler<
  typeof putApiNvmeofSubsystemNqnHostHostNqnChangeKeyRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiNvmeofSubsystemNqnHostHostNqnDelControllerKeyRouteHandler: RouteHandler<
  typeof putApiNvmeofSubsystemNqnHostHostNqnDelControllerKeyRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiNvmeofSubsystemNqnHostHostNqnDelKeyRouteHandler: RouteHandler<
  typeof putApiNvmeofSubsystemNqnHostHostNqnDelKeyRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiNvmeofSubsystemNqnListenerRouteHandler: RouteHandler<
  typeof getApiNvmeofSubsystemNqnListenerRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiNvmeofSubsystemNqnListenerRouteHandler: RouteHandler<
  typeof postApiNvmeofSubsystemNqnListenerRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiNvmeofSubsystemNqnListenerHostNameTraddrTrsvcidRouteHandler: RouteHandler<
  typeof deleteApiNvmeofSubsystemNqnListenerHostNameTraddrTrsvcidRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiNvmeofSubsystemNqnNamespaceRouteHandler: RouteHandler<
  typeof getApiNvmeofSubsystemNqnNamespaceRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiNvmeofSubsystemNqnNamespaceRouteHandler: RouteHandler<
  typeof postApiNvmeofSubsystemNqnNamespaceRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiNvmeofSubsystemNqnNamespaceListHostsRouteHandler: RouteHandler<
  typeof getApiNvmeofSubsystemNqnNamespaceListHostsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiNvmeofSubsystemNqnNamespaceListLocationsRouteHandler: RouteHandler<
  typeof getApiNvmeofSubsystemNqnNamespaceListLocationsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiNvmeofSubsystemNqnNamespaceNsidRouteHandler: RouteHandler<
  typeof deleteApiNvmeofSubsystemNqnNamespaceNsidRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiNvmeofSubsystemNqnNamespaceNsidRouteHandler: RouteHandler<
  typeof getApiNvmeofSubsystemNqnNamespaceNsidRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const patchApiNvmeofSubsystemNqnNamespaceNsidRouteHandler: RouteHandler<
  typeof patchApiNvmeofSubsystemNqnNamespaceNsidRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiNvmeofSubsystemNqnNamespaceNsidAddHostRouteHandler: RouteHandler<
  typeof putApiNvmeofSubsystemNqnNamespaceNsidAddHostRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiNvmeofSubsystemNqnNamespaceNsidChangeLoadBalancingGroupRouteHandler: RouteHandler<
  typeof putApiNvmeofSubsystemNqnNamespaceNsidChangeLoadBalancingGroupRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiNvmeofSubsystemNqnNamespaceNsidChangeLocationRouteHandler: RouteHandler<
  typeof putApiNvmeofSubsystemNqnNamespaceNsidChangeLocationRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiNvmeofSubsystemNqnNamespaceNsidChangeVisibilityRouteHandler: RouteHandler<
  typeof putApiNvmeofSubsystemNqnNamespaceNsidChangeVisibilityRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiNvmeofSubsystemNqnNamespaceNsidDelHostRouteHandler: RouteHandler<
  typeof putApiNvmeofSubsystemNqnNamespaceNsidDelHostRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiNvmeofSubsystemNqnNamespaceNsidIoStatsRouteHandler: RouteHandler<
  typeof getApiNvmeofSubsystemNqnNamespaceNsidIoStatsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiNvmeofSubsystemNqnNamespaceNsidRefreshSizeRouteHandler: RouteHandler<
  typeof putApiNvmeofSubsystemNqnNamespaceNsidRefreshSizeRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiNvmeofSubsystemNqnNamespaceNsidResizeRouteHandler: RouteHandler<
  typeof putApiNvmeofSubsystemNqnNamespaceNsidResizeRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiNvmeofSubsystemNqnNamespaceNsidSetAutoResizeRouteHandler: RouteHandler<
  typeof putApiNvmeofSubsystemNqnNamespaceNsidSetAutoResizeRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiNvmeofSubsystemNqnNamespaceNsidSetQosRouteHandler: RouteHandler<
  typeof putApiNvmeofSubsystemNqnNamespaceNsidSetQosRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiNvmeofSubsystemNqnNamespaceNsidSetRbdTrashImageRouteHandler: RouteHandler<
  typeof putApiNvmeofSubsystemNqnNamespaceNsidSetRbdTrashImageRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiNvmeofSubsystemNqnNamespaceNsidUnpinRouteHandler: RouteHandler<
  typeof putApiNvmeofSubsystemNqnNamespaceNsidUnpinRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiNvmeofSubsystemNqnUseGroupConfigNetworkMasksRouteHandler: RouteHandler<
  typeof putApiNvmeofSubsystemNqnUseGroupConfigNetworkMasksRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiOsdRouteHandler: RouteHandler<typeof getApiOsdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiOsdRouteHandler: RouteHandler<typeof postApiOsdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiOsdFlagsRouteHandler: RouteHandler<typeof getApiOsdFlagsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiOsdFlagsRouteHandler: RouteHandler<typeof putApiOsdFlagsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiOsdFlagsIndividualRouteHandler: RouteHandler<
  typeof getApiOsdFlagsIndividualRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiOsdFlagsIndividualRouteHandler: RouteHandler<
  typeof putApiOsdFlagsIndividualRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiOsdSafeToDeleteRouteHandler: RouteHandler<
  typeof getApiOsdSafeToDeleteRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiOsdSafeToDestroyRouteHandler: RouteHandler<
  typeof getApiOsdSafeToDestroyRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiOsdSettingsRouteHandler: RouteHandler<typeof getApiOsdSettingsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteApiOsdSvcIdRouteHandler: RouteHandler<typeof deleteApiOsdSvcIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getApiOsdSvcIdRouteHandler: RouteHandler<typeof getApiOsdSvcIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiOsdSvcIdRouteHandler: RouteHandler<typeof putApiOsdSvcIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiOsdSvcIdDestroyRouteHandler: RouteHandler<
  typeof postApiOsdSvcIdDestroyRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiOsdSvcIdDevicesRouteHandler: RouteHandler<
  typeof getApiOsdSvcIdDevicesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiOsdSvcIdHistogramRouteHandler: RouteHandler<
  typeof getApiOsdSvcIdHistogramRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiOsdSvcIdMarkRouteHandler: RouteHandler<typeof putApiOsdSvcIdMarkRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postApiOsdSvcIdPurgeRouteHandler: RouteHandler<
  typeof postApiOsdSvcIdPurgeRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiOsdSvcIdReweightRouteHandler: RouteHandler<
  typeof postApiOsdSvcIdReweightRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiOsdSvcIdScrubRouteHandler: RouteHandler<
  typeof postApiOsdSvcIdScrubRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiOsdSvcIdSmartRouteHandler: RouteHandler<
  typeof getApiOsdSvcIdSmartRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiPerfCountersRouteHandler: RouteHandler<typeof getApiPerfCountersRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getApiPerfCountersMdsServiceIdRouteHandler: RouteHandler<
  typeof getApiPerfCountersMdsServiceIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiPerfCountersMgrServiceIdRouteHandler: RouteHandler<
  typeof getApiPerfCountersMgrServiceIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiPerfCountersMonServiceIdRouteHandler: RouteHandler<
  typeof getApiPerfCountersMonServiceIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiPerfCountersOsdServiceIdRouteHandler: RouteHandler<
  typeof getApiPerfCountersOsdServiceIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiPerfCountersRbdMirrorServiceIdRouteHandler: RouteHandler<
  typeof getApiPerfCountersRbdMirrorServiceIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiPerfCountersRgwServiceIdRouteHandler: RouteHandler<
  typeof getApiPerfCountersRgwServiceIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiPerfCountersTcmuRunnerServiceIdRouteHandler: RouteHandler<
  typeof getApiPerfCountersTcmuRunnerServiceIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiPoolRouteHandler: RouteHandler<typeof getApiPoolRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiPoolRouteHandler: RouteHandler<typeof postApiPoolRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiPoolPoolNameRouteHandler: RouteHandler<
  typeof deleteApiPoolPoolNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiPoolPoolNameRouteHandler: RouteHandler<typeof getApiPoolPoolNameRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const putApiPoolPoolNameRouteHandler: RouteHandler<typeof putApiPoolPoolNameRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getApiPoolPoolNameConfigurationRouteHandler: RouteHandler<
  typeof getApiPoolPoolNameConfigurationRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiPoolPoolNameMigrateRouteHandler: RouteHandler<
  typeof postApiPoolPoolNameMigrateRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiPrometheusRouteHandler: RouteHandler<typeof getApiPrometheusRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getApiPrometheusAlertgroupRouteHandler: RouteHandler<
  typeof getApiPrometheusAlertgroupRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiPrometheusDataRouteHandler: RouteHandler<
  typeof getApiPrometheusDataRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiPrometheusNotificationsRouteHandler: RouteHandler<
  typeof getApiPrometheusNotificationsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiPrometheusPrometheusQueryDataRouteHandler: RouteHandler<
  typeof getApiPrometheusPrometheusQueryDataRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiPrometheusRemoveRemoteWriteRouteHandler: RouteHandler<
  typeof putApiPrometheusRemoveRemoteWriteRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiPrometheusRulesRouteHandler: RouteHandler<
  typeof getApiPrometheusRulesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiPrometheusSetRemoteWriteRouteHandler: RouteHandler<
  typeof putApiPrometheusSetRemoteWriteRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiPrometheusSilenceRouteHandler: RouteHandler<
  typeof postApiPrometheusSilenceRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiPrometheusSilenceSIdRouteHandler: RouteHandler<
  typeof deleteApiPrometheusSilenceSIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiPrometheusSilencesRouteHandler: RouteHandler<
  typeof getApiPrometheusSilencesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwAccountsRouteHandler: RouteHandler<typeof getApiRgwAccountsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postApiRgwAccountsRouteHandler: RouteHandler<typeof postApiRgwAccountsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getApiRgwAccountsExistsRouteHandler: RouteHandler<
  typeof getApiRgwAccountsExistsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiRgwAccountsAccountIdRouteHandler: RouteHandler<
  typeof deleteApiRgwAccountsAccountIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwAccountsAccountIdRouteHandler: RouteHandler<
  typeof getApiRgwAccountsAccountIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiRgwAccountsAccountIdRouteHandler: RouteHandler<
  typeof putApiRgwAccountsAccountIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiRgwAccountsAccountIdQuotaRouteHandler: RouteHandler<
  typeof putApiRgwAccountsAccountIdQuotaRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiRgwAccountsAccountIdQuotaStatusRouteHandler: RouteHandler<
  typeof putApiRgwAccountsAccountIdQuotaStatusRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwAccountsAccountIdRolesRouteHandler: RouteHandler<
  typeof getApiRgwAccountsAccountIdRolesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiRgwAccountsAccountIdRolesRouteHandler: RouteHandler<
  typeof postApiRgwAccountsAccountIdRolesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiRgwAccountsAccountIdRolesRouteHandler: RouteHandler<
  typeof putApiRgwAccountsAccountIdRolesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiRgwAccountsAccountIdRolesRoleNameRouteHandler: RouteHandler<
  typeof deleteApiRgwAccountsAccountIdRolesRoleNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwAccountsAccountIdRolesRoleNameRouteHandler: RouteHandler<
  typeof getApiRgwAccountsAccountIdRolesRoleNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwAccountsAccountIdRolesRoleNamePolicyRouteHandler: RouteHandler<
  typeof getApiRgwAccountsAccountIdRolesRoleNamePolicyRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiRgwAccountsAccountIdRolesRoleNamePolicyRouteHandler: RouteHandler<
  typeof postApiRgwAccountsAccountIdRolesRoleNamePolicyRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameRouteHandler: RouteHandler<
  typeof deleteApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameRouteHandler: RouteHandler<
  typeof getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwBucketRouteHandler: RouteHandler<typeof getApiRgwBucketRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiRgwBucketRouteHandler: RouteHandler<typeof postApiRgwBucketRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteApiRgwBucketDeleteEncryptionRouteHandler: RouteHandler<
  typeof deleteApiRgwBucketDeleteEncryptionRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwBucketGetEncryptionRouteHandler: RouteHandler<
  typeof getApiRgwBucketGetEncryptionRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwBucketGetEncryptionConfigRouteHandler: RouteHandler<
  typeof getApiRgwBucketGetEncryptionConfigRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwBucketLifecycleRouteHandler: RouteHandler<
  typeof getApiRgwBucketLifecycleRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiRgwBucketLifecycleRouteHandler: RouteHandler<
  typeof putApiRgwBucketLifecycleRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiRgwBucketNotificationRouteHandler: RouteHandler<
  typeof deleteApiRgwBucketNotificationRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwBucketNotificationRouteHandler: RouteHandler<
  typeof getApiRgwBucketNotificationRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiRgwBucketNotificationRouteHandler: RouteHandler<
  typeof putApiRgwBucketNotificationRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwBucketRatelimitRouteHandler: RouteHandler<
  typeof getApiRgwBucketRatelimitRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiRgwBucketSetEncryptionConfigRouteHandler: RouteHandler<
  typeof putApiRgwBucketSetEncryptionConfigRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiRgwBucketBucketRouteHandler: RouteHandler<
  typeof deleteApiRgwBucketBucketRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwBucketBucketRouteHandler: RouteHandler<
  typeof getApiRgwBucketBucketRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiRgwBucketBucketRouteHandler: RouteHandler<
  typeof putApiRgwBucketBucketRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwBucketUidRatelimitRouteHandler: RouteHandler<
  typeof getApiRgwBucketUidRatelimitRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiRgwBucketUidRatelimitRouteHandler: RouteHandler<
  typeof putApiRgwBucketUidRatelimitRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwDaemonRouteHandler: RouteHandler<typeof getApiRgwDaemonRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiRgwDaemonSetMultisiteConfigRouteHandler: RouteHandler<
  typeof putApiRgwDaemonSetMultisiteConfigRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwDaemonSvcIdRouteHandler: RouteHandler<
  typeof getApiRgwDaemonSvcIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiRgwMultisiteSyncFlowRouteHandler: RouteHandler<
  typeof putApiRgwMultisiteSyncFlowRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiRgwMultisiteSyncFlowFlowIdFlowTypeGroupIdRouteHandler: RouteHandler<
  typeof deleteApiRgwMultisiteSyncFlowFlowIdFlowTypeGroupIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiRgwMultisiteSyncPipeRouteHandler: RouteHandler<
  typeof putApiRgwMultisiteSyncPipeRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiRgwMultisiteSyncPipeGroupIdPipeIdRouteHandler: RouteHandler<
  typeof deleteApiRgwMultisiteSyncPipeGroupIdPipeIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwMultisiteSyncPolicyRouteHandler: RouteHandler<
  typeof getApiRgwMultisiteSyncPolicyRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiRgwMultisiteSyncPolicyGroupRouteHandler: RouteHandler<
  typeof postApiRgwMultisiteSyncPolicyGroupRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiRgwMultisiteSyncPolicyGroupRouteHandler: RouteHandler<
  typeof putApiRgwMultisiteSyncPolicyGroupRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiRgwMultisiteSyncPolicyGroupGroupIdRouteHandler: RouteHandler<
  typeof deleteApiRgwMultisiteSyncPolicyGroupGroupIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwMultisiteSyncPolicyGroupGroupIdRouteHandler: RouteHandler<
  typeof getApiRgwMultisiteSyncPolicyGroupGroupIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwMultisiteSyncStatusRouteHandler: RouteHandler<
  typeof getApiRgwMultisiteSyncStatusRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwRealmRouteHandler: RouteHandler<typeof getApiRgwRealmRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiRgwRealmRouteHandler: RouteHandler<typeof postApiRgwRealmRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwRealmGetAllRealmsInfoRouteHandler: RouteHandler<
  typeof getApiRgwRealmGetAllRealmsInfoRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwRealmGetRealmTokensRouteHandler: RouteHandler<
  typeof getApiRgwRealmGetRealmTokensRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiRgwRealmImportRealmTokenRouteHandler: RouteHandler<
  typeof postApiRgwRealmImportRealmTokenRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiRgwRealmRealmNameRouteHandler: RouteHandler<
  typeof deleteApiRgwRealmRealmNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwRealmRealmNameRouteHandler: RouteHandler<
  typeof getApiRgwRealmRealmNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiRgwRealmRealmNameRouteHandler: RouteHandler<
  typeof putApiRgwRealmRealmNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwSiteRouteHandler: RouteHandler<typeof getApiRgwSiteRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwTopicRouteHandler: RouteHandler<typeof getApiRgwTopicRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiRgwTopicRouteHandler: RouteHandler<typeof postApiRgwTopicRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiRgwTopicKeyRouteHandler: RouteHandler<
  typeof deleteApiRgwTopicKeyRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwTopicKeyRouteHandler: RouteHandler<typeof getApiRgwTopicKeyRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getApiRgwUserRouteHandler: RouteHandler<typeof getApiRgwUserRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiRgwUserRouteHandler: RouteHandler<typeof postApiRgwUserRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwUserGetEmailsRouteHandler: RouteHandler<
  typeof getApiRgwUserGetEmailsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwUserRatelimitRouteHandler: RouteHandler<
  typeof getApiRgwUserRatelimitRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiRgwUserUidRouteHandler: RouteHandler<
  typeof deleteApiRgwUserUidRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwUserUidRouteHandler: RouteHandler<typeof getApiRgwUserUidRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const putApiRgwUserUidRouteHandler: RouteHandler<typeof putApiRgwUserUidRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteApiRgwUserUidCapabilityRouteHandler: RouteHandler<
  typeof deleteApiRgwUserUidCapabilityRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiRgwUserUidCapabilityRouteHandler: RouteHandler<
  typeof postApiRgwUserUidCapabilityRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiRgwUserUidKeyRouteHandler: RouteHandler<
  typeof deleteApiRgwUserUidKeyRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiRgwUserUidKeyRouteHandler: RouteHandler<
  typeof postApiRgwUserUidKeyRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwUserUidQuotaRouteHandler: RouteHandler<
  typeof getApiRgwUserUidQuotaRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiRgwUserUidQuotaRouteHandler: RouteHandler<
  typeof putApiRgwUserUidQuotaRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwUserUidRatelimitRouteHandler: RouteHandler<
  typeof getApiRgwUserUidRatelimitRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiRgwUserUidRatelimitRouteHandler: RouteHandler<
  typeof putApiRgwUserUidRatelimitRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiRgwUserUidSubuserRouteHandler: RouteHandler<
  typeof postApiRgwUserUidSubuserRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiRgwUserUidSubuserSubuserRouteHandler: RouteHandler<
  typeof deleteApiRgwUserUidSubuserSubuserRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwZoneRouteHandler: RouteHandler<typeof getApiRgwZoneRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiRgwZoneRouteHandler: RouteHandler<typeof postApiRgwZoneRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiRgwZoneCreateSystemUserRouteHandler: RouteHandler<
  typeof putApiRgwZoneCreateSystemUserRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwZoneGetAllZonesInfoRouteHandler: RouteHandler<
  typeof getApiRgwZoneGetAllZonesInfoRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwZoneGetPoolNamesRouteHandler: RouteHandler<
  typeof getApiRgwZoneGetPoolNamesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwZoneGetUserListRouteHandler: RouteHandler<
  typeof getApiRgwZoneGetUserListRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiRgwZoneStorageClassRouteHandler: RouteHandler<
  typeof postApiRgwZoneStorageClassRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiRgwZoneStorageClassRouteHandler: RouteHandler<
  typeof putApiRgwZoneStorageClassRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiRgwZoneZoneNameRouteHandler: RouteHandler<
  typeof deleteApiRgwZoneZoneNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwZoneZoneNameRouteHandler: RouteHandler<
  typeof getApiRgwZoneZoneNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiRgwZoneZoneNameRouteHandler: RouteHandler<
  typeof putApiRgwZoneZoneNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwZonegroupRouteHandler: RouteHandler<typeof getApiRgwZonegroupRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postApiRgwZonegroupRouteHandler: RouteHandler<
  typeof postApiRgwZonegroupRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwZonegroupGetAllZonegroupsInfoRouteHandler: RouteHandler<
  typeof getApiRgwZonegroupGetAllZonegroupsInfoRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementIdRouteHandler: RouteHandler<
  typeof getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiRgwZonegroupStorageClassRouteHandler: RouteHandler<
  typeof postApiRgwZonegroupStorageClassRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiRgwZonegroupStorageClassRouteHandler: RouteHandler<
  typeof putApiRgwZonegroupStorageClassRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiRgwZonegroupStorageClassPlacementIdStorageClassRouteHandler: RouteHandler<
  typeof deleteApiRgwZonegroupStorageClassPlacementIdStorageClassRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiRgwZonegroupZonegroupNameRouteHandler: RouteHandler<
  typeof deleteApiRgwZonegroupZonegroupNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRgwZonegroupZonegroupNameRouteHandler: RouteHandler<
  typeof getApiRgwZonegroupZonegroupNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiRgwZonegroupZonegroupNameRouteHandler: RouteHandler<
  typeof putApiRgwZonegroupZonegroupNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRoleRouteHandler: RouteHandler<typeof getApiRoleRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiRoleRouteHandler: RouteHandler<typeof postApiRoleRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiRoleNameRouteHandler: RouteHandler<typeof deleteApiRoleNameRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getApiRoleNameRouteHandler: RouteHandler<typeof getApiRoleNameRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiRoleNameRouteHandler: RouteHandler<typeof putApiRoleNameRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiRoleNameCloneRouteHandler: RouteHandler<
  typeof postApiRoleNameCloneRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiServiceRouteHandler: RouteHandler<typeof getApiServiceRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiServiceRouteHandler: RouteHandler<typeof postApiServiceRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiServiceCertificateRouteHandler: RouteHandler<
  typeof getApiServiceCertificateRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiServiceCertificateRootCaRouteHandler: RouteHandler<
  typeof getApiServiceCertificateRootCaRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiServiceCertificateServiceNameRouteHandler: RouteHandler<
  typeof getApiServiceCertificateServiceNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiServiceKnownTypesRouteHandler: RouteHandler<
  typeof getApiServiceKnownTypesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiServiceServiceNameRouteHandler: RouteHandler<
  typeof deleteApiServiceServiceNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiServiceServiceNameRouteHandler: RouteHandler<
  typeof getApiServiceServiceNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiServiceServiceNameRouteHandler: RouteHandler<
  typeof putApiServiceServiceNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiServiceServiceNameDaemonsRouteHandler: RouteHandler<
  typeof getApiServiceServiceNameDaemonsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiSettingsRouteHandler: RouteHandler<typeof getApiSettingsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiSettingsRouteHandler: RouteHandler<typeof putApiSettingsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiSettingsNameRouteHandler: RouteHandler<
  typeof deleteApiSettingsNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiSettingsNameRouteHandler: RouteHandler<typeof getApiSettingsNameRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const putApiSettingsNameRouteHandler: RouteHandler<typeof putApiSettingsNameRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getApiSmbClusterRouteHandler: RouteHandler<typeof getApiSmbClusterRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postApiSmbClusterRouteHandler: RouteHandler<typeof postApiSmbClusterRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteApiSmbClusterClusterIdRouteHandler: RouteHandler<
  typeof deleteApiSmbClusterClusterIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiSmbClusterClusterIdRouteHandler: RouteHandler<
  typeof getApiSmbClusterClusterIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiSmbJoinauthRouteHandler: RouteHandler<typeof getApiSmbJoinauthRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postApiSmbJoinauthRouteHandler: RouteHandler<typeof postApiSmbJoinauthRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteApiSmbJoinauthAuthIdRouteHandler: RouteHandler<
  typeof deleteApiSmbJoinauthAuthIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiSmbJoinauthAuthIdRouteHandler: RouteHandler<
  typeof getApiSmbJoinauthAuthIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiSmbShareRouteHandler: RouteHandler<typeof getApiSmbShareRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiSmbShareRouteHandler: RouteHandler<typeof postApiSmbShareRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiSmbShareQosRouteHandler: RouteHandler<typeof putApiSmbShareQosRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteApiSmbShareClusterIdShareIdRouteHandler: RouteHandler<
  typeof deleteApiSmbShareClusterIdShareIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiSmbShareClusterIdShareIdRouteHandler: RouteHandler<
  typeof getApiSmbShareClusterIdShareIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiSmbUsersgroupsRouteHandler: RouteHandler<
  typeof getApiSmbUsersgroupsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiSmbUsersgroupsRouteHandler: RouteHandler<
  typeof postApiSmbUsersgroupsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiSmbUsersgroupsUsersGroupsIdRouteHandler: RouteHandler<
  typeof deleteApiSmbUsersgroupsUsersGroupsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiSmbUsersgroupsUsersGroupsIdRouteHandler: RouteHandler<
  typeof getApiSmbUsersgroupsUsersGroupsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiSummaryRouteHandler: RouteHandler<typeof getApiSummaryRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiTaskRouteHandler: RouteHandler<typeof getApiTaskRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiTelemetryRouteHandler: RouteHandler<typeof putApiTelemetryRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiTelemetryReportRouteHandler: RouteHandler<
  typeof getApiTelemetryReportRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiUserRouteHandler: RouteHandler<typeof getApiUserRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiUserRouteHandler: RouteHandler<typeof postApiUserRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiUserValidatePasswordRouteHandler: RouteHandler<
  typeof postApiUserValidatePasswordRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiUserUsernameRouteHandler: RouteHandler<
  typeof deleteApiUserUsernameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiUserUsernameRouteHandler: RouteHandler<typeof getApiUserUsernameRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const putApiUserUsernameRouteHandler: RouteHandler<typeof putApiUserUsernameRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postApiUserUsernameChangePasswordRouteHandler: RouteHandler<
  typeof postApiUserUsernameChangePasswordRoute
> = async (c) => {
  throw new Error('Not implemented')
}
