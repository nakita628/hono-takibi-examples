import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getUsersRoute,
  postUsersRoute,
  getUsersUsernameRoute,
  putUsersUsernameRoute,
  deleteUsersUsernameRoute,
  putUsersUsername2faDisableRoute,
  postUsersUsernameForgotPasswordRoute,
  postUsersUsernameResetPasswordRoute,
} from '../routes'

export const getUsersRouteHandler: RouteHandler<typeof getUsersRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postUsersRouteHandler: RouteHandler<typeof postUsersRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getUsersUsernameRouteHandler: RouteHandler<typeof getUsersUsernameRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const putUsersUsernameRouteHandler: RouteHandler<typeof putUsersUsernameRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteUsersUsernameRouteHandler: RouteHandler<
  typeof deleteUsersUsernameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putUsersUsername2faDisableRouteHandler: RouteHandler<
  typeof putUsersUsername2faDisableRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postUsersUsernameForgotPasswordRouteHandler: RouteHandler<
  typeof postUsersUsernameForgotPasswordRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postUsersUsernameResetPasswordRouteHandler: RouteHandler<
  typeof postUsersUsernameResetPasswordRoute
> = async (c) => {
  throw new Error('Not implemented')
}
