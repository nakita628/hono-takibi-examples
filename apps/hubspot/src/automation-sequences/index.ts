import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getAutomationSequences202609Route,
  postAutomationSequences202609EnrollmentsRoute,
  getAutomationSequences202609EnrollmentsContactContactIdRoute,
  postAutomationSequences202609ServiceaccountsEnrollmentsRoute,
  getAutomationSequences202609ServiceaccountsSequencesRoute,
  postAutomationSequences202609ServiceaccountsSequencesRoute,
  getAutomationSequences202609ServiceaccountsSequencesSequenceIdRoute,
  putAutomationSequences202609ServiceaccountsSequencesSequenceIdRoute,
  deleteAutomationSequences202609ServiceaccountsSequencesSequenceIdRoute,
  getAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformanceRoute,
  getAutomationSequences202609SequenceIdRoute,
} from './routes'
import {
  getAutomationSequences202609RouteHandler,
  postAutomationSequences202609EnrollmentsRouteHandler,
  getAutomationSequences202609EnrollmentsContactContactIdRouteHandler,
  postAutomationSequences202609ServiceaccountsEnrollmentsRouteHandler,
  getAutomationSequences202609ServiceaccountsSequencesRouteHandler,
  postAutomationSequences202609ServiceaccountsSequencesRouteHandler,
  getAutomationSequences202609ServiceaccountsSequencesSequenceIdRouteHandler,
  putAutomationSequences202609ServiceaccountsSequencesSequenceIdRouteHandler,
  deleteAutomationSequences202609ServiceaccountsSequencesSequenceIdRouteHandler,
  getAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformanceRouteHandler,
  getAutomationSequences202609SequenceIdRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getAutomationSequences202609Route, getAutomationSequences202609RouteHandler)
  .openapi(
    postAutomationSequences202609EnrollmentsRoute,
    postAutomationSequences202609EnrollmentsRouteHandler,
  )
  .openapi(
    getAutomationSequences202609EnrollmentsContactContactIdRoute,
    getAutomationSequences202609EnrollmentsContactContactIdRouteHandler,
  )
  .openapi(
    postAutomationSequences202609ServiceaccountsEnrollmentsRoute,
    postAutomationSequences202609ServiceaccountsEnrollmentsRouteHandler,
  )
  .openapi(
    getAutomationSequences202609ServiceaccountsSequencesRoute,
    getAutomationSequences202609ServiceaccountsSequencesRouteHandler,
  )
  .openapi(
    postAutomationSequences202609ServiceaccountsSequencesRoute,
    postAutomationSequences202609ServiceaccountsSequencesRouteHandler,
  )
  .openapi(
    getAutomationSequences202609ServiceaccountsSequencesSequenceIdRoute,
    getAutomationSequences202609ServiceaccountsSequencesSequenceIdRouteHandler,
  )
  .openapi(
    putAutomationSequences202609ServiceaccountsSequencesSequenceIdRoute,
    putAutomationSequences202609ServiceaccountsSequencesSequenceIdRouteHandler,
  )
  .openapi(
    deleteAutomationSequences202609ServiceaccountsSequencesSequenceIdRoute,
    deleteAutomationSequences202609ServiceaccountsSequencesSequenceIdRouteHandler,
  )
  .openapi(
    getAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformanceRoute,
    getAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformanceRouteHandler,
  )
  .openapi(
    getAutomationSequences202609SequenceIdRoute,
    getAutomationSequences202609SequenceIdRouteHandler,
  )

export default app
