import type { RouteHandler } from '@hono/zod-openapi'
import type {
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
} from '../routes'

export const getApiAgentSessionsRouteHandler: RouteHandler<
  typeof getApiAgentSessionsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiAgentSessionsRouteHandler: RouteHandler<
  typeof postApiAgentSessionsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiAgentSessionsIdRouteHandler: RouteHandler<
  typeof getApiAgentSessionsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiAgentSessionsPresignRouteHandler: RouteHandler<
  typeof postApiAgentSessionsPresignRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiAgentSessionsIdRawUrlRouteHandler: RouteHandler<
  typeof getApiAgentSessionsIdRawUrlRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiAnalyticsTotalsRouteHandler: RouteHandler<
  typeof getApiAnalyticsTotalsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiAnalyticsHistoricalRouteHandler: RouteHandler<
  typeof getApiAnalyticsHistoricalRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiAnalyticsPastDayRouteHandler: RouteHandler<
  typeof getApiAnalyticsPastDayRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiAnalyticsReferrersRouteHandler: RouteHandler<
  typeof getApiAnalyticsReferrersRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiAnalyticsTopContributorsRouteHandler: RouteHandler<
  typeof getApiAnalyticsTopContributorsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiAnalyticsFollowerEngagementRouteHandler: RouteHandler<
  typeof getApiAnalyticsFollowerEngagementRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiAnalyticsDashboardRouteHandler: RouteHandler<
  typeof getApiAnalyticsDashboardRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiAnalyticsHeatmapRouteHandler: RouteHandler<
  typeof getApiAnalyticsHeatmapRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiArticlesRouteHandler: RouteHandler<typeof postApiArticlesRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiArticlesRouteHandler: RouteHandler<typeof getApiArticlesRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiArticlesSearchRouteHandler: RouteHandler<
  typeof getApiArticlesSearchRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiArticlesLatestRouteHandler: RouteHandler<
  typeof getApiArticlesLatestRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiArticlesIdRouteHandler: RouteHandler<typeof getApiArticlesIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const putApiArticlesIdRouteHandler: RouteHandler<typeof putApiArticlesIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getApiArticlesUsernameSlugRouteHandler: RouteHandler<
  typeof getApiArticlesUsernameSlugRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiArticlesMeRouteHandler: RouteHandler<typeof getApiArticlesMeRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getApiArticlesMePublishedRouteHandler: RouteHandler<
  typeof getApiArticlesMePublishedRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiArticlesMeUnpublishedRouteHandler: RouteHandler<
  typeof getApiArticlesMeUnpublishedRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiArticlesMeAllRouteHandler: RouteHandler<
  typeof getApiArticlesMeAllRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiArticlesIdUnpublishRouteHandler: RouteHandler<
  typeof putApiArticlesIdUnpublishRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiArticlesSemanticSearchRouteHandler: RouteHandler<
  typeof getApiArticlesSemanticSearchRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiArticlesPreviewRouteHandler: RouteHandler<
  typeof postApiArticlesPreviewRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiSegmentsRouteHandler: RouteHandler<typeof getApiSegmentsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiSegmentsRouteHandler: RouteHandler<typeof postApiSegmentsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiSegmentsIdRouteHandler: RouteHandler<typeof getApiSegmentsIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteApiSegmentsIdRouteHandler: RouteHandler<
  typeof deleteApiSegmentsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiSegmentsIdUsersRouteHandler: RouteHandler<
  typeof getApiSegmentsIdUsersRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiSegmentsIdAddUsersRouteHandler: RouteHandler<
  typeof putApiSegmentsIdAddUsersRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiSegmentsIdRemoveUsersRouteHandler: RouteHandler<
  typeof putApiSegmentsIdRemoveUsersRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiBadgeAchievementsRouteHandler: RouteHandler<
  typeof getApiBadgeAchievementsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiBadgeAchievementsRouteHandler: RouteHandler<
  typeof postApiBadgeAchievementsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiBadgeAchievementsIdRouteHandler: RouteHandler<
  typeof getApiBadgeAchievementsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiBadgeAchievementsIdRouteHandler: RouteHandler<
  typeof deleteApiBadgeAchievementsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiBadgesRouteHandler: RouteHandler<typeof getApiBadgesRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiBadgesRouteHandler: RouteHandler<typeof postApiBadgesRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiBadgesIdRouteHandler: RouteHandler<typeof getApiBadgesIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const patchApiBadgesIdRouteHandler: RouteHandler<typeof patchApiBadgesIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteApiBadgesIdRouteHandler: RouteHandler<typeof deleteApiBadgesIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getApiBillboardCampaignsRouteHandler: RouteHandler<
  typeof getApiBillboardCampaignsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiBillboardCampaignsRouteHandler: RouteHandler<
  typeof postApiBillboardCampaignsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiBillboardCampaignsIdRouteHandler: RouteHandler<
  typeof getApiBillboardCampaignsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiBillboardCampaignsIdRouteHandler: RouteHandler<
  typeof putApiBillboardCampaignsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiBillboardsRouteHandler: RouteHandler<typeof getApiBillboardsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postApiBillboardsRouteHandler: RouteHandler<typeof postApiBillboardsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getApiBillboardsIdRouteHandler: RouteHandler<typeof getApiBillboardsIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const putApiBillboardsIdRouteHandler: RouteHandler<typeof putApiBillboardsIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const putApiBillboardsIdUnpublishRouteHandler: RouteHandler<
  typeof putApiBillboardsIdUnpublishRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiBillboardsPreviewRouteHandler: RouteHandler<
  typeof postApiBillboardsPreviewRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiCommentsRouteHandler: RouteHandler<typeof getApiCommentsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiCommentsIdRouteHandler: RouteHandler<typeof getApiCommentsIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postApiCommentsPreviewRouteHandler: RouteHandler<
  typeof postApiCommentsPreviewRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiConceptsRouteHandler: RouteHandler<typeof getApiConceptsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiConceptsIdRouteHandler: RouteHandler<typeof getApiConceptsIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const patchApiConceptsIdRouteHandler: RouteHandler<typeof patchApiConceptsIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getApiConceptsIdArticlesRouteHandler: RouteHandler<
  typeof getApiConceptsIdArticlesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiAdminConceptsRouteHandler: RouteHandler<
  typeof getApiAdminConceptsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiAdminConceptsRouteHandler: RouteHandler<
  typeof postApiAdminConceptsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiAdminConceptsIdRouteHandler: RouteHandler<
  typeof getApiAdminConceptsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const patchApiAdminConceptsIdRouteHandler: RouteHandler<
  typeof patchApiAdminConceptsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiAdminConceptsIdRouteHandler: RouteHandler<
  typeof deleteApiAdminConceptsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiAdminConceptsIdTriggerLookbackRouteHandler: RouteHandler<
  typeof postApiAdminConceptsIdTriggerLookbackRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiConceptsSearchRouteHandler: RouteHandler<
  typeof getApiConceptsSearchRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiEventsRouteHandler: RouteHandler<typeof getApiEventsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiEventsRouteHandler: RouteHandler<typeof postApiEventsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiEventsIdRouteHandler: RouteHandler<typeof getApiEventsIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const patchApiEventsIdRouteHandler: RouteHandler<typeof patchApiEventsIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteApiEventsIdRouteHandler: RouteHandler<typeof deleteApiEventsIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getApiEventsEventIdMembershipsRouteHandler: RouteHandler<
  typeof getApiEventsEventIdMembershipsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiEventsEventIdMembershipsRouteHandler: RouteHandler<
  typeof postApiEventsEventIdMembershipsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const patchApiEventsEventIdMembershipsIdRouteHandler: RouteHandler<
  typeof patchApiEventsEventIdMembershipsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiEventsEventIdMembershipsIdRouteHandler: RouteHandler<
  typeof deleteApiEventsEventIdMembershipsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const patchApiFeedbackMessagesIdRouteHandler: RouteHandler<
  typeof patchApiFeedbackMessagesIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiFollowsTagsRouteHandler: RouteHandler<typeof getApiFollowsTagsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getApiFollowersUsersRouteHandler: RouteHandler<
  typeof getApiFollowersUsersRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiFollowsRouteHandler: RouteHandler<typeof postApiFollowsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiHealthChecksAppRouteHandler: RouteHandler<
  typeof getApiHealthChecksAppRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiHealthChecksDatabaseRouteHandler: RouteHandler<
  typeof getApiHealthChecksDatabaseRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiHealthChecksCacheRouteHandler: RouteHandler<
  typeof getApiHealthChecksCacheRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiImagesRouteHandler: RouteHandler<typeof postApiImagesRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiImagesGenerateRouteHandler: RouteHandler<
  typeof postApiImagesGenerateRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiInstanceRouteHandler: RouteHandler<typeof getApiInstanceRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiV1OpenapiJsonRouteHandler: RouteHandler<
  typeof getApiV1OpenapiJsonRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiOrganizationsOrganizationIdArticleAnalyticsRouteHandler: RouteHandler<
  typeof getApiOrganizationsOrganizationIdArticleAnalyticsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiOrganizationsOrganizationIdArticleReactionsRouteHandler: RouteHandler<
  typeof getApiOrganizationsOrganizationIdArticleReactionsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiOrganizationsUsernameRouteHandler: RouteHandler<
  typeof getApiOrganizationsUsernameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiOrganizationsOrganizationIdOrUsernameUsersRouteHandler: RouteHandler<
  typeof getApiOrganizationsOrganizationIdOrUsernameUsersRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiOrganizationsOrganizationIdOrUsernameListingsRouteHandler: RouteHandler<
  typeof getApiOrganizationsOrganizationIdOrUsernameListingsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiOrganizationsOrganizationIdOrUsernameArticlesRouteHandler: RouteHandler<
  typeof getApiOrganizationsOrganizationIdOrUsernameArticlesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiOrganizationsRouteHandler: RouteHandler<
  typeof getApiOrganizationsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiOrganizationsRouteHandler: RouteHandler<
  typeof postApiOrganizationsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiOrganizationsIdRouteHandler: RouteHandler<
  typeof getApiOrganizationsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiOrganizationsIdRouteHandler: RouteHandler<
  typeof putApiOrganizationsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiOrganizationsIdRouteHandler: RouteHandler<
  typeof deleteApiOrganizationsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiPagesRouteHandler: RouteHandler<typeof getApiPagesRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiPagesRouteHandler: RouteHandler<typeof postApiPagesRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiPagesIdRouteHandler: RouteHandler<typeof getApiPagesIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiPagesIdRouteHandler: RouteHandler<typeof putApiPagesIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiPagesIdRouteHandler: RouteHandler<typeof deleteApiPagesIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const postApiPagesPreviewRouteHandler: RouteHandler<
  typeof postApiPagesPreviewRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiPodcastEpisodesRouteHandler: RouteHandler<
  typeof getApiPodcastEpisodesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiProfileImagesUsernameRouteHandler: RouteHandler<
  typeof getApiProfileImagesUsernameRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiReactionsToggleRouteHandler: RouteHandler<
  typeof postApiReactionsToggleRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiReactionsRouteHandler: RouteHandler<typeof postApiReactionsRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getApiReadinglistRouteHandler: RouteHandler<typeof getApiReadinglistRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getApiRecommendedArticlesListsRouteHandler: RouteHandler<
  typeof getApiRecommendedArticlesListsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiRecommendedArticlesListsRouteHandler: RouteHandler<
  typeof postApiRecommendedArticlesListsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRecommendedArticlesListsIdRouteHandler: RouteHandler<
  typeof getApiRecommendedArticlesListsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const patchApiRecommendedArticlesListsIdRouteHandler: RouteHandler<
  typeof patchApiRecommendedArticlesListsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiRelatedArticlesRouteHandler: RouteHandler<
  typeof getApiRelatedArticlesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiAdminRequestRedirectsRouteHandler: RouteHandler<
  typeof getApiAdminRequestRedirectsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiAdminRequestRedirectsRouteHandler: RouteHandler<
  typeof postApiAdminRequestRedirectsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiAdminRequestRedirectsIdRouteHandler: RouteHandler<
  typeof getApiAdminRequestRedirectsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const patchApiAdminRequestRedirectsIdRouteHandler: RouteHandler<
  typeof patchApiAdminRequestRedirectsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiAdminRequestRedirectsIdRouteHandler: RouteHandler<
  typeof deleteApiAdminRequestRedirectsIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiSubforemsRouteHandler: RouteHandler<typeof getApiSubforemsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiSurveysRouteHandler: RouteHandler<typeof getApiSurveysRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiSurveysRouteHandler: RouteHandler<typeof postApiSurveysRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiSurveysIdOrSlugRouteHandler: RouteHandler<
  typeof getApiSurveysIdOrSlugRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const patchApiSurveysIdOrSlugRouteHandler: RouteHandler<
  typeof patchApiSurveysIdOrSlugRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiSurveysIdOrSlugRouteHandler: RouteHandler<
  typeof deleteApiSurveysIdOrSlugRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiSurveysIdOrSlugPollVotesRouteHandler: RouteHandler<
  typeof getApiSurveysIdOrSlugPollVotesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiSurveysIdOrSlugPollTextResponsesRouteHandler: RouteHandler<
  typeof getApiSurveysIdOrSlugPollTextResponsesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiTagsRouteHandler: RouteHandler<typeof getApiTagsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiTagsRouteHandler: RouteHandler<typeof postApiTagsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiTagsSupportedRouteHandler: RouteHandler<
  typeof getApiTagsSupportedRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiTagsIdRouteHandler: RouteHandler<typeof putApiTagsIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiTagsIdModeratorsRouteHandler: RouteHandler<
  typeof postApiTagsIdModeratorsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiTagsIdModeratorsRouteHandler: RouteHandler<
  typeof deleteApiTagsIdModeratorsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiTrendsRouteHandler: RouteHandler<typeof getApiTrendsRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiTrendsIdOrSlugRouteHandler: RouteHandler<
  typeof getApiTrendsIdOrSlugRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiTrendsTrendIdOrSlugArticlesRouteHandler: RouteHandler<
  typeof getApiTrendsTrendIdOrSlugArticlesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiUsersIdSuspendRouteHandler: RouteHandler<
  typeof putApiUsersIdSuspendRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiUsersIdLimitedRouteHandler: RouteHandler<
  typeof putApiUsersIdLimitedRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiUsersIdLimitedRouteHandler: RouteHandler<
  typeof deleteApiUsersIdLimitedRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiUsersIdSpamRouteHandler: RouteHandler<typeof putApiUsersIdSpamRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const deleteApiUsersIdSpamRouteHandler: RouteHandler<
  typeof deleteApiUsersIdSpamRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiUsersIdTrustedRouteHandler: RouteHandler<
  typeof putApiUsersIdTrustedRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiUsersIdTrustedRouteHandler: RouteHandler<
  typeof deleteApiUsersIdTrustedRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiUsersIdBaseSubscriberRouteHandler: RouteHandler<
  typeof putApiUsersIdBaseSubscriberRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiUsersIdBaseSubscriberRouteHandler: RouteHandler<
  typeof deleteApiUsersIdBaseSubscriberRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiUsersMeRouteHandler: RouteHandler<typeof getApiUsersMeRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiUsersIdRouteHandler: RouteHandler<typeof getApiUsersIdRoute> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiUsersSearchRouteHandler: RouteHandler<typeof getApiUsersSearchRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const putApiUsersIdUnpublishRouteHandler: RouteHandler<
  typeof putApiUsersIdUnpublishRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiAdminUsersRouteHandler: RouteHandler<typeof postApiAdminUsersRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getApiAdminUsersRouteHandler: RouteHandler<typeof getApiAdminUsersRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const getApiAdminUsersIdRouteHandler: RouteHandler<typeof getApiAdminUsersIdRoute> = async (
  c,
) => {
  throw new Error('Not implemented')
}

