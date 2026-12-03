import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getTopicsPrivateMessagesUsernameJsonRoute,
  getTopicsPrivateMessagesSentUsernameJsonRoute,
} from '../routes'

export const getTopicsPrivateMessagesUsernameJsonRouteHandler: RouteHandler<
  typeof getTopicsPrivateMessagesUsernameJsonRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getTopicsPrivateMessagesSentUsernameJsonRouteHandler: RouteHandler<
  typeof getTopicsPrivateMessagesSentUsernameJsonRoute
> = async (c) => {
  throw new Error('Not implemented')
}
