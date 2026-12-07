import type { RouteHandler } from '@hono/zod-openapi'
import type {
  putBrandingAccountWebsiteRoute,
  getBrandingBrandRoute,
  postBrandingBrandRoute,
  postBrandingBrandFetchRoute,
  getBrandingSocialIconsRoute,
  postBrandingSocialIconsRoute,
} from '../routes'

export const putBrandingAccountWebsiteRouteHandler: RouteHandler<
  typeof putBrandingAccountWebsiteRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getBrandingBrandRouteHandler: RouteHandler<typeof getBrandingBrandRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postBrandingBrandRouteHandler: RouteHandler<typeof postBrandingBrandRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postBrandingBrandFetchRouteHandler: RouteHandler<
  typeof postBrandingBrandFetchRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getBrandingSocialIconsRouteHandler: RouteHandler<
  typeof getBrandingSocialIconsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postBrandingSocialIconsRouteHandler: RouteHandler<
  typeof postBrandingSocialIconsRoute
> = async (c) => {
  throw new Error('Not implemented')
}
