import type { RouteHandler } from '@hono/zod-openapi'
import type {
  getOcsV2PhpAppsFederationApiV1SharedSecretRoute,
  postOcsV2PhpAppsFederationApiV1RequestSharedSecretRoute,
  getOcsV2PhpCloudSharedSecretRoute,
  postOcsV2PhpCloudSharedSecretRoute,
  postOcsV2PhpAppsFederationTrustedServersRoute,
  getOcsV2PhpAppsFederationTrustedServersRoute,
  deleteOcsV2PhpAppsFederationTrustedServersIdRoute,
} from '../routes'

export const getOcsV2PhpAppsFederationApiV1SharedSecretRouteHandler: RouteHandler<
  typeof getOcsV2PhpAppsFederationApiV1SharedSecretRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postOcsV2PhpAppsFederationApiV1RequestSharedSecretRouteHandler: RouteHandler<
  typeof postOcsV2PhpAppsFederationApiV1RequestSharedSecretRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getOcsV2PhpCloudSharedSecretRouteHandler: RouteHandler<
  typeof getOcsV2PhpCloudSharedSecretRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postOcsV2PhpCloudSharedSecretRouteHandler: RouteHandler<
  typeof postOcsV2PhpCloudSharedSecretRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postOcsV2PhpAppsFederationTrustedServersRouteHandler: RouteHandler<
  typeof postOcsV2PhpAppsFederationTrustedServersRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getOcsV2PhpAppsFederationTrustedServersRouteHandler: RouteHandler<
  typeof getOcsV2PhpAppsFederationTrustedServersRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteOcsV2PhpAppsFederationTrustedServersIdRouteHandler: RouteHandler<
  typeof deleteOcsV2PhpAppsFederationTrustedServersIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}
