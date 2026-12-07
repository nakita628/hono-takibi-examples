import type { InferRequestType, ClientRequestOptions } from 'hono/client'
import { parseResponse } from 'hono/client'
import { client } from './client'

export async function getApiAgentSessions(options?: ClientRequestOptions) {
  return await parseResponse(client.api.agent_sessions.$get(undefined, options))
}

export async function postApiAgentSessions(
  args: InferRequestType<typeof client.api.agent_sessions.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.agent_sessions.$post(args, options))
}

export async function getApiAgentSessionsId(
  args: InferRequestType<(typeof client.api.agent_sessions)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.agent_sessions[':id'].$get(args, options))
}

export async function postApiAgentSessionsPresign(
  args: InferRequestType<typeof client.api.agent_sessions.presign.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.agent_sessions.presign.$post(args, options))
}

export async function getApiAgentSessionsIdRawUrl(
  args: InferRequestType<(typeof client.api.agent_sessions)[':id']['raw_url']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.agent_sessions[':id'].raw_url.$get(args, options))
}

export async function getApiAnalyticsTotals(
  args: InferRequestType<typeof client.api.analytics.totals.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.analytics.totals.$get(args, options))
}

export async function getApiAnalyticsHistorical(
  args: InferRequestType<typeof client.api.analytics.historical.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.analytics.historical.$get(args, options))
}

export async function getApiAnalyticsPastDay(
  args: InferRequestType<typeof client.api.analytics.past_day.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.analytics.past_day.$get(args, options))
}

export async function getApiAnalyticsReferrers(
  args: InferRequestType<typeof client.api.analytics.referrers.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.analytics.referrers.$get(args, options))
}

export async function getApiAnalyticsTopContributors(
  args: InferRequestType<typeof client.api.analytics.top_contributors.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.analytics.top_contributors.$get(args, options))
}

export async function getApiAnalyticsFollowerEngagement(
  args: InferRequestType<typeof client.api.analytics.follower_engagement.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.analytics.follower_engagement.$get(args, options))
}

export async function getApiAnalyticsDashboard(
  args: InferRequestType<typeof client.api.analytics.dashboard.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.analytics.dashboard.$get(args, options))
}

export async function getApiAnalyticsHeatmap(
  args: InferRequestType<typeof client.api.analytics.heatmap.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.analytics.heatmap.$get(args, options))
}

export async function getApiArticles(
  args: InferRequestType<typeof client.api.articles.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.articles.$get(args, options))
}

export async function postApiArticles(
  args: InferRequestType<typeof client.api.articles.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.articles.$post(args, options))
}

export async function getApiArticlesSearch(
  args: InferRequestType<typeof client.api.articles.search.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.articles.search.$get(args, options))
}

export async function getApiArticlesLatest(
  args: InferRequestType<typeof client.api.articles.latest.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.articles.latest.$get(args, options))
}

export async function getApiArticlesId(
  args: InferRequestType<(typeof client.api.articles)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.articles[':id'].$get(args, options))
}

export async function putApiArticlesId(
  args: InferRequestType<(typeof client.api.articles)[':id']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.articles[':id'].$put(args, options))
}

export async function getApiArticlesUsernameSlug(
  args: InferRequestType<(typeof client.api.articles)[':username'][':slug']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.articles[':username'][':slug'].$get(args, options))
}

export async function getApiArticlesMe(
  args: InferRequestType<typeof client.api.articles.me.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.articles.me.$get(args, options))
}

export async function getApiArticlesMePublished(
  args: InferRequestType<typeof client.api.articles.me.published.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.articles.me.published.$get(args, options))
}

export async function getApiArticlesMeUnpublished(
  args: InferRequestType<typeof client.api.articles.me.unpublished.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.articles.me.unpublished.$get(args, options))
}

export async function getApiArticlesMeAll(
  args: InferRequestType<typeof client.api.articles.me.all.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.articles.me.all.$get(args, options))
}

export async function putApiArticlesIdUnpublish(
  args: InferRequestType<(typeof client.api.articles)[':id']['unpublish']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.articles[':id'].unpublish.$put(args, options))
}

export async function getApiArticlesSemanticSearch(
  args: InferRequestType<typeof client.api.articles.semantic_search.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.articles.semantic_search.$get(args, options))
}

export async function postApiArticlesPreview(
  args: InferRequestType<typeof client.api.articles.preview.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.articles.preview.$post(args, options))
}

export async function getApiSegments(
  args: InferRequestType<typeof client.api.segments.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.segments.$get(args, options))
}

