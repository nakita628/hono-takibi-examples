import type { RouteHandler } from '@hono/zod-openapi'
import type { getEventsFsRoute, getEventsProviderRoute, getEventsLogsRoute } from '../routes'

export const getEventsFsRouteHandler: RouteHandler<typeof getEventsFsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getEventsProviderRouteHandler: RouteHandler<typeof getEventsProviderRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getEventsLogsRouteHandler: RouteHandler<typeof getEventsLogsRoute> = async (c) => {
  throw new Error('Not implemented')
}
