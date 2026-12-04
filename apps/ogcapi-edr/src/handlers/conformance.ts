import type { RouteHandler } from '@hono/zod-openapi'
import type { getConformanceRoute } from '../routes'

export const getConformanceRouteHandler: RouteHandler<typeof getConformanceRoute> = async (c) => {
  throw new Error('Not implemented')
}
