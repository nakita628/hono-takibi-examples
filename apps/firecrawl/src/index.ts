import { OpenAPIHono } from '@hono/zod-openapi'
import {
  postMonitorRoute,
  getMonitorRoute,
  getMonitorMonitorIdRoute,
  patchMonitorMonitorIdRoute,
  deleteMonitorMonitorIdRoute,
  postMonitorMonitorIdRunRoute,
  getMonitorMonitorIdChecksRoute,
  getMonitorMonitorIdChecksCheckIdRoute,
  postScrapeRoute,
  postScrapeJobIdInteractRoute,
  deleteScrapeJobIdInteractRoute,
  postParseRoute,
  getParseFormatsRoute,
  postBatchScrapeRoute,
  getBatchScrapeIdRoute,
  deleteBatchScrapeIdRoute,
  getBatchScrapeIdErrorsRoute,
  getCrawlIdRoute,
  deleteCrawlIdRoute,
  getCrawlIdErrorsRoute,
  postCrawlRoute,
  postCrawlParamsPreviewRoute,
  postMapRoute,
  postExtractRoute,
  getExtractIdRoute,
  getAgentRoute,
  postAgentRoute,
  getAgentJobIdRoute,
  deleteAgentJobIdRoute,
  getAgentJobIdTraceRoute,
  getAgentJobIdSnapshotsSnapshotIdRoute,
  getCrawlActiveRoute,
  getTeamCreditUsageRoute,
  getTeamCreditUsageHistoricalRoute,
  getTeamTokenUsageRoute,
  getTeamTokenUsageHistoricalRoute,
  getTeamQueueStatusRoute,
  getTeamActivityRoute,
  postSearchRoute,
  postInteractRoute,
  getInteractRoute,
  postInteractSessionIdExecuteRoute,
  deleteInteractSessionIdRoute,
  getScrapeJobIdRoute,
  postSearchJobIdFeedbackRoute,
  postSupportAskRoute,
  getSearchResearchPapersRoute,
  getSearchResearchPapersIdRoute,
  getSearchResearchPapersIdSimilarRoute,
  getSearchDeveloperRoute,
  postSearchDeveloperRoute,
  getSearchGovRoute,
  postSearchGovRoute,
  postFeedbackRoute,
  getTeamThreatProtectionRoute,
  putTeamThreatProtectionRoute,
} from './routes'
import {
  postMonitorRouteHandler,
  getMonitorRouteHandler,
  getMonitorMonitorIdRouteHandler,
  patchMonitorMonitorIdRouteHandler,
  deleteMonitorMonitorIdRouteHandler,
  postMonitorMonitorIdRunRouteHandler,
  getMonitorMonitorIdChecksRouteHandler,
  getMonitorMonitorIdChecksCheckIdRouteHandler,
  postScrapeRouteHandler,
  postScrapeJobIdInteractRouteHandler,
  deleteScrapeJobIdInteractRouteHandler,
  postParseRouteHandler,
  getParseFormatsRouteHandler,
  postBatchScrapeRouteHandler,
  getBatchScrapeIdRouteHandler,
  deleteBatchScrapeIdRouteHandler,
  getBatchScrapeIdErrorsRouteHandler,
  getCrawlIdRouteHandler,
  deleteCrawlIdRouteHandler,
  getCrawlIdErrorsRouteHandler,
  postCrawlRouteHandler,
  postCrawlParamsPreviewRouteHandler,
  postMapRouteHandler,
  postExtractRouteHandler,
  getExtractIdRouteHandler,
  getAgentRouteHandler,
  postAgentRouteHandler,
  getAgentJobIdRouteHandler,
  deleteAgentJobIdRouteHandler,
  getAgentJobIdTraceRouteHandler,
  getAgentJobIdSnapshotsSnapshotIdRouteHandler,
  getCrawlActiveRouteHandler,
  getTeamCreditUsageRouteHandler,
  getTeamCreditUsageHistoricalRouteHandler,
  getTeamTokenUsageRouteHandler,
  getTeamTokenUsageHistoricalRouteHandler,
  getTeamQueueStatusRouteHandler,
  getTeamActivityRouteHandler,
  postSearchRouteHandler,
  postInteractRouteHandler,
  getInteractRouteHandler,
  postInteractSessionIdExecuteRouteHandler,
  deleteInteractSessionIdRouteHandler,
  getScrapeJobIdRouteHandler,
  postSearchJobIdFeedbackRouteHandler,
  postSupportAskRouteHandler,
  getSearchResearchPapersRouteHandler,
  getSearchResearchPapersIdRouteHandler,
  getSearchResearchPapersIdSimilarRouteHandler,
  getSearchDeveloperRouteHandler,
  postSearchDeveloperRouteHandler,
  getSearchGovRouteHandler,
  postSearchGovRouteHandler,
  postFeedbackRouteHandler,
  getTeamThreatProtectionRouteHandler,
  putTeamThreatProtectionRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(postMonitorRoute, postMonitorRouteHandler)
  .openapi(getMonitorRoute, getMonitorRouteHandler)
  .openapi(getMonitorMonitorIdRoute, getMonitorMonitorIdRouteHandler)
  .openapi(patchMonitorMonitorIdRoute, patchMonitorMonitorIdRouteHandler)
  .openapi(deleteMonitorMonitorIdRoute, deleteMonitorMonitorIdRouteHandler)
  .openapi(postMonitorMonitorIdRunRoute, postMonitorMonitorIdRunRouteHandler)
  .openapi(getMonitorMonitorIdChecksRoute, getMonitorMonitorIdChecksRouteHandler)
  .openapi(getMonitorMonitorIdChecksCheckIdRoute, getMonitorMonitorIdChecksCheckIdRouteHandler)
  .openapi(postScrapeRoute, postScrapeRouteHandler)
  .openapi(postScrapeJobIdInteractRoute, postScrapeJobIdInteractRouteHandler)
  .openapi(deleteScrapeJobIdInteractRoute, deleteScrapeJobIdInteractRouteHandler)
  .openapi(postParseRoute, postParseRouteHandler)
  .openapi(getParseFormatsRoute, getParseFormatsRouteHandler)
  .openapi(postBatchScrapeRoute, postBatchScrapeRouteHandler)
  .openapi(getBatchScrapeIdRoute, getBatchScrapeIdRouteHandler)
  .openapi(deleteBatchScrapeIdRoute, deleteBatchScrapeIdRouteHandler)
  .openapi(getBatchScrapeIdErrorsRoute, getBatchScrapeIdErrorsRouteHandler)
  .openapi(getCrawlIdRoute, getCrawlIdRouteHandler)
  .openapi(deleteCrawlIdRoute, deleteCrawlIdRouteHandler)
  .openapi(getCrawlIdErrorsRoute, getCrawlIdErrorsRouteHandler)
  .openapi(postCrawlRoute, postCrawlRouteHandler)
  .openapi(postCrawlParamsPreviewRoute, postCrawlParamsPreviewRouteHandler)
  .openapi(postMapRoute, postMapRouteHandler)
  .openapi(postExtractRoute, postExtractRouteHandler)
  .openapi(getExtractIdRoute, getExtractIdRouteHandler)
  .openapi(getAgentRoute, getAgentRouteHandler)
  .openapi(postAgentRoute, postAgentRouteHandler)
  .openapi(getAgentJobIdRoute, getAgentJobIdRouteHandler)
  .openapi(deleteAgentJobIdRoute, deleteAgentJobIdRouteHandler)
  .openapi(getAgentJobIdTraceRoute, getAgentJobIdTraceRouteHandler)
  .openapi(getAgentJobIdSnapshotsSnapshotIdRoute, getAgentJobIdSnapshotsSnapshotIdRouteHandler)
  .openapi(getCrawlActiveRoute, getCrawlActiveRouteHandler)
  .openapi(getTeamCreditUsageRoute, getTeamCreditUsageRouteHandler)
  .openapi(getTeamCreditUsageHistoricalRoute, getTeamCreditUsageHistoricalRouteHandler)
  .openapi(getTeamTokenUsageRoute, getTeamTokenUsageRouteHandler)
  .openapi(getTeamTokenUsageHistoricalRoute, getTeamTokenUsageHistoricalRouteHandler)
  .openapi(getTeamQueueStatusRoute, getTeamQueueStatusRouteHandler)
  .openapi(getTeamActivityRoute, getTeamActivityRouteHandler)
  .openapi(postSearchRoute, postSearchRouteHandler)
  .openapi(postInteractRoute, postInteractRouteHandler)
  .openapi(getInteractRoute, getInteractRouteHandler)
  .openapi(postInteractSessionIdExecuteRoute, postInteractSessionIdExecuteRouteHandler)
  .openapi(deleteInteractSessionIdRoute, deleteInteractSessionIdRouteHandler)
  .openapi(getScrapeJobIdRoute, getScrapeJobIdRouteHandler)
  .openapi(postSearchJobIdFeedbackRoute, postSearchJobIdFeedbackRouteHandler)
  .openapi(postSupportAskRoute, postSupportAskRouteHandler)
  .openapi(getSearchResearchPapersRoute, getSearchResearchPapersRouteHandler)
  .openapi(getSearchResearchPapersIdRoute, getSearchResearchPapersIdRouteHandler)
  .openapi(getSearchResearchPapersIdSimilarRoute, getSearchResearchPapersIdSimilarRouteHandler)
  .openapi(getSearchDeveloperRoute, getSearchDeveloperRouteHandler)
  .openapi(postSearchDeveloperRoute, postSearchDeveloperRouteHandler)
  .openapi(getSearchGovRoute, getSearchGovRouteHandler)
  .openapi(postSearchGovRoute, postSearchGovRouteHandler)
  .openapi(postFeedbackRoute, postFeedbackRouteHandler)
  .openapi(getTeamThreatProtectionRoute, getTeamThreatProtectionRouteHandler)
  .openapi(putTeamThreatProtectionRoute, putTeamThreatProtectionRouteHandler)

export default app
