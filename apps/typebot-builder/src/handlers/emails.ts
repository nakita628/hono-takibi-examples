import type { RouteHandler } from '@hono/zod-openapi'
import type { postEmailsUnsubscribeRoute, postEmailsUnsubscribeResubscribeRoute } from '../routes'

export const postEmailsUnsubscribeRouteHandler: RouteHandler<
  typeof postEmailsUnsubscribeRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postEmailsUnsubscribeResubscribeRouteHandler: RouteHandler<
  typeof postEmailsUnsubscribeResubscribeRoute
> = async (c) => {
  throw new Error('Not implemented')
}
