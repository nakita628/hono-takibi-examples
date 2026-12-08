import { OpenAPIHono } from '@hono/zod-openapi'
import { getConnectionsRoute, deleteConnectionsIdRoute } from './routes'
import { getConnectionsRouteHandler, deleteConnectionsIdRouteHandler } from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getConnectionsRoute, getConnectionsRouteHandler)
  .openapi(deleteConnectionsIdRoute, deleteConnectionsIdRouteHandler)

export default app
