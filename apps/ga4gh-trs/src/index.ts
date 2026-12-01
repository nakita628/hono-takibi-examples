import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getServiceInfoRoute,
  getToolsIdRoute,
  getToolsIdVersionsRoute,
  getToolsIdVersionsVersionIdRoute,
  getToolsRoute,
  getToolsIdVersionsVersionIdTypeDescriptorRoute,
  getToolsIdVersionsVersionIdTypeDescriptorRelativePathRoute,
  getToolsIdVersionsVersionIdTypeTestsRoute,
  getToolsIdVersionsVersionIdTypeFilesRoute,
  getToolsIdVersionsVersionIdContainerfileRoute,
  getToolClassesRoute,
} from './routes'
import {
  getServiceInfoRouteHandler,
  getToolsIdRouteHandler,
  getToolsIdVersionsRouteHandler,
  getToolsIdVersionsVersionIdRouteHandler,
  getToolsRouteHandler,
  getToolsIdVersionsVersionIdTypeDescriptorRouteHandler,
  getToolsIdVersionsVersionIdTypeDescriptorRelativePathRouteHandler,
  getToolsIdVersionsVersionIdTypeTestsRouteHandler,
  getToolsIdVersionsVersionIdTypeFilesRouteHandler,
  getToolsIdVersionsVersionIdContainerfileRouteHandler,
  getToolClassesRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getServiceInfoRoute, getServiceInfoRouteHandler)
  .openapi(getToolsIdRoute, getToolsIdRouteHandler)
  .openapi(getToolsIdVersionsRoute, getToolsIdVersionsRouteHandler)
  .openapi(getToolsIdVersionsVersionIdRoute, getToolsIdVersionsVersionIdRouteHandler)
  .openapi(getToolsRoute, getToolsRouteHandler)
  .openapi(
    getToolsIdVersionsVersionIdTypeDescriptorRoute,
    getToolsIdVersionsVersionIdTypeDescriptorRouteHandler,
  )
  .openapi(
    getToolsIdVersionsVersionIdTypeDescriptorRelativePathRoute,
    getToolsIdVersionsVersionIdTypeDescriptorRelativePathRouteHandler,
  )
  .openapi(
    getToolsIdVersionsVersionIdTypeTestsRoute,
    getToolsIdVersionsVersionIdTypeTestsRouteHandler,
  )
  .openapi(
    getToolsIdVersionsVersionIdTypeFilesRoute,
    getToolsIdVersionsVersionIdTypeFilesRouteHandler,
  )
  .openapi(
    getToolsIdVersionsVersionIdContainerfileRoute,
    getToolsIdVersionsVersionIdContainerfileRouteHandler,
  )
  .openapi(getToolClassesRoute, getToolClassesRouteHandler)

export default app
