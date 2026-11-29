import { OpenAPIHono } from '@hono/zod-openapi'
import {
  postApiV1EventsRoute,
  postApiV3BatchesRoute,
  postApiV3BatchesBatchIdItemsRoute,
} from './routes'
import {
  postApiV1EventsRouteHandler,
  postApiV3BatchesRouteHandler,
  postApiV3BatchesBatchIdItemsRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(postApiV1EventsRoute, postApiV1EventsRouteHandler)
  .openapi(postApiV3BatchesRoute, postApiV3BatchesRouteHandler)
  .openapi(postApiV3BatchesBatchIdItemsRoute, postApiV3BatchesBatchIdItemsRouteHandler)

export default app
