import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getServicesRoute,
  postTestsRoute,
  getServicesCountRoute,
  getJobsRoute,
  postJobsRoute,
  getJobsIdRoute,
  postJobsIdRoute,
  deleteJobsIdRoute,
  putJobsIdActivateRoute,
  putJobsIdStartRoute,
  putJobsIdStopRoute,
  getServicesIdRoute,
  deleteServicesIdRoute,
  postArtifactUploadRoute,
  getJobsCountRoute,
  getSecretsRoute,
  postSecretsRoute,
  getSecretsIdRoute,
  putSecretsIdRoute,
  deleteSecretsIdRoute,
  getSecretsCountRoute,
  getTestsServiceServiceIdRoute,
  getTestsServiceServiceIdCountRoute,
  getTestsIdRoute,
  getTestsIdMessagesTestCaseIdRoute,
  postTestsIdTestCaseResultRoute,
  getKeycloakConfigRoute,
  putServicesIdOperationRoute,
  putServicesIdMetadataRoute,
  getServicesLabelsRoute,
  getServicesSearchRoute,
  getTestsIdEventsTestCaseIdRoute,
  getResourcesNameRoute,
  getResourcesServiceServiceIdRoute,
  getFeaturesConfigRoute,
  postImportRoute,
  getExportRoute,
  getMetricsInvocationsGlobalRoute,
  getMetricsConformanceAggregateRoute,
  getMetricsConformanceServiceServiceIdRoute,
  getMetricsInvocationsTopRoute,
  getMetricsInvocationsServiceNameServiceVersionRoute,
  getMetricsInvocationsGlobalLatestRoute,
  getMetricsTestsLatestRoute,
} from './routes'
import {
  getServicesRouteHandler,
  postTestsRouteHandler,
  getServicesCountRouteHandler,
  getJobsRouteHandler,
  postJobsRouteHandler,
  getJobsIdRouteHandler,
  postJobsIdRouteHandler,
  deleteJobsIdRouteHandler,
  putJobsIdActivateRouteHandler,
  putJobsIdStartRouteHandler,
  putJobsIdStopRouteHandler,
  getServicesIdRouteHandler,
  deleteServicesIdRouteHandler,
  postArtifactUploadRouteHandler,
  getJobsCountRouteHandler,
  getSecretsRouteHandler,
  postSecretsRouteHandler,
  getSecretsIdRouteHandler,
  putSecretsIdRouteHandler,
  deleteSecretsIdRouteHandler,
  getSecretsCountRouteHandler,
  getTestsServiceServiceIdRouteHandler,
  getTestsServiceServiceIdCountRouteHandler,
  getTestsIdRouteHandler,
  getTestsIdMessagesTestCaseIdRouteHandler,
  postTestsIdTestCaseResultRouteHandler,
  getKeycloakConfigRouteHandler,
  putServicesIdOperationRouteHandler,
  putServicesIdMetadataRouteHandler,
  getServicesLabelsRouteHandler,
  getServicesSearchRouteHandler,
  getTestsIdEventsTestCaseIdRouteHandler,
  getResourcesNameRouteHandler,
  getResourcesServiceServiceIdRouteHandler,
  getFeaturesConfigRouteHandler,
  postImportRouteHandler,
  getExportRouteHandler,
  getMetricsInvocationsGlobalRouteHandler,
  getMetricsConformanceAggregateRouteHandler,
  getMetricsConformanceServiceServiceIdRouteHandler,
  getMetricsInvocationsTopRouteHandler,
  getMetricsInvocationsServiceNameServiceVersionRouteHandler,
  getMetricsInvocationsGlobalLatestRouteHandler,
  getMetricsTestsLatestRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getServicesRoute, getServicesRouteHandler)
  .openapi(postTestsRoute, postTestsRouteHandler)
  .openapi(getServicesCountRoute, getServicesCountRouteHandler)
  .openapi(getJobsRoute, getJobsRouteHandler)
  .openapi(postJobsRoute, postJobsRouteHandler)
  .openapi(getJobsIdRoute, getJobsIdRouteHandler)
  .openapi(postJobsIdRoute, postJobsIdRouteHandler)
  .openapi(deleteJobsIdRoute, deleteJobsIdRouteHandler)
  .openapi(putJobsIdActivateRoute, putJobsIdActivateRouteHandler)
  .openapi(putJobsIdStartRoute, putJobsIdStartRouteHandler)
  .openapi(putJobsIdStopRoute, putJobsIdStopRouteHandler)
  .openapi(getServicesIdRoute, getServicesIdRouteHandler)
  .openapi(deleteServicesIdRoute, deleteServicesIdRouteHandler)
  .openapi(postArtifactUploadRoute, postArtifactUploadRouteHandler)
  .openapi(getJobsCountRoute, getJobsCountRouteHandler)
  .openapi(getSecretsRoute, getSecretsRouteHandler)
  .openapi(postSecretsRoute, postSecretsRouteHandler)
  .openapi(getSecretsIdRoute, getSecretsIdRouteHandler)
  .openapi(putSecretsIdRoute, putSecretsIdRouteHandler)
  .openapi(deleteSecretsIdRoute, deleteSecretsIdRouteHandler)
  .openapi(getSecretsCountRoute, getSecretsCountRouteHandler)
  .openapi(getTestsServiceServiceIdRoute, getTestsServiceServiceIdRouteHandler)
  .openapi(getTestsServiceServiceIdCountRoute, getTestsServiceServiceIdCountRouteHandler)
  .openapi(getTestsIdRoute, getTestsIdRouteHandler)
  .openapi(getTestsIdMessagesTestCaseIdRoute, getTestsIdMessagesTestCaseIdRouteHandler)
  .openapi(postTestsIdTestCaseResultRoute, postTestsIdTestCaseResultRouteHandler)
  .openapi(getKeycloakConfigRoute, getKeycloakConfigRouteHandler)
  .openapi(putServicesIdOperationRoute, putServicesIdOperationRouteHandler)
  .openapi(putServicesIdMetadataRoute, putServicesIdMetadataRouteHandler)
  .openapi(getServicesLabelsRoute, getServicesLabelsRouteHandler)
  .openapi(getServicesSearchRoute, getServicesSearchRouteHandler)
  .openapi(getTestsIdEventsTestCaseIdRoute, getTestsIdEventsTestCaseIdRouteHandler)
  .openapi(getResourcesNameRoute, getResourcesNameRouteHandler)
  .openapi(getResourcesServiceServiceIdRoute, getResourcesServiceServiceIdRouteHandler)
  .openapi(getFeaturesConfigRoute, getFeaturesConfigRouteHandler)
  .openapi(postImportRoute, postImportRouteHandler)
  .openapi(getExportRoute, getExportRouteHandler)
  .openapi(getMetricsInvocationsGlobalRoute, getMetricsInvocationsGlobalRouteHandler)
  .openapi(getMetricsConformanceAggregateRoute, getMetricsConformanceAggregateRouteHandler)
  .openapi(
    getMetricsConformanceServiceServiceIdRoute,
    getMetricsConformanceServiceServiceIdRouteHandler,
  )
  .openapi(getMetricsInvocationsTopRoute, getMetricsInvocationsTopRouteHandler)
  .openapi(
    getMetricsInvocationsServiceNameServiceVersionRoute,
    getMetricsInvocationsServiceNameServiceVersionRouteHandler,
  )
  .openapi(getMetricsInvocationsGlobalLatestRoute, getMetricsInvocationsGlobalLatestRouteHandler)
  .openapi(getMetricsTestsLatestRoute, getMetricsTestsLatestRouteHandler)

export default app
