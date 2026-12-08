import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getOcsV2PhpAppsFederationApiV1SharedSecretRoute,
  postOcsV2PhpAppsFederationApiV1RequestSharedSecretRoute,
  getOcsV2PhpCloudSharedSecretRoute,
  postOcsV2PhpCloudSharedSecretRoute,
  postOcsV2PhpAppsFederationTrustedServersRoute,
  getOcsV2PhpAppsFederationTrustedServersRoute,
  deleteOcsV2PhpAppsFederationTrustedServersIdRoute,
} from './routes'
import {
  getOcsV2PhpAppsFederationApiV1SharedSecretRouteHandler,
  postOcsV2PhpAppsFederationApiV1RequestSharedSecretRouteHandler,
  getOcsV2PhpCloudSharedSecretRouteHandler,
  postOcsV2PhpCloudSharedSecretRouteHandler,
  postOcsV2PhpAppsFederationTrustedServersRouteHandler,
  getOcsV2PhpAppsFederationTrustedServersRouteHandler,
  deleteOcsV2PhpAppsFederationTrustedServersIdRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(
    getOcsV2PhpAppsFederationApiV1SharedSecretRoute,
    getOcsV2PhpAppsFederationApiV1SharedSecretRouteHandler,
  )
  .openapi(
    postOcsV2PhpAppsFederationApiV1RequestSharedSecretRoute,
    postOcsV2PhpAppsFederationApiV1RequestSharedSecretRouteHandler,
  )
  .openapi(getOcsV2PhpCloudSharedSecretRoute, getOcsV2PhpCloudSharedSecretRouteHandler)
  .openapi(postOcsV2PhpCloudSharedSecretRoute, postOcsV2PhpCloudSharedSecretRouteHandler)
  .openapi(
    postOcsV2PhpAppsFederationTrustedServersRoute,
    postOcsV2PhpAppsFederationTrustedServersRouteHandler,
  )
  .openapi(
    getOcsV2PhpAppsFederationTrustedServersRoute,
    getOcsV2PhpAppsFederationTrustedServersRouteHandler,
  )
  .openapi(
    deleteOcsV2PhpAppsFederationTrustedServersIdRoute,
    deleteOcsV2PhpAppsFederationTrustedServersIdRouteHandler,
  )

export default app
