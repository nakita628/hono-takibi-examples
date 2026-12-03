import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getQuotasUsersScansRoute,
  postQuotasUsersUsernameScanRoute,
  putQuotasUsersUsernameUsageRoute,
  putQuotasUsersUsernameTransferUsageRoute,
  getQuotasFoldersScansRoute,
  postQuotasFoldersNameScanRoute,
  putQuotasFoldersNameUsageRoute,
} from '../routes'

export const getQuotasUsersScansRouteHandler: RouteHandler<
  typeof getQuotasUsersScansRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postQuotasUsersUsernameScanRouteHandler: RouteHandler<
  typeof postQuotasUsersUsernameScanRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putQuotasUsersUsernameUsageRouteHandler: RouteHandler<
  typeof putQuotasUsersUsernameUsageRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putQuotasUsersUsernameTransferUsageRouteHandler: RouteHandler<
  typeof putQuotasUsersUsernameTransferUsageRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getQuotasFoldersScansRouteHandler: RouteHandler<
  typeof getQuotasFoldersScansRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postQuotasFoldersNameScanRouteHandler: RouteHandler<
  typeof postQuotasFoldersNameScanRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putQuotasFoldersNameUsageRouteHandler: RouteHandler<
  typeof putQuotasFoldersNameUsageRoute
> = async (c) => {
  throw new Error('Not implemented')
}
