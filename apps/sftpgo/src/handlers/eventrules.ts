import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getEventrulesRoute,
  postEventrulesRoute,
  getEventrulesNameRoute,
  putEventrulesNameRoute,
  deleteEventrulesNameRoute,
  postEventrulesRunNameRoute,
} from '../routes'

export const getEventrulesRouteHandler: RouteHandler<typeof getEventrulesRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postEventrulesRouteHandler: RouteHandler<typeof postEventrulesRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getEventrulesNameRouteHandler: RouteHandler<typeof getEventrulesNameRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const putEventrulesNameRouteHandler: RouteHandler<typeof putEventrulesNameRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteEventrulesNameRouteHandler: RouteHandler<
  typeof deleteEventrulesNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postEventrulesRunNameRouteHandler: RouteHandler<
  typeof postEventrulesRunNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}
