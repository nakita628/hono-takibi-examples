import { OpenAPIHono } from '@hono/zod-openapi'
import {
  postV2PublishDestinationRoute,
  postV2EnqueueQueueNameDestinationRoute,
  postV2BatchRoute,
  getV2MessagesMessageIdRoute,
  deleteV2MessagesMessageIdRoute,
  postV2MessagesMessageIdRetryRoute,
  deleteV2MessagesRoute,
  getV2BulkActionsRoute,
  getV2BulkActionsActionIdRoute,
  postV2QueuesRoute,
  getV2QueuesRoute,
  getV2QueuesQueueNameRoute,
  deleteV2QueuesQueueNameRoute,
  postV2QueuesQueueNamePauseRoute,
  postV2QueuesQueueNameResumeRoute,
  postV2SchedulesDestinationRoute,
  getV2SchedulesRoute,
  getV2SchedulesScheduleIdRoute,
  deleteV2SchedulesScheduleIdRoute,
  postV2SchedulesScheduleIdPauseRoute,
  postV2SchedulesScheduleIdResumeRoute,
  getV2TopicsRoute,
  getV2TopicsUrlGroupNameRoute,
  deleteV2TopicsUrlGroupNameRoute,
  postV2TopicsUrlGroupNameEndpointsRoute,
  deleteV2TopicsUrlGroupNameEndpointsRoute,
  getV2DlqRoute,
  deleteV2DlqRoute,
  deleteV2DlqBulkRoute,
  postV2DlqRetryBulkRoute,
  deleteV2DlqMultiRoute,
  getV2DlqDlqIdRoute,
  deleteV2DlqDlqIdRoute,
  postV2DlqRetryMultiRoute,
  postV2DlqRetryDlqIdRoute,
  postV2DlqRetryRoute,
  getV2FlowControlRoute,
  getV2FlowControlFlowControlKeyRoute,
  postV2FlowControlFlowControlKeyPauseRoute,
  postV2FlowControlFlowControlKeyResumeRoute,
  postV2FlowControlFlowControlKeyPinRoute,
  postV2FlowControlFlowControlKeyUnpinRoute,
  postV2FlowControlFlowControlKeyResetRateRoute,
  getV2GlobalParallelismRoute,
  getV2KeysRoute,
  postV2KeysRotateRoute,
  getV2LogsRoute,
} from './routes'
import {
  postV2PublishDestinationRouteHandler,
  postV2EnqueueQueueNameDestinationRouteHandler,
  postV2BatchRouteHandler,
  getV2MessagesMessageIdRouteHandler,
  deleteV2MessagesMessageIdRouteHandler,
  postV2MessagesMessageIdRetryRouteHandler,
  deleteV2MessagesRouteHandler,
  getV2BulkActionsRouteHandler,
  getV2BulkActionsActionIdRouteHandler,
  postV2QueuesRouteHandler,
  getV2QueuesRouteHandler,
  getV2QueuesQueueNameRouteHandler,
  deleteV2QueuesQueueNameRouteHandler,
  postV2QueuesQueueNamePauseRouteHandler,
  postV2QueuesQueueNameResumeRouteHandler,
  postV2SchedulesDestinationRouteHandler,
  getV2SchedulesRouteHandler,
  getV2SchedulesScheduleIdRouteHandler,
  deleteV2SchedulesScheduleIdRouteHandler,
  postV2SchedulesScheduleIdPauseRouteHandler,
  postV2SchedulesScheduleIdResumeRouteHandler,
  getV2TopicsRouteHandler,
  getV2TopicsUrlGroupNameRouteHandler,
  deleteV2TopicsUrlGroupNameRouteHandler,
  postV2TopicsUrlGroupNameEndpointsRouteHandler,
  deleteV2TopicsUrlGroupNameEndpointsRouteHandler,
  getV2DlqRouteHandler,
  deleteV2DlqRouteHandler,
  deleteV2DlqBulkRouteHandler,
  postV2DlqRetryBulkRouteHandler,
  deleteV2DlqMultiRouteHandler,
  getV2DlqDlqIdRouteHandler,
  deleteV2DlqDlqIdRouteHandler,
  postV2DlqRetryMultiRouteHandler,
  postV2DlqRetryDlqIdRouteHandler,
  postV2DlqRetryRouteHandler,
  getV2FlowControlRouteHandler,
  getV2FlowControlFlowControlKeyRouteHandler,
  postV2FlowControlFlowControlKeyPauseRouteHandler,
  postV2FlowControlFlowControlKeyResumeRouteHandler,
  postV2FlowControlFlowControlKeyPinRouteHandler,
  postV2FlowControlFlowControlKeyUnpinRouteHandler,
  postV2FlowControlFlowControlKeyResetRateRouteHandler,
  getV2GlobalParallelismRouteHandler,
  getV2KeysRouteHandler,
  postV2KeysRotateRouteHandler,
  getV2LogsRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(postV2PublishDestinationRoute, postV2PublishDestinationRouteHandler)
  .openapi(postV2EnqueueQueueNameDestinationRoute, postV2EnqueueQueueNameDestinationRouteHandler)
  .openapi(postV2BatchRoute, postV2BatchRouteHandler)
  .openapi(getV2MessagesMessageIdRoute, getV2MessagesMessageIdRouteHandler)
  .openapi(deleteV2MessagesMessageIdRoute, deleteV2MessagesMessageIdRouteHandler)
  .openapi(postV2MessagesMessageIdRetryRoute, postV2MessagesMessageIdRetryRouteHandler)
  .openapi(deleteV2MessagesRoute, deleteV2MessagesRouteHandler)
  .openapi(getV2BulkActionsRoute, getV2BulkActionsRouteHandler)
  .openapi(getV2BulkActionsActionIdRoute, getV2BulkActionsActionIdRouteHandler)
  .openapi(postV2QueuesRoute, postV2QueuesRouteHandler)
  .openapi(getV2QueuesRoute, getV2QueuesRouteHandler)
  .openapi(getV2QueuesQueueNameRoute, getV2QueuesQueueNameRouteHandler)
  .openapi(deleteV2QueuesQueueNameRoute, deleteV2QueuesQueueNameRouteHandler)
  .openapi(postV2QueuesQueueNamePauseRoute, postV2QueuesQueueNamePauseRouteHandler)
  .openapi(postV2QueuesQueueNameResumeRoute, postV2QueuesQueueNameResumeRouteHandler)
  .openapi(postV2SchedulesDestinationRoute, postV2SchedulesDestinationRouteHandler)
  .openapi(getV2SchedulesRoute, getV2SchedulesRouteHandler)
  .openapi(getV2SchedulesScheduleIdRoute, getV2SchedulesScheduleIdRouteHandler)
  .openapi(deleteV2SchedulesScheduleIdRoute, deleteV2SchedulesScheduleIdRouteHandler)
  .openapi(postV2SchedulesScheduleIdPauseRoute, postV2SchedulesScheduleIdPauseRouteHandler)
  .openapi(postV2SchedulesScheduleIdResumeRoute, postV2SchedulesScheduleIdResumeRouteHandler)
  .openapi(getV2TopicsRoute, getV2TopicsRouteHandler)
  .openapi(getV2TopicsUrlGroupNameRoute, getV2TopicsUrlGroupNameRouteHandler)
  .openapi(deleteV2TopicsUrlGroupNameRoute, deleteV2TopicsUrlGroupNameRouteHandler)
  .openapi(postV2TopicsUrlGroupNameEndpointsRoute, postV2TopicsUrlGroupNameEndpointsRouteHandler)
  .openapi(
    deleteV2TopicsUrlGroupNameEndpointsRoute,
    deleteV2TopicsUrlGroupNameEndpointsRouteHandler,
  )
  .openapi(getV2DlqRoute, getV2DlqRouteHandler)
  .openapi(deleteV2DlqRoute, deleteV2DlqRouteHandler)
  .openapi(deleteV2DlqBulkRoute, deleteV2DlqBulkRouteHandler)
  .openapi(postV2DlqRetryBulkRoute, postV2DlqRetryBulkRouteHandler)
  .openapi(deleteV2DlqMultiRoute, deleteV2DlqMultiRouteHandler)
  .openapi(getV2DlqDlqIdRoute, getV2DlqDlqIdRouteHandler)
  .openapi(deleteV2DlqDlqIdRoute, deleteV2DlqDlqIdRouteHandler)
  .openapi(postV2DlqRetryMultiRoute, postV2DlqRetryMultiRouteHandler)
  .openapi(postV2DlqRetryDlqIdRoute, postV2DlqRetryDlqIdRouteHandler)
  .openapi(postV2DlqRetryRoute, postV2DlqRetryRouteHandler)
  .openapi(getV2FlowControlRoute, getV2FlowControlRouteHandler)
  .openapi(getV2FlowControlFlowControlKeyRoute, getV2FlowControlFlowControlKeyRouteHandler)
  .openapi(
    postV2FlowControlFlowControlKeyPauseRoute,
    postV2FlowControlFlowControlKeyPauseRouteHandler,
  )
  .openapi(
    postV2FlowControlFlowControlKeyResumeRoute,
    postV2FlowControlFlowControlKeyResumeRouteHandler,
  )
  .openapi(postV2FlowControlFlowControlKeyPinRoute, postV2FlowControlFlowControlKeyPinRouteHandler)
  .openapi(
    postV2FlowControlFlowControlKeyUnpinRoute,
    postV2FlowControlFlowControlKeyUnpinRouteHandler,
  )
  .openapi(
    postV2FlowControlFlowControlKeyResetRateRoute,
    postV2FlowControlFlowControlKeyResetRateRouteHandler,
  )
  .openapi(getV2GlobalParallelismRoute, getV2GlobalParallelismRouteHandler)
  .openapi(getV2KeysRoute, getV2KeysRouteHandler)
  .openapi(postV2KeysRotateRoute, postV2KeysRotateRouteHandler)
  .openapi(getV2LogsRoute, getV2LogsRouteHandler)

export default app
