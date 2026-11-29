import type { RouteHandler } from '@hono/zod-openapi'
import type { postMockFailRoute, postMockMirrorBodyRoute } from '../routes'

export const postMockFailRouteHandler: RouteHandler<typeof postMockFailRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postMockMirrorBodyRouteHandler: RouteHandler<typeof postMockMirrorBodyRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}
