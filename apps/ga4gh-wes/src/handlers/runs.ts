import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getRunsRoute,
  postRunsRoute,
  getRunsRunIdRoute,
  getRunsRunIdStatusRoute,
  getRunsRunIdTasksRoute,
  getRunsRunIdTasksTaskIdRoute,
  postRunsRunIdCancelRoute,
} from '../routes'

export const getRunsRouteHandler: RouteHandler<typeof getRunsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postRunsRouteHandler: RouteHandler<typeof postRunsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getRunsRunIdRouteHandler: RouteHandler<typeof getRunsRunIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getRunsRunIdStatusRouteHandler: RouteHandler<typeof getRunsRunIdStatusRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getRunsRunIdTasksRouteHandler: RouteHandler<typeof getRunsRunIdTasksRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getRunsRunIdTasksTaskIdRouteHandler: RouteHandler<
  typeof getRunsRunIdTasksTaskIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postRunsRunIdCancelRouteHandler: RouteHandler<
  typeof postRunsRunIdCancelRoute
> = async (c) => {
  throw new Error('Not implemented')
}
