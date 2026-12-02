import { OpenAPIHono } from '@hono/zod-openapi'
import {
  postApplicationsRoute,
  putApplicationsAppIdRoute,
  deleteApplicationsAppIdRoute,
  getApplicationsAppIdRoute,
  postApplicationsAppIdUnpublishRoute,
  postApplicationsAppIdPublishRoute,
  postApplicationsAppIdImportRoute,
  postApplicationsAppIdExportRoute,
  postApplicationsSearchRoute,
  getMetricsRoute,
  postQueriesQueryIdRoute,
  postQueriesSearchRoute,
  postRolesAssignRoute,
  postRolesUnassignRoute,
  postTablesTableIdRowsRoute,
  putTablesTableIdRowsRowIdRoute,
  deleteTablesTableIdRowsRowIdRoute,
  getTablesTableIdRowsRowIdRoute,
  postTablesTableIdRowsSearchRoute,
  postTablesRoute,
  putTablesTableIdRoute,
  deleteTablesTableIdRoute,
  getTablesTableIdRoute,
  postTablesSearchRoute,
  postUsersRoute,
  putUsersUserIdRoute,
  deleteUsersUserIdRoute,
  getUsersUserIdRoute,
  postUsersSearchRoute,
  postViewsRoute,
  putViewsViewIdRoute,
  deleteViewsViewIdRoute,
  getViewsViewIdRoute,
  postViewsSearchRoute,
  postViewsViewIdRowsSearchRoute,
  postWorkspacesRoute,
  putWorkspacesWorkspaceIdRoute,
  deleteWorkspacesWorkspaceIdRoute,
  getWorkspacesWorkspaceIdRoute,
  postWorkspacesWorkspaceIdPublishRoute,
  postWorkspacesWorkspaceIdUnpublishRoute,
  postWorkspacesWorkspaceIdImportRoute,
  postWorkspacesWorkspaceIdExportRoute,
  getWorkspacesWorkspaceIdGroupsRoute,
  postWorkspacesSearchRoute,
} from './routes'
import {
  postApplicationsRouteHandler,
  putApplicationsAppIdRouteHandler,
  deleteApplicationsAppIdRouteHandler,
  getApplicationsAppIdRouteHandler,
  postApplicationsAppIdUnpublishRouteHandler,
  postApplicationsAppIdPublishRouteHandler,
  postApplicationsAppIdImportRouteHandler,
  postApplicationsAppIdExportRouteHandler,
  postApplicationsSearchRouteHandler,
  getMetricsRouteHandler,
  postQueriesQueryIdRouteHandler,
  postQueriesSearchRouteHandler,
  postRolesAssignRouteHandler,
  postRolesUnassignRouteHandler,
  postTablesTableIdRowsRouteHandler,
  putTablesTableIdRowsRowIdRouteHandler,
  deleteTablesTableIdRowsRowIdRouteHandler,
  getTablesTableIdRowsRowIdRouteHandler,
  postTablesTableIdRowsSearchRouteHandler,
  postTablesRouteHandler,
  putTablesTableIdRouteHandler,
  deleteTablesTableIdRouteHandler,
  getTablesTableIdRouteHandler,
  postTablesSearchRouteHandler,
  postUsersRouteHandler,
  putUsersUserIdRouteHandler,
  deleteUsersUserIdRouteHandler,
  getUsersUserIdRouteHandler,
  postUsersSearchRouteHandler,
  postViewsRouteHandler,
  putViewsViewIdRouteHandler,
  deleteViewsViewIdRouteHandler,
  getViewsViewIdRouteHandler,
  postViewsSearchRouteHandler,
  postViewsViewIdRowsSearchRouteHandler,
  postWorkspacesRouteHandler,
  putWorkspacesWorkspaceIdRouteHandler,
  deleteWorkspacesWorkspaceIdRouteHandler,
  getWorkspacesWorkspaceIdRouteHandler,
  postWorkspacesWorkspaceIdPublishRouteHandler,
  postWorkspacesWorkspaceIdUnpublishRouteHandler,
  postWorkspacesWorkspaceIdImportRouteHandler,
  postWorkspacesWorkspaceIdExportRouteHandler,
  getWorkspacesWorkspaceIdGroupsRouteHandler,
  postWorkspacesSearchRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(postApplicationsRoute, postApplicationsRouteHandler)
  .openapi(putApplicationsAppIdRoute, putApplicationsAppIdRouteHandler)
  .openapi(deleteApplicationsAppIdRoute, deleteApplicationsAppIdRouteHandler)
  .openapi(getApplicationsAppIdRoute, getApplicationsAppIdRouteHandler)
  .openapi(postApplicationsAppIdUnpublishRoute, postApplicationsAppIdUnpublishRouteHandler)
  .openapi(postApplicationsAppIdPublishRoute, postApplicationsAppIdPublishRouteHandler)
  .openapi(postApplicationsAppIdImportRoute, postApplicationsAppIdImportRouteHandler)
  .openapi(postApplicationsAppIdExportRoute, postApplicationsAppIdExportRouteHandler)
  .openapi(postApplicationsSearchRoute, postApplicationsSearchRouteHandler)
  .openapi(getMetricsRoute, getMetricsRouteHandler)
  .openapi(postQueriesQueryIdRoute, postQueriesQueryIdRouteHandler)
  .openapi(postQueriesSearchRoute, postQueriesSearchRouteHandler)
  .openapi(postRolesAssignRoute, postRolesAssignRouteHandler)
  .openapi(postRolesUnassignRoute, postRolesUnassignRouteHandler)
  .openapi(postTablesTableIdRowsRoute, postTablesTableIdRowsRouteHandler)
  .openapi(putTablesTableIdRowsRowIdRoute, putTablesTableIdRowsRowIdRouteHandler)
  .openapi(deleteTablesTableIdRowsRowIdRoute, deleteTablesTableIdRowsRowIdRouteHandler)
  .openapi(getTablesTableIdRowsRowIdRoute, getTablesTableIdRowsRowIdRouteHandler)
  .openapi(postTablesTableIdRowsSearchRoute, postTablesTableIdRowsSearchRouteHandler)
  .openapi(postTablesRoute, postTablesRouteHandler)
  .openapi(putTablesTableIdRoute, putTablesTableIdRouteHandler)
  .openapi(deleteTablesTableIdRoute, deleteTablesTableIdRouteHandler)
  .openapi(getTablesTableIdRoute, getTablesTableIdRouteHandler)
  .openapi(postTablesSearchRoute, postTablesSearchRouteHandler)
  .openapi(postUsersRoute, postUsersRouteHandler)
  .openapi(putUsersUserIdRoute, putUsersUserIdRouteHandler)
  .openapi(deleteUsersUserIdRoute, deleteUsersUserIdRouteHandler)
  .openapi(getUsersUserIdRoute, getUsersUserIdRouteHandler)
  .openapi(postUsersSearchRoute, postUsersSearchRouteHandler)
  .openapi(postViewsRoute, postViewsRouteHandler)
  .openapi(putViewsViewIdRoute, putViewsViewIdRouteHandler)
  .openapi(deleteViewsViewIdRoute, deleteViewsViewIdRouteHandler)
  .openapi(getViewsViewIdRoute, getViewsViewIdRouteHandler)
  .openapi(postViewsSearchRoute, postViewsSearchRouteHandler)
  .openapi(postViewsViewIdRowsSearchRoute, postViewsViewIdRowsSearchRouteHandler)
  .openapi(postWorkspacesRoute, postWorkspacesRouteHandler)
  .openapi(putWorkspacesWorkspaceIdRoute, putWorkspacesWorkspaceIdRouteHandler)
  .openapi(deleteWorkspacesWorkspaceIdRoute, deleteWorkspacesWorkspaceIdRouteHandler)
  .openapi(getWorkspacesWorkspaceIdRoute, getWorkspacesWorkspaceIdRouteHandler)
  .openapi(postWorkspacesWorkspaceIdPublishRoute, postWorkspacesWorkspaceIdPublishRouteHandler)
  .openapi(postWorkspacesWorkspaceIdUnpublishRoute, postWorkspacesWorkspaceIdUnpublishRouteHandler)
  .openapi(postWorkspacesWorkspaceIdImportRoute, postWorkspacesWorkspaceIdImportRouteHandler)
  .openapi(postWorkspacesWorkspaceIdExportRoute, postWorkspacesWorkspaceIdExportRouteHandler)
  .openapi(getWorkspacesWorkspaceIdGroupsRoute, getWorkspacesWorkspaceIdGroupsRouteHandler)
  .openapi(postWorkspacesSearchRoute, postWorkspacesSearchRouteHandler)

export default app
