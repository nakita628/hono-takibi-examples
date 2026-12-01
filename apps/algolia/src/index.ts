import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getPathRoute,
  postPathRoute,
  putPathRoute,
  deletePathRoute,
  post1IndexesIndexNameQueryRoute,
  post1IndexesStarQueriesRoute,
  post1IndexesIndexNameFacetsFacetNameQueryRoute,
  post1IndexesIndexNameBrowseRoute,
  post1IndexesIndexNameRoute,
  delete1IndexesIndexNameRoute,
  get1IndexesIndexNameObjectIDRoute,
  put1IndexesIndexNameObjectIDRoute,
  delete1IndexesIndexNameObjectIDRoute,
  post1IndexesIndexNameDeleteByQueryRoute,
  post1IndexesIndexNameClearRoute,
  post1IndexesIndexNameObjectIDPartialRoute,
  post1IndexesIndexNameBatchRoute,
  post1IndexesStarBatchRoute,
  post1IndexesStarObjectsRoute,
  get1IndexesIndexNameSettingsRoute,
  put1IndexesIndexNameSettingsRoute,
  get1IndexesIndexNameSynonymsObjectIDRoute,
  put1IndexesIndexNameSynonymsObjectIDRoute,
  delete1IndexesIndexNameSynonymsObjectIDRoute,
  post1IndexesIndexNameSynonymsBatchRoute,
  post1IndexesIndexNameSynonymsClearRoute,
  post1IndexesIndexNameSynonymsSearchRoute,
  get1KeysRoute,
  post1KeysRoute,
  get1KeysKeyRoute,
  put1KeysKeyRoute,
  delete1KeysKeyRoute,
  post1KeysKeyRestoreRoute,
  get1IndexesIndexNameRulesObjectIDRoute,
  put1IndexesIndexNameRulesObjectIDRoute,
  delete1IndexesIndexNameRulesObjectIDRoute,
  post1IndexesIndexNameRulesBatchRoute,
  post1IndexesIndexNameRulesClearRoute,
  post1IndexesIndexNameRulesSearchRoute,
  post1DictionariesDictionaryNameBatchRoute,
  post1DictionariesDictionaryNameSearchRoute,
  get1DictionariesStarSettingsRoute,
  put1DictionariesStarSettingsRoute,
  get1DictionariesStarLanguagesRoute,
  post1ClustersMappingRoute,
  get1ClustersMappingRoute,
  post1ClustersMappingBatchRoute,
  get1ClustersMappingTopRoute,
  get1ClustersMappingUserIDRoute,
  delete1ClustersMappingUserIDRoute,
  get1ClustersRoute,
  post1ClustersMappingSearchRoute,
  get1ClustersMappingPendingRoute,
  get1SecuritySourcesRoute,
  put1SecuritySourcesRoute,
  post1SecuritySourcesAppendRoute,
  delete1SecuritySourcesSourceRoute,
  get1LogsRoute,
  get1TaskTaskIDRoute,
  get1IndexesIndexNameTaskTaskIDRoute,
  post1IndexesIndexNameOperationRoute,
  get1IndexesRoute,
  getWaitForApiKeyRoute,
  getWaitForTaskRoute,
  getWaitForAppTaskRoute,
  getBrowseObjectsRoute,
  getGenerateSecuredApiKeyRoute,
  getAccountCopyIndexRoute,
  getReplaceAllObjectsRoute,
  getReplaceAllObjectsWithTransformationRoute,
  getChunkedBatchRoute,
  getSaveObjectsRoute,
  getSaveObjectsWithTransformationRoute,
  postDeleteObjectsRoute,
  postPartialUpdateObjectsRoute,
  postPartialUpdateObjectsWithTransformationRoute,
  getIndexExistsRoute,
  getSetClientApiKeyRoute,
} from './routes'
import {
  getPathRouteHandler,
  postPathRouteHandler,
  putPathRouteHandler,
  deletePathRouteHandler,
  post1IndexesIndexNameQueryRouteHandler,
  post1IndexesStarQueriesRouteHandler,
  post1IndexesIndexNameFacetsFacetNameQueryRouteHandler,
  post1IndexesIndexNameBrowseRouteHandler,
  post1IndexesIndexNameRouteHandler,
  delete1IndexesIndexNameRouteHandler,
  get1IndexesIndexNameObjectIDRouteHandler,
  put1IndexesIndexNameObjectIDRouteHandler,
  delete1IndexesIndexNameObjectIDRouteHandler,
  post1IndexesIndexNameDeleteByQueryRouteHandler,
  post1IndexesIndexNameClearRouteHandler,
  post1IndexesIndexNameObjectIDPartialRouteHandler,
  post1IndexesIndexNameBatchRouteHandler,
  post1IndexesStarBatchRouteHandler,
  post1IndexesStarObjectsRouteHandler,
  get1IndexesIndexNameSettingsRouteHandler,
  put1IndexesIndexNameSettingsRouteHandler,
  get1IndexesIndexNameSynonymsObjectIDRouteHandler,
  put1IndexesIndexNameSynonymsObjectIDRouteHandler,
  delete1IndexesIndexNameSynonymsObjectIDRouteHandler,
  post1IndexesIndexNameSynonymsBatchRouteHandler,
  post1IndexesIndexNameSynonymsClearRouteHandler,
  post1IndexesIndexNameSynonymsSearchRouteHandler,
  get1KeysRouteHandler,
  post1KeysRouteHandler,
  get1KeysKeyRouteHandler,
  put1KeysKeyRouteHandler,
  delete1KeysKeyRouteHandler,
  post1KeysKeyRestoreRouteHandler,
  get1IndexesIndexNameRulesObjectIDRouteHandler,
  put1IndexesIndexNameRulesObjectIDRouteHandler,
  delete1IndexesIndexNameRulesObjectIDRouteHandler,
  post1IndexesIndexNameRulesBatchRouteHandler,
  post1IndexesIndexNameRulesClearRouteHandler,
  post1IndexesIndexNameRulesSearchRouteHandler,
  post1DictionariesDictionaryNameBatchRouteHandler,
  post1DictionariesDictionaryNameSearchRouteHandler,
  get1DictionariesStarSettingsRouteHandler,
  put1DictionariesStarSettingsRouteHandler,
  get1DictionariesStarLanguagesRouteHandler,
  post1ClustersMappingRouteHandler,
  get1ClustersMappingRouteHandler,
  post1ClustersMappingBatchRouteHandler,
  get1ClustersMappingTopRouteHandler,
  get1ClustersMappingUserIDRouteHandler,
  delete1ClustersMappingUserIDRouteHandler,
  get1ClustersRouteHandler,
  post1ClustersMappingSearchRouteHandler,
  get1ClustersMappingPendingRouteHandler,
  get1SecuritySourcesRouteHandler,
  put1SecuritySourcesRouteHandler,
  post1SecuritySourcesAppendRouteHandler,
  delete1SecuritySourcesSourceRouteHandler,
  get1LogsRouteHandler,
  get1TaskTaskIDRouteHandler,
  get1IndexesIndexNameTaskTaskIDRouteHandler,
  post1IndexesIndexNameOperationRouteHandler,
  get1IndexesRouteHandler,
  getWaitForApiKeyRouteHandler,
  getWaitForTaskRouteHandler,
  getWaitForAppTaskRouteHandler,
  getBrowseObjectsRouteHandler,
  getGenerateSecuredApiKeyRouteHandler,
  getAccountCopyIndexRouteHandler,
  getReplaceAllObjectsRouteHandler,
  getReplaceAllObjectsWithTransformationRouteHandler,
  getChunkedBatchRouteHandler,
  getSaveObjectsRouteHandler,
  getSaveObjectsWithTransformationRouteHandler,
  postDeleteObjectsRouteHandler,
  postPartialUpdateObjectsRouteHandler,
  postPartialUpdateObjectsWithTransformationRouteHandler,
  getIndexExistsRouteHandler,
  getSetClientApiKeyRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getPathRoute, getPathRouteHandler)
  .openapi(postPathRoute, postPathRouteHandler)
  .openapi(putPathRoute, putPathRouteHandler)
  .openapi(deletePathRoute, deletePathRouteHandler)
  .openapi(post1IndexesIndexNameQueryRoute, post1IndexesIndexNameQueryRouteHandler)
  .openapi(post1IndexesStarQueriesRoute, post1IndexesStarQueriesRouteHandler)
  .openapi(
    post1IndexesIndexNameFacetsFacetNameQueryRoute,
    post1IndexesIndexNameFacetsFacetNameQueryRouteHandler,
  )
  .openapi(post1IndexesIndexNameBrowseRoute, post1IndexesIndexNameBrowseRouteHandler)
  .openapi(post1IndexesIndexNameRoute, post1IndexesIndexNameRouteHandler)
  .openapi(delete1IndexesIndexNameRoute, delete1IndexesIndexNameRouteHandler)
  .openapi(get1IndexesIndexNameObjectIDRoute, get1IndexesIndexNameObjectIDRouteHandler)
  .openapi(put1IndexesIndexNameObjectIDRoute, put1IndexesIndexNameObjectIDRouteHandler)
  .openapi(delete1IndexesIndexNameObjectIDRoute, delete1IndexesIndexNameObjectIDRouteHandler)
  .openapi(post1IndexesIndexNameDeleteByQueryRoute, post1IndexesIndexNameDeleteByQueryRouteHandler)
  .openapi(post1IndexesIndexNameClearRoute, post1IndexesIndexNameClearRouteHandler)
  .openapi(
    post1IndexesIndexNameObjectIDPartialRoute,
    post1IndexesIndexNameObjectIDPartialRouteHandler,
  )
  .openapi(post1IndexesIndexNameBatchRoute, post1IndexesIndexNameBatchRouteHandler)
  .openapi(post1IndexesStarBatchRoute, post1IndexesStarBatchRouteHandler)
  .openapi(post1IndexesStarObjectsRoute, post1IndexesStarObjectsRouteHandler)
  .openapi(get1IndexesIndexNameSettingsRoute, get1IndexesIndexNameSettingsRouteHandler)
  .openapi(put1IndexesIndexNameSettingsRoute, put1IndexesIndexNameSettingsRouteHandler)
  .openapi(
    get1IndexesIndexNameSynonymsObjectIDRoute,
    get1IndexesIndexNameSynonymsObjectIDRouteHandler,
  )
  .openapi(
    put1IndexesIndexNameSynonymsObjectIDRoute,
    put1IndexesIndexNameSynonymsObjectIDRouteHandler,
  )
  .openapi(
    delete1IndexesIndexNameSynonymsObjectIDRoute,
    delete1IndexesIndexNameSynonymsObjectIDRouteHandler,
  )
  .openapi(post1IndexesIndexNameSynonymsBatchRoute, post1IndexesIndexNameSynonymsBatchRouteHandler)
  .openapi(post1IndexesIndexNameSynonymsClearRoute, post1IndexesIndexNameSynonymsClearRouteHandler)
  .openapi(
    post1IndexesIndexNameSynonymsSearchRoute,
    post1IndexesIndexNameSynonymsSearchRouteHandler,
  )
  .openapi(get1KeysRoute, get1KeysRouteHandler)
  .openapi(post1KeysRoute, post1KeysRouteHandler)
  .openapi(get1KeysKeyRoute, get1KeysKeyRouteHandler)
  .openapi(put1KeysKeyRoute, put1KeysKeyRouteHandler)
  .openapi(delete1KeysKeyRoute, delete1KeysKeyRouteHandler)
  .openapi(post1KeysKeyRestoreRoute, post1KeysKeyRestoreRouteHandler)
  .openapi(get1IndexesIndexNameRulesObjectIDRoute, get1IndexesIndexNameRulesObjectIDRouteHandler)
  .openapi(put1IndexesIndexNameRulesObjectIDRoute, put1IndexesIndexNameRulesObjectIDRouteHandler)
  .openapi(
    delete1IndexesIndexNameRulesObjectIDRoute,
    delete1IndexesIndexNameRulesObjectIDRouteHandler,
  )
  .openapi(post1IndexesIndexNameRulesBatchRoute, post1IndexesIndexNameRulesBatchRouteHandler)
  .openapi(post1IndexesIndexNameRulesClearRoute, post1IndexesIndexNameRulesClearRouteHandler)
  .openapi(post1IndexesIndexNameRulesSearchRoute, post1IndexesIndexNameRulesSearchRouteHandler)
  .openapi(
    post1DictionariesDictionaryNameBatchRoute,
    post1DictionariesDictionaryNameBatchRouteHandler,
  )
  .openapi(
    post1DictionariesDictionaryNameSearchRoute,
    post1DictionariesDictionaryNameSearchRouteHandler,
  )
  .openapi(get1DictionariesStarSettingsRoute, get1DictionariesStarSettingsRouteHandler)
  .openapi(put1DictionariesStarSettingsRoute, put1DictionariesStarSettingsRouteHandler)
  .openapi(get1DictionariesStarLanguagesRoute, get1DictionariesStarLanguagesRouteHandler)
  .openapi(post1ClustersMappingRoute, post1ClustersMappingRouteHandler)
  .openapi(get1ClustersMappingRoute, get1ClustersMappingRouteHandler)
  .openapi(post1ClustersMappingBatchRoute, post1ClustersMappingBatchRouteHandler)
  .openapi(get1ClustersMappingTopRoute, get1ClustersMappingTopRouteHandler)
  .openapi(get1ClustersMappingUserIDRoute, get1ClustersMappingUserIDRouteHandler)
  .openapi(delete1ClustersMappingUserIDRoute, delete1ClustersMappingUserIDRouteHandler)
  .openapi(get1ClustersRoute, get1ClustersRouteHandler)
  .openapi(post1ClustersMappingSearchRoute, post1ClustersMappingSearchRouteHandler)
  .openapi(get1ClustersMappingPendingRoute, get1ClustersMappingPendingRouteHandler)
  .openapi(get1SecuritySourcesRoute, get1SecuritySourcesRouteHandler)
  .openapi(put1SecuritySourcesRoute, put1SecuritySourcesRouteHandler)
  .openapi(post1SecuritySourcesAppendRoute, post1SecuritySourcesAppendRouteHandler)
  .openapi(delete1SecuritySourcesSourceRoute, delete1SecuritySourcesSourceRouteHandler)
  .openapi(get1LogsRoute, get1LogsRouteHandler)
  .openapi(get1TaskTaskIDRoute, get1TaskTaskIDRouteHandler)
  .openapi(get1IndexesIndexNameTaskTaskIDRoute, get1IndexesIndexNameTaskTaskIDRouteHandler)
  .openapi(post1IndexesIndexNameOperationRoute, post1IndexesIndexNameOperationRouteHandler)
  .openapi(get1IndexesRoute, get1IndexesRouteHandler)
  .openapi(getWaitForApiKeyRoute, getWaitForApiKeyRouteHandler)
  .openapi(getWaitForTaskRoute, getWaitForTaskRouteHandler)
  .openapi(getWaitForAppTaskRoute, getWaitForAppTaskRouteHandler)
  .openapi(getBrowseObjectsRoute, getBrowseObjectsRouteHandler)
  .openapi(getGenerateSecuredApiKeyRoute, getGenerateSecuredApiKeyRouteHandler)
  .openapi(getAccountCopyIndexRoute, getAccountCopyIndexRouteHandler)
  .openapi(getReplaceAllObjectsRoute, getReplaceAllObjectsRouteHandler)
  .openapi(
    getReplaceAllObjectsWithTransformationRoute,
    getReplaceAllObjectsWithTransformationRouteHandler,
  )
  .openapi(getChunkedBatchRoute, getChunkedBatchRouteHandler)
  .openapi(getSaveObjectsRoute, getSaveObjectsRouteHandler)
  .openapi(getSaveObjectsWithTransformationRoute, getSaveObjectsWithTransformationRouteHandler)
  .openapi(postDeleteObjectsRoute, postDeleteObjectsRouteHandler)
  .openapi(postPartialUpdateObjectsRoute, postPartialUpdateObjectsRouteHandler)
  .openapi(
    postPartialUpdateObjectsWithTransformationRoute,
    postPartialUpdateObjectsWithTransformationRouteHandler,
  )
  .openapi(getIndexExistsRoute, getIndexExistsRouteHandler)
  .openapi(getSetClientApiKeyRoute, getSetClientApiKeyRouteHandler)

export default app
