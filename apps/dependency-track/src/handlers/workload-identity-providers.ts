import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getWorkloadIdentityProvidersRoute,
  postWorkloadIdentityProvidersRoute,
  getWorkloadIdentityProvidersNameRoute,
  patchWorkloadIdentityProvidersNameRoute,
  deleteWorkloadIdentityProvidersNameRoute,
} from '../routes'

export const getWorkloadIdentityProvidersRouteHandler: RouteHandler<
  typeof getWorkloadIdentityProvidersRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postWorkloadIdentityProvidersRouteHandler: RouteHandler<
  typeof postWorkloadIdentityProvidersRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getWorkloadIdentityProvidersNameRouteHandler: RouteHandler<
  typeof getWorkloadIdentityProvidersNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const patchWorkloadIdentityProvidersNameRouteHandler: RouteHandler<
  typeof patchWorkloadIdentityProvidersNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteWorkloadIdentityProvidersNameRouteHandler: RouteHandler<
  typeof deleteWorkloadIdentityProvidersNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}
