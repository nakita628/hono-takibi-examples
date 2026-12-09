import { OpenAPIHono } from '@hono/zod-openapi'
import {
  postGraphqlRoute,
  getOpenapiJsonRoute,
  getServiceCredentialTypesRoute,
  getServiceCredentialTypesIdRoute,
  getServiceCredentialsRoute,
  getServiceCredentialsIdRoute,
  getServiceInstancesRoute,
  getServiceInstancesIdRoute,
  getServiceInventoriesRoute,
  getServiceInventoriesIdRoute,
  postServiceInventoriesIdTagRoute,
  getServiceInventoriesIdTagsRoute,
  postServiceInventoriesIdUntagRoute,
  getServiceOfferingNodesRoute,
  getServiceOfferingNodesIdRoute,
  getServiceOfferingsRoute,
  getServiceOfferingsIdRoute,
  postServiceOfferingsIdAppliedInventoriesTagsRoute,
  postServiceOfferingsIdOrderRoute,
  getServiceOfferingsIdServiceInstancesRoute,
  getServiceOfferingsIdServiceOfferingNodesRoute,
  getServiceOfferingsIdServicePlansRoute,
  getServicePlansRoute,
  getServicePlansIdRoute,
  getSourcesRoute,
  getSourcesIdRoute,
  patchSourcesIdRefreshRoute,
  patchSourcesIdIncrementalRefreshRoute,
  getSourcesIdServiceInstancesRoute,
  getSourcesIdServiceInventoriesRoute,
  getSourcesIdServiceOfferingNodesRoute,
  getSourcesIdServiceOfferingsRoute,
  getSourcesIdServicePlansRoute,
  getSourcesIdTasksRoute,
  getTagsRoute,
  getTasksRoute,
  getTasksIdRoute,
  patchTasksIdRoute,
} from './routes'
import {
  postGraphqlRouteHandler,
  getOpenapiJsonRouteHandler,
  getServiceCredentialTypesRouteHandler,
  getServiceCredentialTypesIdRouteHandler,
  getServiceCredentialsRouteHandler,
  getServiceCredentialsIdRouteHandler,
  getServiceInstancesRouteHandler,
  getServiceInstancesIdRouteHandler,
  getServiceInventoriesRouteHandler,
  getServiceInventoriesIdRouteHandler,
  postServiceInventoriesIdTagRouteHandler,
  getServiceInventoriesIdTagsRouteHandler,
  postServiceInventoriesIdUntagRouteHandler,
  getServiceOfferingNodesRouteHandler,
  getServiceOfferingNodesIdRouteHandler,
  getServiceOfferingsRouteHandler,
  getServiceOfferingsIdRouteHandler,
  postServiceOfferingsIdAppliedInventoriesTagsRouteHandler,
  postServiceOfferingsIdOrderRouteHandler,
  getServiceOfferingsIdServiceInstancesRouteHandler,
  getServiceOfferingsIdServiceOfferingNodesRouteHandler,
  getServiceOfferingsIdServicePlansRouteHandler,
  getServicePlansRouteHandler,
  getServicePlansIdRouteHandler,
  getSourcesRouteHandler,
  getSourcesIdRouteHandler,
  patchSourcesIdRefreshRouteHandler,
  patchSourcesIdIncrementalRefreshRouteHandler,
  getSourcesIdServiceInstancesRouteHandler,
  getSourcesIdServiceInventoriesRouteHandler,
  getSourcesIdServiceOfferingNodesRouteHandler,
  getSourcesIdServiceOfferingsRouteHandler,
  getSourcesIdServicePlansRouteHandler,
  getSourcesIdTasksRouteHandler,
  getTagsRouteHandler,
  getTasksRouteHandler,
  getTasksIdRouteHandler,
  patchTasksIdRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(postGraphqlRoute, postGraphqlRouteHandler)
  .openapi(getOpenapiJsonRoute, getOpenapiJsonRouteHandler)
  .openapi(getServiceCredentialTypesRoute, getServiceCredentialTypesRouteHandler)
  .openapi(getServiceCredentialTypesIdRoute, getServiceCredentialTypesIdRouteHandler)
  .openapi(getServiceCredentialsRoute, getServiceCredentialsRouteHandler)
  .openapi(getServiceCredentialsIdRoute, getServiceCredentialsIdRouteHandler)
  .openapi(getServiceInstancesRoute, getServiceInstancesRouteHandler)
  .openapi(getServiceInstancesIdRoute, getServiceInstancesIdRouteHandler)
  .openapi(getServiceInventoriesRoute, getServiceInventoriesRouteHandler)
  .openapi(getServiceInventoriesIdRoute, getServiceInventoriesIdRouteHandler)
  .openapi(postServiceInventoriesIdTagRoute, postServiceInventoriesIdTagRouteHandler)
  .openapi(getServiceInventoriesIdTagsRoute, getServiceInventoriesIdTagsRouteHandler)
  .openapi(postServiceInventoriesIdUntagRoute, postServiceInventoriesIdUntagRouteHandler)
  .openapi(getServiceOfferingNodesRoute, getServiceOfferingNodesRouteHandler)
  .openapi(getServiceOfferingNodesIdRoute, getServiceOfferingNodesIdRouteHandler)
  .openapi(getServiceOfferingsRoute, getServiceOfferingsRouteHandler)
  .openapi(getServiceOfferingsIdRoute, getServiceOfferingsIdRouteHandler)
  .openapi(
    postServiceOfferingsIdAppliedInventoriesTagsRoute,
    postServiceOfferingsIdAppliedInventoriesTagsRouteHandler,
  )
  .openapi(postServiceOfferingsIdOrderRoute, postServiceOfferingsIdOrderRouteHandler)
  .openapi(
    getServiceOfferingsIdServiceInstancesRoute,
    getServiceOfferingsIdServiceInstancesRouteHandler,
  )
  .openapi(
    getServiceOfferingsIdServiceOfferingNodesRoute,
    getServiceOfferingsIdServiceOfferingNodesRouteHandler,
  )
  .openapi(getServiceOfferingsIdServicePlansRoute, getServiceOfferingsIdServicePlansRouteHandler)
  .openapi(getServicePlansRoute, getServicePlansRouteHandler)
  .openapi(getServicePlansIdRoute, getServicePlansIdRouteHandler)
  .openapi(getSourcesRoute, getSourcesRouteHandler)
  .openapi(getSourcesIdRoute, getSourcesIdRouteHandler)
  .openapi(patchSourcesIdRefreshRoute, patchSourcesIdRefreshRouteHandler)
  .openapi(patchSourcesIdIncrementalRefreshRoute, patchSourcesIdIncrementalRefreshRouteHandler)
  .openapi(getSourcesIdServiceInstancesRoute, getSourcesIdServiceInstancesRouteHandler)
  .openapi(getSourcesIdServiceInventoriesRoute, getSourcesIdServiceInventoriesRouteHandler)
  .openapi(getSourcesIdServiceOfferingNodesRoute, getSourcesIdServiceOfferingNodesRouteHandler)
  .openapi(getSourcesIdServiceOfferingsRoute, getSourcesIdServiceOfferingsRouteHandler)
  .openapi(getSourcesIdServicePlansRoute, getSourcesIdServicePlansRouteHandler)
  .openapi(getSourcesIdTasksRoute, getSourcesIdTasksRouteHandler)
  .openapi(getTagsRoute, getTagsRouteHandler)
  .openapi(getTasksRoute, getTasksRouteHandler)
  .openapi(getTasksIdRoute, getTasksIdRouteHandler)
  .openapi(patchTasksIdRoute, patchTasksIdRouteHandler)

export default app
