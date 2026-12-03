import { OpenAPIHono } from '@hono/zod-openapi'
import {
  postV1ChatRoute,
  postV2ChatRoute,
  postV2ParseRoute,
  postV1GenerateRoute,
  postV1EmbedRoute,
  postV2EmbedRoute,
  postV2AudioTranscriptionsRoute,
  getV2BatchesRoute,
  postV2BatchesRoute,
  getV2BatchesIdRoute,
  postV2BatchesIdCancelRoute,
  postV1EmbedJobsRoute,
  getV1EmbedJobsRoute,
  getV1EmbedJobsIdRoute,
  postV1EmbedJobsIdCancelRoute,
  postV1RerankRoute,
  postV2RerankRoute,
  postV1ClassifyRoute,
  postV1DatasetsRoute,
  getV1DatasetsRoute,
  getV1DatasetsUsageRoute,
  getV1DatasetsIdRoute,
  deleteV1DatasetsIdRoute,
  postV1SummarizeRoute,
  postV1TokenizeRoute,
  postV1DetokenizeRoute,
  getV1ConnectorsRoute,
  postV1ConnectorsRoute,
  getV1ConnectorsIdRoute,
  patchV1ConnectorsIdRoute,
  deleteV1ConnectorsIdRoute,
  postV1ConnectorsIdOauthAuthorizeRoute,
  getV1ModelsModelRoute,
  getV1ModelsRoute,
  postV1CheckApiKeyRoute,
  getV1FinetuningFinetunedModelsRoute,
  postV1FinetuningFinetunedModelsRoute,
  patchV1FinetuningFinetunedModelsIdRoute,
  getV1FinetuningFinetunedModelsIdRoute,
  deleteV1FinetuningFinetunedModelsIdRoute,
  getV1FinetuningFinetunedModelsFinetunedModelIdEventsRoute,
  getV1FinetuningFinetunedModelsFinetunedModelIdTrainingStepMetricsRoute,
} from './routes'
import {
  postV1ChatRouteHandler,
  postV2ChatRouteHandler,
  postV2ParseRouteHandler,
  postV1GenerateRouteHandler,
  postV1EmbedRouteHandler,
  postV2EmbedRouteHandler,
  postV2AudioTranscriptionsRouteHandler,
  getV2BatchesRouteHandler,
  postV2BatchesRouteHandler,
  getV2BatchesIdRouteHandler,
  postV2BatchesIdCancelRouteHandler,
  postV1EmbedJobsRouteHandler,
  getV1EmbedJobsRouteHandler,
  getV1EmbedJobsIdRouteHandler,
  postV1EmbedJobsIdCancelRouteHandler,
  postV1RerankRouteHandler,
  postV2RerankRouteHandler,
  postV1ClassifyRouteHandler,
  postV1DatasetsRouteHandler,
  getV1DatasetsRouteHandler,
  getV1DatasetsUsageRouteHandler,
  getV1DatasetsIdRouteHandler,
  deleteV1DatasetsIdRouteHandler,
  postV1SummarizeRouteHandler,
  postV1TokenizeRouteHandler,
  postV1DetokenizeRouteHandler,
  getV1ConnectorsRouteHandler,
  postV1ConnectorsRouteHandler,
  getV1ConnectorsIdRouteHandler,
  patchV1ConnectorsIdRouteHandler,
  deleteV1ConnectorsIdRouteHandler,
  postV1ConnectorsIdOauthAuthorizeRouteHandler,
  getV1ModelsModelRouteHandler,
  getV1ModelsRouteHandler,
  postV1CheckApiKeyRouteHandler,
  getV1FinetuningFinetunedModelsRouteHandler,
  postV1FinetuningFinetunedModelsRouteHandler,
  patchV1FinetuningFinetunedModelsIdRouteHandler,
  getV1FinetuningFinetunedModelsIdRouteHandler,
  deleteV1FinetuningFinetunedModelsIdRouteHandler,
  getV1FinetuningFinetunedModelsFinetunedModelIdEventsRouteHandler,
  getV1FinetuningFinetunedModelsFinetunedModelIdTrainingStepMetricsRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(postV1ChatRoute, postV1ChatRouteHandler)
  .openapi(postV2ChatRoute, postV2ChatRouteHandler)
  .openapi(postV2ParseRoute, postV2ParseRouteHandler)
  .openapi(postV1GenerateRoute, postV1GenerateRouteHandler)
  .openapi(postV1EmbedRoute, postV1EmbedRouteHandler)
  .openapi(postV2EmbedRoute, postV2EmbedRouteHandler)
  .openapi(postV2AudioTranscriptionsRoute, postV2AudioTranscriptionsRouteHandler)
  .openapi(getV2BatchesRoute, getV2BatchesRouteHandler)
  .openapi(postV2BatchesRoute, postV2BatchesRouteHandler)
  .openapi(getV2BatchesIdRoute, getV2BatchesIdRouteHandler)
  .openapi(postV2BatchesIdCancelRoute, postV2BatchesIdCancelRouteHandler)
  .openapi(postV1EmbedJobsRoute, postV1EmbedJobsRouteHandler)
  .openapi(getV1EmbedJobsRoute, getV1EmbedJobsRouteHandler)
  .openapi(getV1EmbedJobsIdRoute, getV1EmbedJobsIdRouteHandler)
  .openapi(postV1EmbedJobsIdCancelRoute, postV1EmbedJobsIdCancelRouteHandler)
  .openapi(postV1RerankRoute, postV1RerankRouteHandler)
  .openapi(postV2RerankRoute, postV2RerankRouteHandler)
  .openapi(postV1ClassifyRoute, postV1ClassifyRouteHandler)
  .openapi(postV1DatasetsRoute, postV1DatasetsRouteHandler)
  .openapi(getV1DatasetsRoute, getV1DatasetsRouteHandler)
  .openapi(getV1DatasetsUsageRoute, getV1DatasetsUsageRouteHandler)
  .openapi(getV1DatasetsIdRoute, getV1DatasetsIdRouteHandler)
  .openapi(deleteV1DatasetsIdRoute, deleteV1DatasetsIdRouteHandler)
  .openapi(postV1SummarizeRoute, postV1SummarizeRouteHandler)
  .openapi(postV1TokenizeRoute, postV1TokenizeRouteHandler)
  .openapi(postV1DetokenizeRoute, postV1DetokenizeRouteHandler)
  .openapi(getV1ConnectorsRoute, getV1ConnectorsRouteHandler)
  .openapi(postV1ConnectorsRoute, postV1ConnectorsRouteHandler)
  .openapi(getV1ConnectorsIdRoute, getV1ConnectorsIdRouteHandler)
  .openapi(patchV1ConnectorsIdRoute, patchV1ConnectorsIdRouteHandler)
  .openapi(deleteV1ConnectorsIdRoute, deleteV1ConnectorsIdRouteHandler)
  .openapi(postV1ConnectorsIdOauthAuthorizeRoute, postV1ConnectorsIdOauthAuthorizeRouteHandler)
  .openapi(getV1ModelsModelRoute, getV1ModelsModelRouteHandler)
  .openapi(getV1ModelsRoute, getV1ModelsRouteHandler)
  .openapi(postV1CheckApiKeyRoute, postV1CheckApiKeyRouteHandler)
  .openapi(getV1FinetuningFinetunedModelsRoute, getV1FinetuningFinetunedModelsRouteHandler)
  .openapi(postV1FinetuningFinetunedModelsRoute, postV1FinetuningFinetunedModelsRouteHandler)
  .openapi(patchV1FinetuningFinetunedModelsIdRoute, patchV1FinetuningFinetunedModelsIdRouteHandler)
  .openapi(getV1FinetuningFinetunedModelsIdRoute, getV1FinetuningFinetunedModelsIdRouteHandler)
  .openapi(
    deleteV1FinetuningFinetunedModelsIdRoute,
    deleteV1FinetuningFinetunedModelsIdRouteHandler,
  )
  .openapi(
    getV1FinetuningFinetunedModelsFinetunedModelIdEventsRoute,
    getV1FinetuningFinetunedModelsFinetunedModelIdEventsRouteHandler,
  )
  .openapi(
    getV1FinetuningFinetunedModelsFinetunedModelIdTrainingStepMetricsRoute,
    getV1FinetuningFinetunedModelsFinetunedModelIdTrainingStepMetricsRouteHandler,
  )

export default app
