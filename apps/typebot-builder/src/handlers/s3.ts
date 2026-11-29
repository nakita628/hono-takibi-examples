import type { RouteHandler } from '@hono/zod-openapi'
import type { getS3PrivateRestRoute } from '../routes'

export const getS3PrivateRestRouteHandler: RouteHandler<typeof getS3PrivateRestRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}