export async function postApiSegments(options?: ClientRequestOptions) {
  return await parseResponse(client.api.segments.$post(undefined, options))
}

export async function getApiSegmentsId(
  args: InferRequestType<(typeof client.api.segments)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.segments[':id'].$get(args, options))
}

export async function deleteApiSegmentsId(
  args: InferRequestType<(typeof client.api.segments)[':id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.segments[':id'].$delete(args, options))
}

export async function getApiSegmentsIdUsers(
  args: InferRequestType<(typeof client.api.segments)[':id']['users']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.segments[':id'].users.$get(args, options))
}

export async function putApiSegmentsIdAddUsers(
  args: InferRequestType<(typeof client.api.segments)[':id']['add_users']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.segments[':id'].add_users.$put(args, options))
}

export async function putApiSegmentsIdRemoveUsers(
  args: InferRequestType<(typeof client.api.segments)[':id']['remove_users']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.segments[':id'].remove_users.$put(args, options))
}

export async function getApiBadgeAchievements(
  args: InferRequestType<typeof client.api.badge_achievements.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.badge_achievements.$get(args, options))
}

export async function postApiBadgeAchievements(
  args: InferRequestType<typeof client.api.badge_achievements.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.badge_achievements.$post(args, options))
}

export async function getApiBadgeAchievementsId(
  args: InferRequestType<(typeof client.api.badge_achievements)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.badge_achievements[':id'].$get(args, options))
}

export async function deleteApiBadgeAchievementsId(
  args: InferRequestType<(typeof client.api.badge_achievements)[':id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.badge_achievements[':id'].$delete(args, options))
}

export async function getApiBadges(
  args: InferRequestType<typeof client.api.badges.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.badges.$get(args, options))
}

export async function postApiBadges(
  args: InferRequestType<typeof client.api.badges.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.badges.$post(args, options))
}

export async function getApiBadgesId(
  args: InferRequestType<(typeof client.api.badges)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.badges[':id'].$get(args, options))
}

export async function deleteApiBadgesId(
  args: InferRequestType<(typeof client.api.badges)[':id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.badges[':id'].$delete(args, options))
}

export async function patchApiBadgesId(
  args: InferRequestType<(typeof client.api.badges)[':id']['$patch']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.badges[':id'].$patch(args, options))
}

export async function getApiBillboardCampaigns(options?: ClientRequestOptions) {
  return await parseResponse(client.api.billboard_campaigns.$get(undefined, options))
}

export async function postApiBillboardCampaigns(
  args: InferRequestType<typeof client.api.billboard_campaigns.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.billboard_campaigns.$post(args, options))
}

export async function getApiBillboardCampaignsId(
  args: InferRequestType<(typeof client.api.billboard_campaigns)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.billboard_campaigns[':id'].$get(args, options))
}

export async function putApiBillboardCampaignsId(
  args: InferRequestType<(typeof client.api.billboard_campaigns)[':id']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.billboard_campaigns[':id'].$put(args, options))
}

export async function getApiBillboards(options?: ClientRequestOptions) {
  return await parseResponse(client.api.billboards.$get(undefined, options))
}

export async function postApiBillboards(
  args: InferRequestType<typeof client.api.billboards.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.billboards.$post(args, options))
}

export async function getApiBillboardsId(
  args: InferRequestType<(typeof client.api.billboards)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.billboards[':id'].$get(args, options))
}

export async function putApiBillboardsId(
  args: InferRequestType<(typeof client.api.billboards)[':id']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.billboards[':id'].$put(args, options))
}

export async function putApiBillboardsIdUnpublish(
  args: InferRequestType<(typeof client.api.billboards)[':id']['unpublish']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.billboards[':id'].unpublish.$put(args, options))
}

export async function postApiBillboardsPreview(
  args: InferRequestType<typeof client.api.billboards.preview.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.billboards.preview.$post(args, options))
}

export async function getApiComments(
  args: InferRequestType<typeof client.api.comments.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.comments.$get(args, options))
}

export async function getApiCommentsId(
  args: InferRequestType<(typeof client.api.comments)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.comments[':id'].$get(args, options))
}

export async function postApiCommentsPreview(
  args: InferRequestType<typeof client.api.comments.preview.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.comments.preview.$post(args, options))
}

export async function getApiConcepts(
  args: InferRequestType<typeof client.api.concepts.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.concepts.$get(args, options))
}

