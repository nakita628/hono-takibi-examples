import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getApiAgentSessionsRoute,
  postApiAgentSessionsRoute,
  getApiAgentSessionsIdRoute,
  postApiAgentSessionsPresignRoute,
  getApiAgentSessionsIdRawUrlRoute,
  getApiAnalyticsTotalsRoute,
  getApiAnalyticsHistoricalRoute,
  getApiAnalyticsPastDayRoute,
  getApiAnalyticsReferrersRoute,
  getApiAnalyticsTopContributorsRoute,
  getApiAnalyticsFollowerEngagementRoute,
  getApiAnalyticsDashboardRoute,
  getApiAnalyticsHeatmapRoute,
  postApiArticlesRoute,
  getApiArticlesRoute,
  getApiArticlesSearchRoute,
  getApiArticlesLatestRoute,
  getApiArticlesIdRoute,
  putApiArticlesIdRoute,
  getApiArticlesUsernameSlugRoute,
  getApiArticlesMeRoute,
  getApiArticlesMePublishedRoute,
  getApiArticlesMeUnpublishedRoute,
  getApiArticlesMeAllRoute,
  putApiArticlesIdUnpublishRoute,
  getApiArticlesSemanticSearchRoute,
  postApiArticlesPreviewRoute,
  getApiSegmentsRoute,
  postApiSegmentsRoute,
  getApiSegmentsIdRoute,
  deleteApiSegmentsIdRoute,
  getApiSegmentsIdUsersRoute,
  putApiSegmentsIdAddUsersRoute,
  putApiSegmentsIdRemoveUsersRoute,
  getApiBadgeAchievementsRoute,
  postApiBadgeAchievementsRoute,
  getApiBadgeAchievementsIdRoute,
  deleteApiBadgeAchievementsIdRoute,
  getApiBadgesRoute,
  postApiBadgesRoute,
  getApiBadgesIdRoute,
  patchApiBadgesIdRoute,
  deleteApiBadgesIdRoute,
  getApiBillboardCampaignsRoute,
  postApiBillboardCampaignsRoute,
  getApiBillboardCampaignsIdRoute,
  putApiBillboardCampaignsIdRoute,
  getApiBillboardsRoute,
  postApiBillboardsRoute,
  getApiBillboardsIdRoute,
  putApiBillboardsIdRoute,
  putApiBillboardsIdUnpublishRoute,
  postApiBillboardsPreviewRoute,
  getApiCommentsRoute,
  getApiCommentsIdRoute,
  postApiCommentsPreviewRoute,
  getApiConceptsRoute,
  getApiConceptsIdRoute,
  patchApiConceptsIdRoute,
  getApiConceptsIdArticlesRoute,
  getApiAdminConceptsRoute,
  postApiAdminConceptsRoute,
  getApiAdminConceptsIdRoute,
  patchApiAdminConceptsIdRoute,
  deleteApiAdminConceptsIdRoute,
  postApiAdminConceptsIdTriggerLookbackRoute,
  getApiConceptsSearchRoute,
  getApiEventsRoute,
  postApiEventsRoute,
  getApiEventsIdRoute,
  patchApiEventsIdRoute,
  deleteApiEventsIdRoute,
  getApiEventsEventIdMembershipsRoute,
  postApiEventsEventIdMembershipsRoute,
  patchApiEventsEventIdMembershipsIdRoute,
  deleteApiEventsEventIdMembershipsIdRoute,
  patchApiFeedbackMessagesIdRoute,
  getApiFollowsTagsRoute,
  getApiFollowersUsersRoute,
  postApiFollowsRoute,
  getApiHealthChecksAppRoute,
  getApiHealthChecksDatabaseRoute,
  getApiHealthChecksCacheRoute,
  postApiImagesRoute,
  postApiImagesGenerateRoute,
  getApiInstanceRoute,
  getApiV1OpenapiJsonRoute,
  getApiOrganizationsOrganizationIdArticleAnalyticsRoute,
  getApiOrganizationsOrganizationIdArticleReactionsRoute,
  getApiOrganizationsUsernameRoute,
  getApiOrganizationsOrganizationIdOrUsernameUsersRoute,
  getApiOrganizationsOrganizationIdOrUsernameListingsRoute,
  getApiOrganizationsOrganizationIdOrUsernameArticlesRoute,
  getApiOrganizationsRoute,
  postApiOrganizationsRoute,
  getApiOrganizationsIdRoute,
  putApiOrganizationsIdRoute,
  deleteApiOrganizationsIdRoute,
  getApiPagesRoute,
  postApiPagesRoute,
  getApiPagesIdRoute,
  putApiPagesIdRoute,
  deleteApiPagesIdRoute,
  postApiPagesPreviewRoute,
  getApiPodcastEpisodesRoute,
  getApiProfileImagesUsernameRoute,
  postApiReactionsToggleRoute,
  postApiReactionsRoute,
  getApiReadinglistRoute,
  getApiRecommendedArticlesListsRoute,
  postApiRecommendedArticlesListsRoute,
  getApiRecommendedArticlesListsIdRoute,
  patchApiRecommendedArticlesListsIdRoute,
  getApiRelatedArticlesRoute,
  getApiAdminRequestRedirectsRoute,
  postApiAdminRequestRedirectsRoute,
  getApiAdminRequestRedirectsIdRoute,
  patchApiAdminRequestRedirectsIdRoute,
  deleteApiAdminRequestRedirectsIdRoute,
  getApiSubforemsRoute,
  getApiSurveysRoute,
  postApiSurveysRoute,
  getApiSurveysIdOrSlugRoute,
  patchApiSurveysIdOrSlugRoute,
  deleteApiSurveysIdOrSlugRoute,
  getApiSurveysIdOrSlugPollVotesRoute,
  getApiSurveysIdOrSlugPollTextResponsesRoute,
  getApiTagsRoute,
  postApiTagsRoute,
  getApiTagsSupportedRoute,
  putApiTagsIdRoute,
  postApiTagsIdModeratorsRoute,
  deleteApiTagsIdModeratorsRoute,
  getApiTrendsRoute,
  getApiTrendsIdOrSlugRoute,
  getApiTrendsTrendIdOrSlugArticlesRoute,
  putApiUsersIdSuspendRoute,
  putApiUsersIdLimitedRoute,
  deleteApiUsersIdLimitedRoute,
  putApiUsersIdSpamRoute,
  deleteApiUsersIdSpamRoute,
  putApiUsersIdTrustedRoute,
  deleteApiUsersIdTrustedRoute,
  putApiUsersIdBaseSubscriberRoute,
  deleteApiUsersIdBaseSubscriberRoute,
  getApiUsersMeRoute,
  getApiUsersIdRoute,
  getApiUsersSearchRoute,
  putApiUsersIdUnpublishRoute,
  postApiAdminUsersRoute,
  getApiAdminUsersRoute,
  getApiAdminUsersIdRoute,
  patchApiAdminUsersIdRoute,
  putApiAdminUsersIdEmailRoute,
  putApiAdminUsersIdStatusRoute,
  putApiAdminUsersIdNotificationSettingsRoute,
  postApiAdminUsersIdMergeRoute,
  getApiAdminUsersUserIdNotesRoute,
  postApiAdminUsersUserIdNotesRoute,
  getApiAdminUsersUserIdIdentitiesRoute,
  postApiAdminUsersUserIdIdentitiesRoute,
  deleteApiAdminUsersUserIdIdentitiesIdRoute,
  postApiAdminUsersIdentitiesBulkRoute,
  getApiVideosRoute,
} from './routes'
import {
  getApiAgentSessionsRouteHandler,
  postApiAgentSessionsRouteHandler,
  getApiAgentSessionsIdRouteHandler,
  postApiAgentSessionsPresignRouteHandler,
  getApiAgentSessionsIdRawUrlRouteHandler,
  getApiAnalyticsTotalsRouteHandler,
  getApiAnalyticsHistoricalRouteHandler,
  getApiAnalyticsPastDayRouteHandler,
  getApiAnalyticsReferrersRouteHandler,
  getApiAnalyticsTopContributorsRouteHandler,
  getApiAnalyticsFollowerEngagementRouteHandler,
  getApiAnalyticsDashboardRouteHandler,
  getApiAnalyticsHeatmapRouteHandler,
  postApiArticlesRouteHandler,
  getApiArticlesRouteHandler,
  getApiArticlesSearchRouteHandler,
  getApiArticlesLatestRouteHandler,
  getApiArticlesIdRouteHandler,
  putApiArticlesIdRouteHandler,
  getApiArticlesUsernameSlugRouteHandler,
  getApiArticlesMeRouteHandler,
  getApiArticlesMePublishedRouteHandler,
  getApiArticlesMeUnpublishedRouteHandler,
  getApiArticlesMeAllRouteHandler,
  putApiArticlesIdUnpublishRouteHandler,
  getApiArticlesSemanticSearchRouteHandler,
  postApiArticlesPreviewRouteHandler,
  getApiSegmentsRouteHandler,
  postApiSegmentsRouteHandler,
  getApiSegmentsIdRouteHandler,
  deleteApiSegmentsIdRouteHandler,
  getApiSegmentsIdUsersRouteHandler,
  putApiSegmentsIdAddUsersRouteHandler,
  putApiSegmentsIdRemoveUsersRouteHandler,
  getApiBadgeAchievementsRouteHandler,
  postApiBadgeAchievementsRouteHandler,
  getApiBadgeAchievementsIdRouteHandler,
  deleteApiBadgeAchievementsIdRouteHandler,
  getApiBadgesRouteHandler,
  postApiBadgesRouteHandler,
  getApiBadgesIdRouteHandler,
  patchApiBadgesIdRouteHandler,
  deleteApiBadgesIdRouteHandler,
  getApiBillboardCampaignsRouteHandler,
  postApiBillboardCampaignsRouteHandler,
  getApiBillboardCampaignsIdRouteHandler,
  putApiBillboardCampaignsIdRouteHandler,
  getApiBillboardsRouteHandler,
  postApiBillboardsRouteHandler,
  getApiBillboardsIdRouteHandler,
  putApiBillboardsIdRouteHandler,
  putApiBillboardsIdUnpublishRouteHandler,
  postApiBillboardsPreviewRouteHandler,
  getApiCommentsRouteHandler,
  getApiCommentsIdRouteHandler,
  postApiCommentsPreviewRouteHandler,
  getApiConceptsRouteHandler,
  getApiConceptsIdRouteHandler,
  patchApiConceptsIdRouteHandler,
  getApiConceptsIdArticlesRouteHandler,
  getApiAdminConceptsRouteHandler,
  postApiAdminConceptsRouteHandler,
  getApiAdminConceptsIdRouteHandler,
  patchApiAdminConceptsIdRouteHandler,
  deleteApiAdminConceptsIdRouteHandler,
  postApiAdminConceptsIdTriggerLookbackRouteHandler,
  getApiConceptsSearchRouteHandler,
  getApiEventsRouteHandler,
  postApiEventsRouteHandler,
  getApiEventsIdRouteHandler,
  patchApiEventsIdRouteHandler,
  deleteApiEventsIdRouteHandler,
  getApiEventsEventIdMembershipsRouteHandler,
  postApiEventsEventIdMembershipsRouteHandler,
  patchApiEventsEventIdMembershipsIdRouteHandler,
  deleteApiEventsEventIdMembershipsIdRouteHandler,
  patchApiFeedbackMessagesIdRouteHandler,
  getApiFollowsTagsRouteHandler,
  getApiFollowersUsersRouteHandler,
  postApiFollowsRouteHandler,
  getApiHealthChecksAppRouteHandler,
  getApiHealthChecksDatabaseRouteHandler,
  getApiHealthChecksCacheRouteHandler,
  postApiImagesRouteHandler,
  postApiImagesGenerateRouteHandler,
  getApiInstanceRouteHandler,
  getApiV1OpenapiJsonRouteHandler,
  getApiOrganizationsOrganizationIdArticleAnalyticsRouteHandler,
  getApiOrganizationsOrganizationIdArticleReactionsRouteHandler,
  getApiOrganizationsUsernameRouteHandler,
  getApiOrganizationsOrganizationIdOrUsernameUsersRouteHandler,
  getApiOrganizationsOrganizationIdOrUsernameListingsRouteHandler,
  getApiOrganizationsOrganizationIdOrUsernameArticlesRouteHandler,
  getApiOrganizationsRouteHandler,
  postApiOrganizationsRouteHandler,
  getApiOrganizationsIdRouteHandler,
  putApiOrganizationsIdRouteHandler,
  deleteApiOrganizationsIdRouteHandler,
  getApiPagesRouteHandler,
  postApiPagesRouteHandler,
  getApiPagesIdRouteHandler,
  putApiPagesIdRouteHandler,
  deleteApiPagesIdRouteHandler,
  postApiPagesPreviewRouteHandler,
  getApiPodcastEpisodesRouteHandler,
  getApiProfileImagesUsernameRouteHandler,
  postApiReactionsToggleRouteHandler,
  postApiReactionsRouteHandler,
  getApiReadinglistRouteHandler,
  getApiRecommendedArticlesListsRouteHandler,
  postApiRecommendedArticlesListsRouteHandler,
  getApiRecommendedArticlesListsIdRouteHandler,
  patchApiRecommendedArticlesListsIdRouteHandler,
  getApiRelatedArticlesRouteHandler,
  getApiAdminRequestRedirectsRouteHandler,
  postApiAdminRequestRedirectsRouteHandler,
  getApiAdminRequestRedirectsIdRouteHandler,
  patchApiAdminRequestRedirectsIdRouteHandler,
  deleteApiAdminRequestRedirectsIdRouteHandler,
  getApiSubforemsRouteHandler,
  getApiSurveysRouteHandler,
  postApiSurveysRouteHandler,
  getApiSurveysIdOrSlugRouteHandler,
  patchApiSurveysIdOrSlugRouteHandler,
  deleteApiSurveysIdOrSlugRouteHandler,
  getApiSurveysIdOrSlugPollVotesRouteHandler,
  getApiSurveysIdOrSlugPollTextResponsesRouteHandler,
  getApiTagsRouteHandler,
  postApiTagsRouteHandler,
  getApiTagsSupportedRouteHandler,
  putApiTagsIdRouteHandler,
  postApiTagsIdModeratorsRouteHandler,
  deleteApiTagsIdModeratorsRouteHandler,
  getApiTrendsRouteHandler,
  getApiTrendsIdOrSlugRouteHandler,
  getApiTrendsTrendIdOrSlugArticlesRouteHandler,
  putApiUsersIdSuspendRouteHandler,
  putApiUsersIdLimitedRouteHandler,
  deleteApiUsersIdLimitedRouteHandler,
  putApiUsersIdSpamRouteHandler,
  deleteApiUsersIdSpamRouteHandler,
  putApiUsersIdTrustedRouteHandler,
  deleteApiUsersIdTrustedRouteHandler,
  putApiUsersIdBaseSubscriberRouteHandler,
  deleteApiUsersIdBaseSubscriberRouteHandler,
  getApiUsersMeRouteHandler,
  getApiUsersIdRouteHandler,
  getApiUsersSearchRouteHandler,
  putApiUsersIdUnpublishRouteHandler,
  postApiAdminUsersRouteHandler,
  getApiAdminUsersRouteHandler,
  getApiAdminUsersIdRouteHandler,
  patchApiAdminUsersIdRouteHandler,
  putApiAdminUsersIdEmailRouteHandler,
  putApiAdminUsersIdStatusRouteHandler,
  putApiAdminUsersIdNotificationSettingsRouteHandler,
  postApiAdminUsersIdMergeRouteHandler,
  getApiAdminUsersUserIdNotesRouteHandler,
  postApiAdminUsersUserIdNotesRouteHandler,
  getApiAdminUsersUserIdIdentitiesRouteHandler,
  postApiAdminUsersUserIdIdentitiesRouteHandler,
  deleteApiAdminUsersUserIdIdentitiesIdRouteHandler,
  postApiAdminUsersIdentitiesBulkRouteHandler,
  getApiVideosRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getApiAgentSessionsRoute, getApiAgentSessionsRouteHandler)
  .openapi(postApiAgentSessionsRoute, postApiAgentSessionsRouteHandler)
  .openapi(getApiAgentSessionsIdRoute, getApiAgentSessionsIdRouteHandler)
  .openapi(postApiAgentSessionsPresignRoute, postApiAgentSessionsPresignRouteHandler)
  .openapi(getApiAgentSessionsIdRawUrlRoute, getApiAgentSessionsIdRawUrlRouteHandler)
  .openapi(getApiAnalyticsTotalsRoute, getApiAnalyticsTotalsRouteHandler)
  .openapi(getApiAnalyticsHistoricalRoute, getApiAnalyticsHistoricalRouteHandler)
  .openapi(getApiAnalyticsPastDayRoute, getApiAnalyticsPastDayRouteHandler)
  .openapi(getApiAnalyticsReferrersRoute, getApiAnalyticsReferrersRouteHandler)
  .openapi(getApiAnalyticsTopContributorsRoute, getApiAnalyticsTopContributorsRouteHandler)
  .openapi(getApiAnalyticsFollowerEngagementRoute, getApiAnalyticsFollowerEngagementRouteHandler)
  .openapi(getApiAnalyticsDashboardRoute, getApiAnalyticsDashboardRouteHandler)
  .openapi(getApiAnalyticsHeatmapRoute, getApiAnalyticsHeatmapRouteHandler)
  .openapi(postApiArticlesRoute, postApiArticlesRouteHandler)
  .openapi(getApiArticlesRoute, getApiArticlesRouteHandler)
  .openapi(getApiArticlesSearchRoute, getApiArticlesSearchRouteHandler)
  .openapi(getApiArticlesLatestRoute, getApiArticlesLatestRouteHandler)
  .openapi(getApiArticlesIdRoute, getApiArticlesIdRouteHandler)
  .openapi(putApiArticlesIdRoute, putApiArticlesIdRouteHandler)
  .openapi(getApiArticlesUsernameSlugRoute, getApiArticlesUsernameSlugRouteHandler)
  .openapi(getApiArticlesMeRoute, getApiArticlesMeRouteHandler)
  .openapi(getApiArticlesMePublishedRoute, getApiArticlesMePublishedRouteHandler)
  .openapi(getApiArticlesMeUnpublishedRoute, getApiArticlesMeUnpublishedRouteHandler)
  .openapi(getApiArticlesMeAllRoute, getApiArticlesMeAllRouteHandler)
  .openapi(putApiArticlesIdUnpublishRoute, putApiArticlesIdUnpublishRouteHandler)
  .openapi(getApiArticlesSemanticSearchRoute, getApiArticlesSemanticSearchRouteHandler)
  .openapi(postApiArticlesPreviewRoute, postApiArticlesPreviewRouteHandler)
  .openapi(getApiSegmentsRoute, getApiSegmentsRouteHandler)
  .openapi(postApiSegmentsRoute, postApiSegmentsRouteHandler)
  .openapi(getApiSegmentsIdRoute, getApiSegmentsIdRouteHandler)
  .openapi(deleteApiSegmentsIdRoute, deleteApiSegmentsIdRouteHandler)
  .openapi(getApiSegmentsIdUsersRoute, getApiSegmentsIdUsersRouteHandler)
  .openapi(putApiSegmentsIdAddUsersRoute, putApiSegmentsIdAddUsersRouteHandler)
  .openapi(putApiSegmentsIdRemoveUsersRoute, putApiSegmentsIdRemoveUsersRouteHandler)
  .openapi(getApiBadgeAchievementsRoute, getApiBadgeAchievementsRouteHandler)
  .openapi(postApiBadgeAchievementsRoute, postApiBadgeAchievementsRouteHandler)
  .openapi(getApiBadgeAchievementsIdRoute, getApiBadgeAchievementsIdRouteHandler)
  .openapi(deleteApiBadgeAchievementsIdRoute, deleteApiBadgeAchievementsIdRouteHandler)
  .openapi(getApiBadgesRoute, getApiBadgesRouteHandler)
  .openapi(postApiBadgesRoute, postApiBadgesRouteHandler)
  .openapi(getApiBadgesIdRoute, getApiBadgesIdRouteHandler)
  .openapi(patchApiBadgesIdRoute, patchApiBadgesIdRouteHandler)
  .openapi(deleteApiBadgesIdRoute, deleteApiBadgesIdRouteHandler)
  .openapi(getApiBillboardCampaignsRoute, getApiBillboardCampaignsRouteHandler)
  .openapi(postApiBillboardCampaignsRoute, postApiBillboardCampaignsRouteHandler)
  .openapi(getApiBillboardCampaignsIdRoute, getApiBillboardCampaignsIdRouteHandler)
  .openapi(putApiBillboardCampaignsIdRoute, putApiBillboardCampaignsIdRouteHandler)
  .openapi(getApiBillboardsRoute, getApiBillboardsRouteHandler)
  .openapi(postApiBillboardsRoute, postApiBillboardsRouteHandler)
  .openapi(getApiBillboardsIdRoute, getApiBillboardsIdRouteHandler)
  .openapi(putApiBillboardsIdRoute, putApiBillboardsIdRouteHandler)
  .openapi(putApiBillboardsIdUnpublishRoute, putApiBillboardsIdUnpublishRouteHandler)
  .openapi(postApiBillboardsPreviewRoute, postApiBillboardsPreviewRouteHandler)
  .openapi(getApiCommentsRoute, getApiCommentsRouteHandler)
  .openapi(getApiCommentsIdRoute, getApiCommentsIdRouteHandler)
  .openapi(postApiCommentsPreviewRoute, postApiCommentsPreviewRouteHandler)
  .openapi(getApiConceptsRoute, getApiConceptsRouteHandler)
  .openapi(getApiConceptsIdRoute, getApiConceptsIdRouteHandler)
  .openapi(patchApiConceptsIdRoute, patchApiConceptsIdRouteHandler)
  .openapi(getApiConceptsIdArticlesRoute, getApiConceptsIdArticlesRouteHandler)
  .openapi(getApiAdminConceptsRoute, getApiAdminConceptsRouteHandler)
  .openapi(postApiAdminConceptsRoute, postApiAdminConceptsRouteHandler)
  .openapi(getApiAdminConceptsIdRoute, getApiAdminConceptsIdRouteHandler)
  .openapi(patchApiAdminConceptsIdRoute, patchApiAdminConceptsIdRouteHandler)
  .openapi(deleteApiAdminConceptsIdRoute, deleteApiAdminConceptsIdRouteHandler)
  .openapi(
    postApiAdminConceptsIdTriggerLookbackRoute,
    postApiAdminConceptsIdTriggerLookbackRouteHandler,
  )
  .openapi(getApiConceptsSearchRoute, getApiConceptsSearchRouteHandler)
  .openapi(getApiEventsRoute, getApiEventsRouteHandler)
  .openapi(postApiEventsRoute, postApiEventsRouteHandler)
  .openapi(getApiEventsIdRoute, getApiEventsIdRouteHandler)
  .openapi(patchApiEventsIdRoute, patchApiEventsIdRouteHandler)
  .openapi(deleteApiEventsIdRoute, deleteApiEventsIdRouteHandler)
  .openapi(getApiEventsEventIdMembershipsRoute, getApiEventsEventIdMembershipsRouteHandler)
  .openapi(postApiEventsEventIdMembershipsRoute, postApiEventsEventIdMembershipsRouteHandler)
  .openapi(patchApiEventsEventIdMembershipsIdRoute, patchApiEventsEventIdMembershipsIdRouteHandler)
  .openapi(
    deleteApiEventsEventIdMembershipsIdRoute,
    deleteApiEventsEventIdMembershipsIdRouteHandler,
  )
  .openapi(patchApiFeedbackMessagesIdRoute, patchApiFeedbackMessagesIdRouteHandler)
  .openapi(getApiFollowsTagsRoute, getApiFollowsTagsRouteHandler)
  .openapi(getApiFollowersUsersRoute, getApiFollowersUsersRouteHandler)
  .openapi(postApiFollowsRoute, postApiFollowsRouteHandler)
  .openapi(getApiHealthChecksAppRoute, getApiHealthChecksAppRouteHandler)
  .openapi(getApiHealthChecksDatabaseRoute, getApiHealthChecksDatabaseRouteHandler)
  .openapi(getApiHealthChecksCacheRoute, getApiHealthChecksCacheRouteHandler)
  .openapi(postApiImagesRoute, postApiImagesRouteHandler)
  .openapi(postApiImagesGenerateRoute, postApiImagesGenerateRouteHandler)
  .openapi(getApiInstanceRoute, getApiInstanceRouteHandler)
  .openapi(getApiV1OpenapiJsonRoute, getApiV1OpenapiJsonRouteHandler)
  .openapi(
    getApiOrganizationsOrganizationIdArticleAnalyticsRoute,
    getApiOrganizationsOrganizationIdArticleAnalyticsRouteHandler,
  )
  .openapi(
    getApiOrganizationsOrganizationIdArticleReactionsRoute,
    getApiOrganizationsOrganizationIdArticleReactionsRouteHandler,
  )
  .openapi(getApiOrganizationsUsernameRoute, getApiOrganizationsUsernameRouteHandler)
  .openapi(
    getApiOrganizationsOrganizationIdOrUsernameUsersRoute,
    getApiOrganizationsOrganizationIdOrUsernameUsersRouteHandler,
  )
  .openapi(
    getApiOrganizationsOrganizationIdOrUsernameListingsRoute,
    getApiOrganizationsOrganizationIdOrUsernameListingsRouteHandler,
  )
  .openapi(
    getApiOrganizationsOrganizationIdOrUsernameArticlesRoute,
    getApiOrganizationsOrganizationIdOrUsernameArticlesRouteHandler,
  )
  .openapi(getApiOrganizationsRoute, getApiOrganizationsRouteHandler)
  .openapi(postApiOrganizationsRoute, postApiOrganizationsRouteHandler)
  .openapi(getApiOrganizationsIdRoute, getApiOrganizationsIdRouteHandler)
  .openapi(putApiOrganizationsIdRoute, putApiOrganizationsIdRouteHandler)
  .openapi(deleteApiOrganizationsIdRoute, deleteApiOrganizationsIdRouteHandler)
  .openapi(getApiPagesRoute, getApiPagesRouteHandler)
  .openapi(postApiPagesRoute, postApiPagesRouteHandler)
  .openapi(getApiPagesIdRoute, getApiPagesIdRouteHandler)
  .openapi(putApiPagesIdRoute, putApiPagesIdRouteHandler)
  .openapi(deleteApiPagesIdRoute, deleteApiPagesIdRouteHandler)
  .openapi(postApiPagesPreviewRoute, postApiPagesPreviewRouteHandler)
  .openapi(getApiPodcastEpisodesRoute, getApiPodcastEpisodesRouteHandler)
  .openapi(getApiProfileImagesUsernameRoute, getApiProfileImagesUsernameRouteHandler)
  .openapi(postApiReactionsToggleRoute, postApiReactionsToggleRouteHandler)
  .openapi(postApiReactionsRoute, postApiReactionsRouteHandler)
  .openapi(getApiReadinglistRoute, getApiReadinglistRouteHandler)
  .openapi(getApiRecommendedArticlesListsRoute, getApiRecommendedArticlesListsRouteHandler)
  .openapi(postApiRecommendedArticlesListsRoute, postApiRecommendedArticlesListsRouteHandler)
  .openapi(getApiRecommendedArticlesListsIdRoute, getApiRecommendedArticlesListsIdRouteHandler)
  .openapi(patchApiRecommendedArticlesListsIdRoute, patchApiRecommendedArticlesListsIdRouteHandler)
  .openapi(getApiRelatedArticlesRoute, getApiRelatedArticlesRouteHandler)
  .openapi(getApiAdminRequestRedirectsRoute, getApiAdminRequestRedirectsRouteHandler)
  .openapi(postApiAdminRequestRedirectsRoute, postApiAdminRequestRedirectsRouteHandler)
  .openapi(getApiAdminRequestRedirectsIdRoute, getApiAdminRequestRedirectsIdRouteHandler)
  .openapi(patchApiAdminRequestRedirectsIdRoute, patchApiAdminRequestRedirectsIdRouteHandler)
  .openapi(deleteApiAdminRequestRedirectsIdRoute, deleteApiAdminRequestRedirectsIdRouteHandler)
  .openapi(getApiSubforemsRoute, getApiSubforemsRouteHandler)
  .openapi(getApiSurveysRoute, getApiSurveysRouteHandler)
  .openapi(postApiSurveysRoute, postApiSurveysRouteHandler)
  .openapi(getApiSurveysIdOrSlugRoute, getApiSurveysIdOrSlugRouteHandler)
  .openapi(patchApiSurveysIdOrSlugRoute, patchApiSurveysIdOrSlugRouteHandler)
  .openapi(deleteApiSurveysIdOrSlugRoute, deleteApiSurveysIdOrSlugRouteHandler)
  .openapi(getApiSurveysIdOrSlugPollVotesRoute, getApiSurveysIdOrSlugPollVotesRouteHandler)
  .openapi(
    getApiSurveysIdOrSlugPollTextResponsesRoute,
    getApiSurveysIdOrSlugPollTextResponsesRouteHandler,
  )
  .openapi(getApiTagsRoute, getApiTagsRouteHandler)
  .openapi(postApiTagsRoute, postApiTagsRouteHandler)
  .openapi(getApiTagsSupportedRoute, getApiTagsSupportedRouteHandler)
  .openapi(putApiTagsIdRoute, putApiTagsIdRouteHandler)
  .openapi(postApiTagsIdModeratorsRoute, postApiTagsIdModeratorsRouteHandler)
  .openapi(deleteApiTagsIdModeratorsRoute, deleteApiTagsIdModeratorsRouteHandler)
  .openapi(getApiTrendsRoute, getApiTrendsRouteHandler)
  .openapi(getApiTrendsIdOrSlugRoute, getApiTrendsIdOrSlugRouteHandler)
  .openapi(getApiTrendsTrendIdOrSlugArticlesRoute, getApiTrendsTrendIdOrSlugArticlesRouteHandler)
  .openapi(putApiUsersIdSuspendRoute, putApiUsersIdSuspendRouteHandler)
  .openapi(putApiUsersIdLimitedRoute, putApiUsersIdLimitedRouteHandler)
  .openapi(deleteApiUsersIdLimitedRoute, deleteApiUsersIdLimitedRouteHandler)
  .openapi(putApiUsersIdSpamRoute, putApiUsersIdSpamRouteHandler)
  .openapi(deleteApiUsersIdSpamRoute, deleteApiUsersIdSpamRouteHandler)
  .openapi(putApiUsersIdTrustedRoute, putApiUsersIdTrustedRouteHandler)
  .openapi(deleteApiUsersIdTrustedRoute, deleteApiUsersIdTrustedRouteHandler)
  .openapi(putApiUsersIdBaseSubscriberRoute, putApiUsersIdBaseSubscriberRouteHandler)
  .openapi(deleteApiUsersIdBaseSubscriberRoute, deleteApiUsersIdBaseSubscriberRouteHandler)
  .openapi(getApiUsersMeRoute, getApiUsersMeRouteHandler)
  .openapi(getApiUsersIdRoute, getApiUsersIdRouteHandler)
  .openapi(getApiUsersSearchRoute, getApiUsersSearchRouteHandler)
  .openapi(putApiUsersIdUnpublishRoute, putApiUsersIdUnpublishRouteHandler)
  .openapi(postApiAdminUsersRoute, postApiAdminUsersRouteHandler)
  .openapi(getApiAdminUsersRoute, getApiAdminUsersRouteHandler)
  .openapi(getApiAdminUsersIdRoute, getApiAdminUsersIdRouteHandler)
  .openapi(patchApiAdminUsersIdRoute, patchApiAdminUsersIdRouteHandler)
  .openapi(putApiAdminUsersIdEmailRoute, putApiAdminUsersIdEmailRouteHandler)
  .openapi(putApiAdminUsersIdStatusRoute, putApiAdminUsersIdStatusRouteHandler)
  .openapi(
    putApiAdminUsersIdNotificationSettingsRoute,
    putApiAdminUsersIdNotificationSettingsRouteHandler,
  )
  .openapi(postApiAdminUsersIdMergeRoute, postApiAdminUsersIdMergeRouteHandler)
  .openapi(getApiAdminUsersUserIdNotesRoute, getApiAdminUsersUserIdNotesRouteHandler)
  .openapi(postApiAdminUsersUserIdNotesRoute, postApiAdminUsersUserIdNotesRouteHandler)
  .openapi(getApiAdminUsersUserIdIdentitiesRoute, getApiAdminUsersUserIdIdentitiesRouteHandler)
  .openapi(postApiAdminUsersUserIdIdentitiesRoute, postApiAdminUsersUserIdIdentitiesRouteHandler)
  .openapi(
    deleteApiAdminUsersUserIdIdentitiesIdRoute,
    deleteApiAdminUsersUserIdIdentitiesIdRouteHandler,
  )
  .openapi(postApiAdminUsersIdentitiesBulkRoute, postApiAdminUsersIdentitiesBulkRouteHandler)
  .openapi(getApiVideosRoute, getApiVideosRouteHandler)

export default app
