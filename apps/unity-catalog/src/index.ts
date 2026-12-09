import { OpenAPIHono } from '@hono/zod-openapi'
import {
  postCatalogsRoute,
  getCatalogsRoute,
  getCatalogsNameRoute,
  patchCatalogsNameRoute,
  deleteCatalogsNameRoute,
  postSchemasRoute,
  getSchemasRoute,
  getSchemasFullNameRoute,
  patchSchemasFullNameRoute,
  deleteSchemasFullNameRoute,
  postStagingTablesRoute,
  postTablesRoute,
  getTablesRoute,
  getTablesFullNameRoute,
  patchTablesFullNameRoute,
  deleteTablesFullNameRoute,
  postVolumesRoute,
  getVolumesRoute,
  getVolumesNameRoute,
  patchVolumesNameRoute,
  deleteVolumesNameRoute,
  postTemporaryModelVersionCredentialsRoute,
  postTemporaryTableCredentialsRoute,
  postTemporaryVolumeCredentialsRoute,
  postFunctionsRoute,
  getFunctionsRoute,
  getFunctionsNameRoute,
  patchFunctionsNameRoute,
  deleteFunctionsNameRoute,
  postModelsRoute,
  getModelsRoute,
  getModelsFullNameRoute,
  patchModelsFullNameRoute,
  deleteModelsFullNameRoute,
  postModelsVersionsRoute,
  getModelsFullNameVersionsRoute,
  getModelsFullNameVersionsVersionRoute,
  patchModelsFullNameVersionsVersionRoute,
  deleteModelsFullNameVersionsVersionRoute,
  patchModelsFullNameVersionsVersionFinalizeRoute,
  postTemporaryPathCredentialsRoute,
  getPermissionsSecurableTypeFullNameRoute,
  patchPermissionsSecurableTypeFullNameRoute,
  getMetastoreSummaryRoute,
  postCredentialsRoute,
  getCredentialsRoute,
  getCredentialsNameRoute,
  patchCredentialsNameRoute,
  deleteCredentialsNameRoute,
  postExternalLocationsRoute,
  getExternalLocationsRoute,
  getExternalLocationsNameRoute,
  deleteExternalLocationsNameRoute,
  patchExternalLocationsNameRoute,
  getDeltaPreviewCommitsRoute,
  postDeltaPreviewCommitsRoute,
} from './routes'
import {
  postCatalogsRouteHandler,
  getCatalogsRouteHandler,
  getCatalogsNameRouteHandler,
  patchCatalogsNameRouteHandler,
  deleteCatalogsNameRouteHandler,
  postSchemasRouteHandler,
  getSchemasRouteHandler,
  getSchemasFullNameRouteHandler,
  patchSchemasFullNameRouteHandler,
  deleteSchemasFullNameRouteHandler,
  postStagingTablesRouteHandler,
  postTablesRouteHandler,
  getTablesRouteHandler,
  getTablesFullNameRouteHandler,
  patchTablesFullNameRouteHandler,
  deleteTablesFullNameRouteHandler,
  postVolumesRouteHandler,
  getVolumesRouteHandler,
  getVolumesNameRouteHandler,
  patchVolumesNameRouteHandler,
  deleteVolumesNameRouteHandler,
  postTemporaryModelVersionCredentialsRouteHandler,
  postTemporaryTableCredentialsRouteHandler,
  postTemporaryVolumeCredentialsRouteHandler,
  postFunctionsRouteHandler,
  getFunctionsRouteHandler,
  getFunctionsNameRouteHandler,
  patchFunctionsNameRouteHandler,
  deleteFunctionsNameRouteHandler,
  postModelsRouteHandler,
  getModelsRouteHandler,
  getModelsFullNameRouteHandler,
  patchModelsFullNameRouteHandler,
  deleteModelsFullNameRouteHandler,
  postModelsVersionsRouteHandler,
  getModelsFullNameVersionsRouteHandler,
  getModelsFullNameVersionsVersionRouteHandler,
  patchModelsFullNameVersionsVersionRouteHandler,
  deleteModelsFullNameVersionsVersionRouteHandler,
  patchModelsFullNameVersionsVersionFinalizeRouteHandler,
  postTemporaryPathCredentialsRouteHandler,
  getPermissionsSecurableTypeFullNameRouteHandler,
  patchPermissionsSecurableTypeFullNameRouteHandler,
  getMetastoreSummaryRouteHandler,
  postCredentialsRouteHandler,
  getCredentialsRouteHandler,
  getCredentialsNameRouteHandler,
  patchCredentialsNameRouteHandler,
  deleteCredentialsNameRouteHandler,
  postExternalLocationsRouteHandler,
  getExternalLocationsRouteHandler,
  getExternalLocationsNameRouteHandler,
  deleteExternalLocationsNameRouteHandler,
  patchExternalLocationsNameRouteHandler,
  getDeltaPreviewCommitsRouteHandler,
  postDeltaPreviewCommitsRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(postCatalogsRoute, postCatalogsRouteHandler)
  .openapi(getCatalogsRoute, getCatalogsRouteHandler)
  .openapi(getCatalogsNameRoute, getCatalogsNameRouteHandler)
  .openapi(patchCatalogsNameRoute, patchCatalogsNameRouteHandler)
  .openapi(deleteCatalogsNameRoute, deleteCatalogsNameRouteHandler)
  .openapi(postSchemasRoute, postSchemasRouteHandler)
  .openapi(getSchemasRoute, getSchemasRouteHandler)
  .openapi(getSchemasFullNameRoute, getSchemasFullNameRouteHandler)
  .openapi(patchSchemasFullNameRoute, patchSchemasFullNameRouteHandler)
  .openapi(deleteSchemasFullNameRoute, deleteSchemasFullNameRouteHandler)
  .openapi(postStagingTablesRoute, postStagingTablesRouteHandler)
  .openapi(postTablesRoute, postTablesRouteHandler)
  .openapi(getTablesRoute, getTablesRouteHandler)
  .openapi(getTablesFullNameRoute, getTablesFullNameRouteHandler)
  .openapi(patchTablesFullNameRoute, patchTablesFullNameRouteHandler)
  .openapi(deleteTablesFullNameRoute, deleteTablesFullNameRouteHandler)
  .openapi(postVolumesRoute, postVolumesRouteHandler)
  .openapi(getVolumesRoute, getVolumesRouteHandler)
  .openapi(getVolumesNameRoute, getVolumesNameRouteHandler)
  .openapi(patchVolumesNameRoute, patchVolumesNameRouteHandler)
  .openapi(deleteVolumesNameRoute, deleteVolumesNameRouteHandler)
  .openapi(
    postTemporaryModelVersionCredentialsRoute,
    postTemporaryModelVersionCredentialsRouteHandler,
  )
  .openapi(postTemporaryTableCredentialsRoute, postTemporaryTableCredentialsRouteHandler)
  .openapi(postTemporaryVolumeCredentialsRoute, postTemporaryVolumeCredentialsRouteHandler)
  .openapi(postFunctionsRoute, postFunctionsRouteHandler)
  .openapi(getFunctionsRoute, getFunctionsRouteHandler)
  .openapi(getFunctionsNameRoute, getFunctionsNameRouteHandler)
  .openapi(patchFunctionsNameRoute, patchFunctionsNameRouteHandler)
  .openapi(deleteFunctionsNameRoute, deleteFunctionsNameRouteHandler)
  .openapi(postModelsRoute, postModelsRouteHandler)
  .openapi(getModelsRoute, getModelsRouteHandler)
  .openapi(getModelsFullNameRoute, getModelsFullNameRouteHandler)
  .openapi(patchModelsFullNameRoute, patchModelsFullNameRouteHandler)
  .openapi(deleteModelsFullNameRoute, deleteModelsFullNameRouteHandler)
  .openapi(postModelsVersionsRoute, postModelsVersionsRouteHandler)
  .openapi(getModelsFullNameVersionsRoute, getModelsFullNameVersionsRouteHandler)
  .openapi(getModelsFullNameVersionsVersionRoute, getModelsFullNameVersionsVersionRouteHandler)
  .openapi(patchModelsFullNameVersionsVersionRoute, patchModelsFullNameVersionsVersionRouteHandler)
  .openapi(
    deleteModelsFullNameVersionsVersionRoute,
    deleteModelsFullNameVersionsVersionRouteHandler,
  )
  .openapi(
    patchModelsFullNameVersionsVersionFinalizeRoute,
    patchModelsFullNameVersionsVersionFinalizeRouteHandler,
  )
  .openapi(postTemporaryPathCredentialsRoute, postTemporaryPathCredentialsRouteHandler)
  .openapi(
    getPermissionsSecurableTypeFullNameRoute,
    getPermissionsSecurableTypeFullNameRouteHandler,
  )
  .openapi(
    patchPermissionsSecurableTypeFullNameRoute,
    patchPermissionsSecurableTypeFullNameRouteHandler,
  )
  .openapi(getMetastoreSummaryRoute, getMetastoreSummaryRouteHandler)
  .openapi(postCredentialsRoute, postCredentialsRouteHandler)
  .openapi(getCredentialsRoute, getCredentialsRouteHandler)
  .openapi(getCredentialsNameRoute, getCredentialsNameRouteHandler)
  .openapi(patchCredentialsNameRoute, patchCredentialsNameRouteHandler)
  .openapi(deleteCredentialsNameRoute, deleteCredentialsNameRouteHandler)
  .openapi(postExternalLocationsRoute, postExternalLocationsRouteHandler)
  .openapi(getExternalLocationsRoute, getExternalLocationsRouteHandler)
  .openapi(getExternalLocationsNameRoute, getExternalLocationsNameRouteHandler)
  .openapi(deleteExternalLocationsNameRoute, deleteExternalLocationsNameRouteHandler)
  .openapi(patchExternalLocationsNameRoute, patchExternalLocationsNameRouteHandler)
  .openapi(getDeltaPreviewCommitsRoute, getDeltaPreviewCommitsRouteHandler)
  .openapi(postDeltaPreviewCommitsRoute, postDeltaPreviewCommitsRouteHandler)

export default app
