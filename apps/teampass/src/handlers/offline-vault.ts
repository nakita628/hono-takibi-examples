import type { RouteHandler } from '@hono/zod-openapi'
import type { getOfflineVaultPolicyRoute } from '../routes'

export const getOfflineVaultPolicyRouteHandler: RouteHandler<
  typeof getOfflineVaultPolicyRoute
> = async (c) => {
  throw new Error('Not implemented')
}
