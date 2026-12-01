import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getTasksRoute,
  postTasksRoute,
  getTasksIdRoute,
  postTasksIdCancelRoute,
} from '../routes'

export const getTasksRouteHandler: RouteHandler<typeof getTasksRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postTasksRouteHandler: RouteHandler<typeof postTasksRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getTasksIdRouteHandler: RouteHandler<typeof getTasksIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postTasksIdCancelRouteHandler: RouteHandler<typeof postTasksIdCancelRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}
