import type { RouteHandler } from '@hono/zod-openapi'
import type {
  postTriggerEmbeddingRoute,
  putTriggerEmbeddingCameraNameNameRoute,
  deleteTriggerEmbeddingCameraNameNameRoute,
} from '../routes'

export const postTriggerEmbeddingRouteHandler: RouteHandler<
  typeof postTriggerEmbeddingRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putTriggerEmbeddingCameraNameNameRouteHandler: RouteHandler<
  typeof putTriggerEmbeddingCameraNameNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteTriggerEmbeddingCameraNameNameRouteHandler: RouteHandler<
  typeof deleteTriggerEmbeddingCameraNameNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}
