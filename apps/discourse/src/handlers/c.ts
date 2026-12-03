import type { RouteHandler } from '@hono/zod-openapi'
import type { getCSlugIdJsonRoute, getCIdShowJsonRoute } from '../routes'

export const getCSlugIdJsonRouteHandler: RouteHandler<typeof getCSlugIdJsonRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getCIdShowJsonRouteHandler: RouteHandler<typeof getCIdShowJsonRoute> = async (c) => {
  throw new Error('Not implemented')
}
