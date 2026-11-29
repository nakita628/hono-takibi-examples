import { OpenAPIHono } from '@hono/zod-openapi'
import {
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
} from './routes'
import {
  postApiAuthRouteHandler,
  postApiAuthCheckRouteHandler,
  postApiAuthLogoutRouteHandler,
  getApiBlockImageRouteHandler,
  postApiBlockImageRouteHandler,
  getApiBlockImageCloneFormatVersionRouteHandler,
  getApiBlockImageDefaultFeaturesRouteHandler,
  getApiBlockImageTrashRouteHandler,
  postApiBlockImageTrashPurgeRouteHandler,
  deleteApiBlockImageTrashImageIdSpecRouteHandler,
  postApiBlockImageTrashImageIdSpecRestoreRouteHandler,
  deleteApiBlockImageImageSpecRouteHandler,
  getApiBlockImageImageSpecRouteHandler,
  putApiBlockImageImageSpecRouteHandler,
  postApiBlockImageImageSpecCopyRouteHandler,
  postApiBlockImageImageSpecFlattenRouteHandler,
  postApiBlockImageImageSpecMoveTrashRouteHandler,
  postApiBlockImageImageSpecSnapRouteHandler,
  deleteApiBlockImageImageSpecSnapSnapshotNameRouteHandler,
  putApiBlockImageImageSpecSnapSnapshotNameRouteHandler,
  postApiBlockImageImageSpecSnapSnapshotNameCloneRouteHandler,
  postApiBlockImageImageSpecSnapSnapshotNameRollbackRouteHandler,
  getApiBlockMirroringPoolPoolNameRouteHandler,
  putApiBlockMirroringPoolPoolNameRouteHandler,
  postApiBlockMirroringPoolPoolNameBootstrapPeerRouteHandler,
  postApiBlockMirroringPoolPoolNameBootstrapTokenRouteHandler,
  getApiBlockMirroringPoolPoolNamePeerRouteHandler,
  postApiBlockMirroringPoolPoolNamePeerRouteHandler,
  deleteApiBlockMirroringPoolPoolNamePeerPeerUuidRouteHandler,
  getApiBlockMirroringPoolPoolNamePeerPeerUuidRouteHandler,
  putApiBlockMirroringPoolPoolNamePeerPeerUuidRouteHandler,
  getApiBlockMirroringSiteNameRouteHandler,
  putApiBlockMirroringSiteNameRouteHandler,
  getApiBlockMirroringSummaryRouteHandler,
  getApiBlockMirroringPoolNameImageNameSummaryRouteHandler,
  getApiBlockPoolPoolNameGroupRouteHandler,
  postApiBlockPoolPoolNameGroupRouteHandler,
  deleteApiBlockPoolPoolNameGroupGroupNameRouteHandler,
  getApiBlockPoolPoolNameGroupGroupNameRouteHandler,
  putApiBlockPoolPoolNameGroupGroupNameRouteHandler,
  deleteApiBlockPoolPoolNameGroupGroupNameImageRouteHandler,
  postApiBlockPoolPoolNameGroupGroupNameImageRouteHandler,
  getApiBlockPoolPoolNameGroupGroupNameSnapRouteHandler,
  postApiBlockPoolPoolNameGroupGroupNameSnapRouteHandler,
  deleteApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRouteHandler,
  getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRouteHandler,
  putApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRouteHandler,
  postApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRollbackRouteHandler,
  getApiBlockPoolPoolNameNamespaceRouteHandler,
  postApiBlockPoolPoolNameNamespaceRouteHandler,
  deleteApiBlockPoolPoolNameNamespaceNamespaceRouteHandler,
  getApiCephfsRouteHandler,
  postApiCephfsRouteHandler,
  putApiCephfsAuthRouteHandler,
  postApiCephfsMirrorRouteHandler,
  getApiCephfsMirrorDaemonStatusRouteHandler,
  deleteApiCephfsMirrorDirectoryRouteHandler,
  postApiCephfsMirrorDirectoryRouteHandler,
  getApiCephfsMirrorDirectoryFsNameRouteHandler,
  postApiCephfsMirrorDisableRouteHandler,
  postApiCephfsMirrorEnableRouteHandler,
  postApiCephfsMirrorTokenRouteHandler,
  getApiCephfsMirrorFsNameRouteHandler,
  deleteApiCephfsMirrorFsNameCheckpointRouteHandler,
  getApiCephfsMirrorFsNameCheckpointRouteHandler,
  postApiCephfsMirrorFsNameCheckpointRouteHandler,
  postApiCephfsMirrorFsNameCheckpointNowRouteHandler,
  getApiCephfsMirrorFsNameStatusRouteHandler,
  deleteApiCephfsMirrorFsNamePeerUuidRouteHandler,
  deleteApiCephfsRemoveNameRouteHandler,
  putApiCephfsRenameRouteHandler,
  postApiCephfsSnapshotScheduleRouteHandler,
  getApiCephfsSnapshotScheduleFsRouteHandler,
  putApiCephfsSnapshotScheduleFsPathRouteHandler,
  postApiCephfsSnapshotScheduleFsPathActivateRouteHandler,
  postApiCephfsSnapshotScheduleFsPathDeactivateRouteHandler,
  deleteApiCephfsSnapshotScheduleFsPathDeleteSnapshotRouteHandler,
  postApiCephfsSubvolumeRouteHandler,
  postApiCephfsSubvolumeGroupRouteHandler,
  deleteApiCephfsSubvolumeGroupVolNameRouteHandler,
  getApiCephfsSubvolumeGroupVolNameRouteHandler,
  putApiCephfsSubvolumeGroupVolNameRouteHandler,
  getApiCephfsSubvolumeGroupVolNameInfoRouteHandler,
  postApiCephfsSubvolumeSnapshotRouteHandler,
  postApiCephfsSubvolumeSnapshotCloneRouteHandler,
  deleteApiCephfsSubvolumeSnapshotVolNameSubvolNameRouteHandler,
  getApiCephfsSubvolumeSnapshotVolNameSubvolNameRouteHandler,
  getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfoRouteHandler,
  deleteApiCephfsSubvolumeVolNameRouteHandler,
  getApiCephfsSubvolumeVolNameRouteHandler,
  putApiCephfsSubvolumeVolNameRouteHandler,
  getApiCephfsSubvolumeVolNameExistsRouteHandler,
  getApiCephfsSubvolumeVolNameInfoRouteHandler,
  getApiCephfsSubvolumeVolNameSnapshotVisibilityRouteHandler,
  putApiCephfsSubvolumeVolNameSnapshotVisibilityRouteHandler,
  getApiCephfsFsIdRouteHandler,
  deleteApiCephfsFsIdClientClientIdRouteHandler,
  getApiCephfsFsIdClientsRouteHandler,
  getApiCephfsFsIdGetRootDirectoryRouteHandler,
  getApiCephfsFsIdLsDirRouteHandler,
  getApiCephfsFsIdMdsCountersRouteHandler,
  getApiCephfsFsIdQuotaRouteHandler,
  putApiCephfsFsIdQuotaRouteHandler,
  putApiCephfsFsIdRenamePathRouteHandler,
  deleteApiCephfsFsIdSnapshotRouteHandler,
  postApiCephfsFsIdSnapshotRouteHandler,
  getApiCephfsFsIdStatfsRouteHandler,
  deleteApiCephfsFsIdTreeRouteHandler,
  postApiCephfsFsIdTreeRouteHandler,
  deleteApiCephfsFsIdUnlinkRouteHandler,
  postApiCephfsFsIdWriteToFileRouteHandler,
  getApiClusterRouteHandler,
  putApiClusterRouteHandler,
  getApiClusterUpgradeRouteHandler,
  putApiClusterUpgradePauseRouteHandler,
  putApiClusterUpgradeResumeRouteHandler,
  postApiClusterUpgradeStartRouteHandler,
  getApiClusterUpgradeStatusRouteHandler,
  putApiClusterUpgradeStopRouteHandler,
  getApiClusterUserRouteHandler,
  postApiClusterUserRouteHandler,
  putApiClusterUserRouteHandler,
  postApiClusterUserExportRouteHandler,
  deleteApiClusterUserUserEntitiesRouteHandler,
  getApiClusterConfRouteHandler,
  postApiClusterConfRouteHandler,
  putApiClusterConfRouteHandler,
  getApiClusterConfFilterRouteHandler,
  deleteApiClusterConfNameRouteHandler,
  getApiClusterConfNameRouteHandler,
  getApiCrushRuleRouteHandler,
  postApiCrushRuleRouteHandler,
  deleteApiCrushRuleNameRouteHandler,
  getApiCrushRuleNameRouteHandler,
  getApiDaemonRouteHandler,
  putApiDaemonDaemonNameRouteHandler,
  getApiErasureCodeProfileRouteHandler,
  postApiErasureCodeProfileRouteHandler,
  deleteApiErasureCodeProfileNameRouteHandler,
  getApiErasureCodeProfileNameRouteHandler,
  getApiFeatureTogglesRouteHandler,
  getApiFeedbackRouteHandler,
  postApiFeedbackRouteHandler,
  deleteApiFeedbackApiKeyRouteHandler,
  getApiFeedbackApiKeyRouteHandler,
  postApiFeedbackApiKeyRouteHandler,
  postApiGrafanaDashboardsRouteHandler,
  getApiGrafanaUrlRouteHandler,
  getApiGrafanaValidationParamsRouteHandler,
  getApiHardwareCompressionRouteHandler,
  getApiHardwareHostsRouteHandler,
  getApiHardwareHostsHostnameRouteHandler,
  getApiHardwareSummaryRouteHandler,
  getApiHealthFullRouteHandler,
  getApiHealthGetClusterCapacityRouteHandler,
  getApiHealthGetClusterFsidRouteHandler,
  getApiHealthGetTelemetryStatusRouteHandler,
  getApiHealthMinimalRouteHandler,
  getApiHealthSnapshotRouteHandler,
  getApiHostRouteHandler,
  postApiHostRouteHandler,
  deleteApiHostHostnameRouteHandler,
  getApiHostHostnameRouteHandler,
  putApiHostHostnameRouteHandler,
  getApiHostHostnameDaemonsRouteHandler,
  getApiHostHostnameDevicesRouteHandler,
  postApiHostHostnameIdentifyDeviceRouteHandler,
  getApiHostHostnameInventoryRouteHandler,
  getApiHostHostnameSmartRouteHandler,
  getApiIscsiDiscoveryauthRouteHandler,
  putApiIscsiDiscoveryauthRouteHandler,
  getApiIscsiTargetRouteHandler,
  postApiIscsiTargetRouteHandler,
  deleteApiIscsiTargetTargetIqnRouteHandler,
  getApiIscsiTargetTargetIqnRouteHandler,
  putApiIscsiTargetTargetIqnRouteHandler,
  getApiLogsAllRouteHandler,
  getApiLokiLabelNameValuesRouteHandler,
  getApiLokiLabelsRouteHandler,
  getApiLokiQueryRouteHandler,
  getApiLokiQueryRangeRouteHandler,
  getApiMgrModuleRouteHandler,
  getApiMgrModuleModuleNameRouteHandler,
  putApiMgrModuleModuleNameRouteHandler,
  postApiMgrModuleModuleNameDisableRouteHandler,
  postApiMgrModuleModuleNameEnableRouteHandler,
  getApiMgrModuleModuleNameOptionsRouteHandler,
  getApiMonitorRouteHandler,
  postApiMotdRouteHandler,
  deleteApiMotdClearRouteHandler,
  postApiMultiClusterAuthRouteHandler,
  getApiMultiClusterCheckTokenStatusRouteHandler,
  deleteApiMultiClusterDeleteClusterClusterNameClusterUserRouteHandler,
  putApiMultiClusterEditClusterRouteHandler,
  getApiMultiClusterGetConfigRouteHandler,
  getApiMultiClusterGetPrometheusApiUrlRouteHandler,
  putApiMultiClusterReconnectClusterRouteHandler,
  getApiMultiClusterSecurityConfigRouteHandler,
  putApiMultiClusterSetConfigRouteHandler,
  getApiNfsGaneshaClusterRouteHandler,
  postApiNfsGaneshaClusterRouteHandler,
  deleteApiNfsGaneshaClusterClusterIdRouteHandler,
  getApiNfsGaneshaClusterClusterIdRouteHandler,
  getApiNfsGaneshaExportRouteHandler,
  postApiNfsGaneshaExportRouteHandler,
  deleteApiNfsGaneshaExportClusterIdExportIdRouteHandler,
  getApiNfsGaneshaExportClusterIdExportIdRouteHandler,
  putApiNfsGaneshaExportClusterIdExportIdRouteHandler,
  getApiNvmeofGatewayRouteHandler,
  getApiNvmeofGatewayGroupRouteHandler,
  putApiNvmeofGatewayIoStatsRouteHandler,
  getApiNvmeofGatewayListenerInfoNqnRouteHandler,
  getApiNvmeofGatewayLogLevelRouteHandler,
  putApiNvmeofGatewayLogLevelRouteHandler,
  putApiNvmeofGatewayRefreshNetworkRouteHandler,
  getApiNvmeofGatewayStatsRouteHandler,
  getApiNvmeofGatewayThreadStatsRouteHandler,
  getApiNvmeofGatewayVersionRouteHandler,
  getApiNvmeofSpdkLogLevelRouteHandler,
  putApiNvmeofSpdkLogLevelRouteHandler,
  putApiNvmeofSpdkLogLevelDisableRouteHandler,
  getApiNvmeofSubsystemRouteHandler,
  postApiNvmeofSubsystemRouteHandler,
  deleteApiNvmeofSubsystemNqnRouteHandler,
  getApiNvmeofSubsystemNqnRouteHandler,
  putApiNvmeofSubsystemNqnChangeKeyRouteHandler,
  getApiNvmeofSubsystemNqnConnectionRouteHandler,
  getApiNvmeofSubsystemNqnHostRouteHandler,
  postApiNvmeofSubsystemNqnHostRouteHandler,
  deleteApiNvmeofSubsystemNqnHostHostNqnRouteHandler,
  putApiNvmeofSubsystemNqnHostHostNqnChangeControllerKeyRouteHandler,
  putApiNvmeofSubsystemNqnHostHostNqnChangeKeyRouteHandler,
  putApiNvmeofSubsystemNqnHostHostNqnDelControllerKeyRouteHandler,
  putApiNvmeofSubsystemNqnHostHostNqnDelKeyRouteHandler,
  getApiNvmeofSubsystemNqnListenerRouteHandler,
  postApiNvmeofSubsystemNqnListenerRouteHandler,
  deleteApiNvmeofSubsystemNqnListenerHostNameTraddrTrsvcidRouteHandler,
  getApiNvmeofSubsystemNqnNamespaceRouteHandler,
  postApiNvmeofSubsystemNqnNamespaceRouteHandler,
  getApiNvmeofSubsystemNqnNamespaceListHostsRouteHandler,
  getApiNvmeofSubsystemNqnNamespaceListLocationsRouteHandler,
  deleteApiNvmeofSubsystemNqnNamespaceNsidRouteHandler,
  getApiNvmeofSubsystemNqnNamespaceNsidRouteHandler,
  patchApiNvmeofSubsystemNqnNamespaceNsidRouteHandler,
  putApiNvmeofSubsystemNqnNamespaceNsidAddHostRouteHandler,
  putApiNvmeofSubsystemNqnNamespaceNsidChangeLoadBalancingGroupRouteHandler,
  putApiNvmeofSubsystemNqnNamespaceNsidChangeLocationRouteHandler,
  putApiNvmeofSubsystemNqnNamespaceNsidChangeVisibilityRouteHandler,
  putApiNvmeofSubsystemNqnNamespaceNsidDelHostRouteHandler,
  getApiNvmeofSubsystemNqnNamespaceNsidIoStatsRouteHandler,
  putApiNvmeofSubsystemNqnNamespaceNsidRefreshSizeRouteHandler,
  putApiNvmeofSubsystemNqnNamespaceNsidResizeRouteHandler,
  putApiNvmeofSubsystemNqnNamespaceNsidSetAutoResizeRouteHandler,
  putApiNvmeofSubsystemNqnNamespaceNsidSetQosRouteHandler,
  putApiNvmeofSubsystemNqnNamespaceNsidSetRbdTrashImageRouteHandler,
  putApiNvmeofSubsystemNqnNamespaceNsidUnpinRouteHandler,
  putApiNvmeofSubsystemNqnUseGroupConfigNetworkMasksRouteHandler,
  getApiOsdRouteHandler,
  postApiOsdRouteHandler,
  getApiOsdFlagsRouteHandler,
  putApiOsdFlagsRouteHandler,
  getApiOsdFlagsIndividualRouteHandler,
  putApiOsdFlagsIndividualRouteHandler,
  getApiOsdSafeToDeleteRouteHandler,
  getApiOsdSafeToDestroyRouteHandler,
  getApiOsdSettingsRouteHandler,
  deleteApiOsdSvcIdRouteHandler,
  getApiOsdSvcIdRouteHandler,
  putApiOsdSvcIdRouteHandler,
  postApiOsdSvcIdDestroyRouteHandler,
  getApiOsdSvcIdDevicesRouteHandler,
  getApiOsdSvcIdHistogramRouteHandler,
  putApiOsdSvcIdMarkRouteHandler,
  postApiOsdSvcIdPurgeRouteHandler,
  postApiOsdSvcIdReweightRouteHandler,
  postApiOsdSvcIdScrubRouteHandler,
  getApiOsdSvcIdSmartRouteHandler,
  getApiPerfCountersRouteHandler,
  getApiPerfCountersMdsServiceIdRouteHandler,
  getApiPerfCountersMgrServiceIdRouteHandler,
  getApiPerfCountersMonServiceIdRouteHandler,
  getApiPerfCountersOsdServiceIdRouteHandler,
  getApiPerfCountersRbdMirrorServiceIdRouteHandler,
  getApiPerfCountersRgwServiceIdRouteHandler,
  getApiPerfCountersTcmuRunnerServiceIdRouteHandler,
  getApiPoolRouteHandler,
  postApiPoolRouteHandler,
  deleteApiPoolPoolNameRouteHandler,
  getApiPoolPoolNameRouteHandler,
  putApiPoolPoolNameRouteHandler,
  getApiPoolPoolNameConfigurationRouteHandler,
  postApiPoolPoolNameMigrateRouteHandler,
  getApiPrometheusRouteHandler,
  getApiPrometheusAlertgroupRouteHandler,
  getApiPrometheusDataRouteHandler,
  getApiPrometheusNotificationsRouteHandler,
  getApiPrometheusPrometheusQueryDataRouteHandler,
  putApiPrometheusRemoveRemoteWriteRouteHandler,
  getApiPrometheusRulesRouteHandler,
  putApiPrometheusSetRemoteWriteRouteHandler,
  postApiPrometheusSilenceRouteHandler,
  deleteApiPrometheusSilenceSIdRouteHandler,
  getApiPrometheusSilencesRouteHandler,
  getApiRgwAccountsRouteHandler,
  postApiRgwAccountsRouteHandler,
  getApiRgwAccountsExistsRouteHandler,
  deleteApiRgwAccountsAccountIdRouteHandler,
  getApiRgwAccountsAccountIdRouteHandler,
  putApiRgwAccountsAccountIdRouteHandler,
  putApiRgwAccountsAccountIdQuotaRouteHandler,
  putApiRgwAccountsAccountIdQuotaStatusRouteHandler,
  getApiRgwAccountsAccountIdRolesRouteHandler,
  postApiRgwAccountsAccountIdRolesRouteHandler,
  putApiRgwAccountsAccountIdRolesRouteHandler,
  deleteApiRgwAccountsAccountIdRolesRoleNameRouteHandler,
  getApiRgwAccountsAccountIdRolesRoleNameRouteHandler,
  getApiRgwAccountsAccountIdRolesRoleNamePolicyRouteHandler,
  postApiRgwAccountsAccountIdRolesRoleNamePolicyRouteHandler,
  deleteApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameRouteHandler,
  getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameRouteHandler,
  getApiRgwBucketRouteHandler,
  postApiRgwBucketRouteHandler,
  deleteApiRgwBucketDeleteEncryptionRouteHandler,
  getApiRgwBucketGetEncryptionRouteHandler,
  getApiRgwBucketGetEncryptionConfigRouteHandler,
  getApiRgwBucketLifecycleRouteHandler,
  putApiRgwBucketLifecycleRouteHandler,
  deleteApiRgwBucketNotificationRouteHandler,
  getApiRgwBucketNotificationRouteHandler,
  putApiRgwBucketNotificationRouteHandler,
  getApiRgwBucketRatelimitRouteHandler,
  putApiRgwBucketSetEncryptionConfigRouteHandler,
  deleteApiRgwBucketBucketRouteHandler,
  getApiRgwBucketBucketRouteHandler,
  putApiRgwBucketBucketRouteHandler,
  getApiRgwBucketUidRatelimitRouteHandler,
  putApiRgwBucketUidRatelimitRouteHandler,
  getApiRgwDaemonRouteHandler,
  putApiRgwDaemonSetMultisiteConfigRouteHandler,
  getApiRgwDaemonSvcIdRouteHandler,
  putApiRgwMultisiteSyncFlowRouteHandler,
  deleteApiRgwMultisiteSyncFlowFlowIdFlowTypeGroupIdRouteHandler,
  putApiRgwMultisiteSyncPipeRouteHandler,
  deleteApiRgwMultisiteSyncPipeGroupIdPipeIdRouteHandler,
  getApiRgwMultisiteSyncPolicyRouteHandler,
  postApiRgwMultisiteSyncPolicyGroupRouteHandler,
  putApiRgwMultisiteSyncPolicyGroupRouteHandler,
  deleteApiRgwMultisiteSyncPolicyGroupGroupIdRouteHandler,
  getApiRgwMultisiteSyncPolicyGroupGroupIdRouteHandler,
  getApiRgwMultisiteSyncStatusRouteHandler,
  getApiRgwRealmRouteHandler,
  postApiRgwRealmRouteHandler,
  getApiRgwRealmGetAllRealmsInfoRouteHandler,
  getApiRgwRealmGetRealmTokensRouteHandler,
  postApiRgwRealmImportRealmTokenRouteHandler,
  deleteApiRgwRealmRealmNameRouteHandler,
  getApiRgwRealmRealmNameRouteHandler,
  putApiRgwRealmRealmNameRouteHandler,
  getApiRgwSiteRouteHandler,
  getApiRgwTopicRouteHandler,
  postApiRgwTopicRouteHandler,
  deleteApiRgwTopicKeyRouteHandler,
  getApiRgwTopicKeyRouteHandler,
  getApiRgwUserRouteHandler,
  postApiRgwUserRouteHandler,
  getApiRgwUserGetEmailsRouteHandler,
  getApiRgwUserRatelimitRouteHandler,
  deleteApiRgwUserUidRouteHandler,
  getApiRgwUserUidRouteHandler,
  putApiRgwUserUidRouteHandler,
  deleteApiRgwUserUidCapabilityRouteHandler,
  postApiRgwUserUidCapabilityRouteHandler,
  deleteApiRgwUserUidKeyRouteHandler,
  postApiRgwUserUidKeyRouteHandler,
  getApiRgwUserUidQuotaRouteHandler,
  putApiRgwUserUidQuotaRouteHandler,
  getApiRgwUserUidRatelimitRouteHandler,
  putApiRgwUserUidRatelimitRouteHandler,
  postApiRgwUserUidSubuserRouteHandler,
  deleteApiRgwUserUidSubuserSubuserRouteHandler,
  getApiRgwZoneRouteHandler,
  postApiRgwZoneRouteHandler,
  putApiRgwZoneCreateSystemUserRouteHandler,
  getApiRgwZoneGetAllZonesInfoRouteHandler,
  getApiRgwZoneGetPoolNamesRouteHandler,
  getApiRgwZoneGetUserListRouteHandler,
  postApiRgwZoneStorageClassRouteHandler,
  putApiRgwZoneStorageClassRouteHandler,
  deleteApiRgwZoneZoneNameRouteHandler,
  getApiRgwZoneZoneNameRouteHandler,
  putApiRgwZoneZoneNameRouteHandler,
  getApiRgwZonegroupRouteHandler,
  postApiRgwZonegroupRouteHandler,
  getApiRgwZonegroupGetAllZonegroupsInfoRouteHandler,
  getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementIdRouteHandler,
  postApiRgwZonegroupStorageClassRouteHandler,
  putApiRgwZonegroupStorageClassRouteHandler,
  deleteApiRgwZonegroupStorageClassPlacementIdStorageClassRouteHandler,
  deleteApiRgwZonegroupZonegroupNameRouteHandler,
  getApiRgwZonegroupZonegroupNameRouteHandler,
  putApiRgwZonegroupZonegroupNameRouteHandler,
  getApiRoleRouteHandler,
  postApiRoleRouteHandler,
  deleteApiRoleNameRouteHandler,
  getApiRoleNameRouteHandler,
  putApiRoleNameRouteHandler,
  postApiRoleNameCloneRouteHandler,
  getApiServiceRouteHandler,
  postApiServiceRouteHandler,
  getApiServiceCertificateRouteHandler,
  getApiServiceCertificateRootCaRouteHandler,
  getApiServiceCertificateServiceNameRouteHandler,
  getApiServiceKnownTypesRouteHandler,
  deleteApiServiceServiceNameRouteHandler,
  getApiServiceServiceNameRouteHandler,
  putApiServiceServiceNameRouteHandler,
  getApiServiceServiceNameDaemonsRouteHandler,
  getApiSettingsRouteHandler,
  putApiSettingsRouteHandler,
  deleteApiSettingsNameRouteHandler,
  getApiSettingsNameRouteHandler,
  putApiSettingsNameRouteHandler,
  getApiSmbClusterRouteHandler,
  postApiSmbClusterRouteHandler,
  deleteApiSmbClusterClusterIdRouteHandler,
  getApiSmbClusterClusterIdRouteHandler,
  getApiSmbJoinauthRouteHandler,
  postApiSmbJoinauthRouteHandler,
  deleteApiSmbJoinauthAuthIdRouteHandler,
  getApiSmbJoinauthAuthIdRouteHandler,
  getApiSmbShareRouteHandler,
  postApiSmbShareRouteHandler,
  putApiSmbShareQosRouteHandler,
  deleteApiSmbShareClusterIdShareIdRouteHandler,
  getApiSmbShareClusterIdShareIdRouteHandler,
  getApiSmbUsersgroupsRouteHandler,
  postApiSmbUsersgroupsRouteHandler,
  deleteApiSmbUsersgroupsUsersGroupsIdRouteHandler,
  getApiSmbUsersgroupsUsersGroupsIdRouteHandler,
  getApiSummaryRouteHandler,
  getApiTaskRouteHandler,
  putApiTelemetryRouteHandler,
  getApiTelemetryReportRouteHandler,
  getApiUserRouteHandler,
  postApiUserRouteHandler,
  postApiUserValidatePasswordRouteHandler,
  deleteApiUserUsernameRouteHandler,
  getApiUserUsernameRouteHandler,
  putApiUserUsernameRouteHandler,
  postApiUserUsernameChangePasswordRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(postApiAuthRoute, postApiAuthRouteHandler)
  .openapi(postApiAuthCheckRoute, postApiAuthCheckRouteHandler)
  .openapi(postApiAuthLogoutRoute, postApiAuthLogoutRouteHandler)
  .openapi(getApiBlockImageRoute, getApiBlockImageRouteHandler)
  .openapi(postApiBlockImageRoute, postApiBlockImageRouteHandler)
  .openapi(getApiBlockImageCloneFormatVersionRoute, getApiBlockImageCloneFormatVersionRouteHandler)
  .openapi(getApiBlockImageDefaultFeaturesRoute, getApiBlockImageDefaultFeaturesRouteHandler)
  .openapi(getApiBlockImageTrashRoute, getApiBlockImageTrashRouteHandler)
  .openapi(postApiBlockImageTrashPurgeRoute, postApiBlockImageTrashPurgeRouteHandler)
  .openapi(
    deleteApiBlockImageTrashImageIdSpecRoute,
    deleteApiBlockImageTrashImageIdSpecRouteHandler,
  )
  .openapi(
    postApiBlockImageTrashImageIdSpecRestoreRoute,
    postApiBlockImageTrashImageIdSpecRestoreRouteHandler,
  )
  .openapi(deleteApiBlockImageImageSpecRoute, deleteApiBlockImageImageSpecRouteHandler)
  .openapi(getApiBlockImageImageSpecRoute, getApiBlockImageImageSpecRouteHandler)
  .openapi(putApiBlockImageImageSpecRoute, putApiBlockImageImageSpecRouteHandler)
  .openapi(postApiBlockImageImageSpecCopyRoute, postApiBlockImageImageSpecCopyRouteHandler)
  .openapi(postApiBlockImageImageSpecFlattenRoute, postApiBlockImageImageSpecFlattenRouteHandler)
  .openapi(
    postApiBlockImageImageSpecMoveTrashRoute,
    postApiBlockImageImageSpecMoveTrashRouteHandler,
  )
  .openapi(postApiBlockImageImageSpecSnapRoute, postApiBlockImageImageSpecSnapRouteHandler)
  .openapi(
    deleteApiBlockImageImageSpecSnapSnapshotNameRoute,
    deleteApiBlockImageImageSpecSnapSnapshotNameRouteHandler,
  )
  .openapi(
    putApiBlockImageImageSpecSnapSnapshotNameRoute,
    putApiBlockImageImageSpecSnapSnapshotNameRouteHandler,
  )
  .openapi(
    postApiBlockImageImageSpecSnapSnapshotNameCloneRoute,
    postApiBlockImageImageSpecSnapSnapshotNameCloneRouteHandler,
  )
  .openapi(
    postApiBlockImageImageSpecSnapSnapshotNameRollbackRoute,
    postApiBlockImageImageSpecSnapSnapshotNameRollbackRouteHandler,
  )
  .openapi(getApiBlockMirroringPoolPoolNameRoute, getApiBlockMirroringPoolPoolNameRouteHandler)
  .openapi(putApiBlockMirroringPoolPoolNameRoute, putApiBlockMirroringPoolPoolNameRouteHandler)
  .openapi(
    postApiBlockMirroringPoolPoolNameBootstrapPeerRoute,
    postApiBlockMirroringPoolPoolNameBootstrapPeerRouteHandler,
  )
  .openapi(
    postApiBlockMirroringPoolPoolNameBootstrapTokenRoute,
    postApiBlockMirroringPoolPoolNameBootstrapTokenRouteHandler,
  )
  .openapi(
    getApiBlockMirroringPoolPoolNamePeerRoute,
    getApiBlockMirroringPoolPoolNamePeerRouteHandler,
  )
  .openapi(
    postApiBlockMirroringPoolPoolNamePeerRoute,
    postApiBlockMirroringPoolPoolNamePeerRouteHandler,
  )
  .openapi(
    deleteApiBlockMirroringPoolPoolNamePeerPeerUuidRoute,
    deleteApiBlockMirroringPoolPoolNamePeerPeerUuidRouteHandler,
  )
  .openapi(
    getApiBlockMirroringPoolPoolNamePeerPeerUuidRoute,
    getApiBlockMirroringPoolPoolNamePeerPeerUuidRouteHandler,
  )
  .openapi(
    putApiBlockMirroringPoolPoolNamePeerPeerUuidRoute,
    putApiBlockMirroringPoolPoolNamePeerPeerUuidRouteHandler,
  )
  .openapi(getApiBlockMirroringSiteNameRoute, getApiBlockMirroringSiteNameRouteHandler)
  .openapi(putApiBlockMirroringSiteNameRoute, putApiBlockMirroringSiteNameRouteHandler)
  .openapi(getApiBlockMirroringSummaryRoute, getApiBlockMirroringSummaryRouteHandler)
  .openapi(
    getApiBlockMirroringPoolNameImageNameSummaryRoute,
    getApiBlockMirroringPoolNameImageNameSummaryRouteHandler,
  )
  .openapi(getApiBlockPoolPoolNameGroupRoute, getApiBlockPoolPoolNameGroupRouteHandler)
  .openapi(postApiBlockPoolPoolNameGroupRoute, postApiBlockPoolPoolNameGroupRouteHandler)
  .openapi(
    deleteApiBlockPoolPoolNameGroupGroupNameRoute,
    deleteApiBlockPoolPoolNameGroupGroupNameRouteHandler,
  )
  .openapi(
    getApiBlockPoolPoolNameGroupGroupNameRoute,
    getApiBlockPoolPoolNameGroupGroupNameRouteHandler,
  )
  .openapi(
    putApiBlockPoolPoolNameGroupGroupNameRoute,
    putApiBlockPoolPoolNameGroupGroupNameRouteHandler,
  )
  .openapi(
    deleteApiBlockPoolPoolNameGroupGroupNameImageRoute,
    deleteApiBlockPoolPoolNameGroupGroupNameImageRouteHandler,
  )
  .openapi(
    postApiBlockPoolPoolNameGroupGroupNameImageRoute,
    postApiBlockPoolPoolNameGroupGroupNameImageRouteHandler,
  )
  .openapi(
    getApiBlockPoolPoolNameGroupGroupNameSnapRoute,
    getApiBlockPoolPoolNameGroupGroupNameSnapRouteHandler,
  )
  .openapi(
    postApiBlockPoolPoolNameGroupGroupNameSnapRoute,
    postApiBlockPoolPoolNameGroupGroupNameSnapRouteHandler,
  )
  .openapi(
    deleteApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRoute,
    deleteApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRouteHandler,
  )
  .openapi(
    getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRoute,
    getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRouteHandler,
  )
  .openapi(
    putApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRoute,
    putApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRouteHandler,
  )
  .openapi(
    postApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRollbackRoute,
    postApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRollbackRouteHandler,
  )
  .openapi(getApiBlockPoolPoolNameNamespaceRoute, getApiBlockPoolPoolNameNamespaceRouteHandler)
  .openapi(postApiBlockPoolPoolNameNamespaceRoute, postApiBlockPoolPoolNameNamespaceRouteHandler)
  .openapi(
    deleteApiBlockPoolPoolNameNamespaceNamespaceRoute,
    deleteApiBlockPoolPoolNameNamespaceNamespaceRouteHandler,
  )
  .openapi(getApiCephfsRoute, getApiCephfsRouteHandler)
  .openapi(postApiCephfsRoute, postApiCephfsRouteHandler)
  .openapi(putApiCephfsAuthRoute, putApiCephfsAuthRouteHandler)
  .openapi(postApiCephfsMirrorRoute, postApiCephfsMirrorRouteHandler)
  .openapi(getApiCephfsMirrorDaemonStatusRoute, getApiCephfsMirrorDaemonStatusRouteHandler)
  .openapi(deleteApiCephfsMirrorDirectoryRoute, deleteApiCephfsMirrorDirectoryRouteHandler)
  .openapi(postApiCephfsMirrorDirectoryRoute, postApiCephfsMirrorDirectoryRouteHandler)
  .openapi(getApiCephfsMirrorDirectoryFsNameRoute, getApiCephfsMirrorDirectoryFsNameRouteHandler)
  .openapi(postApiCephfsMirrorDisableRoute, postApiCephfsMirrorDisableRouteHandler)
  .openapi(postApiCephfsMirrorEnableRoute, postApiCephfsMirrorEnableRouteHandler)
  .openapi(postApiCephfsMirrorTokenRoute, postApiCephfsMirrorTokenRouteHandler)
  .openapi(getApiCephfsMirrorFsNameRoute, getApiCephfsMirrorFsNameRouteHandler)
  .openapi(
    deleteApiCephfsMirrorFsNameCheckpointRoute,
    deleteApiCephfsMirrorFsNameCheckpointRouteHandler,
  )
  .openapi(getApiCephfsMirrorFsNameCheckpointRoute, getApiCephfsMirrorFsNameCheckpointRouteHandler)
  .openapi(
    postApiCephfsMirrorFsNameCheckpointRoute,
    postApiCephfsMirrorFsNameCheckpointRouteHandler,
  )
  .openapi(
    postApiCephfsMirrorFsNameCheckpointNowRoute,
    postApiCephfsMirrorFsNameCheckpointNowRouteHandler,
  )
  .openapi(getApiCephfsMirrorFsNameStatusRoute, getApiCephfsMirrorFsNameStatusRouteHandler)
  .openapi(
    deleteApiCephfsMirrorFsNamePeerUuidRoute,
    deleteApiCephfsMirrorFsNamePeerUuidRouteHandler,
  )
  .openapi(deleteApiCephfsRemoveNameRoute, deleteApiCephfsRemoveNameRouteHandler)
  .openapi(putApiCephfsRenameRoute, putApiCephfsRenameRouteHandler)
  .openapi(postApiCephfsSnapshotScheduleRoute, postApiCephfsSnapshotScheduleRouteHandler)
  .openapi(getApiCephfsSnapshotScheduleFsRoute, getApiCephfsSnapshotScheduleFsRouteHandler)
  .openapi(putApiCephfsSnapshotScheduleFsPathRoute, putApiCephfsSnapshotScheduleFsPathRouteHandler)
  .openapi(
    postApiCephfsSnapshotScheduleFsPathActivateRoute,
    postApiCephfsSnapshotScheduleFsPathActivateRouteHandler,
  )
  .openapi(
    postApiCephfsSnapshotScheduleFsPathDeactivateRoute,
    postApiCephfsSnapshotScheduleFsPathDeactivateRouteHandler,
  )
  .openapi(
    deleteApiCephfsSnapshotScheduleFsPathDeleteSnapshotRoute,
    deleteApiCephfsSnapshotScheduleFsPathDeleteSnapshotRouteHandler,
  )
  .openapi(postApiCephfsSubvolumeRoute, postApiCephfsSubvolumeRouteHandler)
  .openapi(postApiCephfsSubvolumeGroupRoute, postApiCephfsSubvolumeGroupRouteHandler)
  .openapi(
    deleteApiCephfsSubvolumeGroupVolNameRoute,
    deleteApiCephfsSubvolumeGroupVolNameRouteHandler,
  )
  .openapi(getApiCephfsSubvolumeGroupVolNameRoute, getApiCephfsSubvolumeGroupVolNameRouteHandler)
  .openapi(putApiCephfsSubvolumeGroupVolNameRoute, putApiCephfsSubvolumeGroupVolNameRouteHandler)
  .openapi(
    getApiCephfsSubvolumeGroupVolNameInfoRoute,
    getApiCephfsSubvolumeGroupVolNameInfoRouteHandler,
  )
  .openapi(postApiCephfsSubvolumeSnapshotRoute, postApiCephfsSubvolumeSnapshotRouteHandler)
  .openapi(
    postApiCephfsSubvolumeSnapshotCloneRoute,
    postApiCephfsSubvolumeSnapshotCloneRouteHandler,
  )
  .openapi(
    deleteApiCephfsSubvolumeSnapshotVolNameSubvolNameRoute,
    deleteApiCephfsSubvolumeSnapshotVolNameSubvolNameRouteHandler,
  )
  .openapi(
    getApiCephfsSubvolumeSnapshotVolNameSubvolNameRoute,
    getApiCephfsSubvolumeSnapshotVolNameSubvolNameRouteHandler,
  )
  .openapi(
    getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfoRoute,
    getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfoRouteHandler,
  )
  .openapi(deleteApiCephfsSubvolumeVolNameRoute, deleteApiCephfsSubvolumeVolNameRouteHandler)
  .openapi(getApiCephfsSubvolumeVolNameRoute, getApiCephfsSubvolumeVolNameRouteHandler)
  .openapi(putApiCephfsSubvolumeVolNameRoute, putApiCephfsSubvolumeVolNameRouteHandler)
  .openapi(getApiCephfsSubvolumeVolNameExistsRoute, getApiCephfsSubvolumeVolNameExistsRouteHandler)
  .openapi(getApiCephfsSubvolumeVolNameInfoRoute, getApiCephfsSubvolumeVolNameInfoRouteHandler)
  .openapi(
    getApiCephfsSubvolumeVolNameSnapshotVisibilityRoute,
    getApiCephfsSubvolumeVolNameSnapshotVisibilityRouteHandler,
  )
  .openapi(
    putApiCephfsSubvolumeVolNameSnapshotVisibilityRoute,
    putApiCephfsSubvolumeVolNameSnapshotVisibilityRouteHandler,
  )
  .openapi(getApiCephfsFsIdRoute, getApiCephfsFsIdRouteHandler)
  .openapi(deleteApiCephfsFsIdClientClientIdRoute, deleteApiCephfsFsIdClientClientIdRouteHandler)
  .openapi(getApiCephfsFsIdClientsRoute, getApiCephfsFsIdClientsRouteHandler)
  .openapi(getApiCephfsFsIdGetRootDirectoryRoute, getApiCephfsFsIdGetRootDirectoryRouteHandler)
  .openapi(getApiCephfsFsIdLsDirRoute, getApiCephfsFsIdLsDirRouteHandler)
  .openapi(getApiCephfsFsIdMdsCountersRoute, getApiCephfsFsIdMdsCountersRouteHandler)
  .openapi(getApiCephfsFsIdQuotaRoute, getApiCephfsFsIdQuotaRouteHandler)
  .openapi(putApiCephfsFsIdQuotaRoute, putApiCephfsFsIdQuotaRouteHandler)
  .openapi(putApiCephfsFsIdRenamePathRoute, putApiCephfsFsIdRenamePathRouteHandler)
  .openapi(deleteApiCephfsFsIdSnapshotRoute, deleteApiCephfsFsIdSnapshotRouteHandler)
  .openapi(postApiCephfsFsIdSnapshotRoute, postApiCephfsFsIdSnapshotRouteHandler)
  .openapi(getApiCephfsFsIdStatfsRoute, getApiCephfsFsIdStatfsRouteHandler)
  .openapi(deleteApiCephfsFsIdTreeRoute, deleteApiCephfsFsIdTreeRouteHandler)
  .openapi(postApiCephfsFsIdTreeRoute, postApiCephfsFsIdTreeRouteHandler)
  .openapi(deleteApiCephfsFsIdUnlinkRoute, deleteApiCephfsFsIdUnlinkRouteHandler)
  .openapi(postApiCephfsFsIdWriteToFileRoute, postApiCephfsFsIdWriteToFileRouteHandler)
  .openapi(getApiClusterRoute, getApiClusterRouteHandler)
  .openapi(putApiClusterRoute, putApiClusterRouteHandler)
  .openapi(getApiClusterUpgradeRoute, getApiClusterUpgradeRouteHandler)
  .openapi(putApiClusterUpgradePauseRoute, putApiClusterUpgradePauseRouteHandler)
  .openapi(putApiClusterUpgradeResumeRoute, putApiClusterUpgradeResumeRouteHandler)
  .openapi(postApiClusterUpgradeStartRoute, postApiClusterUpgradeStartRouteHandler)
  .openapi(getApiClusterUpgradeStatusRoute, getApiClusterUpgradeStatusRouteHandler)
  .openapi(putApiClusterUpgradeStopRoute, putApiClusterUpgradeStopRouteHandler)
  .openapi(getApiClusterUserRoute, getApiClusterUserRouteHandler)
  .openapi(postApiClusterUserRoute, postApiClusterUserRouteHandler)
  .openapi(putApiClusterUserRoute, putApiClusterUserRouteHandler)
  .openapi(postApiClusterUserExportRoute, postApiClusterUserExportRouteHandler)
  .openapi(deleteApiClusterUserUserEntitiesRoute, deleteApiClusterUserUserEntitiesRouteHandler)
  .openapi(getApiClusterConfRoute, getApiClusterConfRouteHandler)
  .openapi(postApiClusterConfRoute, postApiClusterConfRouteHandler)
  .openapi(putApiClusterConfRoute, putApiClusterConfRouteHandler)
  .openapi(getApiClusterConfFilterRoute, getApiClusterConfFilterRouteHandler)
  .openapi(deleteApiClusterConfNameRoute, deleteApiClusterConfNameRouteHandler)
  .openapi(getApiClusterConfNameRoute, getApiClusterConfNameRouteHandler)
  .openapi(getApiCrushRuleRoute, getApiCrushRuleRouteHandler)
  .openapi(postApiCrushRuleRoute, postApiCrushRuleRouteHandler)
  .openapi(deleteApiCrushRuleNameRoute, deleteApiCrushRuleNameRouteHandler)
  .openapi(getApiCrushRuleNameRoute, getApiCrushRuleNameRouteHandler)
  .openapi(getApiDaemonRoute, getApiDaemonRouteHandler)
  .openapi(putApiDaemonDaemonNameRoute, putApiDaemonDaemonNameRouteHandler)
  .openapi(getApiErasureCodeProfileRoute, getApiErasureCodeProfileRouteHandler)
  .openapi(postApiErasureCodeProfileRoute, postApiErasureCodeProfileRouteHandler)
  .openapi(deleteApiErasureCodeProfileNameRoute, deleteApiErasureCodeProfileNameRouteHandler)
  .openapi(getApiErasureCodeProfileNameRoute, getApiErasureCodeProfileNameRouteHandler)
  .openapi(getApiFeatureTogglesRoute, getApiFeatureTogglesRouteHandler)
  .openapi(getApiFeedbackRoute, getApiFeedbackRouteHandler)
  .openapi(postApiFeedbackRoute, postApiFeedbackRouteHandler)
  .openapi(deleteApiFeedbackApiKeyRoute, deleteApiFeedbackApiKeyRouteHandler)
  .openapi(getApiFeedbackApiKeyRoute, getApiFeedbackApiKeyRouteHandler)
  .openapi(postApiFeedbackApiKeyRoute, postApiFeedbackApiKeyRouteHandler)
  .openapi(postApiGrafanaDashboardsRoute, postApiGrafanaDashboardsRouteHandler)
  .openapi(getApiGrafanaUrlRoute, getApiGrafanaUrlRouteHandler)
  .openapi(getApiGrafanaValidationParamsRoute, getApiGrafanaValidationParamsRouteHandler)
  .openapi(getApiHardwareCompressionRoute, getApiHardwareCompressionRouteHandler)
  .openapi(getApiHardwareHostsRoute, getApiHardwareHostsRouteHandler)
  .openapi(getApiHardwareHostsHostnameRoute, getApiHardwareHostsHostnameRouteHandler)
  .openapi(getApiHardwareSummaryRoute, getApiHardwareSummaryRouteHandler)
  .openapi(getApiHealthFullRoute, getApiHealthFullRouteHandler)
  .openapi(getApiHealthGetClusterCapacityRoute, getApiHealthGetClusterCapacityRouteHandler)
  .openapi(getApiHealthGetClusterFsidRoute, getApiHealthGetClusterFsidRouteHandler)
  .openapi(getApiHealthGetTelemetryStatusRoute, getApiHealthGetTelemetryStatusRouteHandler)
  .openapi(getApiHealthMinimalRoute, getApiHealthMinimalRouteHandler)
  .openapi(getApiHealthSnapshotRoute, getApiHealthSnapshotRouteHandler)
  .openapi(getApiHostRoute, getApiHostRouteHandler)
  .openapi(postApiHostRoute, postApiHostRouteHandler)
  .openapi(deleteApiHostHostnameRoute, deleteApiHostHostnameRouteHandler)
  .openapi(getApiHostHostnameRoute, getApiHostHostnameRouteHandler)
  .openapi(putApiHostHostnameRoute, putApiHostHostnameRouteHandler)
  .openapi(getApiHostHostnameDaemonsRoute, getApiHostHostnameDaemonsRouteHandler)
  .openapi(getApiHostHostnameDevicesRoute, getApiHostHostnameDevicesRouteHandler)
  .openapi(postApiHostHostnameIdentifyDeviceRoute, postApiHostHostnameIdentifyDeviceRouteHandler)
  .openapi(getApiHostHostnameInventoryRoute, getApiHostHostnameInventoryRouteHandler)
  .openapi(getApiHostHostnameSmartRoute, getApiHostHostnameSmartRouteHandler)
  .openapi(getApiIscsiDiscoveryauthRoute, getApiIscsiDiscoveryauthRouteHandler)
  .openapi(putApiIscsiDiscoveryauthRoute, putApiIscsiDiscoveryauthRouteHandler)
  .openapi(getApiIscsiTargetRoute, getApiIscsiTargetRouteHandler)
  .openapi(postApiIscsiTargetRoute, postApiIscsiTargetRouteHandler)
  .openapi(deleteApiIscsiTargetTargetIqnRoute, deleteApiIscsiTargetTargetIqnRouteHandler)
  .openapi(getApiIscsiTargetTargetIqnRoute, getApiIscsiTargetTargetIqnRouteHandler)
  .openapi(putApiIscsiTargetTargetIqnRoute, putApiIscsiTargetTargetIqnRouteHandler)
  .openapi(getApiLogsAllRoute, getApiLogsAllRouteHandler)
  .openapi(getApiLokiLabelNameValuesRoute, getApiLokiLabelNameValuesRouteHandler)
  .openapi(getApiLokiLabelsRoute, getApiLokiLabelsRouteHandler)
  .openapi(getApiLokiQueryRoute, getApiLokiQueryRouteHandler)
  .openapi(getApiLokiQueryRangeRoute, getApiLokiQueryRangeRouteHandler)
  .openapi(getApiMgrModuleRoute, getApiMgrModuleRouteHandler)
  .openapi(getApiMgrModuleModuleNameRoute, getApiMgrModuleModuleNameRouteHandler)
  .openapi(putApiMgrModuleModuleNameRoute, putApiMgrModuleModuleNameRouteHandler)
  .openapi(postApiMgrModuleModuleNameDisableRoute, postApiMgrModuleModuleNameDisableRouteHandler)
  .openapi(postApiMgrModuleModuleNameEnableRoute, postApiMgrModuleModuleNameEnableRouteHandler)
  .openapi(getApiMgrModuleModuleNameOptionsRoute, getApiMgrModuleModuleNameOptionsRouteHandler)
  .openapi(getApiMonitorRoute, getApiMonitorRouteHandler)
  .openapi(postApiMotdRoute, postApiMotdRouteHandler)
  .openapi(deleteApiMotdClearRoute, deleteApiMotdClearRouteHandler)
  .openapi(postApiMultiClusterAuthRoute, postApiMultiClusterAuthRouteHandler)
  .openapi(getApiMultiClusterCheckTokenStatusRoute, getApiMultiClusterCheckTokenStatusRouteHandler)
  .openapi(
    deleteApiMultiClusterDeleteClusterClusterNameClusterUserRoute,
    deleteApiMultiClusterDeleteClusterClusterNameClusterUserRouteHandler,
  )
  .openapi(putApiMultiClusterEditClusterRoute, putApiMultiClusterEditClusterRouteHandler)
  .openapi(getApiMultiClusterGetConfigRoute, getApiMultiClusterGetConfigRouteHandler)
  .openapi(
    getApiMultiClusterGetPrometheusApiUrlRoute,
    getApiMultiClusterGetPrometheusApiUrlRouteHandler,
  )
  .openapi(putApiMultiClusterReconnectClusterRoute, putApiMultiClusterReconnectClusterRouteHandler)
  .openapi(getApiMultiClusterSecurityConfigRoute, getApiMultiClusterSecurityConfigRouteHandler)
  .openapi(putApiMultiClusterSetConfigRoute, putApiMultiClusterSetConfigRouteHandler)
  .openapi(getApiNfsGaneshaClusterRoute, getApiNfsGaneshaClusterRouteHandler)
  .openapi(postApiNfsGaneshaClusterRoute, postApiNfsGaneshaClusterRouteHandler)
  .openapi(
    deleteApiNfsGaneshaClusterClusterIdRoute,
    deleteApiNfsGaneshaClusterClusterIdRouteHandler,
  )
  .openapi(getApiNfsGaneshaClusterClusterIdRoute, getApiNfsGaneshaClusterClusterIdRouteHandler)
  .openapi(getApiNfsGaneshaExportRoute, getApiNfsGaneshaExportRouteHandler)
  .openapi(postApiNfsGaneshaExportRoute, postApiNfsGaneshaExportRouteHandler)
  .openapi(
    deleteApiNfsGaneshaExportClusterIdExportIdRoute,
    deleteApiNfsGaneshaExportClusterIdExportIdRouteHandler,
  )
  .openapi(
    getApiNfsGaneshaExportClusterIdExportIdRoute,
    getApiNfsGaneshaExportClusterIdExportIdRouteHandler,
  )
  .openapi(
    putApiNfsGaneshaExportClusterIdExportIdRoute,
    putApiNfsGaneshaExportClusterIdExportIdRouteHandler,
  )
  .openapi(getApiNvmeofGatewayRoute, getApiNvmeofGatewayRouteHandler)
  .openapi(getApiNvmeofGatewayGroupRoute, getApiNvmeofGatewayGroupRouteHandler)
  .openapi(putApiNvmeofGatewayIoStatsRoute, putApiNvmeofGatewayIoStatsRouteHandler)
  .openapi(getApiNvmeofGatewayListenerInfoNqnRoute, getApiNvmeofGatewayListenerInfoNqnRouteHandler)
  .openapi(getApiNvmeofGatewayLogLevelRoute, getApiNvmeofGatewayLogLevelRouteHandler)
  .openapi(putApiNvmeofGatewayLogLevelRoute, putApiNvmeofGatewayLogLevelRouteHandler)
  .openapi(putApiNvmeofGatewayRefreshNetworkRoute, putApiNvmeofGatewayRefreshNetworkRouteHandler)
  .openapi(getApiNvmeofGatewayStatsRoute, getApiNvmeofGatewayStatsRouteHandler)
  .openapi(getApiNvmeofGatewayThreadStatsRoute, getApiNvmeofGatewayThreadStatsRouteHandler)
  .openapi(getApiNvmeofGatewayVersionRoute, getApiNvmeofGatewayVersionRouteHandler)
  .openapi(getApiNvmeofSpdkLogLevelRoute, getApiNvmeofSpdkLogLevelRouteHandler)
  .openapi(putApiNvmeofSpdkLogLevelRoute, putApiNvmeofSpdkLogLevelRouteHandler)
  .openapi(putApiNvmeofSpdkLogLevelDisableRoute, putApiNvmeofSpdkLogLevelDisableRouteHandler)
  .openapi(getApiNvmeofSubsystemRoute, getApiNvmeofSubsystemRouteHandler)
  .openapi(postApiNvmeofSubsystemRoute, postApiNvmeofSubsystemRouteHandler)
  .openapi(deleteApiNvmeofSubsystemNqnRoute, deleteApiNvmeofSubsystemNqnRouteHandler)
  .openapi(getApiNvmeofSubsystemNqnRoute, getApiNvmeofSubsystemNqnRouteHandler)
  .openapi(putApiNvmeofSubsystemNqnChangeKeyRoute, putApiNvmeofSubsystemNqnChangeKeyRouteHandler)
  .openapi(getApiNvmeofSubsystemNqnConnectionRoute, getApiNvmeofSubsystemNqnConnectionRouteHandler)
  .openapi(getApiNvmeofSubsystemNqnHostRoute, getApiNvmeofSubsystemNqnHostRouteHandler)
  .openapi(postApiNvmeofSubsystemNqnHostRoute, postApiNvmeofSubsystemNqnHostRouteHandler)
  .openapi(
    deleteApiNvmeofSubsystemNqnHostHostNqnRoute,
    deleteApiNvmeofSubsystemNqnHostHostNqnRouteHandler,
  )
  .openapi(
    putApiNvmeofSubsystemNqnHostHostNqnChangeControllerKeyRoute,
    putApiNvmeofSubsystemNqnHostHostNqnChangeControllerKeyRouteHandler,
  )
  .openapi(
    putApiNvmeofSubsystemNqnHostHostNqnChangeKeyRoute,
    putApiNvmeofSubsystemNqnHostHostNqnChangeKeyRouteHandler,
  )
  .openapi(
    putApiNvmeofSubsystemNqnHostHostNqnDelControllerKeyRoute,
    putApiNvmeofSubsystemNqnHostHostNqnDelControllerKeyRouteHandler,
  )
  .openapi(
    putApiNvmeofSubsystemNqnHostHostNqnDelKeyRoute,
    putApiNvmeofSubsystemNqnHostHostNqnDelKeyRouteHandler,
  )
  .openapi(getApiNvmeofSubsystemNqnListenerRoute, getApiNvmeofSubsystemNqnListenerRouteHandler)
  .openapi(postApiNvmeofSubsystemNqnListenerRoute, postApiNvmeofSubsystemNqnListenerRouteHandler)
  .openapi(
    deleteApiNvmeofSubsystemNqnListenerHostNameTraddrTrsvcidRoute,
    deleteApiNvmeofSubsystemNqnListenerHostNameTraddrTrsvcidRouteHandler,
  )
  .openapi(getApiNvmeofSubsystemNqnNamespaceRoute, getApiNvmeofSubsystemNqnNamespaceRouteHandler)
  .openapi(postApiNvmeofSubsystemNqnNamespaceRoute, postApiNvmeofSubsystemNqnNamespaceRouteHandler)
  .openapi(
    getApiNvmeofSubsystemNqnNamespaceListHostsRoute,
    getApiNvmeofSubsystemNqnNamespaceListHostsRouteHandler,
  )
  .openapi(
    getApiNvmeofSubsystemNqnNamespaceListLocationsRoute,
    getApiNvmeofSubsystemNqnNamespaceListLocationsRouteHandler,
  )
  .openapi(
    deleteApiNvmeofSubsystemNqnNamespaceNsidRoute,
    deleteApiNvmeofSubsystemNqnNamespaceNsidRouteHandler,
  )
  .openapi(
    getApiNvmeofSubsystemNqnNamespaceNsidRoute,
    getApiNvmeofSubsystemNqnNamespaceNsidRouteHandler,
  )
  .openapi(
    patchApiNvmeofSubsystemNqnNamespaceNsidRoute,
    patchApiNvmeofSubsystemNqnNamespaceNsidRouteHandler,
  )
  .openapi(
    putApiNvmeofSubsystemNqnNamespaceNsidAddHostRoute,
    putApiNvmeofSubsystemNqnNamespaceNsidAddHostRouteHandler,
  )
  .openapi(
    putApiNvmeofSubsystemNqnNamespaceNsidChangeLoadBalancingGroupRoute,
    putApiNvmeofSubsystemNqnNamespaceNsidChangeLoadBalancingGroupRouteHandler,
  )
  .openapi(
    putApiNvmeofSubsystemNqnNamespaceNsidChangeLocationRoute,
    putApiNvmeofSubsystemNqnNamespaceNsidChangeLocationRouteHandler,
  )
  .openapi(
    putApiNvmeofSubsystemNqnNamespaceNsidChangeVisibilityRoute,
    putApiNvmeofSubsystemNqnNamespaceNsidChangeVisibilityRouteHandler,
  )
  .openapi(
    putApiNvmeofSubsystemNqnNamespaceNsidDelHostRoute,
    putApiNvmeofSubsystemNqnNamespaceNsidDelHostRouteHandler,
  )
  .openapi(
    getApiNvmeofSubsystemNqnNamespaceNsidIoStatsRoute,
    getApiNvmeofSubsystemNqnNamespaceNsidIoStatsRouteHandler,
  )
  .openapi(
    putApiNvmeofSubsystemNqnNamespaceNsidRefreshSizeRoute,
    putApiNvmeofSubsystemNqnNamespaceNsidRefreshSizeRouteHandler,
  )
  .openapi(
    putApiNvmeofSubsystemNqnNamespaceNsidResizeRoute,
    putApiNvmeofSubsystemNqnNamespaceNsidResizeRouteHandler,
  )
  .openapi(
    putApiNvmeofSubsystemNqnNamespaceNsidSetAutoResizeRoute,
    putApiNvmeofSubsystemNqnNamespaceNsidSetAutoResizeRouteHandler,
  )
  .openapi(
    putApiNvmeofSubsystemNqnNamespaceNsidSetQosRoute,
    putApiNvmeofSubsystemNqnNamespaceNsidSetQosRouteHandler,
  )
  .openapi(
    putApiNvmeofSubsystemNqnNamespaceNsidSetRbdTrashImageRoute,
    putApiNvmeofSubsystemNqnNamespaceNsidSetRbdTrashImageRouteHandler,
  )
  .openapi(
    putApiNvmeofSubsystemNqnNamespaceNsidUnpinRoute,
    putApiNvmeofSubsystemNqnNamespaceNsidUnpinRouteHandler,
  )
  .openapi(
    putApiNvmeofSubsystemNqnUseGroupConfigNetworkMasksRoute,
    putApiNvmeofSubsystemNqnUseGroupConfigNetworkMasksRouteHandler,
  )
  .openapi(getApiOsdRoute, getApiOsdRouteHandler)
  .openapi(postApiOsdRoute, postApiOsdRouteHandler)
  .openapi(getApiOsdFlagsRoute, getApiOsdFlagsRouteHandler)
  .openapi(putApiOsdFlagsRoute, putApiOsdFlagsRouteHandler)
  .openapi(getApiOsdFlagsIndividualRoute, getApiOsdFlagsIndividualRouteHandler)
  .openapi(putApiOsdFlagsIndividualRoute, putApiOsdFlagsIndividualRouteHandler)
  .openapi(getApiOsdSafeToDeleteRoute, getApiOsdSafeToDeleteRouteHandler)
  .openapi(getApiOsdSafeToDestroyRoute, getApiOsdSafeToDestroyRouteHandler)
  .openapi(getApiOsdSettingsRoute, getApiOsdSettingsRouteHandler)
  .openapi(deleteApiOsdSvcIdRoute, deleteApiOsdSvcIdRouteHandler)
  .openapi(getApiOsdSvcIdRoute, getApiOsdSvcIdRouteHandler)
  .openapi(putApiOsdSvcIdRoute, putApiOsdSvcIdRouteHandler)
  .openapi(postApiOsdSvcIdDestroyRoute, postApiOsdSvcIdDestroyRouteHandler)
  .openapi(getApiOsdSvcIdDevicesRoute, getApiOsdSvcIdDevicesRouteHandler)
  .openapi(getApiOsdSvcIdHistogramRoute, getApiOsdSvcIdHistogramRouteHandler)
  .openapi(putApiOsdSvcIdMarkRoute, putApiOsdSvcIdMarkRouteHandler)
  .openapi(postApiOsdSvcIdPurgeRoute, postApiOsdSvcIdPurgeRouteHandler)
  .openapi(postApiOsdSvcIdReweightRoute, postApiOsdSvcIdReweightRouteHandler)
  .openapi(postApiOsdSvcIdScrubRoute, postApiOsdSvcIdScrubRouteHandler)
  .openapi(getApiOsdSvcIdSmartRoute, getApiOsdSvcIdSmartRouteHandler)
  .openapi(getApiPerfCountersRoute, getApiPerfCountersRouteHandler)
  .openapi(getApiPerfCountersMdsServiceIdRoute, getApiPerfCountersMdsServiceIdRouteHandler)
  .openapi(getApiPerfCountersMgrServiceIdRoute, getApiPerfCountersMgrServiceIdRouteHandler)
  .openapi(getApiPerfCountersMonServiceIdRoute, getApiPerfCountersMonServiceIdRouteHandler)
  .openapi(getApiPerfCountersOsdServiceIdRoute, getApiPerfCountersOsdServiceIdRouteHandler)
  .openapi(
    getApiPerfCountersRbdMirrorServiceIdRoute,
    getApiPerfCountersRbdMirrorServiceIdRouteHandler,
  )
  .openapi(getApiPerfCountersRgwServiceIdRoute, getApiPerfCountersRgwServiceIdRouteHandler)
  .openapi(
    getApiPerfCountersTcmuRunnerServiceIdRoute,
    getApiPerfCountersTcmuRunnerServiceIdRouteHandler,
  )
  .openapi(getApiPoolRoute, getApiPoolRouteHandler)
  .openapi(postApiPoolRoute, postApiPoolRouteHandler)
  .openapi(deleteApiPoolPoolNameRoute, deleteApiPoolPoolNameRouteHandler)
  .openapi(getApiPoolPoolNameRoute, getApiPoolPoolNameRouteHandler)
  .openapi(putApiPoolPoolNameRoute, putApiPoolPoolNameRouteHandler)
  .openapi(getApiPoolPoolNameConfigurationRoute, getApiPoolPoolNameConfigurationRouteHandler)
  .openapi(postApiPoolPoolNameMigrateRoute, postApiPoolPoolNameMigrateRouteHandler)
  .openapi(getApiPrometheusRoute, getApiPrometheusRouteHandler)
  .openapi(getApiPrometheusAlertgroupRoute, getApiPrometheusAlertgroupRouteHandler)
  .openapi(getApiPrometheusDataRoute, getApiPrometheusDataRouteHandler)
  .openapi(getApiPrometheusNotificationsRoute, getApiPrometheusNotificationsRouteHandler)
  .openapi(
    getApiPrometheusPrometheusQueryDataRoute,
    getApiPrometheusPrometheusQueryDataRouteHandler,
  )
  .openapi(putApiPrometheusRemoveRemoteWriteRoute, putApiPrometheusRemoveRemoteWriteRouteHandler)
  .openapi(getApiPrometheusRulesRoute, getApiPrometheusRulesRouteHandler)
  .openapi(putApiPrometheusSetRemoteWriteRoute, putApiPrometheusSetRemoteWriteRouteHandler)
  .openapi(postApiPrometheusSilenceRoute, postApiPrometheusSilenceRouteHandler)
  .openapi(deleteApiPrometheusSilenceSIdRoute, deleteApiPrometheusSilenceSIdRouteHandler)
  .openapi(getApiPrometheusSilencesRoute, getApiPrometheusSilencesRouteHandler)
  .openapi(getApiRgwAccountsRoute, getApiRgwAccountsRouteHandler)
  .openapi(postApiRgwAccountsRoute, postApiRgwAccountsRouteHandler)
  .openapi(getApiRgwAccountsExistsRoute, getApiRgwAccountsExistsRouteHandler)
  .openapi(deleteApiRgwAccountsAccountIdRoute, deleteApiRgwAccountsAccountIdRouteHandler)
  .openapi(getApiRgwAccountsAccountIdRoute, getApiRgwAccountsAccountIdRouteHandler)
  .openapi(putApiRgwAccountsAccountIdRoute, putApiRgwAccountsAccountIdRouteHandler)
  .openapi(putApiRgwAccountsAccountIdQuotaRoute, putApiRgwAccountsAccountIdQuotaRouteHandler)
  .openapi(
    putApiRgwAccountsAccountIdQuotaStatusRoute,
    putApiRgwAccountsAccountIdQuotaStatusRouteHandler,
  )
  .openapi(getApiRgwAccountsAccountIdRolesRoute, getApiRgwAccountsAccountIdRolesRouteHandler)
  .openapi(postApiRgwAccountsAccountIdRolesRoute, postApiRgwAccountsAccountIdRolesRouteHandler)
  .openapi(putApiRgwAccountsAccountIdRolesRoute, putApiRgwAccountsAccountIdRolesRouteHandler)
  .openapi(
    deleteApiRgwAccountsAccountIdRolesRoleNameRoute,
    deleteApiRgwAccountsAccountIdRolesRoleNameRouteHandler,
  )
  .openapi(
    getApiRgwAccountsAccountIdRolesRoleNameRoute,
    getApiRgwAccountsAccountIdRolesRoleNameRouteHandler,
  )
  .openapi(
    getApiRgwAccountsAccountIdRolesRoleNamePolicyRoute,
    getApiRgwAccountsAccountIdRolesRoleNamePolicyRouteHandler,
  )
  .openapi(
    postApiRgwAccountsAccountIdRolesRoleNamePolicyRoute,
    postApiRgwAccountsAccountIdRolesRoleNamePolicyRouteHandler,
  )
  .openapi(
    deleteApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameRoute,
    deleteApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameRouteHandler,
  )
  .openapi(
    getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameRoute,
    getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameRouteHandler,
  )
  .openapi(getApiRgwBucketRoute, getApiRgwBucketRouteHandler)
  .openapi(postApiRgwBucketRoute, postApiRgwBucketRouteHandler)
  .openapi(deleteApiRgwBucketDeleteEncryptionRoute, deleteApiRgwBucketDeleteEncryptionRouteHandler)
  .openapi(getApiRgwBucketGetEncryptionRoute, getApiRgwBucketGetEncryptionRouteHandler)
  .openapi(getApiRgwBucketGetEncryptionConfigRoute, getApiRgwBucketGetEncryptionConfigRouteHandler)
  .openapi(getApiRgwBucketLifecycleRoute, getApiRgwBucketLifecycleRouteHandler)
  .openapi(putApiRgwBucketLifecycleRoute, putApiRgwBucketLifecycleRouteHandler)
  .openapi(deleteApiRgwBucketNotificationRoute, deleteApiRgwBucketNotificationRouteHandler)
  .openapi(getApiRgwBucketNotificationRoute, getApiRgwBucketNotificationRouteHandler)
  .openapi(putApiRgwBucketNotificationRoute, putApiRgwBucketNotificationRouteHandler)
  .openapi(getApiRgwBucketRatelimitRoute, getApiRgwBucketRatelimitRouteHandler)
  .openapi(putApiRgwBucketSetEncryptionConfigRoute, putApiRgwBucketSetEncryptionConfigRouteHandler)
  .openapi(deleteApiRgwBucketBucketRoute, deleteApiRgwBucketBucketRouteHandler)
  .openapi(getApiRgwBucketBucketRoute, getApiRgwBucketBucketRouteHandler)
  .openapi(putApiRgwBucketBucketRoute, putApiRgwBucketBucketRouteHandler)
  .openapi(getApiRgwBucketUidRatelimitRoute, getApiRgwBucketUidRatelimitRouteHandler)
  .openapi(putApiRgwBucketUidRatelimitRoute, putApiRgwBucketUidRatelimitRouteHandler)
  .openapi(getApiRgwDaemonRoute, getApiRgwDaemonRouteHandler)
  .openapi(putApiRgwDaemonSetMultisiteConfigRoute, putApiRgwDaemonSetMultisiteConfigRouteHandler)
  .openapi(getApiRgwDaemonSvcIdRoute, getApiRgwDaemonSvcIdRouteHandler)
  .openapi(putApiRgwMultisiteSyncFlowRoute, putApiRgwMultisiteSyncFlowRouteHandler)
  .openapi(
    deleteApiRgwMultisiteSyncFlowFlowIdFlowTypeGroupIdRoute,
    deleteApiRgwMultisiteSyncFlowFlowIdFlowTypeGroupIdRouteHandler,
  )
  .openapi(putApiRgwMultisiteSyncPipeRoute, putApiRgwMultisiteSyncPipeRouteHandler)
  .openapi(
    deleteApiRgwMultisiteSyncPipeGroupIdPipeIdRoute,
    deleteApiRgwMultisiteSyncPipeGroupIdPipeIdRouteHandler,
  )
  .openapi(getApiRgwMultisiteSyncPolicyRoute, getApiRgwMultisiteSyncPolicyRouteHandler)
  .openapi(postApiRgwMultisiteSyncPolicyGroupRoute, postApiRgwMultisiteSyncPolicyGroupRouteHandler)
  .openapi(putApiRgwMultisiteSyncPolicyGroupRoute, putApiRgwMultisiteSyncPolicyGroupRouteHandler)
  .openapi(
    deleteApiRgwMultisiteSyncPolicyGroupGroupIdRoute,
    deleteApiRgwMultisiteSyncPolicyGroupGroupIdRouteHandler,
  )
  .openapi(
    getApiRgwMultisiteSyncPolicyGroupGroupIdRoute,
    getApiRgwMultisiteSyncPolicyGroupGroupIdRouteHandler,
  )
  .openapi(getApiRgwMultisiteSyncStatusRoute, getApiRgwMultisiteSyncStatusRouteHandler)
  .openapi(getApiRgwRealmRoute, getApiRgwRealmRouteHandler)
  .openapi(postApiRgwRealmRoute, postApiRgwRealmRouteHandler)
  .openapi(getApiRgwRealmGetAllRealmsInfoRoute, getApiRgwRealmGetAllRealmsInfoRouteHandler)
  .openapi(getApiRgwRealmGetRealmTokensRoute, getApiRgwRealmGetRealmTokensRouteHandler)
  .openapi(postApiRgwRealmImportRealmTokenRoute, postApiRgwRealmImportRealmTokenRouteHandler)
  .openapi(deleteApiRgwRealmRealmNameRoute, deleteApiRgwRealmRealmNameRouteHandler)
  .openapi(getApiRgwRealmRealmNameRoute, getApiRgwRealmRealmNameRouteHandler)
  .openapi(putApiRgwRealmRealmNameRoute, putApiRgwRealmRealmNameRouteHandler)
  .openapi(getApiRgwSiteRoute, getApiRgwSiteRouteHandler)
  .openapi(getApiRgwTopicRoute, getApiRgwTopicRouteHandler)
  .openapi(postApiRgwTopicRoute, postApiRgwTopicRouteHandler)
  .openapi(deleteApiRgwTopicKeyRoute, deleteApiRgwTopicKeyRouteHandler)
  .openapi(getApiRgwTopicKeyRoute, getApiRgwTopicKeyRouteHandler)
  .openapi(getApiRgwUserRoute, getApiRgwUserRouteHandler)
  .openapi(postApiRgwUserRoute, postApiRgwUserRouteHandler)
  .openapi(getApiRgwUserGetEmailsRoute, getApiRgwUserGetEmailsRouteHandler)
  .openapi(getApiRgwUserRatelimitRoute, getApiRgwUserRatelimitRouteHandler)
  .openapi(deleteApiRgwUserUidRoute, deleteApiRgwUserUidRouteHandler)
  .openapi(getApiRgwUserUidRoute, getApiRgwUserUidRouteHandler)
  .openapi(putApiRgwUserUidRoute, putApiRgwUserUidRouteHandler)
  .openapi(deleteApiRgwUserUidCapabilityRoute, deleteApiRgwUserUidCapabilityRouteHandler)
  .openapi(postApiRgwUserUidCapabilityRoute, postApiRgwUserUidCapabilityRouteHandler)
  .openapi(deleteApiRgwUserUidKeyRoute, deleteApiRgwUserUidKeyRouteHandler)
  .openapi(postApiRgwUserUidKeyRoute, postApiRgwUserUidKeyRouteHandler)
  .openapi(getApiRgwUserUidQuotaRoute, getApiRgwUserUidQuotaRouteHandler)
  .openapi(putApiRgwUserUidQuotaRoute, putApiRgwUserUidQuotaRouteHandler)
  .openapi(getApiRgwUserUidRatelimitRoute, getApiRgwUserUidRatelimitRouteHandler)
  .openapi(putApiRgwUserUidRatelimitRoute, putApiRgwUserUidRatelimitRouteHandler)
  .openapi(postApiRgwUserUidSubuserRoute, postApiRgwUserUidSubuserRouteHandler)
  .openapi(deleteApiRgwUserUidSubuserSubuserRoute, deleteApiRgwUserUidSubuserSubuserRouteHandler)
  .openapi(getApiRgwZoneRoute, getApiRgwZoneRouteHandler)
  .openapi(postApiRgwZoneRoute, postApiRgwZoneRouteHandler)
  .openapi(putApiRgwZoneCreateSystemUserRoute, putApiRgwZoneCreateSystemUserRouteHandler)
  .openapi(getApiRgwZoneGetAllZonesInfoRoute, getApiRgwZoneGetAllZonesInfoRouteHandler)
  .openapi(getApiRgwZoneGetPoolNamesRoute, getApiRgwZoneGetPoolNamesRouteHandler)
  .openapi(getApiRgwZoneGetUserListRoute, getApiRgwZoneGetUserListRouteHandler)
  .openapi(postApiRgwZoneStorageClassRoute, postApiRgwZoneStorageClassRouteHandler)
  .openapi(putApiRgwZoneStorageClassRoute, putApiRgwZoneStorageClassRouteHandler)
  .openapi(deleteApiRgwZoneZoneNameRoute, deleteApiRgwZoneZoneNameRouteHandler)
  .openapi(getApiRgwZoneZoneNameRoute, getApiRgwZoneZoneNameRouteHandler)
  .openapi(putApiRgwZoneZoneNameRoute, putApiRgwZoneZoneNameRouteHandler)
  .openapi(getApiRgwZonegroupRoute, getApiRgwZonegroupRouteHandler)
  .openapi(postApiRgwZonegroupRoute, postApiRgwZonegroupRouteHandler)
  .openapi(
    getApiRgwZonegroupGetAllZonegroupsInfoRoute,
    getApiRgwZonegroupGetAllZonegroupsInfoRouteHandler,
  )
  .openapi(
    getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementIdRoute,
    getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementIdRouteHandler,
  )
  .openapi(postApiRgwZonegroupStorageClassRoute, postApiRgwZonegroupStorageClassRouteHandler)
  .openapi(putApiRgwZonegroupStorageClassRoute, putApiRgwZonegroupStorageClassRouteHandler)
  .openapi(
    deleteApiRgwZonegroupStorageClassPlacementIdStorageClassRoute,
    deleteApiRgwZonegroupStorageClassPlacementIdStorageClassRouteHandler,
  )
  .openapi(deleteApiRgwZonegroupZonegroupNameRoute, deleteApiRgwZonegroupZonegroupNameRouteHandler)
  .openapi(getApiRgwZonegroupZonegroupNameRoute, getApiRgwZonegroupZonegroupNameRouteHandler)
  .openapi(putApiRgwZonegroupZonegroupNameRoute, putApiRgwZonegroupZonegroupNameRouteHandler)
  .openapi(getApiRoleRoute, getApiRoleRouteHandler)
  .openapi(postApiRoleRoute, postApiRoleRouteHandler)
  .openapi(deleteApiRoleNameRoute, deleteApiRoleNameRouteHandler)
  .openapi(getApiRoleNameRoute, getApiRoleNameRouteHandler)
  .openapi(putApiRoleNameRoute, putApiRoleNameRouteHandler)
  .openapi(postApiRoleNameCloneRoute, postApiRoleNameCloneRouteHandler)
  .openapi(getApiServiceRoute, getApiServiceRouteHandler)
  .openapi(postApiServiceRoute, postApiServiceRouteHandler)
  .openapi(getApiServiceCertificateRoute, getApiServiceCertificateRouteHandler)
  .openapi(getApiServiceCertificateRootCaRoute, getApiServiceCertificateRootCaRouteHandler)
  .openapi(
    getApiServiceCertificateServiceNameRoute,
    getApiServiceCertificateServiceNameRouteHandler,
  )
  .openapi(getApiServiceKnownTypesRoute, getApiServiceKnownTypesRouteHandler)
  .openapi(deleteApiServiceServiceNameRoute, deleteApiServiceServiceNameRouteHandler)
  .openapi(getApiServiceServiceNameRoute, getApiServiceServiceNameRouteHandler)
  .openapi(putApiServiceServiceNameRoute, putApiServiceServiceNameRouteHandler)
  .openapi(getApiServiceServiceNameDaemonsRoute, getApiServiceServiceNameDaemonsRouteHandler)
  .openapi(getApiSettingsRoute, getApiSettingsRouteHandler)
  .openapi(putApiSettingsRoute, putApiSettingsRouteHandler)
  .openapi(deleteApiSettingsNameRoute, deleteApiSettingsNameRouteHandler)
  .openapi(getApiSettingsNameRoute, getApiSettingsNameRouteHandler)
  .openapi(putApiSettingsNameRoute, putApiSettingsNameRouteHandler)
  .openapi(getApiSmbClusterRoute, getApiSmbClusterRouteHandler)
  .openapi(postApiSmbClusterRoute, postApiSmbClusterRouteHandler)
  .openapi(deleteApiSmbClusterClusterIdRoute, deleteApiSmbClusterClusterIdRouteHandler)
  .openapi(getApiSmbClusterClusterIdRoute, getApiSmbClusterClusterIdRouteHandler)
  .openapi(getApiSmbJoinauthRoute, getApiSmbJoinauthRouteHandler)
  .openapi(postApiSmbJoinauthRoute, postApiSmbJoinauthRouteHandler)
  .openapi(deleteApiSmbJoinauthAuthIdRoute, deleteApiSmbJoinauthAuthIdRouteHandler)
  .openapi(getApiSmbJoinauthAuthIdRoute, getApiSmbJoinauthAuthIdRouteHandler)
  .openapi(getApiSmbShareRoute, getApiSmbShareRouteHandler)
  .openapi(postApiSmbShareRoute, postApiSmbShareRouteHandler)
  .openapi(putApiSmbShareQosRoute, putApiSmbShareQosRouteHandler)
  .openapi(deleteApiSmbShareClusterIdShareIdRoute, deleteApiSmbShareClusterIdShareIdRouteHandler)
  .openapi(getApiSmbShareClusterIdShareIdRoute, getApiSmbShareClusterIdShareIdRouteHandler)
  .openapi(getApiSmbUsersgroupsRoute, getApiSmbUsersgroupsRouteHandler)
  .openapi(postApiSmbUsersgroupsRoute, postApiSmbUsersgroupsRouteHandler)
  .openapi(
    deleteApiSmbUsersgroupsUsersGroupsIdRoute,
    deleteApiSmbUsersgroupsUsersGroupsIdRouteHandler,
  )
  .openapi(getApiSmbUsersgroupsUsersGroupsIdRoute, getApiSmbUsersgroupsUsersGroupsIdRouteHandler)
  .openapi(getApiSummaryRoute, getApiSummaryRouteHandler)
  .openapi(getApiTaskRoute, getApiTaskRouteHandler)
  .openapi(putApiTelemetryRoute, putApiTelemetryRouteHandler)
  .openapi(getApiTelemetryReportRoute, getApiTelemetryReportRouteHandler)
  .openapi(getApiUserRoute, getApiUserRouteHandler)
  .openapi(postApiUserRoute, postApiUserRouteHandler)
  .openapi(postApiUserValidatePasswordRoute, postApiUserValidatePasswordRouteHandler)
  .openapi(deleteApiUserUsernameRoute, deleteApiUserUsernameRouteHandler)
  .openapi(getApiUserUsernameRoute, getApiUserUsernameRouteHandler)
  .openapi(putApiUserUsernameRoute, putApiUserUsernameRouteHandler)
  .openapi(postApiUserUsernameChangePasswordRoute, postApiUserUsernameChangePasswordRouteHandler)

export default app
