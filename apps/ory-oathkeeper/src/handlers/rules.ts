import type { RouteHandler } from '@hono/zod-openapi'
import type { getRulesRoute, getRulesIdRoute } from '../routes'

export const getRulesRouteHandler: RouteHandler<typeof getRulesRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getRulesIdRouteHandler: RouteHandler<typeof getRulesIdRoute> = async (c) => {
  throw new Error('Not implemented')
}