export const patchApiAdminUsersIdRouteHandler: RouteHandler<
  typeof patchApiAdminUsersIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiAdminUsersIdEmailRouteHandler: RouteHandler<
  typeof putApiAdminUsersIdEmailRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiAdminUsersIdStatusRouteHandler: RouteHandler<
  typeof putApiAdminUsersIdStatusRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const putApiAdminUsersIdNotificationSettingsRouteHandler: RouteHandler<
  typeof putApiAdminUsersIdNotificationSettingsRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiAdminUsersIdMergeRouteHandler: RouteHandler<
  typeof postApiAdminUsersIdMergeRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiAdminUsersUserIdNotesRouteHandler: RouteHandler<
  typeof getApiAdminUsersUserIdNotesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiAdminUsersUserIdNotesRouteHandler: RouteHandler<
  typeof postApiAdminUsersUserIdNotesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiAdminUsersUserIdIdentitiesRouteHandler: RouteHandler<
  typeof getApiAdminUsersUserIdIdentitiesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiAdminUsersUserIdIdentitiesRouteHandler: RouteHandler<
  typeof postApiAdminUsersUserIdIdentitiesRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const deleteApiAdminUsersUserIdIdentitiesIdRouteHandler: RouteHandler<
  typeof deleteApiAdminUsersUserIdIdentitiesIdRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const postApiAdminUsersIdentitiesBulkRouteHandler: RouteHandler<
  typeof postApiAdminUsersIdentitiesBulkRoute
> = async (c) => {
  throw new Error('Not implemented')
}

export const getApiVideosRouteHandler: RouteHandler<typeof getApiVideosRoute> = async (c) => {
  throw new Error('Not implemented')
}
