import type { RouteHandler } from '@hono/zod-openapi'
import type { getSearchRoute, getSearchKeywordRoute, getSearchCompanyRoute } from '../routes'

export const getSearchRouteHandler: RouteHandler<typeof getSearchRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getSearchKeywordRouteHandler: RouteHandler<typeof getSearchKeywordRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getSearchCompanyRouteHandler: RouteHandler<typeof getSearchCompanyRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}
