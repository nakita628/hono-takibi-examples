import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getRoute,
  getHealthRoute,
  getV1DocsIndexRoute,
  getV1IndexRoute,
  getV1NamesIndexRoute,
  getV1ListsIndexRoute,
  getV1SwatchIndexRoute,
} from './routes'
import {
  getRouteHandler,
  getHealthRouteHandler,
  getV1DocsIndexRouteHandler,
  getV1IndexRouteHandler,
  getV1NamesIndexRouteHandler,
  getV1ListsIndexRouteHandler,
  getV1SwatchIndexRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getRoute, getRouteHandler)
  .openapi(getHealthRoute, getHealthRouteHandler)
  .openapi(getV1DocsIndexRoute, getV1DocsIndexRouteHandler)
  .openapi(getV1IndexRoute, getV1IndexRouteHandler)
  .openapi(getV1NamesIndexRoute, getV1NamesIndexRouteHandler)
  .openapi(getV1ListsIndexRoute, getV1ListsIndexRouteHandler)
  .openapi(getV1SwatchIndexRoute, getV1SwatchIndexRouteHandler)

export default app
