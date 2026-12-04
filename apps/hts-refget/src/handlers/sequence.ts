import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getSequenceServiceInfoRoute,
  getSequenceIdRoute,
  getSequenceIdMetadataRoute,
} from '../routes'

export const getSequenceServiceInfoRouteHandler: RouteHandler<
  typeof getSequenceServiceInfoRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getSequenceIdRouteHandler: RouteHandler<typeof getSequenceIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getSequenceIdMetadataRouteHandler: RouteHandler<
  typeof getSequenceIdMetadataRoute
> = async (c) => {
  throw new Error('Not implemented')
}