export async function getApiConceptsId(
  args: InferRequestType<(typeof client.api.concepts)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.concepts[':id'].$get(args, options))
}

export async function patchApiConceptsId(
  args: InferRequestType<(typeof client.api.concepts)[':id']['$patch']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.concepts[':id'].$patch(args, options))
}

export async function getApiConceptsIdArticles(
  args: InferRequestType<(typeof client.api.concepts)[':id']['articles']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.concepts[':id'].articles.$get(args, options))
}

export async function getApiAdminConcepts(
  args: InferRequestType<typeof client.api.admin.concepts.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.admin.concepts.$get(args, options))
}

export async function postApiAdminConcepts(
  args: InferRequestType<typeof client.api.admin.concepts.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.admin.concepts.$post(args, options))
}

export async function getApiAdminConceptsId(
  args: InferRequestType<(typeof client.api.admin.concepts)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.admin.concepts[':id'].$get(args, options))
}

export async function deleteApiAdminConceptsId(
  args: InferRequestType<(typeof client.api.admin.concepts)[':id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.admin.concepts[':id'].$delete(args, options))
}

export async function patchApiAdminConceptsId(
  args: InferRequestType<(typeof client.api.admin.concepts)[':id']['$patch']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.admin.concepts[':id'].$patch(args, options))
}

export async function postApiAdminConceptsIdTriggerLookback(
  args: InferRequestType<(typeof client.api.admin.concepts)[':id']['trigger_lookback']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.admin.concepts[':id'].trigger_lookback.$post(args, options))
}

export async function getApiConceptsSearch(
  args: InferRequestType<typeof client.api.concepts.search.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.concepts.search.$get(args, options))
}

export async function getApiEvents(
  args: InferRequestType<typeof client.api.events.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.events.$get(args, options))
}

export async function postApiEvents(
  args: InferRequestType<typeof client.api.events.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.events.$post(args, options))
}

export async function getApiEventsId(
  args: InferRequestType<(typeof client.api.events)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.events[':id'].$get(args, options))
}

export async function deleteApiEventsId(
  args: InferRequestType<(typeof client.api.events)[':id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.events[':id'].$delete(args, options))
}

export async function patchApiEventsId(
  args: InferRequestType<(typeof client.api.events)[':id']['$patch']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.events[':id'].$patch(args, options))
}

export async function getApiEventsEventIdMemberships(
  args: InferRequestType<(typeof client.api.events)[':event_id']['memberships']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.events[':event_id'].memberships.$get(args, options))
}

export async function postApiEventsEventIdMemberships(
  args: InferRequestType<(typeof client.api.events)[':event_id']['memberships']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.events[':event_id'].memberships.$post(args, options))
}

export async function deleteApiEventsEventIdMembershipsId(
  args: InferRequestType<(typeof client.api.events)[':event_id']['memberships'][':id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.events[':event_id'].memberships[':id'].$delete(args, options),
  )
}

export async function patchApiEventsEventIdMembershipsId(
  args: InferRequestType<(typeof client.api.events)[':event_id']['memberships'][':id']['$patch']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.events[':event_id'].memberships[':id'].$patch(args, options),
  )
}

export async function patchApiFeedbackMessagesId(
  args: InferRequestType<(typeof client.api.feedback_messages)[':id']['$patch']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.feedback_messages[':id'].$patch(args, options))
}

export async function getApiFollowsTags(options?: ClientRequestOptions) {
  return await parseResponse(client.api.follows.tags.$get(undefined, options))
}

export async function getApiFollowersUsers(
  args: InferRequestType<typeof client.api.followers.users.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.followers.users.$get(args, options))
}

export async function postApiFollows(
  args: InferRequestType<typeof client.api.follows.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.follows.$post(args, options))
}

export async function getApiHealthChecksApp(
  args: InferRequestType<typeof client.api.health_checks.app.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.health_checks.app.$get(args, options))
}

export async function getApiHealthChecksDatabase(
  args: InferRequestType<typeof client.api.health_checks.database.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.health_checks.database.$get(args, options))
}

export async function getApiHealthChecksCache(
  args: InferRequestType<typeof client.api.health_checks.cache.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.health_checks.cache.$get(args, options))
}

export async function postApiImages(
  args: InferRequestType<typeof client.api.images.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.images.$post(args, options))
}

export async function postApiImagesGenerate(
  args: InferRequestType<typeof client.api.images.generate.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.images.generate.$post(args, options))
}

export async function getApiInstance(options?: ClientRequestOptions) {
  return await parseResponse(client.api.instance.$get(undefined, options))
}

