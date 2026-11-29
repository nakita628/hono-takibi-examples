import type { RouteHandler } from '@hono/zod-openapi'
import type { postStatisticsRoute } from '../routes'

export const postStatisticsRouteHandler: RouteHandler<typeof postStatisticsRoute> = async (c) => {
  throw new Error('Not implemented')
}
