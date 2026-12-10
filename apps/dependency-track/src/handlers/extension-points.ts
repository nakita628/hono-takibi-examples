import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getExtensionPointsRoute,
  getExtensionPointsExtensionPointNameExtensionsRoute,
  getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigRoute,
  putExtensionPointsExtensionPointNameExtensionsExtensionNameConfigRoute,
  getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigSchemaRoute,
  postExtensionPointsExtensionPointNameExtensionsExtensionNameTestRoute,
} from '../routes'

export const getExtensionPointsRouteHandler: RouteHandler<typeof getExtensionPointsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getExtensionPointsExtensionPointNameExtensionsRouteHandler: RouteHandler<
  typeof getExtensionPointsExtensionPointNameExtensionsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigRouteHandler: RouteHandler<
  typeof getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putExtensionPointsExtensionPointNameExtensionsExtensionNameConfigRouteHandler: RouteHandler<
  typeof putExtensionPointsExtensionPointNameExtensionsExtensionNameConfigRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigSchemaRouteHandler: RouteHandler<
  typeof getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigSchemaRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postExtensionPointsExtensionPointNameExtensionsExtensionNameTestRouteHandler: RouteHandler<
  typeof postExtensionPointsExtensionPointNameExtensionsExtensionNameTestRoute
> = async (c) => {
  throw new Error('Not implemented')
}
