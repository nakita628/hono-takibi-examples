import type { RouteHandler } from '@hono/zod-openapi'
import type { postV3GenerateUploadUrlRoute } from '../routes'

export const postV3GenerateUploadUrlRouteHandler: RouteHandler<
  typeof postV3GenerateUploadUrlRoute
> = async (c) => {
  throw new Error('Not implemented')
}
