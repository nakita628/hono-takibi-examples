import type { RouteHandler } from '@hono/zod-openapi'
import type {
  postStreamsNameDisableRoute,
  postStreamsNameEnableRoute,
  getStreamsStatusRoute,
} from '../routes'

export const postStreamsNameDisableRouteHandler: RouteHandler<
  typeof postStreamsNameDisableRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postStreamsNameEnableRouteHandler: RouteHandler<
  typeof postStreamsNameEnableRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getStreamsStatusRouteHandler: RouteHandler<typeof getStreamsStatusRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}
