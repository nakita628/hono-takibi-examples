import type { RouteHandler } from '@hono/zod-openapi'
import type { postProblemReportsRoute } from '../routes'

export const postProblemReportsRouteHandler: RouteHandler<typeof postProblemReportsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}
