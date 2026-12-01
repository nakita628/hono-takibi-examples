import { OpenAPIHono } from '@hono/zod-openapi'
import {
  postDocgenTemplatesRoute,
  getDocgenTemplatesRoute,
  deleteDocgenTemplatesTemplateIdRoute,
  getDocgenTemplatesTemplateIdRoute,
  getDocgenTemplatesTemplateIdTagsRoute,
  getDocgenJobsJobIdRoute,
  getDocgenJobsRoute,
  getDocgenTemplateJobsTemplateIdRoute,
  getDocgenBatchJobsBatchIdRoute,
  postDocgenBatchesRoute,
  getEnterpriseConfigurationsEnterpriseIdRoute,
  getHubsRoute,
  postHubsRoute,
  getEnterpriseHubsRoute,
  getHubsHubIdRoute,
  putHubsHubIdRoute,
  deleteHubsHubIdRoute,
  postHubsHubIdCopyRoute,
  getHubCollaborationsRoute,
  postHubCollaborationsRoute,
  getHubCollaborationsHubCollaborationIdRoute,
  putHubCollaborationsHubCollaborationIdRoute,
  deleteHubCollaborationsHubCollaborationIdRoute,
  getHubItemsRoute,
  postHubsHubIdManageItemsRoute,
  getHubDocumentPagesRoute,
  getHubDocumentBlocksRoute,
  getShieldListsRoute,
  postShieldListsRoute,
  getShieldListsShieldListIdRoute,
  deleteShieldListsShieldListIdRoute,
  putShieldListsShieldListIdRoute,
  getArchivesRoute,
  postArchivesRoute,
  deleteArchivesArchiveIdRoute,
  putArchivesArchiveIdRoute,
  postExternalUsersSubmitDeleteJobRoute,
} from './routes'
import {
  postDocgenTemplatesRouteHandler,
  getDocgenTemplatesRouteHandler,
  deleteDocgenTemplatesTemplateIdRouteHandler,
  getDocgenTemplatesTemplateIdRouteHandler,
  getDocgenTemplatesTemplateIdTagsRouteHandler,
  getDocgenJobsJobIdRouteHandler,
  getDocgenJobsRouteHandler,
  getDocgenTemplateJobsTemplateIdRouteHandler,
  getDocgenBatchJobsBatchIdRouteHandler,
  postDocgenBatchesRouteHandler,
  getEnterpriseConfigurationsEnterpriseIdRouteHandler,
  getHubsRouteHandler,
  postHubsRouteHandler,
  getEnterpriseHubsRouteHandler,
  getHubsHubIdRouteHandler,
  putHubsHubIdRouteHandler,
  deleteHubsHubIdRouteHandler,
  postHubsHubIdCopyRouteHandler,
  getHubCollaborationsRouteHandler,
  postHubCollaborationsRouteHandler,
  getHubCollaborationsHubCollaborationIdRouteHandler,
  putHubCollaborationsHubCollaborationIdRouteHandler,
  deleteHubCollaborationsHubCollaborationIdRouteHandler,
  getHubItemsRouteHandler,
  postHubsHubIdManageItemsRouteHandler,
  getHubDocumentPagesRouteHandler,
  getHubDocumentBlocksRouteHandler,
  getShieldListsRouteHandler,
  postShieldListsRouteHandler,
  getShieldListsShieldListIdRouteHandler,
  deleteShieldListsShieldListIdRouteHandler,
  putShieldListsShieldListIdRouteHandler,
  getArchivesRouteHandler,
  postArchivesRouteHandler,
  deleteArchivesArchiveIdRouteHandler,
  putArchivesArchiveIdRouteHandler,
  postExternalUsersSubmitDeleteJobRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(postDocgenTemplatesRoute, postDocgenTemplatesRouteHandler)
  .openapi(getDocgenTemplatesRoute, getDocgenTemplatesRouteHandler)
  .openapi(deleteDocgenTemplatesTemplateIdRoute, deleteDocgenTemplatesTemplateIdRouteHandler)
  .openapi(getDocgenTemplatesTemplateIdRoute, getDocgenTemplatesTemplateIdRouteHandler)
  .openapi(getDocgenTemplatesTemplateIdTagsRoute, getDocgenTemplatesTemplateIdTagsRouteHandler)
  .openapi(getDocgenJobsJobIdRoute, getDocgenJobsJobIdRouteHandler)
  .openapi(getDocgenJobsRoute, getDocgenJobsRouteHandler)
  .openapi(getDocgenTemplateJobsTemplateIdRoute, getDocgenTemplateJobsTemplateIdRouteHandler)
  .openapi(getDocgenBatchJobsBatchIdRoute, getDocgenBatchJobsBatchIdRouteHandler)
  .openapi(postDocgenBatchesRoute, postDocgenBatchesRouteHandler)
  .openapi(
    getEnterpriseConfigurationsEnterpriseIdRoute,
    getEnterpriseConfigurationsEnterpriseIdRouteHandler,
  )
  .openapi(getHubsRoute, getHubsRouteHandler)
  .openapi(postHubsRoute, postHubsRouteHandler)
  .openapi(getEnterpriseHubsRoute, getEnterpriseHubsRouteHandler)
  .openapi(getHubsHubIdRoute, getHubsHubIdRouteHandler)
  .openapi(putHubsHubIdRoute, putHubsHubIdRouteHandler)
  .openapi(deleteHubsHubIdRoute, deleteHubsHubIdRouteHandler)
  .openapi(postHubsHubIdCopyRoute, postHubsHubIdCopyRouteHandler)
  .openapi(getHubCollaborationsRoute, getHubCollaborationsRouteHandler)
  .openapi(postHubCollaborationsRoute, postHubCollaborationsRouteHandler)
  .openapi(
    getHubCollaborationsHubCollaborationIdRoute,
    getHubCollaborationsHubCollaborationIdRouteHandler,
  )
  .openapi(
    putHubCollaborationsHubCollaborationIdRoute,
    putHubCollaborationsHubCollaborationIdRouteHandler,
  )
  .openapi(
    deleteHubCollaborationsHubCollaborationIdRoute,
    deleteHubCollaborationsHubCollaborationIdRouteHandler,
  )
  .openapi(getHubItemsRoute, getHubItemsRouteHandler)
  .openapi(postHubsHubIdManageItemsRoute, postHubsHubIdManageItemsRouteHandler)
  .openapi(getHubDocumentPagesRoute, getHubDocumentPagesRouteHandler)
  .openapi(getHubDocumentBlocksRoute, getHubDocumentBlocksRouteHandler)
  .openapi(getShieldListsRoute, getShieldListsRouteHandler)
  .openapi(postShieldListsRoute, postShieldListsRouteHandler)
  .openapi(getShieldListsShieldListIdRoute, getShieldListsShieldListIdRouteHandler)
  .openapi(deleteShieldListsShieldListIdRoute, deleteShieldListsShieldListIdRouteHandler)
  .openapi(putShieldListsShieldListIdRoute, putShieldListsShieldListIdRouteHandler)
  .openapi(getArchivesRoute, getArchivesRouteHandler)
  .openapi(postArchivesRoute, postArchivesRouteHandler)
  .openapi(deleteArchivesArchiveIdRoute, deleteArchivesArchiveIdRouteHandler)
  .openapi(putArchivesArchiveIdRoute, putArchivesArchiveIdRouteHandler)
  .openapi(postExternalUsersSubmitDeleteJobRoute, postExternalUsersSubmitDeleteJobRouteHandler)

export default app
