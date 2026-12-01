import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getAutomateWorkflowsRoute,
  postAutomateWorkflowsWorkflowIdStartRoute,
  postNotesConvertRoute,
  postDocumentSplitsRoute,
  getDocumentSplitsRoute,
  getDocumentSplitsDocumentSplitIdRoute,
  postQueryRoute,
  postQueryInsightsRoute,
  getShuttleSystemsRoute,
  postShuttleSystemsRoute,
  getShuttleSystemsShuttleSystemIdRoute,
  putShuttleSystemsShuttleSystemIdRoute,
  deleteShuttleSystemsShuttleSystemIdRoute,
  postShuttleSystemsShuttleSystemIdIssueRegistrationTokenRoute,
  getShuttleJobsRoute,
  postShuttleJobsRoute,
  getShuttleJobsShuttleJobIdRoute,
  putShuttleJobsShuttleJobIdRoute,
  deleteShuttleJobsShuttleJobIdRoute,
  postShuttleJobsShuttleJobIdStartRoute,
  postShuttleJobsShuttleJobIdStopRoute,
  postShuttleJobsShuttleJobIdPrepareMigrationRoute,
  getShuttleRunsRoute,
  getShuttleRunsShuttleRunIdRoute,
  getShuttleJobSchedulesRoute,
  postShuttleJobSchedulesRoute,
  getShuttleJobSchedulesShuttleJobScheduleIdRoute,
  putShuttleJobSchedulesShuttleJobScheduleIdRoute,
  deleteShuttleJobSchedulesShuttleJobScheduleIdRoute,
  getShuttlePathMappingsRoute,
  postShuttlePathMappingsRoute,
  getShuttlePathMappingsShuttlePathMappingIdRoute,
  putShuttlePathMappingsShuttlePathMappingIdRoute,
  deleteShuttlePathMappingsShuttlePathMappingIdRoute,
  postShuttlePathMappingImportsRoute,
  postShuttleSubjectMappingImportsRoute,
  getShuttleSubjectMappingsRoute,
  postShuttleSubjectMappingsRoute,
  getShuttleSubjectMappingsShuttleSubjectMappingIdRoute,
  putShuttleSubjectMappingsShuttleSubjectMappingIdRoute,
  deleteShuttleSubjectMappingsShuttleSubjectMappingIdRoute,
  getShuttleDiscoveredSubjectsRoute,
  getShuttlePathEntriesRoute,
  getShuttleMappingErrorsRoute,
  getShuttleReportsRoute,
  postShuttleReportsRoute,
  getShuttleReportsShuttleReportIdRoute,
  getAiSessionsRoute,
  deleteAiSessionsAiSessionIdRoute,
} from './routes'
import {
  getAutomateWorkflowsRouteHandler,
  postAutomateWorkflowsWorkflowIdStartRouteHandler,
  postNotesConvertRouteHandler,
  postDocumentSplitsRouteHandler,
  getDocumentSplitsRouteHandler,
  getDocumentSplitsDocumentSplitIdRouteHandler,
  postQueryRouteHandler,
  postQueryInsightsRouteHandler,
  getShuttleSystemsRouteHandler,
  postShuttleSystemsRouteHandler,
  getShuttleSystemsShuttleSystemIdRouteHandler,
  putShuttleSystemsShuttleSystemIdRouteHandler,
  deleteShuttleSystemsShuttleSystemIdRouteHandler,
  postShuttleSystemsShuttleSystemIdIssueRegistrationTokenRouteHandler,
  getShuttleJobsRouteHandler,
  postShuttleJobsRouteHandler,
  getShuttleJobsShuttleJobIdRouteHandler,
  putShuttleJobsShuttleJobIdRouteHandler,
  deleteShuttleJobsShuttleJobIdRouteHandler,
  postShuttleJobsShuttleJobIdStartRouteHandler,
  postShuttleJobsShuttleJobIdStopRouteHandler,
  postShuttleJobsShuttleJobIdPrepareMigrationRouteHandler,
  getShuttleRunsRouteHandler,
  getShuttleRunsShuttleRunIdRouteHandler,
  getShuttleJobSchedulesRouteHandler,
  postShuttleJobSchedulesRouteHandler,
  getShuttleJobSchedulesShuttleJobScheduleIdRouteHandler,
  putShuttleJobSchedulesShuttleJobScheduleIdRouteHandler,
  deleteShuttleJobSchedulesShuttleJobScheduleIdRouteHandler,
  getShuttlePathMappingsRouteHandler,
  postShuttlePathMappingsRouteHandler,
  getShuttlePathMappingsShuttlePathMappingIdRouteHandler,
  putShuttlePathMappingsShuttlePathMappingIdRouteHandler,
  deleteShuttlePathMappingsShuttlePathMappingIdRouteHandler,
  postShuttlePathMappingImportsRouteHandler,
  postShuttleSubjectMappingImportsRouteHandler,
  getShuttleSubjectMappingsRouteHandler,
  postShuttleSubjectMappingsRouteHandler,
  getShuttleSubjectMappingsShuttleSubjectMappingIdRouteHandler,
  putShuttleSubjectMappingsShuttleSubjectMappingIdRouteHandler,
  deleteShuttleSubjectMappingsShuttleSubjectMappingIdRouteHandler,
  getShuttleDiscoveredSubjectsRouteHandler,
  getShuttlePathEntriesRouteHandler,
  getShuttleMappingErrorsRouteHandler,
  getShuttleReportsRouteHandler,
  postShuttleReportsRouteHandler,
  getShuttleReportsShuttleReportIdRouteHandler,
  getAiSessionsRouteHandler,
  deleteAiSessionsAiSessionIdRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getAutomateWorkflowsRoute, getAutomateWorkflowsRouteHandler)
  .openapi(
    postAutomateWorkflowsWorkflowIdStartRoute,
    postAutomateWorkflowsWorkflowIdStartRouteHandler,
  )
  .openapi(postNotesConvertRoute, postNotesConvertRouteHandler)
  .openapi(postDocumentSplitsRoute, postDocumentSplitsRouteHandler)
  .openapi(getDocumentSplitsRoute, getDocumentSplitsRouteHandler)
  .openapi(getDocumentSplitsDocumentSplitIdRoute, getDocumentSplitsDocumentSplitIdRouteHandler)
  .openapi(postQueryRoute, postQueryRouteHandler)
  .openapi(postQueryInsightsRoute, postQueryInsightsRouteHandler)
  .openapi(getShuttleSystemsRoute, getShuttleSystemsRouteHandler)
  .openapi(postShuttleSystemsRoute, postShuttleSystemsRouteHandler)
  .openapi(getShuttleSystemsShuttleSystemIdRoute, getShuttleSystemsShuttleSystemIdRouteHandler)
  .openapi(putShuttleSystemsShuttleSystemIdRoute, putShuttleSystemsShuttleSystemIdRouteHandler)
  .openapi(
    deleteShuttleSystemsShuttleSystemIdRoute,
    deleteShuttleSystemsShuttleSystemIdRouteHandler,
  )
  .openapi(
    postShuttleSystemsShuttleSystemIdIssueRegistrationTokenRoute,
    postShuttleSystemsShuttleSystemIdIssueRegistrationTokenRouteHandler,
  )
  .openapi(getShuttleJobsRoute, getShuttleJobsRouteHandler)
  .openapi(postShuttleJobsRoute, postShuttleJobsRouteHandler)
  .openapi(getShuttleJobsShuttleJobIdRoute, getShuttleJobsShuttleJobIdRouteHandler)
  .openapi(putShuttleJobsShuttleJobIdRoute, putShuttleJobsShuttleJobIdRouteHandler)
  .openapi(deleteShuttleJobsShuttleJobIdRoute, deleteShuttleJobsShuttleJobIdRouteHandler)
  .openapi(postShuttleJobsShuttleJobIdStartRoute, postShuttleJobsShuttleJobIdStartRouteHandler)
  .openapi(postShuttleJobsShuttleJobIdStopRoute, postShuttleJobsShuttleJobIdStopRouteHandler)
  .openapi(
    postShuttleJobsShuttleJobIdPrepareMigrationRoute,
    postShuttleJobsShuttleJobIdPrepareMigrationRouteHandler,
  )
  .openapi(getShuttleRunsRoute, getShuttleRunsRouteHandler)
  .openapi(getShuttleRunsShuttleRunIdRoute, getShuttleRunsShuttleRunIdRouteHandler)
  .openapi(getShuttleJobSchedulesRoute, getShuttleJobSchedulesRouteHandler)
  .openapi(postShuttleJobSchedulesRoute, postShuttleJobSchedulesRouteHandler)
  .openapi(
    getShuttleJobSchedulesShuttleJobScheduleIdRoute,
    getShuttleJobSchedulesShuttleJobScheduleIdRouteHandler,
  )
  .openapi(
    putShuttleJobSchedulesShuttleJobScheduleIdRoute,
    putShuttleJobSchedulesShuttleJobScheduleIdRouteHandler,
  )
  .openapi(
    deleteShuttleJobSchedulesShuttleJobScheduleIdRoute,
    deleteShuttleJobSchedulesShuttleJobScheduleIdRouteHandler,
  )
  .openapi(getShuttlePathMappingsRoute, getShuttlePathMappingsRouteHandler)
  .openapi(postShuttlePathMappingsRoute, postShuttlePathMappingsRouteHandler)
  .openapi(
    getShuttlePathMappingsShuttlePathMappingIdRoute,
    getShuttlePathMappingsShuttlePathMappingIdRouteHandler,
  )
  .openapi(
    putShuttlePathMappingsShuttlePathMappingIdRoute,
    putShuttlePathMappingsShuttlePathMappingIdRouteHandler,
  )
  .openapi(
    deleteShuttlePathMappingsShuttlePathMappingIdRoute,
    deleteShuttlePathMappingsShuttlePathMappingIdRouteHandler,
  )
  .openapi(postShuttlePathMappingImportsRoute, postShuttlePathMappingImportsRouteHandler)
  .openapi(postShuttleSubjectMappingImportsRoute, postShuttleSubjectMappingImportsRouteHandler)
  .openapi(getShuttleSubjectMappingsRoute, getShuttleSubjectMappingsRouteHandler)
  .openapi(postShuttleSubjectMappingsRoute, postShuttleSubjectMappingsRouteHandler)
  .openapi(
    getShuttleSubjectMappingsShuttleSubjectMappingIdRoute,
    getShuttleSubjectMappingsShuttleSubjectMappingIdRouteHandler,
  )
  .openapi(
    putShuttleSubjectMappingsShuttleSubjectMappingIdRoute,
    putShuttleSubjectMappingsShuttleSubjectMappingIdRouteHandler,
  )
  .openapi(
    deleteShuttleSubjectMappingsShuttleSubjectMappingIdRoute,
    deleteShuttleSubjectMappingsShuttleSubjectMappingIdRouteHandler,
  )
  .openapi(getShuttleDiscoveredSubjectsRoute, getShuttleDiscoveredSubjectsRouteHandler)
  .openapi(getShuttlePathEntriesRoute, getShuttlePathEntriesRouteHandler)
  .openapi(getShuttleMappingErrorsRoute, getShuttleMappingErrorsRouteHandler)
  .openapi(getShuttleReportsRoute, getShuttleReportsRouteHandler)
  .openapi(postShuttleReportsRoute, postShuttleReportsRouteHandler)
  .openapi(getShuttleReportsShuttleReportIdRoute, getShuttleReportsShuttleReportIdRouteHandler)
  .openapi(getAiSessionsRoute, getAiSessionsRouteHandler)
  .openapi(deleteAiSessionsAiSessionIdRoute, deleteAiSessionsAiSessionIdRouteHandler)

export default app
