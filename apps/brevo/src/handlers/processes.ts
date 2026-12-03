import type { RouteHandler } from '@hono/zod-openapi'
import type { getProcessesRoute, getProcessesProcessIdRoute } from '../routes'

export const getProcessesRouteHandler: RouteHandler<typeof getProcessesRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getProcessesProcessIdRouteHandler: RouteHandler<
  typeof getProcessesProcessIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}
