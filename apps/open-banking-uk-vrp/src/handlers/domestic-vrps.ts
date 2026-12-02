import type { RouteHandler } from '@hono/zod-openapi'
import type {
  postDomesticVrpsRoute,
  getDomesticVrpsDomesticVRPIdRoute,
  getDomesticVrpsDomesticVRPIdPaymentDetailsRoute,
} from '../routes'

export const postDomesticVrpsRouteHandler: RouteHandler<typeof postDomesticVrpsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getDomesticVrpsDomesticVRPIdRouteHandler: RouteHandler<
  typeof getDomesticVrpsDomesticVRPIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getDomesticVrpsDomesticVRPIdPaymentDetailsRouteHandler: RouteHandler<
  typeof getDomesticVrpsDomesticVRPIdPaymentDetailsRoute
> = async (c) => {
  throw new Error('Not implemented')
}
