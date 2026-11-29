import type { RouteHandler } from '@hono/zod-openapi'
import type { getSetupLakefsRoute, postSetupLakefsRoute } from '../routes'

export const getSetupLakefsRouteHandler: RouteHandler<typeof getSetupLakefsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postSetupLakefsRouteHandler: RouteHandler<typeof postSetupLakefsRoute> = async (c) => {
  throw new Error('Not implemented')
}
