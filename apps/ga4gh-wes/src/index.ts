import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getServiceInfoRoute,
  getRunsRoute,
  postRunsRoute,
  getRunsRunIdRoute,
  getRunsRunIdStatusRoute,
  getRunsRunIdTasksRoute,
  getRunsRunIdTasksTaskIdRoute,
  postRunsRunIdCancelRoute,
} from './routes'
import {
  getServiceInfoRouteHandler,
  getRunsRouteHandler,
  postRunsRouteHandler,
  getRunsRunIdRouteHandler,
  getRunsRunIdStatusRouteHandler,
  getRunsRunIdTasksRouteHandler,
  getRunsRunIdTasksTaskIdRouteHandler,
  postRunsRunIdCancelRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getServiceInfoRoute, getServiceInfoRouteHandler)
  .openapi(getRunsRoute, getRunsRouteHandler)
  .openapi(postRunsRoute, postRunsRouteHandler)
  .openapi(getRunsRunIdRoute, getRunsRunIdRouteHandler)
  .openapi(getRunsRunIdStatusRoute, getRunsRunIdStatusRouteHandler)
  .openapi(getRunsRunIdTasksRoute, getRunsRunIdTasksRouteHandler)
  .openapi(getRunsRunIdTasksTaskIdRoute, getRunsRunIdTasksTaskIdRouteHandler)
  .openapi(postRunsRunIdCancelRoute, postRunsRunIdCancelRouteHandler)

export default app
