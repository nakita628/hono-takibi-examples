import { OpenAPIHono } from '@hono/zod-openapi'
import {
  postCmsSourceCode202609ExtractAsyncRoute,
  getCmsSourceCode202609ExtractAsyncTasksTaskIdStatusRoute,
  getCmsSourceCode202609EnvironmentContentPathRoute,
  putCmsSourceCode202609EnvironmentContentPathRoute,
  postCmsSourceCode202609EnvironmentContentPathRoute,
  deleteCmsSourceCode202609EnvironmentContentPathRoute,
  getCmsSourceCode202609EnvironmentMetadataPathRoute,
  postCmsSourceCode202609EnvironmentValidatePathRoute,
} from './routes'
import {
  postCmsSourceCode202609ExtractAsyncRouteHandler,
  getCmsSourceCode202609ExtractAsyncTasksTaskIdStatusRouteHandler,
  getCmsSourceCode202609EnvironmentContentPathRouteHandler,
  putCmsSourceCode202609EnvironmentContentPathRouteHandler,
  postCmsSourceCode202609EnvironmentContentPathRouteHandler,
  deleteCmsSourceCode202609EnvironmentContentPathRouteHandler,
  getCmsSourceCode202609EnvironmentMetadataPathRouteHandler,
  postCmsSourceCode202609EnvironmentValidatePathRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(
    postCmsSourceCode202609ExtractAsyncRoute,
    postCmsSourceCode202609ExtractAsyncRouteHandler,
  )
  .openapi(
    getCmsSourceCode202609ExtractAsyncTasksTaskIdStatusRoute,
    getCmsSourceCode202609ExtractAsyncTasksTaskIdStatusRouteHandler,
  )
  .openapi(
    getCmsSourceCode202609EnvironmentContentPathRoute,
    getCmsSourceCode202609EnvironmentContentPathRouteHandler,
  )
  .openapi(
    putCmsSourceCode202609EnvironmentContentPathRoute,
    putCmsSourceCode202609EnvironmentContentPathRouteHandler,
  )
  .openapi(
    postCmsSourceCode202609EnvironmentContentPathRoute,
    postCmsSourceCode202609EnvironmentContentPathRouteHandler,
  )
  .openapi(
    deleteCmsSourceCode202609EnvironmentContentPathRoute,
    deleteCmsSourceCode202609EnvironmentContentPathRouteHandler,
  )
  .openapi(
    getCmsSourceCode202609EnvironmentMetadataPathRoute,
    getCmsSourceCode202609EnvironmentMetadataPathRouteHandler,
  )
  .openapi(
    postCmsSourceCode202609EnvironmentValidatePathRoute,
    postCmsSourceCode202609EnvironmentValidatePathRouteHandler,
  )

export default app
