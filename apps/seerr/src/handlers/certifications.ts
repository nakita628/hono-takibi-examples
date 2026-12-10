import type { RouteHandler } from '@hono/zod-openapi'
import type { getCertificationsMovieRoute, getCertificationsTvRoute } from '../routes'

export const getCertificationsMovieRouteHandler: RouteHandler<
  typeof getCertificationsMovieRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getCertificationsTvRouteHandler: RouteHandler<
  typeof getCertificationsTvRoute
> = async (c) => {
  throw new Error('Not implemented')
}
