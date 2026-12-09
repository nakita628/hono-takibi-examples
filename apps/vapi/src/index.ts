import { OpenAPIHono } from '@hono/zod-openapi'
import {
  postAssistantRoute,
  getAssistantRoute,
  getAssistantIdRoute,
  patchAssistantIdRoute,
  deleteAssistantIdRoute,
  postSquadRoute,
  getSquadRoute,
  getSquadIdRoute,
  patchSquadIdRoute,
  deleteSquadIdRoute,
  postCallRoute,
  getCallRoute,
  getCallIdRoute,
  patchCallIdRoute,
  deleteCallIdRoute,
  getCallIdMonoRecordingRoute,
  getCallIdStereoRecordingRoute,
  getCallIdVideoRecordingRoute,
  getCallIdCustomerRecordingRoute,
  getCallIdAssistantRecordingRoute,
  getCallIdPcapRoute,
  getCallIdCallLogsRoute,
  getChatRoute,
  postChatRoute,
  getChatIdRoute,
  deleteChatIdRoute,
  postChatResponsesRoute,
  postCampaignRoute,
  getCampaignRoute,
  postV2CampaignRoute,
  getV2CampaignRoute,
  getV2CampaignIdRoute,
  patchV2CampaignIdRoute,
  deleteV2CampaignIdRoute,
  getCampaignIdRoute,
  patchCampaignIdRoute,
  deleteCampaignIdRoute,
  getV2CampaignIdContactsRoute,
  postSessionRoute,
  getSessionRoute,
  getSessionIdRoute,
  patchSessionIdRoute,
  deleteSessionIdRoute,
  postTrafficAllocationsRoute,
  getTrafficAllocationsRoute,
  getTrafficAllocationsLatestRoute,
  getTrafficAllocationsMetricsRoute,
  getTrafficAllocationsIdRoute,
  postPhoneNumberRoute,
  getPhoneNumberRoute,
  getV2PhoneNumberRoute,
  getPhoneNumberIdRoute,
  patchPhoneNumberIdRoute,
  deletePhoneNumberIdRoute,
  postToolRoute,
  getToolRoute,
  getToolIdRoute,
  patchToolIdRoute,
  deleteToolIdRoute,
  postFileRoute,
  getFileRoute,
  getFileIdRoute,
  patchFileIdRoute,
  deleteFileIdRoute,
  postV2KnowledgeBaseRoute,
  getV2KnowledgeBaseRoute,
  getV2KnowledgeBaseIdFileRoute,
  postV2KnowledgeBaseIdFileRoute,
  deleteV2KnowledgeBaseIdFileFileIdRoute,
  postV2KnowledgeBaseIdFileFileIdRetryRoute,
  patchV2KnowledgeBaseIdRoute,
  getV2KnowledgeBaseIdRoute,
  deleteV2KnowledgeBaseIdRoute,
  getStructuredOutputRoute,
  postStructuredOutputRoute,
  getStructuredOutputIdRoute,
  patchStructuredOutputIdRoute,
  deleteStructuredOutputIdRoute,
  postStructuredOutputRunRoute,
  postEvalSimulationPersonalityRoute,
  getEvalSimulationPersonalityRoute,
  getEvalSimulationPersonalityIdRoute,
  patchEvalSimulationPersonalityIdRoute,
  deleteEvalSimulationPersonalityIdRoute,
  postEvalSimulationScenarioRoute,
  getEvalSimulationScenarioRoute,
  getEvalSimulationScenarioIdRoute,
  patchEvalSimulationScenarioIdRoute,
  deleteEvalSimulationScenarioIdRoute,
  postEvalSimulationRunRoute,
  getEvalSimulationRunRoute,
  getEvalSimulationRunIdRoute,
  patchEvalSimulationRunIdRoute,
  getEvalSimulationRunIdItemRoute,
  getEvalSimulationRunIdItemItemIdRoute,
  patchEvalSimulationRunIdItemItemIdRoute,
  postEvalSimulationRunIdItemItemIdGenerateRoute,
  postEvalSimulationSuiteRoute,
  getEvalSimulationSuiteRoute,
  postEvalSimulationSuiteIdDuplicateRoute,
  getEvalSimulationSuiteIdRoute,
  patchEvalSimulationSuiteIdRoute,
  deleteEvalSimulationSuiteIdRoute,
  postEvalSimulationOnboardingRequirementsRoute,
  postEvalSimulationOnboardingSuiteRoute,
  patchEvalSimulationOnboardingSuiteSuiteIdRoute,
  postEvalSimulationRoute,
  getEvalSimulationRoute,
  getEvalSimulationConcurrencyRoute,
  getEvalSimulationIdRoute,
  patchEvalSimulationIdRoute,
  deleteEvalSimulationIdRoute,
  postReportingInsightRoute,
  getReportingInsightRoute,
  patchReportingInsightIdRoute,
  getReportingInsightIdRoute,
  deleteReportingInsightIdRoute,
  postReportingInsightIdRunRoute,
  postReportingInsightPreviewRoute,
  postReportingBoardRoute,
  getReportingBoardRoute,
  getReportingBoardDefaultMetricsOverviewRoute,
  patchReportingBoardIdRoute,
  getReportingBoardIdRoute,
  deleteReportingBoardIdRoute,
  postEvalRoute,
  getEvalRoute,
  patchEvalIdRoute,
  deleteEvalIdRoute,
  getEvalIdRoute,
  deleteEvalRunIdRoute,
  getEvalRunIdRoute,
  postEvalRunRoute,
  getEvalRunRoute,
  getObservabilityScorecardIdRoute,
  patchObservabilityScorecardIdRoute,
  deleteObservabilityScorecardIdRoute,
  getObservabilityScorecardRoute,
  postObservabilityScorecardRoute,
  postProviderProviderResourceNameRoute,
  getProviderProviderResourceNameRoute,
  getProviderProviderResourceNameIdRoute,
  deleteProviderProviderResourceNameIdRoute,
  patchProviderProviderResourceNameIdRoute,
  postAnalyticsRoute,
} from './routes'
import {
  postAssistantRouteHandler,
  getAssistantRouteHandler,
  getAssistantIdRouteHandler,
  patchAssistantIdRouteHandler,
  deleteAssistantIdRouteHandler,
  postSquadRouteHandler,
  getSquadRouteHandler,
  getSquadIdRouteHandler,
  patchSquadIdRouteHandler,
  deleteSquadIdRouteHandler,
  postCallRouteHandler,
  getCallRouteHandler,
  getCallIdRouteHandler,
  patchCallIdRouteHandler,
  deleteCallIdRouteHandler,
  getCallIdMonoRecordingRouteHandler,
  getCallIdStereoRecordingRouteHandler,
  getCallIdVideoRecordingRouteHandler,
  getCallIdCustomerRecordingRouteHandler,
  getCallIdAssistantRecordingRouteHandler,
  getCallIdPcapRouteHandler,
  getCallIdCallLogsRouteHandler,
  getChatRouteHandler,
  postChatRouteHandler,
  getChatIdRouteHandler,
  deleteChatIdRouteHandler,
  postChatResponsesRouteHandler,
  postCampaignRouteHandler,
  getCampaignRouteHandler,
  postV2CampaignRouteHandler,
  getV2CampaignRouteHandler,
  getV2CampaignIdRouteHandler,
  patchV2CampaignIdRouteHandler,
  deleteV2CampaignIdRouteHandler,
  getCampaignIdRouteHandler,
  patchCampaignIdRouteHandler,
  deleteCampaignIdRouteHandler,
  getV2CampaignIdContactsRouteHandler,
  postSessionRouteHandler,
  getSessionRouteHandler,
  getSessionIdRouteHandler,
  patchSessionIdRouteHandler,
  deleteSessionIdRouteHandler,
  postTrafficAllocationsRouteHandler,
  getTrafficAllocationsRouteHandler,
  getTrafficAllocationsLatestRouteHandler,
  getTrafficAllocationsMetricsRouteHandler,
  getTrafficAllocationsIdRouteHandler,
  postPhoneNumberRouteHandler,
  getPhoneNumberRouteHandler,
  getV2PhoneNumberRouteHandler,
  getPhoneNumberIdRouteHandler,
  patchPhoneNumberIdRouteHandler,
  deletePhoneNumberIdRouteHandler,
  postToolRouteHandler,
  getToolRouteHandler,
  getToolIdRouteHandler,
  patchToolIdRouteHandler,
  deleteToolIdRouteHandler,
  postFileRouteHandler,
  getFileRouteHandler,
  getFileIdRouteHandler,
  patchFileIdRouteHandler,
  deleteFileIdRouteHandler,
  postV2KnowledgeBaseRouteHandler,
  getV2KnowledgeBaseRouteHandler,
  getV2KnowledgeBaseIdFileRouteHandler,
  postV2KnowledgeBaseIdFileRouteHandler,
  deleteV2KnowledgeBaseIdFileFileIdRouteHandler,
  postV2KnowledgeBaseIdFileFileIdRetryRouteHandler,
  patchV2KnowledgeBaseIdRouteHandler,
  getV2KnowledgeBaseIdRouteHandler,
  deleteV2KnowledgeBaseIdRouteHandler,
  getStructuredOutputRouteHandler,
  postStructuredOutputRouteHandler,
  getStructuredOutputIdRouteHandler,
  patchStructuredOutputIdRouteHandler,
  deleteStructuredOutputIdRouteHandler,
  postStructuredOutputRunRouteHandler,
  postEvalSimulationPersonalityRouteHandler,
  getEvalSimulationPersonalityRouteHandler,
  getEvalSimulationPersonalityIdRouteHandler,
  patchEvalSimulationPersonalityIdRouteHandler,
  deleteEvalSimulationPersonalityIdRouteHandler,
  postEvalSimulationScenarioRouteHandler,
  getEvalSimulationScenarioRouteHandler,
  getEvalSimulationScenarioIdRouteHandler,
  patchEvalSimulationScenarioIdRouteHandler,
  deleteEvalSimulationScenarioIdRouteHandler,
  postEvalSimulationRunRouteHandler,
  getEvalSimulationRunRouteHandler,
  getEvalSimulationRunIdRouteHandler,
  patchEvalSimulationRunIdRouteHandler,
  getEvalSimulationRunIdItemRouteHandler,
  getEvalSimulationRunIdItemItemIdRouteHandler,
  patchEvalSimulationRunIdItemItemIdRouteHandler,
  postEvalSimulationRunIdItemItemIdGenerateRouteHandler,
  postEvalSimulationSuiteRouteHandler,
  getEvalSimulationSuiteRouteHandler,
  postEvalSimulationSuiteIdDuplicateRouteHandler,
  getEvalSimulationSuiteIdRouteHandler,
  patchEvalSimulationSuiteIdRouteHandler,
  deleteEvalSimulationSuiteIdRouteHandler,
  postEvalSimulationOnboardingRequirementsRouteHandler,
  postEvalSimulationOnboardingSuiteRouteHandler,
  patchEvalSimulationOnboardingSuiteSuiteIdRouteHandler,
  postEvalSimulationRouteHandler,
  getEvalSimulationRouteHandler,
  getEvalSimulationConcurrencyRouteHandler,
  getEvalSimulationIdRouteHandler,
  patchEvalSimulationIdRouteHandler,
  deleteEvalSimulationIdRouteHandler,
  postReportingInsightRouteHandler,
  getReportingInsightRouteHandler,
  patchReportingInsightIdRouteHandler,
  getReportingInsightIdRouteHandler,
  deleteReportingInsightIdRouteHandler,
  postReportingInsightIdRunRouteHandler,
  postReportingInsightPreviewRouteHandler,
  postReportingBoardRouteHandler,
  getReportingBoardRouteHandler,
  getReportingBoardDefaultMetricsOverviewRouteHandler,
  patchReportingBoardIdRouteHandler,
  getReportingBoardIdRouteHandler,
  deleteReportingBoardIdRouteHandler,
  postEvalRouteHandler,
  getEvalRouteHandler,
  patchEvalIdRouteHandler,
  deleteEvalIdRouteHandler,
  getEvalIdRouteHandler,
  deleteEvalRunIdRouteHandler,
  getEvalRunIdRouteHandler,
  postEvalRunRouteHandler,
  getEvalRunRouteHandler,
  getObservabilityScorecardIdRouteHandler,
  patchObservabilityScorecardIdRouteHandler,
  deleteObservabilityScorecardIdRouteHandler,
  getObservabilityScorecardRouteHandler,
  postObservabilityScorecardRouteHandler,
  postProviderProviderResourceNameRouteHandler,
  getProviderProviderResourceNameRouteHandler,
  getProviderProviderResourceNameIdRouteHandler,
  deleteProviderProviderResourceNameIdRouteHandler,
  patchProviderProviderResourceNameIdRouteHandler,
  postAnalyticsRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(postAssistantRoute, postAssistantRouteHandler)
  .openapi(getAssistantRoute, getAssistantRouteHandler)
  .openapi(getAssistantIdRoute, getAssistantIdRouteHandler)
  .openapi(patchAssistantIdRoute, patchAssistantIdRouteHandler)
  .openapi(deleteAssistantIdRoute, deleteAssistantIdRouteHandler)
  .openapi(postSquadRoute, postSquadRouteHandler)
  .openapi(getSquadRoute, getSquadRouteHandler)
  .openapi(getSquadIdRoute, getSquadIdRouteHandler)
  .openapi(patchSquadIdRoute, patchSquadIdRouteHandler)
  .openapi(deleteSquadIdRoute, deleteSquadIdRouteHandler)
  .openapi(postCallRoute, postCallRouteHandler)
  .openapi(getCallRoute, getCallRouteHandler)
  .openapi(getCallIdRoute, getCallIdRouteHandler)
  .openapi(patchCallIdRoute, patchCallIdRouteHandler)
  .openapi(deleteCallIdRoute, deleteCallIdRouteHandler)
  .openapi(getCallIdMonoRecordingRoute, getCallIdMonoRecordingRouteHandler)
  .openapi(getCallIdStereoRecordingRoute, getCallIdStereoRecordingRouteHandler)
  .openapi(getCallIdVideoRecordingRoute, getCallIdVideoRecordingRouteHandler)
  .openapi(getCallIdCustomerRecordingRoute, getCallIdCustomerRecordingRouteHandler)
  .openapi(getCallIdAssistantRecordingRoute, getCallIdAssistantRecordingRouteHandler)
  .openapi(getCallIdPcapRoute, getCallIdPcapRouteHandler)
  .openapi(getCallIdCallLogsRoute, getCallIdCallLogsRouteHandler)
  .openapi(getChatRoute, getChatRouteHandler)
  .openapi(postChatRoute, postChatRouteHandler)
  .openapi(getChatIdRoute, getChatIdRouteHandler)
  .openapi(deleteChatIdRoute, deleteChatIdRouteHandler)
  .openapi(postChatResponsesRoute, postChatResponsesRouteHandler)
  .openapi(postCampaignRoute, postCampaignRouteHandler)
  .openapi(getCampaignRoute, getCampaignRouteHandler)
  .openapi(postV2CampaignRoute, postV2CampaignRouteHandler)
  .openapi(getV2CampaignRoute, getV2CampaignRouteHandler)
  .openapi(getV2CampaignIdRoute, getV2CampaignIdRouteHandler)
  .openapi(patchV2CampaignIdRoute, patchV2CampaignIdRouteHandler)
  .openapi(deleteV2CampaignIdRoute, deleteV2CampaignIdRouteHandler)
  .openapi(getCampaignIdRoute, getCampaignIdRouteHandler)
  .openapi(patchCampaignIdRoute, patchCampaignIdRouteHandler)
  .openapi(deleteCampaignIdRoute, deleteCampaignIdRouteHandler)
  .openapi(getV2CampaignIdContactsRoute, getV2CampaignIdContactsRouteHandler)
  .openapi(postSessionRoute, postSessionRouteHandler)
  .openapi(getSessionRoute, getSessionRouteHandler)
  .openapi(getSessionIdRoute, getSessionIdRouteHandler)
  .openapi(patchSessionIdRoute, patchSessionIdRouteHandler)
  .openapi(deleteSessionIdRoute, deleteSessionIdRouteHandler)
  .openapi(postTrafficAllocationsRoute, postTrafficAllocationsRouteHandler)
  .openapi(getTrafficAllocationsRoute, getTrafficAllocationsRouteHandler)
  .openapi(getTrafficAllocationsLatestRoute, getTrafficAllocationsLatestRouteHandler)
  .openapi(getTrafficAllocationsMetricsRoute, getTrafficAllocationsMetricsRouteHandler)
  .openapi(getTrafficAllocationsIdRoute, getTrafficAllocationsIdRouteHandler)
  .openapi(postPhoneNumberRoute, postPhoneNumberRouteHandler)
  .openapi(getPhoneNumberRoute, getPhoneNumberRouteHandler)
  .openapi(getV2PhoneNumberRoute, getV2PhoneNumberRouteHandler)
  .openapi(getPhoneNumberIdRoute, getPhoneNumberIdRouteHandler)
  .openapi(patchPhoneNumberIdRoute, patchPhoneNumberIdRouteHandler)
  .openapi(deletePhoneNumberIdRoute, deletePhoneNumberIdRouteHandler)
  .openapi(postToolRoute, postToolRouteHandler)
  .openapi(getToolRoute, getToolRouteHandler)
  .openapi(getToolIdRoute, getToolIdRouteHandler)
  .openapi(patchToolIdRoute, patchToolIdRouteHandler)
  .openapi(deleteToolIdRoute, deleteToolIdRouteHandler)
  .openapi(postFileRoute, postFileRouteHandler)
  .openapi(getFileRoute, getFileRouteHandler)
  .openapi(getFileIdRoute, getFileIdRouteHandler)
  .openapi(patchFileIdRoute, patchFileIdRouteHandler)
  .openapi(deleteFileIdRoute, deleteFileIdRouteHandler)
  .openapi(postV2KnowledgeBaseRoute, postV2KnowledgeBaseRouteHandler)
  .openapi(getV2KnowledgeBaseRoute, getV2KnowledgeBaseRouteHandler)
  .openapi(getV2KnowledgeBaseIdFileRoute, getV2KnowledgeBaseIdFileRouteHandler)
  .openapi(postV2KnowledgeBaseIdFileRoute, postV2KnowledgeBaseIdFileRouteHandler)
  .openapi(deleteV2KnowledgeBaseIdFileFileIdRoute, deleteV2KnowledgeBaseIdFileFileIdRouteHandler)
  .openapi(
    postV2KnowledgeBaseIdFileFileIdRetryRoute,
    postV2KnowledgeBaseIdFileFileIdRetryRouteHandler,
  )
  .openapi(patchV2KnowledgeBaseIdRoute, patchV2KnowledgeBaseIdRouteHandler)
  .openapi(getV2KnowledgeBaseIdRoute, getV2KnowledgeBaseIdRouteHandler)
  .openapi(deleteV2KnowledgeBaseIdRoute, deleteV2KnowledgeBaseIdRouteHandler)
  .openapi(getStructuredOutputRoute, getStructuredOutputRouteHandler)
  .openapi(postStructuredOutputRoute, postStructuredOutputRouteHandler)
  .openapi(getStructuredOutputIdRoute, getStructuredOutputIdRouteHandler)
  .openapi(patchStructuredOutputIdRoute, patchStructuredOutputIdRouteHandler)
  .openapi(deleteStructuredOutputIdRoute, deleteStructuredOutputIdRouteHandler)
  .openapi(postStructuredOutputRunRoute, postStructuredOutputRunRouteHandler)
  .openapi(postEvalSimulationPersonalityRoute, postEvalSimulationPersonalityRouteHandler)
  .openapi(getEvalSimulationPersonalityRoute, getEvalSimulationPersonalityRouteHandler)
  .openapi(getEvalSimulationPersonalityIdRoute, getEvalSimulationPersonalityIdRouteHandler)
  .openapi(patchEvalSimulationPersonalityIdRoute, patchEvalSimulationPersonalityIdRouteHandler)
  .openapi(deleteEvalSimulationPersonalityIdRoute, deleteEvalSimulationPersonalityIdRouteHandler)
  .openapi(postEvalSimulationScenarioRoute, postEvalSimulationScenarioRouteHandler)
  .openapi(getEvalSimulationScenarioRoute, getEvalSimulationScenarioRouteHandler)
  .openapi(getEvalSimulationScenarioIdRoute, getEvalSimulationScenarioIdRouteHandler)
  .openapi(patchEvalSimulationScenarioIdRoute, patchEvalSimulationScenarioIdRouteHandler)
  .openapi(deleteEvalSimulationScenarioIdRoute, deleteEvalSimulationScenarioIdRouteHandler)
  .openapi(postEvalSimulationRunRoute, postEvalSimulationRunRouteHandler)
  .openapi(getEvalSimulationRunRoute, getEvalSimulationRunRouteHandler)
  .openapi(getEvalSimulationRunIdRoute, getEvalSimulationRunIdRouteHandler)
  .openapi(patchEvalSimulationRunIdRoute, patchEvalSimulationRunIdRouteHandler)
  .openapi(getEvalSimulationRunIdItemRoute, getEvalSimulationRunIdItemRouteHandler)
  .openapi(getEvalSimulationRunIdItemItemIdRoute, getEvalSimulationRunIdItemItemIdRouteHandler)
  .openapi(patchEvalSimulationRunIdItemItemIdRoute, patchEvalSimulationRunIdItemItemIdRouteHandler)
  .openapi(
    postEvalSimulationRunIdItemItemIdGenerateRoute,
    postEvalSimulationRunIdItemItemIdGenerateRouteHandler,
  )
  .openapi(postEvalSimulationSuiteRoute, postEvalSimulationSuiteRouteHandler)
  .openapi(getEvalSimulationSuiteRoute, getEvalSimulationSuiteRouteHandler)
  .openapi(postEvalSimulationSuiteIdDuplicateRoute, postEvalSimulationSuiteIdDuplicateRouteHandler)
  .openapi(getEvalSimulationSuiteIdRoute, getEvalSimulationSuiteIdRouteHandler)
  .openapi(patchEvalSimulationSuiteIdRoute, patchEvalSimulationSuiteIdRouteHandler)
  .openapi(deleteEvalSimulationSuiteIdRoute, deleteEvalSimulationSuiteIdRouteHandler)
  .openapi(
    postEvalSimulationOnboardingRequirementsRoute,
    postEvalSimulationOnboardingRequirementsRouteHandler,
  )
  .openapi(postEvalSimulationOnboardingSuiteRoute, postEvalSimulationOnboardingSuiteRouteHandler)
  .openapi(
    patchEvalSimulationOnboardingSuiteSuiteIdRoute,
    patchEvalSimulationOnboardingSuiteSuiteIdRouteHandler,
  )
  .openapi(postEvalSimulationRoute, postEvalSimulationRouteHandler)
  .openapi(getEvalSimulationRoute, getEvalSimulationRouteHandler)
  .openapi(getEvalSimulationConcurrencyRoute, getEvalSimulationConcurrencyRouteHandler)
  .openapi(getEvalSimulationIdRoute, getEvalSimulationIdRouteHandler)
  .openapi(patchEvalSimulationIdRoute, patchEvalSimulationIdRouteHandler)
  .openapi(deleteEvalSimulationIdRoute, deleteEvalSimulationIdRouteHandler)
  .openapi(postReportingInsightRoute, postReportingInsightRouteHandler)
  .openapi(getReportingInsightRoute, getReportingInsightRouteHandler)
  .openapi(patchReportingInsightIdRoute, patchReportingInsightIdRouteHandler)
  .openapi(getReportingInsightIdRoute, getReportingInsightIdRouteHandler)
  .openapi(deleteReportingInsightIdRoute, deleteReportingInsightIdRouteHandler)
  .openapi(postReportingInsightIdRunRoute, postReportingInsightIdRunRouteHandler)
  .openapi(postReportingInsightPreviewRoute, postReportingInsightPreviewRouteHandler)
  .openapi(postReportingBoardRoute, postReportingBoardRouteHandler)
  .openapi(getReportingBoardRoute, getReportingBoardRouteHandler)
  .openapi(
    getReportingBoardDefaultMetricsOverviewRoute,
    getReportingBoardDefaultMetricsOverviewRouteHandler,
  )
  .openapi(patchReportingBoardIdRoute, patchReportingBoardIdRouteHandler)
  .openapi(getReportingBoardIdRoute, getReportingBoardIdRouteHandler)
  .openapi(deleteReportingBoardIdRoute, deleteReportingBoardIdRouteHandler)
  .openapi(postEvalRoute, postEvalRouteHandler)
  .openapi(getEvalRoute, getEvalRouteHandler)
  .openapi(patchEvalIdRoute, patchEvalIdRouteHandler)
  .openapi(deleteEvalIdRoute, deleteEvalIdRouteHandler)
  .openapi(getEvalIdRoute, getEvalIdRouteHandler)
  .openapi(deleteEvalRunIdRoute, deleteEvalRunIdRouteHandler)
  .openapi(getEvalRunIdRoute, getEvalRunIdRouteHandler)
  .openapi(postEvalRunRoute, postEvalRunRouteHandler)
  .openapi(getEvalRunRoute, getEvalRunRouteHandler)
  .openapi(getObservabilityScorecardIdRoute, getObservabilityScorecardIdRouteHandler)
  .openapi(patchObservabilityScorecardIdRoute, patchObservabilityScorecardIdRouteHandler)
  .openapi(deleteObservabilityScorecardIdRoute, deleteObservabilityScorecardIdRouteHandler)
  .openapi(getObservabilityScorecardRoute, getObservabilityScorecardRouteHandler)
  .openapi(postObservabilityScorecardRoute, postObservabilityScorecardRouteHandler)
  .openapi(postProviderProviderResourceNameRoute, postProviderProviderResourceNameRouteHandler)
  .openapi(getProviderProviderResourceNameRoute, getProviderProviderResourceNameRouteHandler)
  .openapi(getProviderProviderResourceNameIdRoute, getProviderProviderResourceNameIdRouteHandler)
  .openapi(
    deleteProviderProviderResourceNameIdRoute,
    deleteProviderProviderResourceNameIdRouteHandler,
  )
  .openapi(
    patchProviderProviderResourceNameIdRoute,
    patchProviderProviderResourceNameIdRouteHandler,
  )
  .openapi(postAnalyticsRoute, postAnalyticsRouteHandler)

export default app
