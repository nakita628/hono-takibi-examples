import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getCatalogRoute,
  getCatalogProviderRoute,
  getCatalogProviderFunctionsRoute,
  getCatalogProviderFunctionsNameRoute,
} from '../routes'

export const getCatalogRouteHandler: RouteHandler<typeof getCatalogRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getCatalogProviderRouteHandler: RouteHandler<typeof getCatalogProviderRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getCatalogProviderFunctionsRouteHandler: RouteHandler<
  typeof getCatalogProviderFunctionsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getCatalogProviderFunctionsNameRouteHandler: RouteHandler<
  typeof getCatalogProviderFunctionsNameRoute
> = async (c) => {
  throw new Error('Not implemented')
}