export async function getApiV1OpenapiJson(options?: ClientRequestOptions) {
  return await parseResponse(client.api.v1['openapi.json'].$get(undefined, options))
}

export async function getApiOrganizationsOrganizationIdArticleAnalytics(
  args: InferRequestType<
    (typeof client.api.organizations)[':organization_id']['article_analytics']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.organizations[':organization_id'].article_analytics.$get(args, options),
  )
}

export async function getApiOrganizationsOrganizationIdArticleReactions(
  args: InferRequestType<
    (typeof client.api.organizations)[':organization_id']['article_reactions']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.organizations[':organization_id'].article_reactions.$get(args, options),
  )
}

export async function getApiOrganizationsUsername(
  args: InferRequestType<(typeof client.api.organizations)[':username']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.organizations[':username'].$get(args, options))
}

export async function getApiOrganizationsOrganizationIdOrUsernameUsers(
  args: InferRequestType<
    (typeof client.api.organizations)[':organization_id_or_username']['users']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.organizations[':organization_id_or_username'].users.$get(args, options),
  )
}

export async function getApiOrganizationsOrganizationIdOrUsernameListings(
  args: InferRequestType<
    (typeof client.api.organizations)[':organization_id_or_username']['listings']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.organizations[':organization_id_or_username'].listings.$get(args, options),
  )
}

export async function getApiOrganizationsOrganizationIdOrUsernameArticles(
  args: InferRequestType<
    (typeof client.api.organizations)[':organization_id_or_username']['articles']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.organizations[':organization_id_or_username'].articles.$get(args, options),
  )
}

export async function getApiOrganizations(
  args: InferRequestType<typeof client.api.organizations.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.organizations.$get(args, options))
}

export async function postApiOrganizations(
  args: InferRequestType<typeof client.api.organizations.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.organizations.$post(args, options))
}

export async function getApiOrganizationsId(
  args: InferRequestType<(typeof client.api.organizations)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.organizations[':id'].$get(args, options))
}

export async function putApiOrganizationsId(
  args: InferRequestType<(typeof client.api.organizations)[':id']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.organizations[':id'].$put(args, options))
}

export async function deleteApiOrganizationsId(
  args: InferRequestType<(typeof client.api.organizations)[':id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.organizations[':id'].$delete(args, options))
}

export async function getApiPages(
  args: InferRequestType<typeof client.api.pages.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.pages.$get(args, options))
}

export async function postApiPages(
  args: InferRequestType<typeof client.api.pages.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.pages.$post(args, options))
}

export async function getApiPagesId(
  args: InferRequestType<(typeof client.api.pages)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.pages[':id'].$get(args, options))
}

export async function putApiPagesId(
  args: InferRequestType<(typeof client.api.pages)[':id']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.pages[':id'].$put(args, options))
}

export async function deleteApiPagesId(
  args: InferRequestType<(typeof client.api.pages)[':id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.pages[':id'].$delete(args, options))
}

export async function postApiPagesPreview(
  args: InferRequestType<typeof client.api.pages.preview.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.pages.preview.$post(args, options))
}

export async function getApiPodcastEpisodes(
  args: InferRequestType<typeof client.api.podcast_episodes.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.podcast_episodes.$get(args, options))
}

export async function getApiProfileImagesUsername(
  args: InferRequestType<(typeof client.api.profile_images)[':username']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.profile_images[':username'].$get(args, options))
}

export async function postApiReactionsToggle(
  args: InferRequestType<typeof client.api.reactions.toggle.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.reactions.toggle.$post(args, options))
}

export async function postApiReactions(
  args: InferRequestType<typeof client.api.reactions.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.reactions.$post(args, options))
}

export async function getApiReadinglist(
  args: InferRequestType<typeof client.api.readinglist.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.readinglist.$get(args, options))
}

export async function getApiRecommendedArticlesLists(
  args: InferRequestType<typeof client.api.recommended_articles_lists.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.recommended_articles_lists.$get(args, options))
}

export async function postApiRecommendedArticlesLists(
  args: InferRequestType<typeof client.api.recommended_articles_lists.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.recommended_articles_lists.$post(args, options))
}

export async function getApiRecommendedArticlesListsId(
  args: InferRequestType<(typeof client.api.recommended_articles_lists)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.recommended_articles_lists[':id'].$get(args, options))
}

