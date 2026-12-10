import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getVulnPolicyBundlesRoute,
  deleteVulnPolicyBundlesUuidRoute,
  postVulnPolicyBundlesUuidSyncRunsRoute,
  getVulnPolicyBundlesUuidSyncRunsLatestRoute,
} from '../routes'

export const getVulnPolicyBundlesRouteHandler: RouteHandler<
  typeof getVulnPolicyBundlesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteVulnPolicyBundlesUuidRouteHandler: RouteHandler<
  typeof deleteVulnPolicyBundlesUuidRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postVulnPolicyBundlesUuidSyncRunsRouteHandler: RouteHandler<
  typeof postVulnPolicyBundlesUuidSyncRunsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getVulnPolicyBundlesUuidSyncRunsLatestRouteHandler: RouteHandler<
  typeof getVulnPolicyBundlesUuidSyncRunsLatestRoute
> = async (c) => {
  throw new Error('Not implemented')
}
