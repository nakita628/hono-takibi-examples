import type { RouteHandler } from '@hono/zod-openapi'
import type { getCapabilitiesRoute } from '../routes'

export const getCapabilitiesRouteHandler: RouteHandler<typeof getCapabilitiesRoute> = async (c) => {
  throw new Error('Not implemented')
}
