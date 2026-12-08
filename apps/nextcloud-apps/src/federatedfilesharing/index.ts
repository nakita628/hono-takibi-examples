import { OpenAPIHono } from '@hono/zod-openapi'
import {
  postIndexPhpAppsFederatedfilesharingCreateFederatedShareRoute,
  postOcsV2PhpCloudSharesRoute,
  postOcsV2PhpCloudSharesIdReshareRoute,
  postOcsV2PhpCloudSharesIdPermissionsRoute,
  postOcsV2PhpCloudSharesIdAcceptRoute,
  postOcsV2PhpCloudSharesIdDeclineRoute,
  postOcsV2PhpCloudSharesIdUnshareRoute,
  postOcsV2PhpCloudSharesIdRevokeRoute,
  postOcsV2PhpCloudSharesIdMoveRoute,
} from './routes'
import {
  postIndexPhpAppsFederatedfilesharingCreateFederatedShareRouteHandler,
  postOcsV2PhpCloudSharesRouteHandler,
  postOcsV2PhpCloudSharesIdReshareRouteHandler,
  postOcsV2PhpCloudSharesIdPermissionsRouteHandler,
  postOcsV2PhpCloudSharesIdAcceptRouteHandler,
  postOcsV2PhpCloudSharesIdDeclineRouteHandler,
  postOcsV2PhpCloudSharesIdUnshareRouteHandler,
  postOcsV2PhpCloudSharesIdRevokeRouteHandler,
  postOcsV2PhpCloudSharesIdMoveRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(
    postIndexPhpAppsFederatedfilesharingCreateFederatedShareRoute,
    postIndexPhpAppsFederatedfilesharingCreateFederatedShareRouteHandler,
  )
  .openapi(postOcsV2PhpCloudSharesRoute, postOcsV2PhpCloudSharesRouteHandler)
  .openapi(postOcsV2PhpCloudSharesIdReshareRoute, postOcsV2PhpCloudSharesIdReshareRouteHandler)
  .openapi(
    postOcsV2PhpCloudSharesIdPermissionsRoute,
    postOcsV2PhpCloudSharesIdPermissionsRouteHandler,
  )
  .openapi(postOcsV2PhpCloudSharesIdAcceptRoute, postOcsV2PhpCloudSharesIdAcceptRouteHandler)
  .openapi(postOcsV2PhpCloudSharesIdDeclineRoute, postOcsV2PhpCloudSharesIdDeclineRouteHandler)
  .openapi(postOcsV2PhpCloudSharesIdUnshareRoute, postOcsV2PhpCloudSharesIdUnshareRouteHandler)
  .openapi(postOcsV2PhpCloudSharesIdRevokeRoute, postOcsV2PhpCloudSharesIdRevokeRouteHandler)
  .openapi(postOcsV2PhpCloudSharesIdMoveRoute, postOcsV2PhpCloudSharesIdMoveRouteHandler)

export default app
