import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getV2HealthLiveRoute,
  getV2HealthReadyRoute,
  getV2ModelsMODELNAMEVersionsMODELVERSIONReadyRoute,
  getV2IndexRoute,
  getV2ModelsMODELNAMEVersionsMODELVERSIONRoute,
  postV2ModelsMODELNAMEVersionsMODELVERSIONInferRoute,
} from '../routes'

export const getV2HealthLiveRouteHandler: RouteHandler<typeof getV2HealthLiveRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV2HealthReadyRouteHandler: RouteHandler<typeof getV2HealthReadyRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getV2ModelsMODELNAMEVersionsMODELVERSIONReadyRouteHandler: RouteHandler<
  typeof getV2ModelsMODELNAMEVersionsMODELVERSIONReadyRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getV2IndexRouteHandler: RouteHandler<typeof getV2IndexRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getV2ModelsMODELNAMEVersionsMODELVERSIONRouteHandler: RouteHandler<
  typeof getV2ModelsMODELNAMEVersionsMODELVERSIONRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postV2ModelsMODELNAMEVersionsMODELVERSIONInferRouteHandler: RouteHandler<
  typeof postV2ModelsMODELNAMEVersionsMODELVERSIONInferRoute
> = async (c) => {
  throw new Error('Not implemented')
}
