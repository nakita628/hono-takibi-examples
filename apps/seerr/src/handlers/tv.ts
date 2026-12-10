import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getTvTvIdRoute,
  getTvTvIdSeasonSeasonNumberRoute,
  getTvTvIdRecommendationsRoute,
  getTvTvIdSimilarRoute,
  getTvTvIdRatingsRoute,
} from '../routes'

export const getTvTvIdRouteHandler: RouteHandler<typeof getTvTvIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getTvTvIdSeasonSeasonNumberRouteHandler: RouteHandler<
  typeof getTvTvIdSeasonSeasonNumberRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getTvTvIdRecommendationsRouteHandler: RouteHandler<
  typeof getTvTvIdRecommendationsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getTvTvIdSimilarRouteHandler: RouteHandler<typeof getTvTvIdSimilarRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getTvTvIdRatingsRouteHandler: RouteHandler<typeof getTvTvIdRatingsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}