export async function patchApiRecommendedArticlesListsId(
  args: InferRequestType<(typeof client.api.recommended_articles_lists)[':id']['$patch']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.recommended_articles_lists[':id'].$patch(args, options))
}

export async function getApiRelatedArticles(
  args: InferRequestType<typeof client.api.related_articles.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.related_articles.$get(args, options))
}

export async function getApiAdminRequestRedirects(
  args: InferRequestType<typeof client.api.admin.request_redirects.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.admin.request_redirects.$get(args, options))
}

export async function postApiAdminRequestRedirects(
  args: InferRequestType<typeof client.api.admin.request_redirects.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.admin.request_redirects.$post(args, options))
}

export async function getApiAdminRequestRedirectsId(
  args: InferRequestType<(typeof client.api.admin.request_redirects)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.admin.request_redirects[':id'].$get(args, options))
}

export async function deleteApiAdminRequestRedirectsId(
  args: InferRequestType<(typeof client.api.admin.request_redirects)[':id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.admin.request_redirects[':id'].$delete(args, options))
}

export async function patchApiAdminRequestRedirectsId(
  args: InferRequestType<(typeof client.api.admin.request_redirects)[':id']['$patch']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.admin.request_redirects[':id'].$patch(args, options))
}

export async function getApiSubforems(options?: ClientRequestOptions) {
  return await parseResponse(client.api.subforems.$get(undefined, options))
}

export async function getApiSurveys(
  args: InferRequestType<typeof client.api.surveys.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.surveys.$get(args, options))
}

export async function postApiSurveys(
  args: InferRequestType<typeof client.api.surveys.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.surveys.$post(args, options))
}

export async function getApiSurveysIdOrSlug(
  args: InferRequestType<(typeof client.api.surveys)[':id_or_slug']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.surveys[':id_or_slug'].$get(args, options))
}

export async function deleteApiSurveysIdOrSlug(
  args: InferRequestType<(typeof client.api.surveys)[':id_or_slug']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.surveys[':id_or_slug'].$delete(args, options))
}

export async function patchApiSurveysIdOrSlug(
  args: InferRequestType<(typeof client.api.surveys)[':id_or_slug']['$patch']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.surveys[':id_or_slug'].$patch(args, options))
}

export async function getApiSurveysIdOrSlugPollVotes(
  args: InferRequestType<(typeof client.api.surveys)[':id_or_slug']['poll_votes']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.surveys[':id_or_slug'].poll_votes.$get(args, options))
}

export async function getApiSurveysIdOrSlugPollTextResponses(
  args: InferRequestType<(typeof client.api.surveys)[':id_or_slug']['poll_text_responses']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.surveys[':id_or_slug'].poll_text_responses.$get(args, options),
  )
}

export async function getApiTags(
  args: InferRequestType<typeof client.api.tags.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.tags.$get(args, options))
}

export async function postApiTags(
  args: InferRequestType<typeof client.api.tags.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.tags.$post(args, options))
}

export async function getApiTagsSupported(options?: ClientRequestOptions) {
  return await parseResponse(client.api.tags.supported.$get(undefined, options))
}

export async function putApiTagsId(
  args: InferRequestType<(typeof client.api.tags)[':id']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.tags[':id'].$put(args, options))
}

export async function postApiTagsIdModerators(
  args: InferRequestType<(typeof client.api.tags)[':id']['moderators']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.tags[':id'].moderators.$post(args, options))
}

export async function deleteApiTagsIdModerators(
  args: InferRequestType<(typeof client.api.tags)[':id']['moderators']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.tags[':id'].moderators.$delete(args, options))
}

export async function getApiTrends(
  args: InferRequestType<typeof client.api.trends.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.trends.$get(args, options))
}

export async function getApiTrendsIdOrSlug(
  args: InferRequestType<(typeof client.api.trends)[':id_or_slug']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.trends[':id_or_slug'].$get(args, options))
}

export async function getApiTrendsTrendIdOrSlugArticles(
  args: InferRequestType<(typeof client.api.trends)[':trend_id_or_slug']['articles']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.trends[':trend_id_or_slug'].articles.$get(args, options))
}

export async function putApiUsersIdSuspend(
  args: InferRequestType<(typeof client.api.users)[':id']['suspend']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.users[':id'].suspend.$put(args, options))
}

export async function putApiUsersIdLimited(
  args: InferRequestType<(typeof client.api.users)[':id']['limited']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.users[':id'].limited.$put(args, options))
}

export async function deleteApiUsersIdLimited(
  args: InferRequestType<(typeof client.api.users)[':id']['limited']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.users[':id'].limited.$delete(args, options))
}

