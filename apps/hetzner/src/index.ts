import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getActionsRoute,
  getActionsIdRoute,
  getCertificatesRoute,
  postCertificatesRoute,
  getCertificatesActionsRoute,
  getCertificatesActionsIdRoute,
  getCertificatesIdRoute,
  putCertificatesIdRoute,
  deleteCertificatesIdRoute,
  getCertificatesIdActionsRoute,
  postCertificatesIdActionsRetryRoute,
  getCertificatesIdActionsActionIdRoute,
  getDatacentersRoute,
  getDatacentersIdRoute,
  getFirewallsRoute,
  postFirewallsRoute,
  getFirewallsActionsRoute,
  getFirewallsActionsIdRoute,
  getFirewallsIdRoute,
  putFirewallsIdRoute,
  deleteFirewallsIdRoute,
  getFirewallsIdActionsRoute,
  postFirewallsIdActionsApplyToResourcesRoute,
  postFirewallsIdActionsRemoveFromResourcesRoute,
  postFirewallsIdActionsSetRulesRoute,
  getFirewallsIdActionsActionIdRoute,
  getFloatingIpsRoute,
  postFloatingIpsRoute,
  getFloatingIpsActionsRoute,
  getFloatingIpsActionsIdRoute,
  getFloatingIpsIdRoute,
  putFloatingIpsIdRoute,
  deleteFloatingIpsIdRoute,
  getFloatingIpsIdActionsRoute,
  postFloatingIpsIdActionsAssignRoute,
  postFloatingIpsIdActionsChangeDnsPtrRoute,
  postFloatingIpsIdActionsChangeProtectionRoute,
  postFloatingIpsIdActionsUnassignRoute,
  getFloatingIpsIdActionsActionIdRoute,
  getImagesRoute,
  getImagesActionsRoute,
  getImagesActionsIdRoute,
  getImagesIdRoute,
  putImagesIdRoute,
  deleteImagesIdRoute,
  getImagesIdActionsRoute,
  postImagesIdActionsChangeProtectionRoute,
  getImagesIdActionsActionIdRoute,
  getIsosRoute,
  getIsosIdRoute,
  getLoadBalancerTypesRoute,
  getLoadBalancerTypesIdRoute,
  getLoadBalancersRoute,
  postLoadBalancersRoute,
  getLoadBalancersActionsRoute,
  getLoadBalancersActionsIdRoute,
  getLoadBalancersIdRoute,
  putLoadBalancersIdRoute,
  deleteLoadBalancersIdRoute,
  getLoadBalancersIdActionsRoute,
  postLoadBalancersIdActionsAddServiceRoute,
  postLoadBalancersIdActionsAddTargetRoute,
  postLoadBalancersIdActionsAttachToNetworkRoute,
  postLoadBalancersIdActionsChangeAlgorithmRoute,
  postLoadBalancersIdActionsChangeDnsPtrRoute,
  postLoadBalancersIdActionsChangeProtectionRoute,
  postLoadBalancersIdActionsChangeTypeRoute,
  postLoadBalancersIdActionsDeleteServiceRoute,
  postLoadBalancersIdActionsDetachFromNetworkRoute,
  postLoadBalancersIdActionsDisablePublicInterfaceRoute,
  postLoadBalancersIdActionsEnablePublicInterfaceRoute,
  postLoadBalancersIdActionsRemoveTargetRoute,
  postLoadBalancersIdActionsUpdateServiceRoute,
  getLoadBalancersIdActionsActionIdRoute,
  getLoadBalancersIdMetricsRoute,
  getLocationsRoute,
  getLocationsIdRoute,
  getNetworksRoute,
  postNetworksRoute,
  getNetworksActionsRoute,
  getNetworksActionsIdRoute,
  getNetworksIdRoute,
  putNetworksIdRoute,
  deleteNetworksIdRoute,
  getNetworksIdActionsRoute,
  postNetworksIdActionsAddRouteRoute,
  postNetworksIdActionsAddSubnetRoute,
  postNetworksIdActionsChangeIpRangeRoute,
  postNetworksIdActionsChangeProtectionRoute,
  postNetworksIdActionsDeleteRouteRoute,
  postNetworksIdActionsDeleteSubnetRoute,
  getNetworksIdActionsActionIdRoute,
  getNetworksIdMembersRoute,
  getPlacementGroupsRoute,
  postPlacementGroupsRoute,
  getPlacementGroupsIdRoute,
  putPlacementGroupsIdRoute,
  deletePlacementGroupsIdRoute,
  getPricingRoute,
  getPrimaryIpsRoute,
  postPrimaryIpsRoute,
  getPrimaryIpsActionsRoute,
  getPrimaryIpsActionsIdRoute,
  getPrimaryIpsIdActionsRoute,
  getPrimaryIpsIdActionsActionIdRoute,
  getPrimaryIpsIdRoute,
  putPrimaryIpsIdRoute,
  deletePrimaryIpsIdRoute,
  postPrimaryIpsIdActionsAssignRoute,
  postPrimaryIpsIdActionsChangeDnsPtrRoute,
  postPrimaryIpsIdActionsChangeProtectionRoute,
  postPrimaryIpsIdActionsUnassignRoute,
  getServerTypesRoute,
  getServerTypesIdRoute,
  getServersRoute,
  postServersRoute,
  getServersActionsRoute,
  getServersActionsIdRoute,
  getServersIdRoute,
  putServersIdRoute,
  deleteServersIdRoute,
  getServersIdActionsRoute,
  postServersIdActionsAddToPlacementGroupRoute,
  postServersIdActionsAttachIsoRoute,
  postServersIdActionsAttachToNetworkRoute,
  postServersIdActionsChangeAliasIpsRoute,
  postServersIdActionsChangeDnsPtrRoute,
  postServersIdActionsChangeProtectionRoute,
  postServersIdActionsChangeTypeRoute,
  postServersIdActionsCreateImageRoute,
  postServersIdActionsDetachFromNetworkRoute,
  postServersIdActionsDetachIsoRoute,
  postServersIdActionsDisableBackupRoute,
  postServersIdActionsDisableRescueRoute,
  postServersIdActionsEnableBackupRoute,
  postServersIdActionsEnableRescueRoute,
  postServersIdActionsPoweroffRoute,
  postServersIdActionsPoweronRoute,
  postServersIdActionsRebootRoute,
  postServersIdActionsRebuildRoute,
  postServersIdActionsRemoveFromPlacementGroupRoute,
  postServersIdActionsRequestConsoleRoute,
  postServersIdActionsResetRoute,
  postServersIdActionsResetPasswordRoute,
  postServersIdActionsShutdownRoute,
  getServersIdActionsActionIdRoute,
  getServersIdMetricsRoute,
  getSshKeysRoute,
  postSshKeysRoute,
  getSshKeysIdRoute,
  putSshKeysIdRoute,
  deleteSshKeysIdRoute,
  getVolumesRoute,
  postVolumesRoute,
  getVolumesActionsRoute,
  getVolumesActionsIdRoute,
  getVolumesIdRoute,
  putVolumesIdRoute,
  deleteVolumesIdRoute,
  getVolumesIdActionsRoute,
  postVolumesIdActionsAttachRoute,
  postVolumesIdActionsChangeProtectionRoute,
  postVolumesIdActionsDetachRoute,
  postVolumesIdActionsResizeRoute,
  getVolumesIdActionsActionIdRoute,
  getZonesRoute,
  postZonesRoute,
  getZonesIdOrNameRoute,
  putZonesIdOrNameRoute,
  deleteZonesIdOrNameRoute,
  getZonesIdOrNameZonefileRoute,
  getZonesActionsRoute,
  getZonesActionsIdRoute,
  getZonesIdOrNameActionsRoute,
  getZonesIdOrNameActionsActionIdRoute,
  postZonesIdOrNameActionsChangePrimaryNameserversRoute,
  postZonesIdOrNameActionsChangeProtectionRoute,
  postZonesIdOrNameActionsChangeTtlRoute,
  postZonesIdOrNameActionsImportZonefileRoute,
  getZonesIdOrNameRrsetsRoute,
  postZonesIdOrNameRrsetsRoute,
  getZonesIdOrNameRrsetsRrNameRrTypeRoute,
  putZonesIdOrNameRrsetsRrNameRrTypeRoute,
  deleteZonesIdOrNameRrsetsRrNameRrTypeRoute,
  postZonesIdOrNameRrsetsRrNameRrTypeActionsChangeProtectionRoute,
  postZonesIdOrNameRrsetsRrNameRrTypeActionsChangeTtlRoute,
  postZonesIdOrNameRrsetsRrNameRrTypeActionsSetRecordsRoute,
  postZonesIdOrNameRrsetsRrNameRrTypeActionsAddRecordsRoute,
  postZonesIdOrNameRrsetsRrNameRrTypeActionsRemoveRecordsRoute,
  postZonesIdOrNameRrsetsRrNameRrTypeActionsUpdateRecordsRoute,
} from './routes'
import {
  getActionsRouteHandler,
  getActionsIdRouteHandler,
  getCertificatesRouteHandler,
  postCertificatesRouteHandler,
  getCertificatesActionsRouteHandler,
  getCertificatesActionsIdRouteHandler,
  getCertificatesIdRouteHandler,
  putCertificatesIdRouteHandler,
  deleteCertificatesIdRouteHandler,
  getCertificatesIdActionsRouteHandler,
  postCertificatesIdActionsRetryRouteHandler,
  getCertificatesIdActionsActionIdRouteHandler,
  getDatacentersRouteHandler,
  getDatacentersIdRouteHandler,
  getFirewallsRouteHandler,
  postFirewallsRouteHandler,
  getFirewallsActionsRouteHandler,
  getFirewallsActionsIdRouteHandler,
  getFirewallsIdRouteHandler,
  putFirewallsIdRouteHandler,
  deleteFirewallsIdRouteHandler,
  getFirewallsIdActionsRouteHandler,
  postFirewallsIdActionsApplyToResourcesRouteHandler,
  postFirewallsIdActionsRemoveFromResourcesRouteHandler,
  postFirewallsIdActionsSetRulesRouteHandler,
  getFirewallsIdActionsActionIdRouteHandler,
  getFloatingIpsRouteHandler,
  postFloatingIpsRouteHandler,
  getFloatingIpsActionsRouteHandler,
  getFloatingIpsActionsIdRouteHandler,
  getFloatingIpsIdRouteHandler,
  putFloatingIpsIdRouteHandler,
  deleteFloatingIpsIdRouteHandler,
  getFloatingIpsIdActionsRouteHandler,
  postFloatingIpsIdActionsAssignRouteHandler,
  postFloatingIpsIdActionsChangeDnsPtrRouteHandler,
  postFloatingIpsIdActionsChangeProtectionRouteHandler,
  postFloatingIpsIdActionsUnassignRouteHandler,
  getFloatingIpsIdActionsActionIdRouteHandler,
  getImagesRouteHandler,
  getImagesActionsRouteHandler,
  getImagesActionsIdRouteHandler,
  getImagesIdRouteHandler,
  putImagesIdRouteHandler,
  deleteImagesIdRouteHandler,
  getImagesIdActionsRouteHandler,
  postImagesIdActionsChangeProtectionRouteHandler,
  getImagesIdActionsActionIdRouteHandler,
  getIsosRouteHandler,
  getIsosIdRouteHandler,
  getLoadBalancerTypesRouteHandler,
  getLoadBalancerTypesIdRouteHandler,
  getLoadBalancersRouteHandler,
  postLoadBalancersRouteHandler,
  getLoadBalancersActionsRouteHandler,
  getLoadBalancersActionsIdRouteHandler,
  getLoadBalancersIdRouteHandler,
  putLoadBalancersIdRouteHandler,
  deleteLoadBalancersIdRouteHandler,
  getLoadBalancersIdActionsRouteHandler,
  postLoadBalancersIdActionsAddServiceRouteHandler,
  postLoadBalancersIdActionsAddTargetRouteHandler,
  postLoadBalancersIdActionsAttachToNetworkRouteHandler,
  postLoadBalancersIdActionsChangeAlgorithmRouteHandler,
  postLoadBalancersIdActionsChangeDnsPtrRouteHandler,
  postLoadBalancersIdActionsChangeProtectionRouteHandler,
  postLoadBalancersIdActionsChangeTypeRouteHandler,
  postLoadBalancersIdActionsDeleteServiceRouteHandler,
  postLoadBalancersIdActionsDetachFromNetworkRouteHandler,
  postLoadBalancersIdActionsDisablePublicInterfaceRouteHandler,
  postLoadBalancersIdActionsEnablePublicInterfaceRouteHandler,
  postLoadBalancersIdActionsRemoveTargetRouteHandler,
  postLoadBalancersIdActionsUpdateServiceRouteHandler,
  getLoadBalancersIdActionsActionIdRouteHandler,
  getLoadBalancersIdMetricsRouteHandler,
  getLocationsRouteHandler,
  getLocationsIdRouteHandler,
  getNetworksRouteHandler,
  postNetworksRouteHandler,
  getNetworksActionsRouteHandler,
  getNetworksActionsIdRouteHandler,
  getNetworksIdRouteHandler,
  putNetworksIdRouteHandler,
  deleteNetworksIdRouteHandler,
  getNetworksIdActionsRouteHandler,
  postNetworksIdActionsAddRouteRouteHandler,
  postNetworksIdActionsAddSubnetRouteHandler,
  postNetworksIdActionsChangeIpRangeRouteHandler,
  postNetworksIdActionsChangeProtectionRouteHandler,
  postNetworksIdActionsDeleteRouteRouteHandler,
  postNetworksIdActionsDeleteSubnetRouteHandler,
  getNetworksIdActionsActionIdRouteHandler,
  getNetworksIdMembersRouteHandler,
  getPlacementGroupsRouteHandler,
  postPlacementGroupsRouteHandler,
  getPlacementGroupsIdRouteHandler,
  putPlacementGroupsIdRouteHandler,
  deletePlacementGroupsIdRouteHandler,
  getPricingRouteHandler,
  getPrimaryIpsRouteHandler,
  postPrimaryIpsRouteHandler,
  getPrimaryIpsActionsRouteHandler,
  getPrimaryIpsActionsIdRouteHandler,
  getPrimaryIpsIdActionsRouteHandler,
  getPrimaryIpsIdActionsActionIdRouteHandler,
  getPrimaryIpsIdRouteHandler,
  putPrimaryIpsIdRouteHandler,
  deletePrimaryIpsIdRouteHandler,
  postPrimaryIpsIdActionsAssignRouteHandler,
  postPrimaryIpsIdActionsChangeDnsPtrRouteHandler,
  postPrimaryIpsIdActionsChangeProtectionRouteHandler,
  postPrimaryIpsIdActionsUnassignRouteHandler,
  getServerTypesRouteHandler,
  getServerTypesIdRouteHandler,
  getServersRouteHandler,
  postServersRouteHandler,
  getServersActionsRouteHandler,
  getServersActionsIdRouteHandler,
  getServersIdRouteHandler,
  putServersIdRouteHandler,
  deleteServersIdRouteHandler,
  getServersIdActionsRouteHandler,
  postServersIdActionsAddToPlacementGroupRouteHandler,
  postServersIdActionsAttachIsoRouteHandler,
  postServersIdActionsAttachToNetworkRouteHandler,
  postServersIdActionsChangeAliasIpsRouteHandler,
  postServersIdActionsChangeDnsPtrRouteHandler,
  postServersIdActionsChangeProtectionRouteHandler,
  postServersIdActionsChangeTypeRouteHandler,
  postServersIdActionsCreateImageRouteHandler,
  postServersIdActionsDetachFromNetworkRouteHandler,
  postServersIdActionsDetachIsoRouteHandler,
  postServersIdActionsDisableBackupRouteHandler,
  postServersIdActionsDisableRescueRouteHandler,
  postServersIdActionsEnableBackupRouteHandler,
  postServersIdActionsEnableRescueRouteHandler,
  postServersIdActionsPoweroffRouteHandler,
  postServersIdActionsPoweronRouteHandler,
  postServersIdActionsRebootRouteHandler,
  postServersIdActionsRebuildRouteHandler,
  postServersIdActionsRemoveFromPlacementGroupRouteHandler,
  postServersIdActionsRequestConsoleRouteHandler,
  postServersIdActionsResetRouteHandler,
  postServersIdActionsResetPasswordRouteHandler,
  postServersIdActionsShutdownRouteHandler,
  getServersIdActionsActionIdRouteHandler,
  getServersIdMetricsRouteHandler,
  getSshKeysRouteHandler,
  postSshKeysRouteHandler,
  getSshKeysIdRouteHandler,
  putSshKeysIdRouteHandler,
  deleteSshKeysIdRouteHandler,
  getVolumesRouteHandler,
  postVolumesRouteHandler,
  getVolumesActionsRouteHandler,
  getVolumesActionsIdRouteHandler,
  getVolumesIdRouteHandler,
  putVolumesIdRouteHandler,
  deleteVolumesIdRouteHandler,
  getVolumesIdActionsRouteHandler,
  postVolumesIdActionsAttachRouteHandler,
  postVolumesIdActionsChangeProtectionRouteHandler,
  postVolumesIdActionsDetachRouteHandler,
  postVolumesIdActionsResizeRouteHandler,
  getVolumesIdActionsActionIdRouteHandler,
  getZonesRouteHandler,
  postZonesRouteHandler,
  getZonesIdOrNameRouteHandler,
  putZonesIdOrNameRouteHandler,
  deleteZonesIdOrNameRouteHandler,
  getZonesIdOrNameZonefileRouteHandler,
  getZonesActionsRouteHandler,
  getZonesActionsIdRouteHandler,
  getZonesIdOrNameActionsRouteHandler,
  getZonesIdOrNameActionsActionIdRouteHandler,
  postZonesIdOrNameActionsChangePrimaryNameserversRouteHandler,
  postZonesIdOrNameActionsChangeProtectionRouteHandler,
  postZonesIdOrNameActionsChangeTtlRouteHandler,
  postZonesIdOrNameActionsImportZonefileRouteHandler,
  getZonesIdOrNameRrsetsRouteHandler,
  postZonesIdOrNameRrsetsRouteHandler,
  getZonesIdOrNameRrsetsRrNameRrTypeRouteHandler,
  putZonesIdOrNameRrsetsRrNameRrTypeRouteHandler,
  deleteZonesIdOrNameRrsetsRrNameRrTypeRouteHandler,
  postZonesIdOrNameRrsetsRrNameRrTypeActionsChangeProtectionRouteHandler,
  postZonesIdOrNameRrsetsRrNameRrTypeActionsChangeTtlRouteHandler,
  postZonesIdOrNameRrsetsRrNameRrTypeActionsSetRecordsRouteHandler,
  postZonesIdOrNameRrsetsRrNameRrTypeActionsAddRecordsRouteHandler,
  postZonesIdOrNameRrsetsRrNameRrTypeActionsRemoveRecordsRouteHandler,
  postZonesIdOrNameRrsetsRrNameRrTypeActionsUpdateRecordsRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getActionsRoute, getActionsRouteHandler)
  .openapi(getActionsIdRoute, getActionsIdRouteHandler)
  .openapi(getCertificatesRoute, getCertificatesRouteHandler)
  .openapi(postCertificatesRoute, postCertificatesRouteHandler)
  .openapi(getCertificatesActionsRoute, getCertificatesActionsRouteHandler)
  .openapi(getCertificatesActionsIdRoute, getCertificatesActionsIdRouteHandler)
  .openapi(getCertificatesIdRoute, getCertificatesIdRouteHandler)
  .openapi(putCertificatesIdRoute, putCertificatesIdRouteHandler)
  .openapi(deleteCertificatesIdRoute, deleteCertificatesIdRouteHandler)
  .openapi(getCertificatesIdActionsRoute, getCertificatesIdActionsRouteHandler)
  .openapi(postCertificatesIdActionsRetryRoute, postCertificatesIdActionsRetryRouteHandler)
  .openapi(getCertificatesIdActionsActionIdRoute, getCertificatesIdActionsActionIdRouteHandler)
  .openapi(getDatacentersRoute, getDatacentersRouteHandler)
  .openapi(getDatacentersIdRoute, getDatacentersIdRouteHandler)
  .openapi(getFirewallsRoute, getFirewallsRouteHandler)
  .openapi(postFirewallsRoute, postFirewallsRouteHandler)
  .openapi(getFirewallsActionsRoute, getFirewallsActionsRouteHandler)
  .openapi(getFirewallsActionsIdRoute, getFirewallsActionsIdRouteHandler)
  .openapi(getFirewallsIdRoute, getFirewallsIdRouteHandler)
  .openapi(putFirewallsIdRoute, putFirewallsIdRouteHandler)
  .openapi(deleteFirewallsIdRoute, deleteFirewallsIdRouteHandler)
  .openapi(getFirewallsIdActionsRoute, getFirewallsIdActionsRouteHandler)
  .openapi(
    postFirewallsIdActionsApplyToResourcesRoute,
    postFirewallsIdActionsApplyToResourcesRouteHandler,
  )
  .openapi(
    postFirewallsIdActionsRemoveFromResourcesRoute,
    postFirewallsIdActionsRemoveFromResourcesRouteHandler,
  )
  .openapi(postFirewallsIdActionsSetRulesRoute, postFirewallsIdActionsSetRulesRouteHandler)
  .openapi(getFirewallsIdActionsActionIdRoute, getFirewallsIdActionsActionIdRouteHandler)
  .openapi(getFloatingIpsRoute, getFloatingIpsRouteHandler)
  .openapi(postFloatingIpsRoute, postFloatingIpsRouteHandler)
  .openapi(getFloatingIpsActionsRoute, getFloatingIpsActionsRouteHandler)
  .openapi(getFloatingIpsActionsIdRoute, getFloatingIpsActionsIdRouteHandler)
  .openapi(getFloatingIpsIdRoute, getFloatingIpsIdRouteHandler)
  .openapi(putFloatingIpsIdRoute, putFloatingIpsIdRouteHandler)
  .openapi(deleteFloatingIpsIdRoute, deleteFloatingIpsIdRouteHandler)
  .openapi(getFloatingIpsIdActionsRoute, getFloatingIpsIdActionsRouteHandler)
  .openapi(postFloatingIpsIdActionsAssignRoute, postFloatingIpsIdActionsAssignRouteHandler)
  .openapi(
    postFloatingIpsIdActionsChangeDnsPtrRoute,
    postFloatingIpsIdActionsChangeDnsPtrRouteHandler,
  )
  .openapi(
    postFloatingIpsIdActionsChangeProtectionRoute,
    postFloatingIpsIdActionsChangeProtectionRouteHandler,
  )
  .openapi(postFloatingIpsIdActionsUnassignRoute, postFloatingIpsIdActionsUnassignRouteHandler)
  .openapi(getFloatingIpsIdActionsActionIdRoute, getFloatingIpsIdActionsActionIdRouteHandler)
  .openapi(getImagesRoute, getImagesRouteHandler)
  .openapi(getImagesActionsRoute, getImagesActionsRouteHandler)
  .openapi(getImagesActionsIdRoute, getImagesActionsIdRouteHandler)
  .openapi(getImagesIdRoute, getImagesIdRouteHandler)
  .openapi(putImagesIdRoute, putImagesIdRouteHandler)
  .openapi(deleteImagesIdRoute, deleteImagesIdRouteHandler)
  .openapi(getImagesIdActionsRoute, getImagesIdActionsRouteHandler)
  .openapi(
    postImagesIdActionsChangeProtectionRoute,
    postImagesIdActionsChangeProtectionRouteHandler,
  )
  .openapi(getImagesIdActionsActionIdRoute, getImagesIdActionsActionIdRouteHandler)
  .openapi(getIsosRoute, getIsosRouteHandler)
  .openapi(getIsosIdRoute, getIsosIdRouteHandler)
  .openapi(getLoadBalancerTypesRoute, getLoadBalancerTypesRouteHandler)
  .openapi(getLoadBalancerTypesIdRoute, getLoadBalancerTypesIdRouteHandler)
  .openapi(getLoadBalancersRoute, getLoadBalancersRouteHandler)
  .openapi(postLoadBalancersRoute, postLoadBalancersRouteHandler)
  .openapi(getLoadBalancersActionsRoute, getLoadBalancersActionsRouteHandler)
  .openapi(getLoadBalancersActionsIdRoute, getLoadBalancersActionsIdRouteHandler)
  .openapi(getLoadBalancersIdRoute, getLoadBalancersIdRouteHandler)
  .openapi(putLoadBalancersIdRoute, putLoadBalancersIdRouteHandler)
  .openapi(deleteLoadBalancersIdRoute, deleteLoadBalancersIdRouteHandler)
  .openapi(getLoadBalancersIdActionsRoute, getLoadBalancersIdActionsRouteHandler)
  .openapi(
    postLoadBalancersIdActionsAddServiceRoute,
    postLoadBalancersIdActionsAddServiceRouteHandler,
  )
  .openapi(
    postLoadBalancersIdActionsAddTargetRoute,
    postLoadBalancersIdActionsAddTargetRouteHandler,
  )
  .openapi(
    postLoadBalancersIdActionsAttachToNetworkRoute,
    postLoadBalancersIdActionsAttachToNetworkRouteHandler,
  )
  .openapi(
    postLoadBalancersIdActionsChangeAlgorithmRoute,
    postLoadBalancersIdActionsChangeAlgorithmRouteHandler,
  )
  .openapi(
    postLoadBalancersIdActionsChangeDnsPtrRoute,
    postLoadBalancersIdActionsChangeDnsPtrRouteHandler,
  )
  .openapi(
    postLoadBalancersIdActionsChangeProtectionRoute,
    postLoadBalancersIdActionsChangeProtectionRouteHandler,
  )
  .openapi(
    postLoadBalancersIdActionsChangeTypeRoute,
    postLoadBalancersIdActionsChangeTypeRouteHandler,
  )
  .openapi(
    postLoadBalancersIdActionsDeleteServiceRoute,
    postLoadBalancersIdActionsDeleteServiceRouteHandler,
  )
  .openapi(
    postLoadBalancersIdActionsDetachFromNetworkRoute,
    postLoadBalancersIdActionsDetachFromNetworkRouteHandler,
  )
  .openapi(
    postLoadBalancersIdActionsDisablePublicInterfaceRoute,
    postLoadBalancersIdActionsDisablePublicInterfaceRouteHandler,
  )
  .openapi(
    postLoadBalancersIdActionsEnablePublicInterfaceRoute,
    postLoadBalancersIdActionsEnablePublicInterfaceRouteHandler,
  )
  .openapi(
    postLoadBalancersIdActionsRemoveTargetRoute,
    postLoadBalancersIdActionsRemoveTargetRouteHandler,
  )
  .openapi(
    postLoadBalancersIdActionsUpdateServiceRoute,
    postLoadBalancersIdActionsUpdateServiceRouteHandler,
  )
  .openapi(getLoadBalancersIdActionsActionIdRoute, getLoadBalancersIdActionsActionIdRouteHandler)
  .openapi(getLoadBalancersIdMetricsRoute, getLoadBalancersIdMetricsRouteHandler)
  .openapi(getLocationsRoute, getLocationsRouteHandler)
  .openapi(getLocationsIdRoute, getLocationsIdRouteHandler)
  .openapi(getNetworksRoute, getNetworksRouteHandler)
  .openapi(postNetworksRoute, postNetworksRouteHandler)
  .openapi(getNetworksActionsRoute, getNetworksActionsRouteHandler)
  .openapi(getNetworksActionsIdRoute, getNetworksActionsIdRouteHandler)
  .openapi(getNetworksIdRoute, getNetworksIdRouteHandler)
  .openapi(putNetworksIdRoute, putNetworksIdRouteHandler)
  .openapi(deleteNetworksIdRoute, deleteNetworksIdRouteHandler)
  .openapi(getNetworksIdActionsRoute, getNetworksIdActionsRouteHandler)
  .openapi(postNetworksIdActionsAddRouteRoute, postNetworksIdActionsAddRouteRouteHandler)
  .openapi(postNetworksIdActionsAddSubnetRoute, postNetworksIdActionsAddSubnetRouteHandler)
  .openapi(postNetworksIdActionsChangeIpRangeRoute, postNetworksIdActionsChangeIpRangeRouteHandler)
  .openapi(
    postNetworksIdActionsChangeProtectionRoute,
    postNetworksIdActionsChangeProtectionRouteHandler,
  )
  .openapi(postNetworksIdActionsDeleteRouteRoute, postNetworksIdActionsDeleteRouteRouteHandler)
  .openapi(postNetworksIdActionsDeleteSubnetRoute, postNetworksIdActionsDeleteSubnetRouteHandler)
  .openapi(getNetworksIdActionsActionIdRoute, getNetworksIdActionsActionIdRouteHandler)
  .openapi(getNetworksIdMembersRoute, getNetworksIdMembersRouteHandler)
  .openapi(getPlacementGroupsRoute, getPlacementGroupsRouteHandler)
  .openapi(postPlacementGroupsRoute, postPlacementGroupsRouteHandler)
  .openapi(getPlacementGroupsIdRoute, getPlacementGroupsIdRouteHandler)
  .openapi(putPlacementGroupsIdRoute, putPlacementGroupsIdRouteHandler)
  .openapi(deletePlacementGroupsIdRoute, deletePlacementGroupsIdRouteHandler)
  .openapi(getPricingRoute, getPricingRouteHandler)
  .openapi(getPrimaryIpsRoute, getPrimaryIpsRouteHandler)
  .openapi(postPrimaryIpsRoute, postPrimaryIpsRouteHandler)
  .openapi(getPrimaryIpsActionsRoute, getPrimaryIpsActionsRouteHandler)
  .openapi(getPrimaryIpsActionsIdRoute, getPrimaryIpsActionsIdRouteHandler)
  .openapi(getPrimaryIpsIdActionsRoute, getPrimaryIpsIdActionsRouteHandler)
  .openapi(getPrimaryIpsIdActionsActionIdRoute, getPrimaryIpsIdActionsActionIdRouteHandler)
  .openapi(getPrimaryIpsIdRoute, getPrimaryIpsIdRouteHandler)
  .openapi(putPrimaryIpsIdRoute, putPrimaryIpsIdRouteHandler)
  .openapi(deletePrimaryIpsIdRoute, deletePrimaryIpsIdRouteHandler)
  .openapi(postPrimaryIpsIdActionsAssignRoute, postPrimaryIpsIdActionsAssignRouteHandler)
  .openapi(
    postPrimaryIpsIdActionsChangeDnsPtrRoute,
    postPrimaryIpsIdActionsChangeDnsPtrRouteHandler,
  )
  .openapi(
    postPrimaryIpsIdActionsChangeProtectionRoute,
    postPrimaryIpsIdActionsChangeProtectionRouteHandler,
  )
  .openapi(postPrimaryIpsIdActionsUnassignRoute, postPrimaryIpsIdActionsUnassignRouteHandler)
  .openapi(getServerTypesRoute, getServerTypesRouteHandler)
  .openapi(getServerTypesIdRoute, getServerTypesIdRouteHandler)
  .openapi(getServersRoute, getServersRouteHandler)
  .openapi(postServersRoute, postServersRouteHandler)
  .openapi(getServersActionsRoute, getServersActionsRouteHandler)
  .openapi(getServersActionsIdRoute, getServersActionsIdRouteHandler)
  .openapi(getServersIdRoute, getServersIdRouteHandler)
  .openapi(putServersIdRoute, putServersIdRouteHandler)
  .openapi(deleteServersIdRoute, deleteServersIdRouteHandler)
  .openapi(getServersIdActionsRoute, getServersIdActionsRouteHandler)
  .openapi(
    postServersIdActionsAddToPlacementGroupRoute,
    postServersIdActionsAddToPlacementGroupRouteHandler,
  )
  .openapi(postServersIdActionsAttachIsoRoute, postServersIdActionsAttachIsoRouteHandler)
  .openapi(
    postServersIdActionsAttachToNetworkRoute,
    postServersIdActionsAttachToNetworkRouteHandler,
  )
  .openapi(postServersIdActionsChangeAliasIpsRoute, postServersIdActionsChangeAliasIpsRouteHandler)
  .openapi(postServersIdActionsChangeDnsPtrRoute, postServersIdActionsChangeDnsPtrRouteHandler)
  .openapi(
    postServersIdActionsChangeProtectionRoute,
    postServersIdActionsChangeProtectionRouteHandler,
  )
  .openapi(postServersIdActionsChangeTypeRoute, postServersIdActionsChangeTypeRouteHandler)
  .openapi(postServersIdActionsCreateImageRoute, postServersIdActionsCreateImageRouteHandler)
  .openapi(
    postServersIdActionsDetachFromNetworkRoute,
    postServersIdActionsDetachFromNetworkRouteHandler,
  )
  .openapi(postServersIdActionsDetachIsoRoute, postServersIdActionsDetachIsoRouteHandler)
  .openapi(postServersIdActionsDisableBackupRoute, postServersIdActionsDisableBackupRouteHandler)
  .openapi(postServersIdActionsDisableRescueRoute, postServersIdActionsDisableRescueRouteHandler)
  .openapi(postServersIdActionsEnableBackupRoute, postServersIdActionsEnableBackupRouteHandler)
  .openapi(postServersIdActionsEnableRescueRoute, postServersIdActionsEnableRescueRouteHandler)
  .openapi(postServersIdActionsPoweroffRoute, postServersIdActionsPoweroffRouteHandler)
  .openapi(postServersIdActionsPoweronRoute, postServersIdActionsPoweronRouteHandler)
  .openapi(postServersIdActionsRebootRoute, postServersIdActionsRebootRouteHandler)
  .openapi(postServersIdActionsRebuildRoute, postServersIdActionsRebuildRouteHandler)
  .openapi(
    postServersIdActionsRemoveFromPlacementGroupRoute,
    postServersIdActionsRemoveFromPlacementGroupRouteHandler,
  )
  .openapi(postServersIdActionsRequestConsoleRoute, postServersIdActionsRequestConsoleRouteHandler)
  .openapi(postServersIdActionsResetRoute, postServersIdActionsResetRouteHandler)
  .openapi(postServersIdActionsResetPasswordRoute, postServersIdActionsResetPasswordRouteHandler)
  .openapi(postServersIdActionsShutdownRoute, postServersIdActionsShutdownRouteHandler)
  .openapi(getServersIdActionsActionIdRoute, getServersIdActionsActionIdRouteHandler)
  .openapi(getServersIdMetricsRoute, getServersIdMetricsRouteHandler)
  .openapi(getSshKeysRoute, getSshKeysRouteHandler)
  .openapi(postSshKeysRoute, postSshKeysRouteHandler)
  .openapi(getSshKeysIdRoute, getSshKeysIdRouteHandler)
  .openapi(putSshKeysIdRoute, putSshKeysIdRouteHandler)
  .openapi(deleteSshKeysIdRoute, deleteSshKeysIdRouteHandler)
  .openapi(getVolumesRoute, getVolumesRouteHandler)
  .openapi(postVolumesRoute, postVolumesRouteHandler)
  .openapi(getVolumesActionsRoute, getVolumesActionsRouteHandler)
  .openapi(getVolumesActionsIdRoute, getVolumesActionsIdRouteHandler)
  .openapi(getVolumesIdRoute, getVolumesIdRouteHandler)
  .openapi(putVolumesIdRoute, putVolumesIdRouteHandler)
  .openapi(deleteVolumesIdRoute, deleteVolumesIdRouteHandler)
  .openapi(getVolumesIdActionsRoute, getVolumesIdActionsRouteHandler)
  .openapi(postVolumesIdActionsAttachRoute, postVolumesIdActionsAttachRouteHandler)
  .openapi(
    postVolumesIdActionsChangeProtectionRoute,
    postVolumesIdActionsChangeProtectionRouteHandler,
  )
  .openapi(postVolumesIdActionsDetachRoute, postVolumesIdActionsDetachRouteHandler)
  .openapi(postVolumesIdActionsResizeRoute, postVolumesIdActionsResizeRouteHandler)
  .openapi(getVolumesIdActionsActionIdRoute, getVolumesIdActionsActionIdRouteHandler)
  .openapi(getZonesRoute, getZonesRouteHandler)
  .openapi(postZonesRoute, postZonesRouteHandler)
  .openapi(getZonesIdOrNameRoute, getZonesIdOrNameRouteHandler)
  .openapi(putZonesIdOrNameRoute, putZonesIdOrNameRouteHandler)
  .openapi(deleteZonesIdOrNameRoute, deleteZonesIdOrNameRouteHandler)
  .openapi(getZonesIdOrNameZonefileRoute, getZonesIdOrNameZonefileRouteHandler)
  .openapi(getZonesActionsRoute, getZonesActionsRouteHandler)
  .openapi(getZonesActionsIdRoute, getZonesActionsIdRouteHandler)
  .openapi(getZonesIdOrNameActionsRoute, getZonesIdOrNameActionsRouteHandler)
  .openapi(getZonesIdOrNameActionsActionIdRoute, getZonesIdOrNameActionsActionIdRouteHandler)
  .openapi(
    postZonesIdOrNameActionsChangePrimaryNameserversRoute,
    postZonesIdOrNameActionsChangePrimaryNameserversRouteHandler,
  )
  .openapi(
    postZonesIdOrNameActionsChangeProtectionRoute,
    postZonesIdOrNameActionsChangeProtectionRouteHandler,
  )
  .openapi(postZonesIdOrNameActionsChangeTtlRoute, postZonesIdOrNameActionsChangeTtlRouteHandler)
  .openapi(
    postZonesIdOrNameActionsImportZonefileRoute,
    postZonesIdOrNameActionsImportZonefileRouteHandler,
  )
  .openapi(getZonesIdOrNameRrsetsRoute, getZonesIdOrNameRrsetsRouteHandler)
  .openapi(postZonesIdOrNameRrsetsRoute, postZonesIdOrNameRrsetsRouteHandler)
  .openapi(getZonesIdOrNameRrsetsRrNameRrTypeRoute, getZonesIdOrNameRrsetsRrNameRrTypeRouteHandler)
  .openapi(putZonesIdOrNameRrsetsRrNameRrTypeRoute, putZonesIdOrNameRrsetsRrNameRrTypeRouteHandler)
  .openapi(
    deleteZonesIdOrNameRrsetsRrNameRrTypeRoute,
    deleteZonesIdOrNameRrsetsRrNameRrTypeRouteHandler,
  )
  .openapi(
    postZonesIdOrNameRrsetsRrNameRrTypeActionsChangeProtectionRoute,
    postZonesIdOrNameRrsetsRrNameRrTypeActionsChangeProtectionRouteHandler,
  )
  .openapi(
    postZonesIdOrNameRrsetsRrNameRrTypeActionsChangeTtlRoute,
    postZonesIdOrNameRrsetsRrNameRrTypeActionsChangeTtlRouteHandler,
  )
  .openapi(
    postZonesIdOrNameRrsetsRrNameRrTypeActionsSetRecordsRoute,
    postZonesIdOrNameRrsetsRrNameRrTypeActionsSetRecordsRouteHandler,
  )
  .openapi(
    postZonesIdOrNameRrsetsRrNameRrTypeActionsAddRecordsRoute,
    postZonesIdOrNameRrsetsRrNameRrTypeActionsAddRecordsRouteHandler,
  )
  .openapi(
    postZonesIdOrNameRrsetsRrNameRrTypeActionsRemoveRecordsRoute,
    postZonesIdOrNameRrsetsRrNameRrTypeActionsRemoveRecordsRouteHandler,
  )
  .openapi(
    postZonesIdOrNameRrsetsRrNameRrTypeActionsUpdateRecordsRoute,
    postZonesIdOrNameRrsetsRrNameRrTypeActionsUpdateRecordsRouteHandler,
  )

export default app
