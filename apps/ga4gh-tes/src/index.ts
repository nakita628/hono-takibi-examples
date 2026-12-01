import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getServiceInfoRoute,
  getTasksRoute,
  postTasksRoute,
  getTasksIdRoute,
  postTasksIdCancelRoute,
} from './routes'
import {
  getServiceInfoRouteHandler,
  getTasksRouteHandler,
  postTasksRouteHandler,
  getTasksIdRouteHandler,
  postTasksIdCancelRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getServiceInfoRoute, getServiceInfoRouteHandler)
  .openapi(getTasksRoute, getTasksRouteHandler)
  .openapi(postTasksRoute, postTasksRouteHandler)
  .openapi(getTasksIdRoute, getTasksIdRouteHandler)
  .openapi(postTasksIdCancelRoute, postTasksIdCancelRouteHandler)

export default app
