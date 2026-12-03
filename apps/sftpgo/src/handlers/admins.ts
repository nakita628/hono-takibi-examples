import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getAdminsRoute,
  postAdminsRoute,
  getAdminsUsernameRoute,
  putAdminsUsernameRoute,
  deleteAdminsUsernameRoute,
  putAdminsUsername2faDisableRoute,
  postAdminsUsernameForgotPasswordRoute,
  postAdminsUsernameResetPasswordRoute,
} from '../routes'

export const getAdminsRouteHandler: RouteHandler<typeof getAdminsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postAdminsRouteHandler: RouteHandler<typeof postAdminsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getAdminsUsernameRouteHandler: RouteHandler<typeof getAdminsUsernameRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const putAdminsUsernameRouteHandler: RouteHandler<typeof putAdminsUsernameRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteAdminsUsernameRouteHandler: RouteHandler<
  typeof deleteAdminsUsernameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putAdminsUsername2faDisableRouteHandler: RouteHandler<
  typeof putAdminsUsername2faDisableRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postAdminsUsernameForgotPasswordRouteHandler: RouteHandler<
  typeof postAdminsUsernameForgotPasswordRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postAdminsUsernameResetPasswordRouteHandler: RouteHandler<
  typeof postAdminsUsernameResetPasswordRoute
> = async (c) => {
  throw new Error('Not implemented')
}
