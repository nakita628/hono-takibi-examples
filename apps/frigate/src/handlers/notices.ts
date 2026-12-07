import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getNoticesRoute,
  getNoticesStatsRoute,
  getNoticesMutedChecksRoute,
  deleteNoticesHiddenRoute,
  postNoticesAcknowledgeRoute,
  postNoticesMuteRoute,
  postNoticesUnhideRoute,
} from '../routes'

export const getNoticesRouteHandler: RouteHandler<typeof getNoticesRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getNoticesStatsRouteHandler: RouteHandler<typeof getNoticesStatsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getNoticesMutedChecksRouteHandler: RouteHandler<
  typeof getNoticesMutedChecksRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteNoticesHiddenRouteHandler: RouteHandler<
  typeof deleteNoticesHiddenRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postNoticesAcknowledgeRouteHandler: RouteHandler<
  typeof postNoticesAcknowledgeRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postNoticesMuteRouteHandler: RouteHandler<typeof postNoticesMuteRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postNoticesUnhideRouteHandler: RouteHandler<typeof postNoticesUnhideRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}
