import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getCatalogRoute,
  getCatalogProviderRoute,
  getCatalogProviderFunctionsRoute,
  getCatalogProviderFunctionsNameRoute,
  getProvidersRoute,
  getProvidersProviderRoute,
  getProvidersProviderTemplatesRoute,
  getIntegrationsRoute,
  postIntegrationsRoute,
  postIntegrationsQuickstartRoute,
  getIntegrationsUniqueKeyRoute,
  patchIntegrationsUniqueKeyRoute,
  deleteIntegrationsUniqueKeyRoute,
  getIntegrationsUniqueKeyFunctionsRoute,
  getIntegrationsUniqueKeyFunctionsNameRoute,
  deleteIntegrationsUniqueKeyFunctionsNameRoute,
  getIntegrationsUniqueKeyFunctionsNameCodeRoute,
  getConnectionRoute,
  postConnectionRoute,
  getConnectionConnectionIdRoute,
  deleteConnectionConnectionIdRoute,
  postConnectionMetadataRoute,
  patchConnectionMetadataRoute,
  postConnectionConnectionIdMetadataRoute,
  patchConnectionConnectionIdMetadataRoute,
  getConnectionsRoute,
  postConnectionsRoute,
  getConnectionsConnectionIdRoute,
  patchConnectionsConnectionIdRoute,
  deleteConnectionsConnectionIdRoute,
  postConnectionsMetadataRoute,
  patchConnectionsMetadataRoute,
  getScriptsConfigRoute,
  postFunctionsCompileRoute,
  postFunctionsDryrunsRoute,
  getFunctionsDryrunsIdRoute,
  postFunctionsDeploymentsRoute,
  getFunctionsDeploymentsIdRoute,
  getRecordsRoute,
  patchRecordsPruneRoute,
  postSyncTriggerRoute,
  postSyncStartRoute,
  postSyncPauseRoute,
  getSyncStatusRoute,
  postSyncNameVariantVariantRoute,
  deleteSyncNameVariantVariantRoute,
  getActionActionIdRoute,
  putSyncUpdateConnectionFrequencyRoute,
  postConnectionsConnectionIdToolsNameCallsRoute,
  postActionTriggerRoute,
  getEnvironmentsRoute,
  postEnvironmentsRoute,
  getEnvironmentsEnvironmentUuidRoute,
  patchEnvironmentsEnvironmentUuidRoute,
  deleteEnvironmentsEnvironmentUuidRoute,
  getEnvironmentsEnvironmentUuidApiKeysRoute,
  postEnvironmentsEnvironmentUuidApiKeysRoute,
  getEnvironmentsEnvironmentUuidApiKeysKeyUuidRoute,
  patchEnvironmentsEnvironmentUuidApiKeysKeyUuidRoute,
  deleteEnvironmentsEnvironmentUuidApiKeysKeyUuidRoute,
  getEnvironmentVariablesRoute,
  postEnvironmentWebhookSigningKeyRotateRoute,
  getProxyAnyPathRoute,
  postProxyAnyPathRoute,
  putProxyAnyPathRoute,
  patchProxyAnyPathRoute,
  deleteProxyAnyPathRoute,
  postConnectSessionsRoute,
  postConnectSessionsReconnectRoute,
  getConnectSessionRoute,
  deleteConnectSessionRoute,
} from './routes'
import {
  getCatalogRouteHandler,
  getCatalogProviderRouteHandler,
  getCatalogProviderFunctionsRouteHandler,
  getCatalogProviderFunctionsNameRouteHandler,
  getProvidersRouteHandler,
  getProvidersProviderRouteHandler,
  getProvidersProviderTemplatesRouteHandler,
  getIntegrationsRouteHandler,
  postIntegrationsRouteHandler,
  postIntegrationsQuickstartRouteHandler,
  getIntegrationsUniqueKeyRouteHandler,
  patchIntegrationsUniqueKeyRouteHandler,
  deleteIntegrationsUniqueKeyRouteHandler,
  getIntegrationsUniqueKeyFunctionsRouteHandler,
  getIntegrationsUniqueKeyFunctionsNameRouteHandler,
  deleteIntegrationsUniqueKeyFunctionsNameRouteHandler,
  getIntegrationsUniqueKeyFunctionsNameCodeRouteHandler,
  getConnectionRouteHandler,
  postConnectionRouteHandler,
  getConnectionConnectionIdRouteHandler,
  deleteConnectionConnectionIdRouteHandler,
  postConnectionMetadataRouteHandler,
  patchConnectionMetadataRouteHandler,
  postConnectionConnectionIdMetadataRouteHandler,
  patchConnectionConnectionIdMetadataRouteHandler,
  getConnectionsRouteHandler,
  postConnectionsRouteHandler,
  getConnectionsConnectionIdRouteHandler,
  patchConnectionsConnectionIdRouteHandler,
  deleteConnectionsConnectionIdRouteHandler,
  postConnectionsMetadataRouteHandler,
  patchConnectionsMetadataRouteHandler,
  getScriptsConfigRouteHandler,
  postFunctionsCompileRouteHandler,
  postFunctionsDryrunsRouteHandler,
  getFunctionsDryrunsIdRouteHandler,
  postFunctionsDeploymentsRouteHandler,
  getFunctionsDeploymentsIdRouteHandler,
  getRecordsRouteHandler,
  patchRecordsPruneRouteHandler,
  postSyncTriggerRouteHandler,
  postSyncStartRouteHandler,
  postSyncPauseRouteHandler,
  getSyncStatusRouteHandler,
  postSyncNameVariantVariantRouteHandler,
  deleteSyncNameVariantVariantRouteHandler,
  getActionActionIdRouteHandler,
  putSyncUpdateConnectionFrequencyRouteHandler,
  postConnectionsConnectionIdToolsNameCallsRouteHandler,
  postActionTriggerRouteHandler,
  getEnvironmentsRouteHandler,
  postEnvironmentsRouteHandler,
  getEnvironmentsEnvironmentUuidRouteHandler,
  patchEnvironmentsEnvironmentUuidRouteHandler,
  deleteEnvironmentsEnvironmentUuidRouteHandler,
  getEnvironmentsEnvironmentUuidApiKeysRouteHandler,
  postEnvironmentsEnvironmentUuidApiKeysRouteHandler,
  getEnvironmentsEnvironmentUuidApiKeysKeyUuidRouteHandler,
  patchEnvironmentsEnvironmentUuidApiKeysKeyUuidRouteHandler,
  deleteEnvironmentsEnvironmentUuidApiKeysKeyUuidRouteHandler,
  getEnvironmentVariablesRouteHandler,
  postEnvironmentWebhookSigningKeyRotateRouteHandler,
  getProxyAnyPathRouteHandler,
  postProxyAnyPathRouteHandler,
  putProxyAnyPathRouteHandler,
  patchProxyAnyPathRouteHandler,
  deleteProxyAnyPathRouteHandler,
  postConnectSessionsRouteHandler,
  postConnectSessionsReconnectRouteHandler,
  getConnectSessionRouteHandler,
  deleteConnectSessionRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getCatalogRoute, getCatalogRouteHandler)
  .openapi(getCatalogProviderRoute, getCatalogProviderRouteHandler)
  .openapi(getCatalogProviderFunctionsRoute, getCatalogProviderFunctionsRouteHandler)
  .openapi(getCatalogProviderFunctionsNameRoute, getCatalogProviderFunctionsNameRouteHandler)
  .openapi(getProvidersRoute, getProvidersRouteHandler)
  .openapi(getProvidersProviderRoute, getProvidersProviderRouteHandler)
  .openapi(getProvidersProviderTemplatesRoute, getProvidersProviderTemplatesRouteHandler)
  .openapi(getIntegrationsRoute, getIntegrationsRouteHandler)
  .openapi(postIntegrationsRoute, postIntegrationsRouteHandler)
  .openapi(postIntegrationsQuickstartRoute, postIntegrationsQuickstartRouteHandler)
  .openapi(getIntegrationsUniqueKeyRoute, getIntegrationsUniqueKeyRouteHandler)
  .openapi(patchIntegrationsUniqueKeyRoute, patchIntegrationsUniqueKeyRouteHandler)
  .openapi(deleteIntegrationsUniqueKeyRoute, deleteIntegrationsUniqueKeyRouteHandler)
  .openapi(getIntegrationsUniqueKeyFunctionsRoute, getIntegrationsUniqueKeyFunctionsRouteHandler)
  .openapi(
    getIntegrationsUniqueKeyFunctionsNameRoute,
    getIntegrationsUniqueKeyFunctionsNameRouteHandler,
  )
  .openapi(
    deleteIntegrationsUniqueKeyFunctionsNameRoute,
    deleteIntegrationsUniqueKeyFunctionsNameRouteHandler,
  )
  .openapi(
    getIntegrationsUniqueKeyFunctionsNameCodeRoute,
    getIntegrationsUniqueKeyFunctionsNameCodeRouteHandler,
  )
  .openapi(getConnectionRoute, getConnectionRouteHandler)
  .openapi(postConnectionRoute, postConnectionRouteHandler)
  .openapi(getConnectionConnectionIdRoute, getConnectionConnectionIdRouteHandler)
  .openapi(deleteConnectionConnectionIdRoute, deleteConnectionConnectionIdRouteHandler)
  .openapi(postConnectionMetadataRoute, postConnectionMetadataRouteHandler)
  .openapi(patchConnectionMetadataRoute, patchConnectionMetadataRouteHandler)
  .openapi(postConnectionConnectionIdMetadataRoute, postConnectionConnectionIdMetadataRouteHandler)
  .openapi(
    patchConnectionConnectionIdMetadataRoute,
    patchConnectionConnectionIdMetadataRouteHandler,
  )
  .openapi(getConnectionsRoute, getConnectionsRouteHandler)
  .openapi(postConnectionsRoute, postConnectionsRouteHandler)
  .openapi(getConnectionsConnectionIdRoute, getConnectionsConnectionIdRouteHandler)
  .openapi(patchConnectionsConnectionIdRoute, patchConnectionsConnectionIdRouteHandler)
  .openapi(deleteConnectionsConnectionIdRoute, deleteConnectionsConnectionIdRouteHandler)
  .openapi(postConnectionsMetadataRoute, postConnectionsMetadataRouteHandler)
  .openapi(patchConnectionsMetadataRoute, patchConnectionsMetadataRouteHandler)
  .openapi(getScriptsConfigRoute, getScriptsConfigRouteHandler)
  .openapi(postFunctionsCompileRoute, postFunctionsCompileRouteHandler)
  .openapi(postFunctionsDryrunsRoute, postFunctionsDryrunsRouteHandler)
  .openapi(getFunctionsDryrunsIdRoute, getFunctionsDryrunsIdRouteHandler)
  .openapi(postFunctionsDeploymentsRoute, postFunctionsDeploymentsRouteHandler)
  .openapi(getFunctionsDeploymentsIdRoute, getFunctionsDeploymentsIdRouteHandler)
  .openapi(getRecordsRoute, getRecordsRouteHandler)
  .openapi(patchRecordsPruneRoute, patchRecordsPruneRouteHandler)
  .openapi(postSyncTriggerRoute, postSyncTriggerRouteHandler)
  .openapi(postSyncStartRoute, postSyncStartRouteHandler)
  .openapi(postSyncPauseRoute, postSyncPauseRouteHandler)
  .openapi(getSyncStatusRoute, getSyncStatusRouteHandler)
  .openapi(postSyncNameVariantVariantRoute, postSyncNameVariantVariantRouteHandler)
  .openapi(deleteSyncNameVariantVariantRoute, deleteSyncNameVariantVariantRouteHandler)
  .openapi(getActionActionIdRoute, getActionActionIdRouteHandler)
  .openapi(putSyncUpdateConnectionFrequencyRoute, putSyncUpdateConnectionFrequencyRouteHandler)
  .openapi(
    postConnectionsConnectionIdToolsNameCallsRoute,
    postConnectionsConnectionIdToolsNameCallsRouteHandler,
  )
  .openapi(postActionTriggerRoute, postActionTriggerRouteHandler)
  .openapi(getEnvironmentsRoute, getEnvironmentsRouteHandler)
  .openapi(postEnvironmentsRoute, postEnvironmentsRouteHandler)
  .openapi(getEnvironmentsEnvironmentUuidRoute, getEnvironmentsEnvironmentUuidRouteHandler)
  .openapi(patchEnvironmentsEnvironmentUuidRoute, patchEnvironmentsEnvironmentUuidRouteHandler)
  .openapi(deleteEnvironmentsEnvironmentUuidRoute, deleteEnvironmentsEnvironmentUuidRouteHandler)
  .openapi(
    getEnvironmentsEnvironmentUuidApiKeysRoute,
    getEnvironmentsEnvironmentUuidApiKeysRouteHandler,
  )
  .openapi(
    postEnvironmentsEnvironmentUuidApiKeysRoute,
    postEnvironmentsEnvironmentUuidApiKeysRouteHandler,
  )
  .openapi(
    getEnvironmentsEnvironmentUuidApiKeysKeyUuidRoute,
    getEnvironmentsEnvironmentUuidApiKeysKeyUuidRouteHandler,
  )
  .openapi(
    patchEnvironmentsEnvironmentUuidApiKeysKeyUuidRoute,
    patchEnvironmentsEnvironmentUuidApiKeysKeyUuidRouteHandler,
  )
  .openapi(
    deleteEnvironmentsEnvironmentUuidApiKeysKeyUuidRoute,
    deleteEnvironmentsEnvironmentUuidApiKeysKeyUuidRouteHandler,
  )
  .openapi(getEnvironmentVariablesRoute, getEnvironmentVariablesRouteHandler)
  .openapi(
    postEnvironmentWebhookSigningKeyRotateRoute,
    postEnvironmentWebhookSigningKeyRotateRouteHandler,
  )
  .openapi(getProxyAnyPathRoute, getProxyAnyPathRouteHandler)
  .openapi(postProxyAnyPathRoute, postProxyAnyPathRouteHandler)
  .openapi(putProxyAnyPathRoute, putProxyAnyPathRouteHandler)
  .openapi(patchProxyAnyPathRoute, patchProxyAnyPathRouteHandler)
  .openapi(deleteProxyAnyPathRoute, deleteProxyAnyPathRouteHandler)
  .openapi(postConnectSessionsRoute, postConnectSessionsRouteHandler)
  .openapi(postConnectSessionsReconnectRoute, postConnectSessionsReconnectRouteHandler)
  .openapi(getConnectSessionRoute, getConnectSessionRouteHandler)
  .openapi(deleteConnectSessionRoute, deleteConnectSessionRouteHandler)

export default app
