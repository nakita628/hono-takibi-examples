import type { RouteHandler } from '@hono/zod-openapi'
import type {
  putAdminChangepwdRoute,
  getAdminProfileRoute,
  putAdminProfileRoute,
  getAdmin2faRecoverycodesRoute,
  postAdmin2faRecoverycodesRoute,
  getAdminTotpConfigsRoute,
  postAdminTotpGenerateRoute,
  postAdminTotpValidateRoute,
  postAdminTotpSaveRoute,
} from '../routes'

export const putAdminChangepwdRouteHandler: RouteHandler<typeof putAdminChangepwdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getAdminProfileRouteHandler: RouteHandler<typeof getAdminProfileRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const putAdminProfileRouteHandler: RouteHandler<typeof putAdminProfileRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getAdmin2faRecoverycodesRouteHandler: RouteHandler<
  typeof getAdmin2faRecoverycodesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postAdmin2faRecoverycodesRouteHandler: RouteHandler<
  typeof postAdmin2faRecoverycodesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getAdminTotpConfigsRouteHandler: RouteHandler<
  typeof getAdminTotpConfigsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postAdminTotpGenerateRouteHandler: RouteHandler<
  typeof postAdminTotpGenerateRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postAdminTotpValidateRouteHandler: RouteHandler<
  typeof postAdminTotpValidateRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postAdminTotpSaveRouteHandler: RouteHandler<typeof postAdminTotpSaveRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}
