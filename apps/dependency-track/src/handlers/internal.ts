import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getInternalSystemCapabilitiesRoute,
  getInternalSystemCapabilitiesPublicRoute,
  getInternalTaskQueuesTypeRoute,
  patchInternalTaskQueuesTypeNameRoute,
  getInternalWorkflowInstancesIdRoute,
  getInternalWorkflowRunsRoute,
  getInternalWorkflowRunsIdRoute,
  getInternalWorkflowRunsIdEventsRoute,
} from '../routes'

export const getInternalSystemCapabilitiesRouteHandler: RouteHandler<
  typeof getInternalSystemCapabilitiesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getInternalSystemCapabilitiesPublicRouteHandler: RouteHandler<
  typeof getInternalSystemCapabilitiesPublicRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getInternalTaskQueuesTypeRouteHandler: RouteHandler<
  typeof getInternalTaskQueuesTypeRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const patchInternalTaskQueuesTypeNameRouteHandler: RouteHandler<
  typeof patchInternalTaskQueuesTypeNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getInternalWorkflowInstancesIdRouteHandler: RouteHandler<
  typeof getInternalWorkflowInstancesIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getInternalWorkflowRunsRouteHandler: RouteHandler<
  typeof getInternalWorkflowRunsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getInternalWorkflowRunsIdRouteHandler: RouteHandler<
  typeof getInternalWorkflowRunsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getInternalWorkflowRunsIdEventsRouteHandler: RouteHandler<
  typeof getInternalWorkflowRunsIdEventsRoute
> = async (c) => {
  throw new Error('Not implemented')
}
