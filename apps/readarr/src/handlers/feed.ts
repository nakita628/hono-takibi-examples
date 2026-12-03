import type { RouteHandler } from '@hono/zod-openapi'
import type { getFeedV1CalendarReadarrIcsRoute } from '../routes'

export const getFeedV1CalendarReadarrIcsRouteHandler: RouteHandler<
  typeof getFeedV1CalendarReadarrIcsRoute
> = async (c) => {
  throw new Error('Not implemented')
}