export async function putApiUsersIdSpam(
  args: InferRequestType<(typeof client.api.users)[':id']['spam']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.users[':id'].spam.$put(args, options))
}

export async function deleteApiUsersIdSpam(
  args: InferRequestType<(typeof client.api.users)[':id']['spam']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.users[':id'].spam.$delete(args, options))
}

export async function putApiUsersIdTrusted(
  args: InferRequestType<(typeof client.api.users)[':id']['trusted']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.users[':id'].trusted.$put(args, options))
}

export async function deleteApiUsersIdTrusted(
  args: InferRequestType<(typeof client.api.users)[':id']['trusted']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.users[':id'].trusted.$delete(args, options))
}

export async function putApiUsersIdBaseSubscriber(
  args: InferRequestType<(typeof client.api.users)[':id']['base_subscriber']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.users[':id'].base_subscriber.$put(args, options))
}

export async function deleteApiUsersIdBaseSubscriber(
  args: InferRequestType<(typeof client.api.users)[':id']['base_subscriber']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.users[':id'].base_subscriber.$delete(args, options))
}

export async function getApiUsersMe(options?: ClientRequestOptions) {
  return await parseResponse(client.api.users.me.$get(undefined, options))
}

export async function getApiUsersId(
  args: InferRequestType<(typeof client.api.users)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.users[':id'].$get(args, options))
}

export async function getApiUsersSearch(
  args: InferRequestType<typeof client.api.users.search.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.users.search.$get(args, options))
}

export async function putApiUsersIdUnpublish(
  args: InferRequestType<(typeof client.api.users)[':id']['unpublish']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.users[':id'].unpublish.$put(args, options))
}

export async function getApiAdminUsers(
  args: InferRequestType<typeof client.api.admin.users.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.admin.users.$get(args, options))
}

export async function postApiAdminUsers(
  args: InferRequestType<typeof client.api.admin.users.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.admin.users.$post(args, options))
}

export async function getApiAdminUsersId(
  args: InferRequestType<(typeof client.api.admin.users)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.admin.users[':id'].$get(args, options))
}

export async function patchApiAdminUsersId(
  args: InferRequestType<(typeof client.api.admin.users)[':id']['$patch']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.admin.users[':id'].$patch(args, options))
}

export async function putApiAdminUsersIdEmail(
  args: InferRequestType<(typeof client.api.admin.users)[':id']['email']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.admin.users[':id'].email.$put(args, options))
}

export async function putApiAdminUsersIdStatus(
  args: InferRequestType<(typeof client.api.admin.users)[':id']['status']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.admin.users[':id'].status.$put(args, options))
}

export async function putApiAdminUsersIdNotificationSettings(
  args: InferRequestType<(typeof client.api.admin.users)[':id']['notification_settings']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.admin.users[':id'].notification_settings.$put(args, options),
  )
}

export async function postApiAdminUsersIdMerge(
  args: InferRequestType<(typeof client.api.admin.users)[':id']['merge']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.admin.users[':id'].merge.$post(args, options))
}

export async function getApiAdminUsersUserIdNotes(
  args: InferRequestType<(typeof client.api.admin.users)[':user_id']['notes']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.admin.users[':user_id'].notes.$get(args, options))
}

export async function postApiAdminUsersUserIdNotes(
  args: InferRequestType<(typeof client.api.admin.users)[':user_id']['notes']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.admin.users[':user_id'].notes.$post(args, options))
}

export async function getApiAdminUsersUserIdIdentities(
  args: InferRequestType<(typeof client.api.admin.users)[':user_id']['identities']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.admin.users[':user_id'].identities.$get(args, options))
}

export async function postApiAdminUsersUserIdIdentities(
  args: InferRequestType<(typeof client.api.admin.users)[':user_id']['identities']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.admin.users[':user_id'].identities.$post(args, options))
}

export async function deleteApiAdminUsersUserIdIdentitiesId(
  args: InferRequestType<
    (typeof client.api.admin.users)[':user_id']['identities'][':id']['$delete']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.api.admin.users[':user_id'].identities[':id'].$delete(args, options),
  )
}

export async function postApiAdminUsersIdentitiesBulk(
  args: InferRequestType<typeof client.api.admin.users.identities.bulk.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.admin.users.identities.bulk.$post(args, options))
}

export async function getApiVideos(
  args: InferRequestType<typeof client.api.videos.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.api.videos.$get(args, options))
}
