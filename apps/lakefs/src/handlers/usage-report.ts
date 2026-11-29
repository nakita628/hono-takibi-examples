import type { RouteHandler } from '@hono/zod-openapi'
import type { getUsageReportSummaryRoute } from '../routes'

export const getUsageReportSummaryRouteHandler: RouteHandler<
  typeof getUsageReportSummaryRoute
> = async (c) => {
  throw new Error('Not implemented')
}
