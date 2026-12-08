import { OpenAPIHono } from '@hono/zod-openapi'
import { postIndexPhpOcmSharesRoute, postIndexPhpOcmNotificationsRoute } from './routes'
import {
  postIndexPhpOcmSharesRouteHandler,
  postIndexPhpOcmNotificationsRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(postIndexPhpOcmSharesRoute, postIndexPhpOcmSharesRouteHandler)
  .openapi(postIndexPhpOcmNotificationsRoute, postIndexPhpOcmNotificationsRouteHandler)

export default app
