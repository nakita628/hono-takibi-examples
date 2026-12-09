import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getCollectionsRoute,
  postCollectionsRoute,
  getCollectionsCollectionNameRoute,
  patchCollectionsCollectionNameRoute,
  deleteCollectionsCollectionNameRoute,
  postCollectionsCollectionNameDocumentsRoute,
  patchCollectionsCollectionNameDocumentsRoute,
  deleteCollectionsCollectionNameDocumentsRoute,
  getCollectionsCollectionNameDocumentsSearchRoute,
  getSynonymSetsRoute,
  getSynonymSetsSynonymSetNameRoute,
  putSynonymSetsSynonymSetNameRoute,
  deleteSynonymSetsSynonymSetNameRoute,
  getSynonymSetsSynonymSetNameItemsRoute,
  getSynonymSetsSynonymSetNameItemsItemIdRoute,
  putSynonymSetsSynonymSetNameItemsItemIdRoute,
  deleteSynonymSetsSynonymSetNameItemsItemIdRoute,
  getCurationSetsRoute,
  getCurationSetsCurationSetNameRoute,
  putCurationSetsCurationSetNameRoute,
  deleteCurationSetsCurationSetNameRoute,
  getCurationSetsCurationSetNameItemsRoute,
  getCurationSetsCurationSetNameItemsItemIdRoute,
  putCurationSetsCurationSetNameItemsItemIdRoute,
  deleteCurationSetsCurationSetNameItemsItemIdRoute,
  getCollectionsCollectionNameDocumentsExportRoute,
  postCollectionsCollectionNameDocumentsImportRoute,
  getCollectionsCollectionNameDocumentsDocumentIdRoute,
  patchCollectionsCollectionNameDocumentsDocumentIdRoute,
  deleteCollectionsCollectionNameDocumentsDocumentIdRoute,
  getConversationsModelsRoute,
  postConversationsModelsRoute,
  getConversationsModelsModelIdRoute,
  putConversationsModelsModelIdRoute,
  deleteConversationsModelsModelIdRoute,
  getKeysRoute,
  postKeysRoute,
  getKeysKeyIdRoute,
  deleteKeysKeyIdRoute,
  getAliasesRoute,
  putAliasesAliasNameRoute,
  getAliasesAliasNameRoute,
  deleteAliasesAliasNameRoute,
  getDebugRoute,
  getHealthRoute,
  getOperationsSchemaChangesRoute,
  postOperationsSnapshotRoute,
  postOperationsVoteRoute,
  postOperationsCacheClearRoute,
  postOperationsDbCompactRoute,
  postConfigRoute,
  postMultiSearchRoute,
  postAnalyticsEventsRoute,
  getAnalyticsEventsRoute,
  postAnalyticsFlushRoute,
  getAnalyticsStatusRoute,
  postAnalyticsRulesRoute,
  getAnalyticsRulesRoute,
  putAnalyticsRulesRuleNameRoute,
  getAnalyticsRulesRuleNameRoute,
  deleteAnalyticsRulesRuleNameRoute,
  getMetricsJsonRoute,
  getStatsJsonRoute,
  getStopwordsRoute,
  putStopwordsSetIdRoute,
  getStopwordsSetIdRoute,
  deleteStopwordsSetIdRoute,
  getPresetsRoute,
  getPresetsPresetIdRoute,
  putPresetsPresetIdRoute,
  deletePresetsPresetIdRoute,
  getStemmingDictionariesRoute,
  getStemmingDictionariesDictionaryIdRoute,
  postStemmingDictionariesImportRoute,
  getNlSearchModelsRoute,
  postNlSearchModelsRoute,
  getNlSearchModelsModelIdRoute,
  putNlSearchModelsModelIdRoute,
  deleteNlSearchModelsModelIdRoute,
} from './routes'
import {
  getCollectionsRouteHandler,
  postCollectionsRouteHandler,
  getCollectionsCollectionNameRouteHandler,
  patchCollectionsCollectionNameRouteHandler,
  deleteCollectionsCollectionNameRouteHandler,
  postCollectionsCollectionNameDocumentsRouteHandler,
  patchCollectionsCollectionNameDocumentsRouteHandler,
  deleteCollectionsCollectionNameDocumentsRouteHandler,
  getCollectionsCollectionNameDocumentsSearchRouteHandler,
  getSynonymSetsRouteHandler,
  getSynonymSetsSynonymSetNameRouteHandler,
  putSynonymSetsSynonymSetNameRouteHandler,
  deleteSynonymSetsSynonymSetNameRouteHandler,
  getSynonymSetsSynonymSetNameItemsRouteHandler,
  getSynonymSetsSynonymSetNameItemsItemIdRouteHandler,
  putSynonymSetsSynonymSetNameItemsItemIdRouteHandler,
  deleteSynonymSetsSynonymSetNameItemsItemIdRouteHandler,
  getCurationSetsRouteHandler,
  getCurationSetsCurationSetNameRouteHandler,
  putCurationSetsCurationSetNameRouteHandler,
  deleteCurationSetsCurationSetNameRouteHandler,
  getCurationSetsCurationSetNameItemsRouteHandler,
  getCurationSetsCurationSetNameItemsItemIdRouteHandler,
  putCurationSetsCurationSetNameItemsItemIdRouteHandler,
  deleteCurationSetsCurationSetNameItemsItemIdRouteHandler,
  getCollectionsCollectionNameDocumentsExportRouteHandler,
  postCollectionsCollectionNameDocumentsImportRouteHandler,
  getCollectionsCollectionNameDocumentsDocumentIdRouteHandler,
  patchCollectionsCollectionNameDocumentsDocumentIdRouteHandler,
  deleteCollectionsCollectionNameDocumentsDocumentIdRouteHandler,
  getConversationsModelsRouteHandler,
  postConversationsModelsRouteHandler,
  getConversationsModelsModelIdRouteHandler,
  putConversationsModelsModelIdRouteHandler,
  deleteConversationsModelsModelIdRouteHandler,
  getKeysRouteHandler,
  postKeysRouteHandler,
  getKeysKeyIdRouteHandler,
  deleteKeysKeyIdRouteHandler,
  getAliasesRouteHandler,
  putAliasesAliasNameRouteHandler,
  getAliasesAliasNameRouteHandler,
  deleteAliasesAliasNameRouteHandler,
  getDebugRouteHandler,
  getHealthRouteHandler,
  getOperationsSchemaChangesRouteHandler,
  postOperationsSnapshotRouteHandler,
  postOperationsVoteRouteHandler,
  postOperationsCacheClearRouteHandler,
  postOperationsDbCompactRouteHandler,
  postConfigRouteHandler,
  postMultiSearchRouteHandler,
  postAnalyticsEventsRouteHandler,
  getAnalyticsEventsRouteHandler,
  postAnalyticsFlushRouteHandler,
  getAnalyticsStatusRouteHandler,
  postAnalyticsRulesRouteHandler,
  getAnalyticsRulesRouteHandler,
  putAnalyticsRulesRuleNameRouteHandler,
  getAnalyticsRulesRuleNameRouteHandler,
  deleteAnalyticsRulesRuleNameRouteHandler,
  getMetricsJsonRouteHandler,
  getStatsJsonRouteHandler,
  getStopwordsRouteHandler,
  putStopwordsSetIdRouteHandler,
  getStopwordsSetIdRouteHandler,
  deleteStopwordsSetIdRouteHandler,
  getPresetsRouteHandler,
  getPresetsPresetIdRouteHandler,
  putPresetsPresetIdRouteHandler,
  deletePresetsPresetIdRouteHandler,
  getStemmingDictionariesRouteHandler,
  getStemmingDictionariesDictionaryIdRouteHandler,
  postStemmingDictionariesImportRouteHandler,
  getNlSearchModelsRouteHandler,
  postNlSearchModelsRouteHandler,
  getNlSearchModelsModelIdRouteHandler,
  putNlSearchModelsModelIdRouteHandler,
  deleteNlSearchModelsModelIdRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getCollectionsRoute, getCollectionsRouteHandler)
  .openapi(postCollectionsRoute, postCollectionsRouteHandler)
  .openapi(getCollectionsCollectionNameRoute, getCollectionsCollectionNameRouteHandler)
  .openapi(patchCollectionsCollectionNameRoute, patchCollectionsCollectionNameRouteHandler)
  .openapi(deleteCollectionsCollectionNameRoute, deleteCollectionsCollectionNameRouteHandler)
  .openapi(
    postCollectionsCollectionNameDocumentsRoute,
    postCollectionsCollectionNameDocumentsRouteHandler,
  )
  .openapi(
    patchCollectionsCollectionNameDocumentsRoute,
    patchCollectionsCollectionNameDocumentsRouteHandler,
  )
  .openapi(
    deleteCollectionsCollectionNameDocumentsRoute,
    deleteCollectionsCollectionNameDocumentsRouteHandler,
  )
  .openapi(
    getCollectionsCollectionNameDocumentsSearchRoute,
    getCollectionsCollectionNameDocumentsSearchRouteHandler,
  )
  .openapi(getSynonymSetsRoute, getSynonymSetsRouteHandler)
  .openapi(getSynonymSetsSynonymSetNameRoute, getSynonymSetsSynonymSetNameRouteHandler)
  .openapi(putSynonymSetsSynonymSetNameRoute, putSynonymSetsSynonymSetNameRouteHandler)
  .openapi(deleteSynonymSetsSynonymSetNameRoute, deleteSynonymSetsSynonymSetNameRouteHandler)
  .openapi(getSynonymSetsSynonymSetNameItemsRoute, getSynonymSetsSynonymSetNameItemsRouteHandler)
  .openapi(
    getSynonymSetsSynonymSetNameItemsItemIdRoute,
    getSynonymSetsSynonymSetNameItemsItemIdRouteHandler,
  )
  .openapi(
    putSynonymSetsSynonymSetNameItemsItemIdRoute,
    putSynonymSetsSynonymSetNameItemsItemIdRouteHandler,
  )
  .openapi(
    deleteSynonymSetsSynonymSetNameItemsItemIdRoute,
    deleteSynonymSetsSynonymSetNameItemsItemIdRouteHandler,
  )
  .openapi(getCurationSetsRoute, getCurationSetsRouteHandler)
  .openapi(getCurationSetsCurationSetNameRoute, getCurationSetsCurationSetNameRouteHandler)
  .openapi(putCurationSetsCurationSetNameRoute, putCurationSetsCurationSetNameRouteHandler)
  .openapi(deleteCurationSetsCurationSetNameRoute, deleteCurationSetsCurationSetNameRouteHandler)
  .openapi(
    getCurationSetsCurationSetNameItemsRoute,
    getCurationSetsCurationSetNameItemsRouteHandler,
  )
  .openapi(
    getCurationSetsCurationSetNameItemsItemIdRoute,
    getCurationSetsCurationSetNameItemsItemIdRouteHandler,
  )
  .openapi(
    putCurationSetsCurationSetNameItemsItemIdRoute,
    putCurationSetsCurationSetNameItemsItemIdRouteHandler,
  )
  .openapi(
    deleteCurationSetsCurationSetNameItemsItemIdRoute,
    deleteCurationSetsCurationSetNameItemsItemIdRouteHandler,
  )
  .openapi(
    getCollectionsCollectionNameDocumentsExportRoute,
    getCollectionsCollectionNameDocumentsExportRouteHandler,
  )
  .openapi(
    postCollectionsCollectionNameDocumentsImportRoute,
    postCollectionsCollectionNameDocumentsImportRouteHandler,
  )
  .openapi(
    getCollectionsCollectionNameDocumentsDocumentIdRoute,
    getCollectionsCollectionNameDocumentsDocumentIdRouteHandler,
  )
  .openapi(
    patchCollectionsCollectionNameDocumentsDocumentIdRoute,
    patchCollectionsCollectionNameDocumentsDocumentIdRouteHandler,
  )
  .openapi(
    deleteCollectionsCollectionNameDocumentsDocumentIdRoute,
    deleteCollectionsCollectionNameDocumentsDocumentIdRouteHandler,
  )
  .openapi(getConversationsModelsRoute, getConversationsModelsRouteHandler)
  .openapi(postConversationsModelsRoute, postConversationsModelsRouteHandler)
  .openapi(getConversationsModelsModelIdRoute, getConversationsModelsModelIdRouteHandler)
  .openapi(putConversationsModelsModelIdRoute, putConversationsModelsModelIdRouteHandler)
  .openapi(deleteConversationsModelsModelIdRoute, deleteConversationsModelsModelIdRouteHandler)
  .openapi(getKeysRoute, getKeysRouteHandler)
  .openapi(postKeysRoute, postKeysRouteHandler)
  .openapi(getKeysKeyIdRoute, getKeysKeyIdRouteHandler)
  .openapi(deleteKeysKeyIdRoute, deleteKeysKeyIdRouteHandler)
  .openapi(getAliasesRoute, getAliasesRouteHandler)
  .openapi(putAliasesAliasNameRoute, putAliasesAliasNameRouteHandler)
  .openapi(getAliasesAliasNameRoute, getAliasesAliasNameRouteHandler)
  .openapi(deleteAliasesAliasNameRoute, deleteAliasesAliasNameRouteHandler)
  .openapi(getDebugRoute, getDebugRouteHandler)
  .openapi(getHealthRoute, getHealthRouteHandler)
  .openapi(getOperationsSchemaChangesRoute, getOperationsSchemaChangesRouteHandler)
  .openapi(postOperationsSnapshotRoute, postOperationsSnapshotRouteHandler)
  .openapi(postOperationsVoteRoute, postOperationsVoteRouteHandler)
  .openapi(postOperationsCacheClearRoute, postOperationsCacheClearRouteHandler)
  .openapi(postOperationsDbCompactRoute, postOperationsDbCompactRouteHandler)
  .openapi(postConfigRoute, postConfigRouteHandler)
  .openapi(postMultiSearchRoute, postMultiSearchRouteHandler)
  .openapi(postAnalyticsEventsRoute, postAnalyticsEventsRouteHandler)
  .openapi(getAnalyticsEventsRoute, getAnalyticsEventsRouteHandler)
  .openapi(postAnalyticsFlushRoute, postAnalyticsFlushRouteHandler)
  .openapi(getAnalyticsStatusRoute, getAnalyticsStatusRouteHandler)
  .openapi(postAnalyticsRulesRoute, postAnalyticsRulesRouteHandler)
  .openapi(getAnalyticsRulesRoute, getAnalyticsRulesRouteHandler)
  .openapi(putAnalyticsRulesRuleNameRoute, putAnalyticsRulesRuleNameRouteHandler)
  .openapi(getAnalyticsRulesRuleNameRoute, getAnalyticsRulesRuleNameRouteHandler)
  .openapi(deleteAnalyticsRulesRuleNameRoute, deleteAnalyticsRulesRuleNameRouteHandler)
  .openapi(getMetricsJsonRoute, getMetricsJsonRouteHandler)
  .openapi(getStatsJsonRoute, getStatsJsonRouteHandler)
  .openapi(getStopwordsRoute, getStopwordsRouteHandler)
  .openapi(putStopwordsSetIdRoute, putStopwordsSetIdRouteHandler)
  .openapi(getStopwordsSetIdRoute, getStopwordsSetIdRouteHandler)
  .openapi(deleteStopwordsSetIdRoute, deleteStopwordsSetIdRouteHandler)
  .openapi(getPresetsRoute, getPresetsRouteHandler)
  .openapi(getPresetsPresetIdRoute, getPresetsPresetIdRouteHandler)
  .openapi(putPresetsPresetIdRoute, putPresetsPresetIdRouteHandler)
  .openapi(deletePresetsPresetIdRoute, deletePresetsPresetIdRouteHandler)
  .openapi(getStemmingDictionariesRoute, getStemmingDictionariesRouteHandler)
  .openapi(
    getStemmingDictionariesDictionaryIdRoute,
    getStemmingDictionariesDictionaryIdRouteHandler,
  )
  .openapi(postStemmingDictionariesImportRoute, postStemmingDictionariesImportRouteHandler)
  .openapi(getNlSearchModelsRoute, getNlSearchModelsRouteHandler)
  .openapi(postNlSearchModelsRoute, postNlSearchModelsRouteHandler)
  .openapi(getNlSearchModelsModelIdRoute, getNlSearchModelsModelIdRouteHandler)
  .openapi(putNlSearchModelsModelIdRoute, putNlSearchModelsModelIdRouteHandler)
  .openapi(deleteNlSearchModelsModelIdRoute, deleteNlSearchModelsModelIdRouteHandler)

export default app
