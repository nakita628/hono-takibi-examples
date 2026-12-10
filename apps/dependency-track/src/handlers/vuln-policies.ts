import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getVulnPoliciesRoute,
  postVulnPoliciesRoute,
  getVulnPoliciesUuidRoute,
  putVulnPoliciesUuidRoute,
  deleteVulnPoliciesUuidRoute,
} from '../routes'

export const getVulnPoliciesRouteHandler: RouteHandler<typeof getVulnPoliciesRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postVulnPoliciesRouteHandler: RouteHandler<typeof postVulnPoliciesRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getVulnPoliciesUuidRouteHandler: RouteHandler<
  typeof getVulnPoliciesUuidRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putVulnPoliciesUuidRouteHandler: RouteHandler<
  typeof putVulnPoliciesUuidRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteVulnPoliciesUuidRouteHandler: RouteHandler<
  typeof deleteVulnPoliciesUuidRoute
> = async (c) => {
  throw new Error('Not implemented')
}
