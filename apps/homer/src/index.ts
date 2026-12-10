import { OpenAPIHono } from '@hono/zod-openapi'
import {
  postAuthSessionsRoute,
  deleteAuthSessionsSessionIdRoute,
  getAuthProvidersRoute,
  getAuthOauth2ProviderRedirectRoute,
  getAuthOauth2ProviderCallbackRoute,
  postAuthOauth2TokenRoute,
  getUsersRoute,
  postUsersRoute,
  getUsersUserIdRoute,
  patchUsersUserIdRoute,
  deleteUsersUserIdRoute,
  getMeRoute,
  getMeSettingsRoute,
  putMeSettingsCategoryRoute,
  deleteMeSettingsCategoryRoute,
  getTransactionsRoute,
  postTransactionsSearchRoute,
  postTransactionsMessagesRoute,
  getMessagesMessageIdRoute,
  getMessagesMessageIdDecodedRoute,
  postTransactionsQosRoute,
  postExportsRoute,
  getExportsExportIdRoute,
  getExportsExportIdDownloadRoute,
  postImportsPcapRoute,
  getDashboardsRoute,
  postDashboardsRoute,
  getDashboardsDashboardIdRoute,
  putDashboardsDashboardIdRoute,
  deleteDashboardsDashboardIdRoute,
  postMeDashboardsResetRoute,
  getMappingsRoute,
  postMappingsRoute,
  postMappingsResetRoute,
  getMappingsMappingIdRoute,
  putMappingsMappingIdRoute,
  deleteMappingsMappingIdRoute,
  getMappingsFieldsRoute,
  getHepsubsRoute,
  postHepsubsRoute,
  getHepsubsHepsubIdRoute,
  putHepsubsHepsubIdRoute,
  deleteHepsubsHepsubIdRoute,
  getAliasesRoute,
  postAliasesRoute,
  putAliasesAliasIdRoute,
  deleteAliasesAliasIdRoute,
  getIpaliasesRoute,
  postIpaliasesRoute,
  putIpaliasesAliasIdRoute,
  deleteIpaliasesAliasIdRoute,
  getAdvancedRoute,
  postAdvancedRoute,
  getAdvancedGuidRoute,
  putAdvancedGuidRoute,
  deleteAdvancedGuidRoute,
  getScriptsRoute,
  postScriptsRoute,
  getScriptsScriptIdRoute,
  putScriptsScriptIdRoute,
  deleteScriptsScriptIdRoute,
  getOpenapiJsonRoute,
  getAuthTokensRoute,
  postAuthTokensRoute,
  getAuthTokensTokenIdRoute,
  putAuthTokensTokenIdRoute,
  deleteAuthTokensTokenIdRoute,
  getAgentsSubscriptionsRoute,
  postAgentsSubscriptionsRoute,
  getAgentsSubscriptionsSubscriptionIdRoute,
  putAgentsSubscriptionsSubscriptionIdRoute,
  deleteAgentsSubscriptionsSubscriptionIdRoute,
  getAgentsTypesRoute,
  getAgentsTypesTypeRoute,
  postAgentsSearchRoute,
  getDbNodesRoute,
  getModulesRoute,
  postStatisticsQueryRoute,
  getStatisticsDatabasesRoute,
  getStatisticsMeasurementsRoute,
  getStatisticsMetricsRoute,
  getStatisticsTagsRoute,
  getLogsLokiLabelsRoute,
  getLogsLokiValuesRoute,
  postLogsLokiQueryRoute,
  getIntegrationsGrafanaStatusRoute,
  getIntegrationsGrafanaFoldersRoute,
  getIntegrationsGrafanaDashboardsUidRoute,
  getStreamHepRoute,
} from './routes'
import {
  postAuthSessionsRouteHandler,
  deleteAuthSessionsSessionIdRouteHandler,
  getAuthProvidersRouteHandler,
  getAuthOauth2ProviderRedirectRouteHandler,
  getAuthOauth2ProviderCallbackRouteHandler,
  postAuthOauth2TokenRouteHandler,
  getUsersRouteHandler,
  postUsersRouteHandler,
  getUsersUserIdRouteHandler,
  patchUsersUserIdRouteHandler,
  deleteUsersUserIdRouteHandler,
  getMeRouteHandler,
  getMeSettingsRouteHandler,
  putMeSettingsCategoryRouteHandler,
  deleteMeSettingsCategoryRouteHandler,
  getTransactionsRouteHandler,
  postTransactionsSearchRouteHandler,
  postTransactionsMessagesRouteHandler,
  getMessagesMessageIdRouteHandler,
  getMessagesMessageIdDecodedRouteHandler,
  postTransactionsQosRouteHandler,
  postExportsRouteHandler,
  getExportsExportIdRouteHandler,
  getExportsExportIdDownloadRouteHandler,
  postImportsPcapRouteHandler,
  getDashboardsRouteHandler,
  postDashboardsRouteHandler,
  getDashboardsDashboardIdRouteHandler,
  putDashboardsDashboardIdRouteHandler,
  deleteDashboardsDashboardIdRouteHandler,
  postMeDashboardsResetRouteHandler,
  getMappingsRouteHandler,
  postMappingsRouteHandler,
  postMappingsResetRouteHandler,
  getMappingsMappingIdRouteHandler,
  putMappingsMappingIdRouteHandler,
  deleteMappingsMappingIdRouteHandler,
  getMappingsFieldsRouteHandler,
  getHepsubsRouteHandler,
  postHepsubsRouteHandler,
  getHepsubsHepsubIdRouteHandler,
  putHepsubsHepsubIdRouteHandler,
  deleteHepsubsHepsubIdRouteHandler,
  getAliasesRouteHandler,
  postAliasesRouteHandler,
  putAliasesAliasIdRouteHandler,
  deleteAliasesAliasIdRouteHandler,
  getIpaliasesRouteHandler,
  postIpaliasesRouteHandler,
  putIpaliasesAliasIdRouteHandler,
  deleteIpaliasesAliasIdRouteHandler,
  getAdvancedRouteHandler,
  postAdvancedRouteHandler,
  getAdvancedGuidRouteHandler,
  putAdvancedGuidRouteHandler,
  deleteAdvancedGuidRouteHandler,
  getScriptsRouteHandler,
  postScriptsRouteHandler,
  getScriptsScriptIdRouteHandler,
  putScriptsScriptIdRouteHandler,
  deleteScriptsScriptIdRouteHandler,
  getOpenapiJsonRouteHandler,
  getAuthTokensRouteHandler,
  postAuthTokensRouteHandler,
  getAuthTokensTokenIdRouteHandler,
  putAuthTokensTokenIdRouteHandler,
  deleteAuthTokensTokenIdRouteHandler,
  getAgentsSubscriptionsRouteHandler,
  postAgentsSubscriptionsRouteHandler,
  getAgentsSubscriptionsSubscriptionIdRouteHandler,
  putAgentsSubscriptionsSubscriptionIdRouteHandler,
  deleteAgentsSubscriptionsSubscriptionIdRouteHandler,
  getAgentsTypesRouteHandler,
  getAgentsTypesTypeRouteHandler,
  postAgentsSearchRouteHandler,
  getDbNodesRouteHandler,
  getModulesRouteHandler,
  postStatisticsQueryRouteHandler,
  getStatisticsDatabasesRouteHandler,
  getStatisticsMeasurementsRouteHandler,
  getStatisticsMetricsRouteHandler,
  getStatisticsTagsRouteHandler,
  getLogsLokiLabelsRouteHandler,
  getLogsLokiValuesRouteHandler,
  postLogsLokiQueryRouteHandler,
  getIntegrationsGrafanaStatusRouteHandler,
  getIntegrationsGrafanaFoldersRouteHandler,
  getIntegrationsGrafanaDashboardsUidRouteHandler,
  getStreamHepRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(postAuthSessionsRoute, postAuthSessionsRouteHandler)
  .openapi(deleteAuthSessionsSessionIdRoute, deleteAuthSessionsSessionIdRouteHandler)
  .openapi(getAuthProvidersRoute, getAuthProvidersRouteHandler)
  .openapi(getAuthOauth2ProviderRedirectRoute, getAuthOauth2ProviderRedirectRouteHandler)
  .openapi(getAuthOauth2ProviderCallbackRoute, getAuthOauth2ProviderCallbackRouteHandler)
  .openapi(postAuthOauth2TokenRoute, postAuthOauth2TokenRouteHandler)
  .openapi(getUsersRoute, getUsersRouteHandler)
  .openapi(postUsersRoute, postUsersRouteHandler)
  .openapi(getUsersUserIdRoute, getUsersUserIdRouteHandler)
  .openapi(patchUsersUserIdRoute, patchUsersUserIdRouteHandler)
  .openapi(deleteUsersUserIdRoute, deleteUsersUserIdRouteHandler)
  .openapi(getMeRoute, getMeRouteHandler)
  .openapi(getMeSettingsRoute, getMeSettingsRouteHandler)
  .openapi(putMeSettingsCategoryRoute, putMeSettingsCategoryRouteHandler)
  .openapi(deleteMeSettingsCategoryRoute, deleteMeSettingsCategoryRouteHandler)
  .openapi(getTransactionsRoute, getTransactionsRouteHandler)
  .openapi(postTransactionsSearchRoute, postTransactionsSearchRouteHandler)
  .openapi(postTransactionsMessagesRoute, postTransactionsMessagesRouteHandler)
  .openapi(getMessagesMessageIdRoute, getMessagesMessageIdRouteHandler)
  .openapi(getMessagesMessageIdDecodedRoute, getMessagesMessageIdDecodedRouteHandler)
  .openapi(postTransactionsQosRoute, postTransactionsQosRouteHandler)
  .openapi(postExportsRoute, postExportsRouteHandler)
  .openapi(getExportsExportIdRoute, getExportsExportIdRouteHandler)
  .openapi(getExportsExportIdDownloadRoute, getExportsExportIdDownloadRouteHandler)
  .openapi(postImportsPcapRoute, postImportsPcapRouteHandler)
  .openapi(getDashboardsRoute, getDashboardsRouteHandler)
  .openapi(postDashboardsRoute, postDashboardsRouteHandler)
  .openapi(getDashboardsDashboardIdRoute, getDashboardsDashboardIdRouteHandler)
  .openapi(putDashboardsDashboardIdRoute, putDashboardsDashboardIdRouteHandler)
  .openapi(deleteDashboardsDashboardIdRoute, deleteDashboardsDashboardIdRouteHandler)
  .openapi(postMeDashboardsResetRoute, postMeDashboardsResetRouteHandler)
  .openapi(getMappingsRoute, getMappingsRouteHandler)
  .openapi(postMappingsRoute, postMappingsRouteHandler)
  .openapi(postMappingsResetRoute, postMappingsResetRouteHandler)
  .openapi(getMappingsMappingIdRoute, getMappingsMappingIdRouteHandler)
  .openapi(putMappingsMappingIdRoute, putMappingsMappingIdRouteHandler)
  .openapi(deleteMappingsMappingIdRoute, deleteMappingsMappingIdRouteHandler)
  .openapi(getMappingsFieldsRoute, getMappingsFieldsRouteHandler)
  .openapi(getHepsubsRoute, getHepsubsRouteHandler)
  .openapi(postHepsubsRoute, postHepsubsRouteHandler)
  .openapi(getHepsubsHepsubIdRoute, getHepsubsHepsubIdRouteHandler)
  .openapi(putHepsubsHepsubIdRoute, putHepsubsHepsubIdRouteHandler)
  .openapi(deleteHepsubsHepsubIdRoute, deleteHepsubsHepsubIdRouteHandler)
  .openapi(getAliasesRoute, getAliasesRouteHandler)
  .openapi(postAliasesRoute, postAliasesRouteHandler)
  .openapi(putAliasesAliasIdRoute, putAliasesAliasIdRouteHandler)
  .openapi(deleteAliasesAliasIdRoute, deleteAliasesAliasIdRouteHandler)
  .openapi(getIpaliasesRoute, getIpaliasesRouteHandler)
  .openapi(postIpaliasesRoute, postIpaliasesRouteHandler)
  .openapi(putIpaliasesAliasIdRoute, putIpaliasesAliasIdRouteHandler)
  .openapi(deleteIpaliasesAliasIdRoute, deleteIpaliasesAliasIdRouteHandler)
  .openapi(getAdvancedRoute, getAdvancedRouteHandler)
  .openapi(postAdvancedRoute, postAdvancedRouteHandler)
  .openapi(getAdvancedGuidRoute, getAdvancedGuidRouteHandler)
  .openapi(putAdvancedGuidRoute, putAdvancedGuidRouteHandler)
  .openapi(deleteAdvancedGuidRoute, deleteAdvancedGuidRouteHandler)
  .openapi(getScriptsRoute, getScriptsRouteHandler)
  .openapi(postScriptsRoute, postScriptsRouteHandler)
  .openapi(getScriptsScriptIdRoute, getScriptsScriptIdRouteHandler)
  .openapi(putScriptsScriptIdRoute, putScriptsScriptIdRouteHandler)
  .openapi(deleteScriptsScriptIdRoute, deleteScriptsScriptIdRouteHandler)
  .openapi(getOpenapiJsonRoute, getOpenapiJsonRouteHandler)
  .openapi(getAuthTokensRoute, getAuthTokensRouteHandler)
  .openapi(postAuthTokensRoute, postAuthTokensRouteHandler)
  .openapi(getAuthTokensTokenIdRoute, getAuthTokensTokenIdRouteHandler)
  .openapi(putAuthTokensTokenIdRoute, putAuthTokensTokenIdRouteHandler)
  .openapi(deleteAuthTokensTokenIdRoute, deleteAuthTokensTokenIdRouteHandler)
  .openapi(getAgentsSubscriptionsRoute, getAgentsSubscriptionsRouteHandler)
  .openapi(postAgentsSubscriptionsRoute, postAgentsSubscriptionsRouteHandler)
  .openapi(
    getAgentsSubscriptionsSubscriptionIdRoute,
    getAgentsSubscriptionsSubscriptionIdRouteHandler,
  )
  .openapi(
    putAgentsSubscriptionsSubscriptionIdRoute,
    putAgentsSubscriptionsSubscriptionIdRouteHandler,
  )
  .openapi(
    deleteAgentsSubscriptionsSubscriptionIdRoute,
    deleteAgentsSubscriptionsSubscriptionIdRouteHandler,
  )
  .openapi(getAgentsTypesRoute, getAgentsTypesRouteHandler)
  .openapi(getAgentsTypesTypeRoute, getAgentsTypesTypeRouteHandler)
  .openapi(postAgentsSearchRoute, postAgentsSearchRouteHandler)
  .openapi(getDbNodesRoute, getDbNodesRouteHandler)
  .openapi(getModulesRoute, getModulesRouteHandler)
  .openapi(postStatisticsQueryRoute, postStatisticsQueryRouteHandler)
  .openapi(getStatisticsDatabasesRoute, getStatisticsDatabasesRouteHandler)
  .openapi(getStatisticsMeasurementsRoute, getStatisticsMeasurementsRouteHandler)
  .openapi(getStatisticsMetricsRoute, getStatisticsMetricsRouteHandler)
  .openapi(getStatisticsTagsRoute, getStatisticsTagsRouteHandler)
  .openapi(getLogsLokiLabelsRoute, getLogsLokiLabelsRouteHandler)
  .openapi(getLogsLokiValuesRoute, getLogsLokiValuesRouteHandler)
  .openapi(postLogsLokiQueryRoute, postLogsLokiQueryRouteHandler)
  .openapi(getIntegrationsGrafanaStatusRoute, getIntegrationsGrafanaStatusRouteHandler)
  .openapi(getIntegrationsGrafanaFoldersRoute, getIntegrationsGrafanaFoldersRouteHandler)
  .openapi(
    getIntegrationsGrafanaDashboardsUidRoute,
    getIntegrationsGrafanaDashboardsUidRouteHandler,
  )
  .openapi(getStreamHepRoute, getStreamHepRouteHandler)

export default app
