import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getEventactionsRoute,
  postEventactionsRoute,
  getEventactionsNameRoute,
  putEventactionsNameRoute,
  deleteEventactionsNameRoute,
} from '../routes'

export const getEventactionsRouteHandler: RouteHandler<typeof getEventactionsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postEventactionsRouteHandler: RouteHandler<typeof postEventactionsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getEventactionsNameRouteHandler: RouteHandler<
  typeof getEventactionsNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putEventactionsNameRouteHandler: RouteHandler<
  typeof putEventactionsNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteEventactionsNameRouteHandler: RouteHandler<
  typeof deleteEventactionsNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}
