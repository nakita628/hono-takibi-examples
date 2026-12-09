import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getArrRoute,
  postArrRoute,
  patchArrIdRoute,
  deleteArrIdRoute,
  getDatabasesRoute,
  postDatabasesRoute,
  getDatabasesIdRoute,
  patchDatabasesIdRoute,
  deleteDatabasesIdRoute,
  postDatabasesIdSyncRoute,
  getHealthRoute,
  getStatusRoute,
  getOpenapiJsonRoute,
  getJobsIdRoute,
  getBackupsRoute,
  postBackupsRoute,
  getBackupsFilenameRoute,
  deleteBackupsFilenameRoute,
  postBackupsUploadRoute,
  getBackupsSettingsRoute,
  patchBackupsSettingsRoute,
  getAnnouncementsRoute,
  getAnnouncementsIdRoute,
} from './routes'
import {
  getArrRouteHandler,
  postArrRouteHandler,
  patchArrIdRouteHandler,
  deleteArrIdRouteHandler,
  getDatabasesRouteHandler,
  postDatabasesRouteHandler,
  getDatabasesIdRouteHandler,
  patchDatabasesIdRouteHandler,
  deleteDatabasesIdRouteHandler,
  postDatabasesIdSyncRouteHandler,
  getHealthRouteHandler,
  getStatusRouteHandler,
  getOpenapiJsonRouteHandler,
  getJobsIdRouteHandler,
  getBackupsRouteHandler,
  postBackupsRouteHandler,
  getBackupsFilenameRouteHandler,
  deleteBackupsFilenameRouteHandler,
  postBackupsUploadRouteHandler,
  getBackupsSettingsRouteHandler,
  patchBackupsSettingsRouteHandler,
  getAnnouncementsRouteHandler,
  getAnnouncementsIdRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getArrRoute, getArrRouteHandler)
  .openapi(postArrRoute, postArrRouteHandler)
  .openapi(patchArrIdRoute, patchArrIdRouteHandler)
  .openapi(deleteArrIdRoute, deleteArrIdRouteHandler)
  .openapi(getDatabasesRoute, getDatabasesRouteHandler)
  .openapi(postDatabasesRoute, postDatabasesRouteHandler)
  .openapi(getDatabasesIdRoute, getDatabasesIdRouteHandler)
  .openapi(patchDatabasesIdRoute, patchDatabasesIdRouteHandler)
  .openapi(deleteDatabasesIdRoute, deleteDatabasesIdRouteHandler)
  .openapi(postDatabasesIdSyncRoute, postDatabasesIdSyncRouteHandler)
  .openapi(getHealthRoute, getHealthRouteHandler)
  .openapi(getStatusRoute, getStatusRouteHandler)
  .openapi(getOpenapiJsonRoute, getOpenapiJsonRouteHandler)
  .openapi(getJobsIdRoute, getJobsIdRouteHandler)
  .openapi(getBackupsRoute, getBackupsRouteHandler)
  .openapi(postBackupsRoute, postBackupsRouteHandler)
  .openapi(getBackupsFilenameRoute, getBackupsFilenameRouteHandler)
  .openapi(deleteBackupsFilenameRoute, deleteBackupsFilenameRouteHandler)
  .openapi(postBackupsUploadRoute, postBackupsUploadRouteHandler)
  .openapi(getBackupsSettingsRoute, getBackupsSettingsRouteHandler)
  .openapi(patchBackupsSettingsRoute, patchBackupsSettingsRouteHandler)
  .openapi(getAnnouncementsRoute, getAnnouncementsRouteHandler)
  .openapi(getAnnouncementsIdRoute, getAnnouncementsIdRouteHandler)

export default app
