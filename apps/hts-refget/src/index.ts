import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getSequenceServiceInfoRoute,
  getSequenceIdRoute,
  getSequenceIdMetadataRoute,
} from './routes'
import {
  getSequenceServiceInfoRouteHandler,
  getSequenceIdRouteHandler,
  getSequenceIdMetadataRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getSequenceServiceInfoRoute, getSequenceServiceInfoRouteHandler)
  .openapi(getSequenceIdRoute, getSequenceIdRouteHandler)
  .openapi(getSequenceIdMetadataRoute, getSequenceIdMetadataRouteHandler)

export default app
