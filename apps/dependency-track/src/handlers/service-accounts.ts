import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getServiceAccountsRoute,
  postServiceAccountsRoute,
  getServiceAccountsNameRoute,
  patchServiceAccountsNameRoute,
  deleteServiceAccountsNameRoute,
  getServiceAccountsNameApiKeysRoute,
  postServiceAccountsNameApiKeysRoute,
  deleteServiceAccountsNameApiKeysPublicIdRoute,
  getServiceAccountsNameWorkloadIdentityBindingsRoute,
  postServiceAccountsNameWorkloadIdentityBindingsRoute,
  deleteServiceAccountsNameWorkloadIdentityBindingsBindingIdRoute,
} from '../routes'

export const getServiceAccountsRouteHandler: RouteHandler<typeof getServiceAccountsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postServiceAccountsRouteHandler: RouteHandler<
  typeof postServiceAccountsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getServiceAccountsNameRouteHandler: RouteHandler<
  typeof getServiceAccountsNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const patchServiceAccountsNameRouteHandler: RouteHandler<
  typeof patchServiceAccountsNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteServiceAccountsNameRouteHandler: RouteHandler<
  typeof deleteServiceAccountsNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getServiceAccountsNameApiKeysRouteHandler: RouteHandler<
  typeof getServiceAccountsNameApiKeysRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postServiceAccountsNameApiKeysRouteHandler: RouteHandler<
  typeof postServiceAccountsNameApiKeysRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteServiceAccountsNameApiKeysPublicIdRouteHandler: RouteHandler<
  typeof deleteServiceAccountsNameApiKeysPublicIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getServiceAccountsNameWorkloadIdentityBindingsRouteHandler: RouteHandler<
  typeof getServiceAccountsNameWorkloadIdentityBindingsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postServiceAccountsNameWorkloadIdentityBindingsRouteHandler: RouteHandler<
  typeof postServiceAccountsNameWorkloadIdentityBindingsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteServiceAccountsNameWorkloadIdentityBindingsBindingIdRouteHandler: RouteHandler<
  typeof deleteServiceAccountsNameWorkloadIdentityBindingsBindingIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}
