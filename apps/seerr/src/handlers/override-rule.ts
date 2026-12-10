import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getOverrideRuleRoute,
  postOverrideRuleRoute,
  putOverrideRuleRuleIdRoute,
  deleteOverrideRuleRuleIdRoute,
  postOverrideRuleAdvancedRequestRoute,
} from '../routes'

export const getOverrideRuleRouteHandler: RouteHandler<typeof getOverrideRuleRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postOverrideRuleRouteHandler: RouteHandler<typeof postOverrideRuleRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const putOverrideRuleRuleIdRouteHandler: RouteHandler<
  typeof putOverrideRuleRuleIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteOverrideRuleRuleIdRouteHandler: RouteHandler<
  typeof deleteOverrideRuleRuleIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postOverrideRuleAdvancedRequestRouteHandler: RouteHandler<
  typeof postOverrideRuleAdvancedRequestRoute
> = async (c) => {
  throw new Error('Not implemented')
}
