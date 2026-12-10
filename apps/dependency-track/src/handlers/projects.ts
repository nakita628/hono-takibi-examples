import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getProjectsRoute,
  postProjectsUuidCloneRoute,
  getProjectsUuidComponentsRoute,
  getProjectsUuidDependencyGraphRoute,
} from '../routes'

export const getProjectsRouteHandler: RouteHandler<typeof getProjectsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postProjectsUuidCloneRouteHandler: RouteHandler<
  typeof postProjectsUuidCloneRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getProjectsUuidComponentsRouteHandler: RouteHandler<
  typeof getProjectsUuidComponentsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getProjectsUuidDependencyGraphRouteHandler: RouteHandler<
  typeof getProjectsUuidDependencyGraphRoute
> = async (c) => {
  throw new Error('Not implemented')
}
