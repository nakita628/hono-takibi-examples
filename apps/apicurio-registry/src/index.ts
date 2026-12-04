import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getIdsGlobalIdsGlobalIdRoute,
  getAdminArtifactTypesRoute,
  getAdminRulesRoute,
  postAdminRulesRoute,
  deleteAdminRulesRoute,
  getAdminRulesRuleRoute,
  putAdminRulesRuleRoute,
  deleteAdminRulesRuleRoute,
  getSystemInfoRoute,
  getSearchArtifactsRoute,
  postSearchArtifactsRoute,
  getAdminExportRoute,
  postAdminImportRoute,
  putGroupsGroupIdArtifactsArtifactIdStateRoute,
  getGroupsGroupIdArtifactsArtifactIdVersionsVersionMetaRoute,
  putGroupsGroupIdArtifactsArtifactIdVersionsVersionMetaRoute,
  deleteGroupsGroupIdArtifactsArtifactIdVersionsVersionMetaRoute,
  getGroupsGroupIdArtifactsArtifactIdVersionsVersionRoute,
  deleteGroupsGroupIdArtifactsArtifactIdVersionsVersionRoute,
  putGroupsGroupIdArtifactsArtifactIdVersionsVersionStateRoute,
  getGroupsGroupIdArtifactsArtifactIdRulesRoute,
  postGroupsGroupIdArtifactsArtifactIdRulesRoute,
  deleteGroupsGroupIdArtifactsArtifactIdRulesRoute,
  getGroupsGroupIdArtifactsArtifactIdRulesRuleRoute,
  putGroupsGroupIdArtifactsArtifactIdRulesRuleRoute,
  deleteGroupsGroupIdArtifactsArtifactIdRulesRuleRoute,
  getAdminRoleMappingsPrincipalIdRoute,
  putAdminRoleMappingsPrincipalIdRoute,
  deleteAdminRoleMappingsPrincipalIdRoute,
  getAdminRoleMappingsRoute,
  postAdminRoleMappingsRoute,
  getUsersMeRoute,
  getIdsContentHashesContentHashReferencesRoute,
  getIdsContentIdsContentIdReferencesRoute,
  getIdsGlobalIdsGlobalIdReferencesRoute,
  getGroupsGroupIdArtifactsArtifactIdVersionsVersionReferencesRoute,
  getAdminConfigPropertiesRoute,
  getAdminConfigPropertiesPropertyNameRoute,
  putAdminConfigPropertiesPropertyNameRoute,
  deleteAdminConfigPropertiesPropertyNameRoute,
  getSystemLimitsRoute,
  getGroupsGroupIdArtifactsArtifactIdRoute,
  putGroupsGroupIdArtifactsArtifactIdRoute,
  deleteGroupsGroupIdArtifactsArtifactIdRoute,
  getGroupsGroupIdArtifactsRoute,
  postGroupsGroupIdArtifactsRoute,
  deleteGroupsGroupIdArtifactsRoute,
  putGroupsGroupIdArtifactsArtifactIdTestRoute,
  getGroupsGroupIdArtifactsArtifactIdVersionsRoute,
  postGroupsGroupIdArtifactsArtifactIdVersionsRoute,
  getGroupsGroupIdArtifactsArtifactIdOwnerRoute,
  putGroupsGroupIdArtifactsArtifactIdOwnerRoute,
  getGroupsGroupIdRoute,
  deleteGroupsGroupIdRoute,
  getGroupsRoute,
  postGroupsRoute,
  getGroupsGroupIdArtifactsArtifactIdMetaRoute,
  putGroupsGroupIdArtifactsArtifactIdMetaRoute,
  postGroupsGroupIdArtifactsArtifactIdMetaRoute,
  getGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsRoute,
  postGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsRoute,
  putGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsCommentIdRoute,
  deleteGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsCommentIdRoute,
  getIdsContentIdsContentIdRoute,
  getIdsContentHashesContentHashRoute,
} from './routes'
import {
  getIdsGlobalIdsGlobalIdRouteHandler,
  getAdminArtifactTypesRouteHandler,
  getAdminRulesRouteHandler,
  postAdminRulesRouteHandler,
  deleteAdminRulesRouteHandler,
  getAdminRulesRuleRouteHandler,
  putAdminRulesRuleRouteHandler,
  deleteAdminRulesRuleRouteHandler,
  getSystemInfoRouteHandler,
  getSearchArtifactsRouteHandler,
  postSearchArtifactsRouteHandler,
  getAdminExportRouteHandler,
  postAdminImportRouteHandler,
  putGroupsGroupIdArtifactsArtifactIdStateRouteHandler,
  getGroupsGroupIdArtifactsArtifactIdVersionsVersionMetaRouteHandler,
  putGroupsGroupIdArtifactsArtifactIdVersionsVersionMetaRouteHandler,
  deleteGroupsGroupIdArtifactsArtifactIdVersionsVersionMetaRouteHandler,
  getGroupsGroupIdArtifactsArtifactIdVersionsVersionRouteHandler,
  deleteGroupsGroupIdArtifactsArtifactIdVersionsVersionRouteHandler,
  putGroupsGroupIdArtifactsArtifactIdVersionsVersionStateRouteHandler,
  getGroupsGroupIdArtifactsArtifactIdRulesRouteHandler,
  postGroupsGroupIdArtifactsArtifactIdRulesRouteHandler,
  deleteGroupsGroupIdArtifactsArtifactIdRulesRouteHandler,
  getGroupsGroupIdArtifactsArtifactIdRulesRuleRouteHandler,
  putGroupsGroupIdArtifactsArtifactIdRulesRuleRouteHandler,
  deleteGroupsGroupIdArtifactsArtifactIdRulesRuleRouteHandler,
  getAdminRoleMappingsPrincipalIdRouteHandler,
  putAdminRoleMappingsPrincipalIdRouteHandler,
  deleteAdminRoleMappingsPrincipalIdRouteHandler,
  getAdminRoleMappingsRouteHandler,
  postAdminRoleMappingsRouteHandler,
  getUsersMeRouteHandler,
  getIdsContentHashesContentHashReferencesRouteHandler,
  getIdsContentIdsContentIdReferencesRouteHandler,
  getIdsGlobalIdsGlobalIdReferencesRouteHandler,
  getGroupsGroupIdArtifactsArtifactIdVersionsVersionReferencesRouteHandler,
  getAdminConfigPropertiesRouteHandler,
  getAdminConfigPropertiesPropertyNameRouteHandler,
  putAdminConfigPropertiesPropertyNameRouteHandler,
  deleteAdminConfigPropertiesPropertyNameRouteHandler,
  getSystemLimitsRouteHandler,
  getGroupsGroupIdArtifactsArtifactIdRouteHandler,
  putGroupsGroupIdArtifactsArtifactIdRouteHandler,
  deleteGroupsGroupIdArtifactsArtifactIdRouteHandler,
  getGroupsGroupIdArtifactsRouteHandler,
  postGroupsGroupIdArtifactsRouteHandler,
  deleteGroupsGroupIdArtifactsRouteHandler,
  putGroupsGroupIdArtifactsArtifactIdTestRouteHandler,
  getGroupsGroupIdArtifactsArtifactIdVersionsRouteHandler,
  postGroupsGroupIdArtifactsArtifactIdVersionsRouteHandler,
  getGroupsGroupIdArtifactsArtifactIdOwnerRouteHandler,
  putGroupsGroupIdArtifactsArtifactIdOwnerRouteHandler,
  getGroupsGroupIdRouteHandler,
  deleteGroupsGroupIdRouteHandler,
  getGroupsRouteHandler,
  postGroupsRouteHandler,
  getGroupsGroupIdArtifactsArtifactIdMetaRouteHandler,
  putGroupsGroupIdArtifactsArtifactIdMetaRouteHandler,
  postGroupsGroupIdArtifactsArtifactIdMetaRouteHandler,
  getGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsRouteHandler,
  postGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsRouteHandler,
  putGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsCommentIdRouteHandler,
  deleteGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsCommentIdRouteHandler,
  getIdsContentIdsContentIdRouteHandler,
  getIdsContentHashesContentHashRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getIdsGlobalIdsGlobalIdRoute, getIdsGlobalIdsGlobalIdRouteHandler)
  .openapi(getAdminArtifactTypesRoute, getAdminArtifactTypesRouteHandler)
  .openapi(getAdminRulesRoute, getAdminRulesRouteHandler)
  .openapi(postAdminRulesRoute, postAdminRulesRouteHandler)
  .openapi(deleteAdminRulesRoute, deleteAdminRulesRouteHandler)
  .openapi(getAdminRulesRuleRoute, getAdminRulesRuleRouteHandler)
  .openapi(putAdminRulesRuleRoute, putAdminRulesRuleRouteHandler)
  .openapi(deleteAdminRulesRuleRoute, deleteAdminRulesRuleRouteHandler)
  .openapi(getSystemInfoRoute, getSystemInfoRouteHandler)
  .openapi(getSearchArtifactsRoute, getSearchArtifactsRouteHandler)
  .openapi(postSearchArtifactsRoute, postSearchArtifactsRouteHandler)
  .openapi(getAdminExportRoute, getAdminExportRouteHandler)
  .openapi(postAdminImportRoute, postAdminImportRouteHandler)
  .openapi(
    putGroupsGroupIdArtifactsArtifactIdStateRoute,
    putGroupsGroupIdArtifactsArtifactIdStateRouteHandler,
  )
  .openapi(
    getGroupsGroupIdArtifactsArtifactIdVersionsVersionMetaRoute,
    getGroupsGroupIdArtifactsArtifactIdVersionsVersionMetaRouteHandler,
  )
  .openapi(
    putGroupsGroupIdArtifactsArtifactIdVersionsVersionMetaRoute,
    putGroupsGroupIdArtifactsArtifactIdVersionsVersionMetaRouteHandler,
  )
  .openapi(
    deleteGroupsGroupIdArtifactsArtifactIdVersionsVersionMetaRoute,
    deleteGroupsGroupIdArtifactsArtifactIdVersionsVersionMetaRouteHandler,
  )
  .openapi(
    getGroupsGroupIdArtifactsArtifactIdVersionsVersionRoute,
    getGroupsGroupIdArtifactsArtifactIdVersionsVersionRouteHandler,
  )
  .openapi(
    deleteGroupsGroupIdArtifactsArtifactIdVersionsVersionRoute,
    deleteGroupsGroupIdArtifactsArtifactIdVersionsVersionRouteHandler,
  )
  .openapi(
    putGroupsGroupIdArtifactsArtifactIdVersionsVersionStateRoute,
    putGroupsGroupIdArtifactsArtifactIdVersionsVersionStateRouteHandler,
  )
  .openapi(
    getGroupsGroupIdArtifactsArtifactIdRulesRoute,
    getGroupsGroupIdArtifactsArtifactIdRulesRouteHandler,
  )
  .openapi(
    postGroupsGroupIdArtifactsArtifactIdRulesRoute,
    postGroupsGroupIdArtifactsArtifactIdRulesRouteHandler,
  )
  .openapi(
    deleteGroupsGroupIdArtifactsArtifactIdRulesRoute,
    deleteGroupsGroupIdArtifactsArtifactIdRulesRouteHandler,
  )
  .openapi(
    getGroupsGroupIdArtifactsArtifactIdRulesRuleRoute,
    getGroupsGroupIdArtifactsArtifactIdRulesRuleRouteHandler,
  )
  .openapi(
    putGroupsGroupIdArtifactsArtifactIdRulesRuleRoute,
    putGroupsGroupIdArtifactsArtifactIdRulesRuleRouteHandler,
  )
  .openapi(
    deleteGroupsGroupIdArtifactsArtifactIdRulesRuleRoute,
    deleteGroupsGroupIdArtifactsArtifactIdRulesRuleRouteHandler,
  )
  .openapi(getAdminRoleMappingsPrincipalIdRoute, getAdminRoleMappingsPrincipalIdRouteHandler)
  .openapi(putAdminRoleMappingsPrincipalIdRoute, putAdminRoleMappingsPrincipalIdRouteHandler)
  .openapi(deleteAdminRoleMappingsPrincipalIdRoute, deleteAdminRoleMappingsPrincipalIdRouteHandler)
  .openapi(getAdminRoleMappingsRoute, getAdminRoleMappingsRouteHandler)
  .openapi(postAdminRoleMappingsRoute, postAdminRoleMappingsRouteHandler)
  .openapi(getUsersMeRoute, getUsersMeRouteHandler)
  .openapi(
    getIdsContentHashesContentHashReferencesRoute,
    getIdsContentHashesContentHashReferencesRouteHandler,
  )
  .openapi(
    getIdsContentIdsContentIdReferencesRoute,
    getIdsContentIdsContentIdReferencesRouteHandler,
  )
  .openapi(getIdsGlobalIdsGlobalIdReferencesRoute, getIdsGlobalIdsGlobalIdReferencesRouteHandler)
  .openapi(
    getGroupsGroupIdArtifactsArtifactIdVersionsVersionReferencesRoute,
    getGroupsGroupIdArtifactsArtifactIdVersionsVersionReferencesRouteHandler,
  )
  .openapi(getAdminConfigPropertiesRoute, getAdminConfigPropertiesRouteHandler)
  .openapi(
    getAdminConfigPropertiesPropertyNameRoute,
    getAdminConfigPropertiesPropertyNameRouteHandler,
  )
  .openapi(
    putAdminConfigPropertiesPropertyNameRoute,
    putAdminConfigPropertiesPropertyNameRouteHandler,
  )
  .openapi(
    deleteAdminConfigPropertiesPropertyNameRoute,
    deleteAdminConfigPropertiesPropertyNameRouteHandler,
  )
  .openapi(getSystemLimitsRoute, getSystemLimitsRouteHandler)
  .openapi(
    getGroupsGroupIdArtifactsArtifactIdRoute,
    getGroupsGroupIdArtifactsArtifactIdRouteHandler,
  )
  .openapi(
    putGroupsGroupIdArtifactsArtifactIdRoute,
    putGroupsGroupIdArtifactsArtifactIdRouteHandler,
  )
  .openapi(
    deleteGroupsGroupIdArtifactsArtifactIdRoute,
    deleteGroupsGroupIdArtifactsArtifactIdRouteHandler,
  )
  .openapi(getGroupsGroupIdArtifactsRoute, getGroupsGroupIdArtifactsRouteHandler)
  .openapi(postGroupsGroupIdArtifactsRoute, postGroupsGroupIdArtifactsRouteHandler)
  .openapi(deleteGroupsGroupIdArtifactsRoute, deleteGroupsGroupIdArtifactsRouteHandler)
  .openapi(
    putGroupsGroupIdArtifactsArtifactIdTestRoute,
    putGroupsGroupIdArtifactsArtifactIdTestRouteHandler,
  )
  .openapi(
    getGroupsGroupIdArtifactsArtifactIdVersionsRoute,
    getGroupsGroupIdArtifactsArtifactIdVersionsRouteHandler,
  )
  .openapi(
    postGroupsGroupIdArtifactsArtifactIdVersionsRoute,
    postGroupsGroupIdArtifactsArtifactIdVersionsRouteHandler,
  )
  .openapi(
    getGroupsGroupIdArtifactsArtifactIdOwnerRoute,
    getGroupsGroupIdArtifactsArtifactIdOwnerRouteHandler,
  )
  .openapi(
    putGroupsGroupIdArtifactsArtifactIdOwnerRoute,
    putGroupsGroupIdArtifactsArtifactIdOwnerRouteHandler,
  )
  .openapi(getGroupsGroupIdRoute, getGroupsGroupIdRouteHandler)
  .openapi(deleteGroupsGroupIdRoute, deleteGroupsGroupIdRouteHandler)
  .openapi(getGroupsRoute, getGroupsRouteHandler)
  .openapi(postGroupsRoute, postGroupsRouteHandler)
  .openapi(
    getGroupsGroupIdArtifactsArtifactIdMetaRoute,
    getGroupsGroupIdArtifactsArtifactIdMetaRouteHandler,
  )
  .openapi(
    putGroupsGroupIdArtifactsArtifactIdMetaRoute,
    putGroupsGroupIdArtifactsArtifactIdMetaRouteHandler,
  )
  .openapi(
    postGroupsGroupIdArtifactsArtifactIdMetaRoute,
    postGroupsGroupIdArtifactsArtifactIdMetaRouteHandler,
  )
  .openapi(
    getGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsRoute,
    getGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsRouteHandler,
  )
  .openapi(
    postGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsRoute,
    postGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsRouteHandler,
  )
  .openapi(
    putGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsCommentIdRoute,
    putGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsCommentIdRouteHandler,
  )
  .openapi(
    deleteGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsCommentIdRoute,
    deleteGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsCommentIdRouteHandler,
  )
  .openapi(getIdsContentIdsContentIdRoute, getIdsContentIdsContentIdRouteHandler)
  .openapi(getIdsContentHashesContentHashRoute, getIdsContentHashesContentHashRouteHandler)

export default app
