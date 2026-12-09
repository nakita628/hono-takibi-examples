import { OpenAPIHono } from '@hono/zod-openapi'
import {
  postV2TriggerWorkflowUrlRoute,
  postV2BatchTriggerRoute,
  deleteV2WorkflowsRunsWorkflowRunIdRoute,
  deleteV2WorkflowsRunsRoute,
  postV2MessagesMessageIdRetryRoute,
  getV2WorkflowsBulkActionsRoute,
  getV2WorkflowsBulkActionsActionIdRoute,
  getV2WorkflowsLogsRoute,
  getV2WorkflowsDlqRoute,
  deleteV2WorkflowsDlqRoute,
  deleteV2WorkflowsDlqBulkRoute,
  postV2WorkflowsDlqResumeBulkRoute,
  postV2WorkflowsDlqRestartBulkRoute,
  deleteV2WorkflowsDlqMultiRoute,
  getV2WorkflowsDlqDlqIdRoute,
  deleteV2WorkflowsDlqDlqIdRoute,
  postV2WorkflowsDlqResumeMultiRoute,
  postV2WorkflowsDlqResumeDlqIdRoute,
  postV2WorkflowsDlqResumeRoute,
  postV2WorkflowsDlqRestartMultiRoute,
  postV2WorkflowsDlqRestartDlqIdRoute,
  postV2WorkflowsDlqRestartRoute,
  postV2WorkflowsDlqCallbackDlqIdRoute,
  deleteV2WorkflowsDlqCallbackDlqIdRoute,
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
  getV2KeysRotateRoute,
  postV2NotifyEventIdRoute,
  postV2NotifyWorkflowRunIdEventIdRoute,
  getV2WaitersEventIdRoute,
} from './routes'
import {
  postV2TriggerWorkflowUrlRouteHandler,
  postV2BatchTriggerRouteHandler,
  deleteV2WorkflowsRunsWorkflowRunIdRouteHandler,
  deleteV2WorkflowsRunsRouteHandler,
  postV2MessagesMessageIdRetryRouteHandler,
  getV2WorkflowsBulkActionsRouteHandler,
  getV2WorkflowsBulkActionsActionIdRouteHandler,
  getV2WorkflowsLogsRouteHandler,
  getV2WorkflowsDlqRouteHandler,
  deleteV2WorkflowsDlqRouteHandler,
  deleteV2WorkflowsDlqBulkRouteHandler,
  postV2WorkflowsDlqResumeBulkRouteHandler,
  postV2WorkflowsDlqRestartBulkRouteHandler,
  deleteV2WorkflowsDlqMultiRouteHandler,
  getV2WorkflowsDlqDlqIdRouteHandler,
  deleteV2WorkflowsDlqDlqIdRouteHandler,
  postV2WorkflowsDlqResumeMultiRouteHandler,
  postV2WorkflowsDlqResumeDlqIdRouteHandler,
  postV2WorkflowsDlqResumeRouteHandler,
  postV2WorkflowsDlqRestartMultiRouteHandler,
  postV2WorkflowsDlqRestartDlqIdRouteHandler,
  postV2WorkflowsDlqRestartRouteHandler,
  postV2WorkflowsDlqCallbackDlqIdRouteHandler,
  deleteV2WorkflowsDlqCallbackDlqIdRouteHandler,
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
  getV2KeysRotateRouteHandler,
  postV2NotifyEventIdRouteHandler,
  postV2NotifyWorkflowRunIdEventIdRouteHandler,
  getV2WaitersEventIdRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(postV2TriggerWorkflowUrlRoute, postV2TriggerWorkflowUrlRouteHandler)
  .openapi(postV2BatchTriggerRoute, postV2BatchTriggerRouteHandler)
  .openapi(deleteV2WorkflowsRunsWorkflowRunIdRoute, deleteV2WorkflowsRunsWorkflowRunIdRouteHandler)
  .openapi(deleteV2WorkflowsRunsRoute, deleteV2WorkflowsRunsRouteHandler)
  .openapi(postV2MessagesMessageIdRetryRoute, postV2MessagesMessageIdRetryRouteHandler)
  .openapi(getV2WorkflowsBulkActionsRoute, getV2WorkflowsBulkActionsRouteHandler)
  .openapi(getV2WorkflowsBulkActionsActionIdRoute, getV2WorkflowsBulkActionsActionIdRouteHandler)
  .openapi(getV2WorkflowsLogsRoute, getV2WorkflowsLogsRouteHandler)
  .openapi(getV2WorkflowsDlqRoute, getV2WorkflowsDlqRouteHandler)
  .openapi(deleteV2WorkflowsDlqRoute, deleteV2WorkflowsDlqRouteHandler)
  .openapi(deleteV2WorkflowsDlqBulkRoute, deleteV2WorkflowsDlqBulkRouteHandler)
  .openapi(postV2WorkflowsDlqResumeBulkRoute, postV2WorkflowsDlqResumeBulkRouteHandler)
  .openapi(postV2WorkflowsDlqRestartBulkRoute, postV2WorkflowsDlqRestartBulkRouteHandler)
  .openapi(deleteV2WorkflowsDlqMultiRoute, deleteV2WorkflowsDlqMultiRouteHandler)
  .openapi(getV2WorkflowsDlqDlqIdRoute, getV2WorkflowsDlqDlqIdRouteHandler)
  .openapi(deleteV2WorkflowsDlqDlqIdRoute, deleteV2WorkflowsDlqDlqIdRouteHandler)
  .openapi(postV2WorkflowsDlqResumeMultiRoute, postV2WorkflowsDlqResumeMultiRouteHandler)
  .openapi(postV2WorkflowsDlqResumeDlqIdRoute, postV2WorkflowsDlqResumeDlqIdRouteHandler)
  .openapi(postV2WorkflowsDlqResumeRoute, postV2WorkflowsDlqResumeRouteHandler)
  .openapi(postV2WorkflowsDlqRestartMultiRoute, postV2WorkflowsDlqRestartMultiRouteHandler)
  .openapi(postV2WorkflowsDlqRestartDlqIdRoute, postV2WorkflowsDlqRestartDlqIdRouteHandler)
  .openapi(postV2WorkflowsDlqRestartRoute, postV2WorkflowsDlqRestartRouteHandler)
  .openapi(postV2WorkflowsDlqCallbackDlqIdRoute, postV2WorkflowsDlqCallbackDlqIdRouteHandler)
  .openapi(deleteV2WorkflowsDlqCallbackDlqIdRoute, deleteV2WorkflowsDlqCallbackDlqIdRouteHandler)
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
  .openapi(getV2KeysRotateRoute, getV2KeysRotateRouteHandler)
  .openapi(postV2NotifyEventIdRoute, postV2NotifyEventIdRouteHandler)
  .openapi(postV2NotifyWorkflowRunIdEventIdRoute, postV2NotifyWorkflowRunIdEventIdRouteHandler)
  .openapi(getV2WaitersEventIdRoute, getV2WaitersEventIdRouteHandler)

export default app
