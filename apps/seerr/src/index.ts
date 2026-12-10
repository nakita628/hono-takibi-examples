import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getStatusRoute,
  getStatusAppdataRoute,
  getSettingsMainRoute,
  postSettingsMainRoute,
  getSettingsNetworkRoute,
  postSettingsNetworkRoute,
  postSettingsMainRegenerateRoute,
  getSettingsJellyfinRoute,
  postSettingsJellyfinRoute,
  getSettingsJellyfinLibraryRoute,
  putSettingsJellyfinLibraryLibraryIdRoute,
  postSettingsJellyfinLibrarySyncRoute,
  getSettingsJellyfinUsersRoute,
  getSettingsJellyfinSyncRoute,
  postSettingsJellyfinSyncRoute,
  getSettingsPlexRoute,
  postSettingsPlexRoute,
  getSettingsPlexLibraryRoute,
  putSettingsPlexLibraryLibraryIdRoute,
  postSettingsPlexLibrarySyncRoute,
  getSettingsPlexSyncRoute,
  postSettingsPlexSyncRoute,
  getSettingsPlexDevicesServersRoute,
  getSettingsPlexUsersRoute,
  getSettingsMetadatasRoute,
  putSettingsMetadatasRoute,
  postSettingsMetadatasTestRoute,
  getSettingsTautulliRoute,
  postSettingsTautulliRoute,
  getSettingsRadarrRoute,
  postSettingsRadarrRoute,
  postSettingsRadarrTestRoute,
  putSettingsRadarrRadarrIdRoute,
  deleteSettingsRadarrRadarrIdRoute,
  getSettingsRadarrRadarrIdProfilesRoute,
  getSettingsSonarrRoute,
  postSettingsSonarrRoute,
  postSettingsSonarrTestRoute,
  putSettingsSonarrSonarrIdRoute,
  deleteSettingsSonarrSonarrIdRoute,
  getSettingsPublicRoute,
  postSettingsInitializeRoute,
  getSettingsJobsRoute,
  postSettingsJobsJobIdRunRoute,
  postSettingsJobsJobIdCancelRoute,
  postSettingsJobsJobIdScheduleRoute,
  getSettingsCacheRoute,
  postSettingsCacheCacheIdFlushRoute,
  postSettingsCacheDnsDnsEntryFlushRoute,
  getSettingsLogsRoute,
  getSettingsNotificationsEmailRoute,
  postSettingsNotificationsEmailRoute,
  postSettingsNotificationsEmailTestRoute,
  getSettingsNotificationsDiscordRoute,
  postSettingsNotificationsDiscordRoute,
  postSettingsNotificationsDiscordTestRoute,
  getSettingsNotificationsPushbulletRoute,
  postSettingsNotificationsPushbulletRoute,
  postSettingsNotificationsPushbulletTestRoute,
  getSettingsNotificationsPushoverRoute,
  postSettingsNotificationsPushoverRoute,
  postSettingsNotificationsPushoverTestRoute,
  getSettingsNotificationsPushoverSoundsRoute,
  getSettingsNotificationsGotifyRoute,
  postSettingsNotificationsGotifyRoute,
  postSettingsNotificationsGotifyTestRoute,
  getSettingsNotificationsNtfyRoute,
  postSettingsNotificationsNtfyRoute,
  postSettingsNotificationsNtfyTestRoute,
  getSettingsNotificationsSlackRoute,
  postSettingsNotificationsSlackRoute,
  postSettingsNotificationsSlackTestRoute,
  getSettingsNotificationsTelegramRoute,
  postSettingsNotificationsTelegramRoute,
  postSettingsNotificationsTelegramTestRoute,
  getSettingsNotificationsWebpushRoute,
  postSettingsNotificationsWebpushRoute,
  postSettingsNotificationsWebpushTestRoute,
  getSettingsNotificationsWebhookRoute,
  postSettingsNotificationsWebhookRoute,
  postSettingsNotificationsWebhookTestRoute,
  getSettingsDiscoverRoute,
  postSettingsDiscoverRoute,
  putSettingsDiscoverSliderIdRoute,
  deleteSettingsDiscoverSliderIdRoute,
  postSettingsDiscoverAddRoute,
  getSettingsDiscoverResetRoute,
  getSettingsAboutRoute,
  getAuthMeRoute,
  postAuthPlexRoute,
  postAuthJellyfinRoute,
  postAuthJellyfinQuickconnectInitiateRoute,
  getAuthJellyfinQuickconnectCheckRoute,
  postAuthJellyfinQuickconnectAuthenticateRoute,
  postAuthLocalRoute,
  postAuthLogoutRoute,
  postAuthResetPasswordRoute,
  postAuthResetPasswordGuidRoute,
  getUserRoute,
  postUserRoute,
  putUserRoute,
  postUserImportFromPlexRoute,
  postUserImportFromJellyfinRoute,
  postUserRegisterPushSubscriptionRoute,
  getUserUserIdPushSubscriptionsRoute,
  getUserUserIdPushSubscriptionEndpointRoute,
  deleteUserUserIdPushSubscriptionEndpointRoute,
  getUserUserIdRoute,
  putUserUserIdRoute,
  deleteUserUserIdRoute,
  getUserJellyfinJellyfinUserIdRoute,
  getUserUserIdRequestsRoute,
  getUserUserIdQuotaRoute,
  getBlocklistRoute,
  postBlocklistRoute,
  getBlocklistTmdbIdRoute,
  deleteBlocklistTmdbIdRoute,
  getBlacklistRoute,
  postBlacklistRoute,
  getBlacklistTmdbIdRoute,
  deleteBlacklistTmdbIdRoute,
  postBlocklistCollectionCollectionIdRoute,
  deleteBlocklistCollectionCollectionIdRoute,
  postWatchlistRoute,
  deleteWatchlistTmdbIdRoute,
  getUserUserIdWatchlistRoute,
  getUserUserIdSettingsMainRoute,
  postUserUserIdSettingsMainRoute,
  getUserUserIdSettingsPasswordRoute,
  postUserUserIdSettingsPasswordRoute,
  postUserUserIdSettingsLinkedAccountsPlexRoute,
  deleteUserUserIdSettingsLinkedAccountsPlexRoute,
  postUserUserIdSettingsLinkedAccountsJellyfinRoute,
  deleteUserUserIdSettingsLinkedAccountsJellyfinRoute,
  postUserUserIdSettingsLinkedAccountsJellyfinQuickconnectRoute,
  getUserUserIdSettingsNotificationsRoute,
  postUserUserIdSettingsNotificationsRoute,
  getUserUserIdSettingsPermissionsRoute,
  postUserUserIdSettingsPermissionsRoute,
  getUserUserIdWatchDataRoute,
  getSearchRoute,
  getSearchKeywordRoute,
  getSearchCompanyRoute,
  getDiscoverMoviesRoute,
  getDiscoverMoviesGenreGenreIdRoute,
  getDiscoverMoviesLanguageLanguageRoute,
  getDiscoverMoviesStudioStudioIdRoute,
  getDiscoverMoviesUpcomingRoute,
  getDiscoverTvRoute,
  getDiscoverTvLanguageLanguageRoute,
  getDiscoverTvGenreGenreIdRoute,
  getDiscoverTvNetworkNetworkIdRoute,
  getDiscoverTvUpcomingRoute,
  getDiscoverTrendingRoute,
  getDiscoverKeywordKeywordIdMoviesRoute,
  getDiscoverGenresliderMovieRoute,
  getDiscoverGenresliderTvRoute,
  getDiscoverWatchlistRoute,
  getRequestRoute,
  postRequestRoute,
  getRequestCountRoute,
  getRequestRequestIdRoute,
  putRequestRequestIdRoute,
  deleteRequestRequestIdRoute,
  postRequestRequestIdRetryRoute,
  postRequestRequestIdStatusRoute,
  getMovieMovieIdRoute,
  getMovieMovieIdRecommendationsRoute,
  getMovieMovieIdSimilarRoute,
  getMovieMovieIdRatingsRoute,
  getMovieMovieIdRatingscombinedRoute,
  getTvTvIdRoute,
  getTvTvIdSeasonSeasonNumberRoute,
  getTvTvIdRecommendationsRoute,
  getTvTvIdSimilarRoute,
  getTvTvIdRatingsRoute,
  getPersonPersonIdRoute,
  getPersonPersonIdCombinedCreditsRoute,
  getMediaRoute,
  deleteMediaMediaIdRoute,
  deleteMediaMediaIdFileRoute,
  postMediaMediaIdStatusRoute,
  getMediaMediaIdWatchDataRoute,
  getCollectionCollectionIdRoute,
  getServiceRadarrRoute,
  getServiceRadarrRadarrIdRoute,
  getServiceSonarrRoute,
  getServiceSonarrSonarrIdRoute,
  getServiceSonarrLookupTmdbIdRoute,
  getRegionsRoute,
  getLanguagesRoute,
  getStudioStudioIdRoute,
  getNetworkNetworkIdRoute,
  getGenresMovieRoute,
  getGenresTvRoute,
  getBackdropsRoute,
  getIssueRoute,
  postIssueRoute,
  getIssueCountRoute,
  getIssueIssueIdRoute,
  deleteIssueIssueIdRoute,
  postIssueIssueIdCommentRoute,
  getIssueCommentCommentIdRoute,
  putIssueCommentCommentIdRoute,
  deleteIssueCommentCommentIdRoute,
  postIssueIssueIdStatusRoute,
  getKeywordKeywordIdRoute,
  getWatchprovidersRegionsRoute,
  getWatchprovidersMoviesRoute,
  getWatchprovidersTvRoute,
  getCertificationsMovieRoute,
  getCertificationsTvRoute,
  getOverrideRuleRoute,
  postOverrideRuleRoute,
  putOverrideRuleRuleIdRoute,
  deleteOverrideRuleRuleIdRoute,
  postOverrideRuleAdvancedRequestRoute,
} from './routes'
import {
  getStatusRouteHandler,
  getStatusAppdataRouteHandler,
  getSettingsMainRouteHandler,
  postSettingsMainRouteHandler,
  getSettingsNetworkRouteHandler,
  postSettingsNetworkRouteHandler,
  postSettingsMainRegenerateRouteHandler,
  getSettingsJellyfinRouteHandler,
  postSettingsJellyfinRouteHandler,
  getSettingsJellyfinLibraryRouteHandler,
  putSettingsJellyfinLibraryLibraryIdRouteHandler,
  postSettingsJellyfinLibrarySyncRouteHandler,
  getSettingsJellyfinUsersRouteHandler,
  getSettingsJellyfinSyncRouteHandler,
  postSettingsJellyfinSyncRouteHandler,
  getSettingsPlexRouteHandler,
  postSettingsPlexRouteHandler,
  getSettingsPlexLibraryRouteHandler,
  putSettingsPlexLibraryLibraryIdRouteHandler,
  postSettingsPlexLibrarySyncRouteHandler,
  getSettingsPlexSyncRouteHandler,
  postSettingsPlexSyncRouteHandler,
  getSettingsPlexDevicesServersRouteHandler,
  getSettingsPlexUsersRouteHandler,
  getSettingsMetadatasRouteHandler,
  putSettingsMetadatasRouteHandler,
  postSettingsMetadatasTestRouteHandler,
  getSettingsTautulliRouteHandler,
  postSettingsTautulliRouteHandler,
  getSettingsRadarrRouteHandler,
  postSettingsRadarrRouteHandler,
  postSettingsRadarrTestRouteHandler,
  putSettingsRadarrRadarrIdRouteHandler,
  deleteSettingsRadarrRadarrIdRouteHandler,
  getSettingsRadarrRadarrIdProfilesRouteHandler,
  getSettingsSonarrRouteHandler,
  postSettingsSonarrRouteHandler,
  postSettingsSonarrTestRouteHandler,
  putSettingsSonarrSonarrIdRouteHandler,
  deleteSettingsSonarrSonarrIdRouteHandler,
  getSettingsPublicRouteHandler,
  postSettingsInitializeRouteHandler,
  getSettingsJobsRouteHandler,
  postSettingsJobsJobIdRunRouteHandler,
  postSettingsJobsJobIdCancelRouteHandler,
  postSettingsJobsJobIdScheduleRouteHandler,
  getSettingsCacheRouteHandler,
  postSettingsCacheCacheIdFlushRouteHandler,
  postSettingsCacheDnsDnsEntryFlushRouteHandler,
  getSettingsLogsRouteHandler,
  getSettingsNotificationsEmailRouteHandler,
  postSettingsNotificationsEmailRouteHandler,
  postSettingsNotificationsEmailTestRouteHandler,
  getSettingsNotificationsDiscordRouteHandler,
  postSettingsNotificationsDiscordRouteHandler,
  postSettingsNotificationsDiscordTestRouteHandler,
  getSettingsNotificationsPushbulletRouteHandler,
  postSettingsNotificationsPushbulletRouteHandler,
  postSettingsNotificationsPushbulletTestRouteHandler,
  getSettingsNotificationsPushoverRouteHandler,
  postSettingsNotificationsPushoverRouteHandler,
  postSettingsNotificationsPushoverTestRouteHandler,
  getSettingsNotificationsPushoverSoundsRouteHandler,
  getSettingsNotificationsGotifyRouteHandler,
  postSettingsNotificationsGotifyRouteHandler,
  postSettingsNotificationsGotifyTestRouteHandler,
  getSettingsNotificationsNtfyRouteHandler,
  postSettingsNotificationsNtfyRouteHandler,
  postSettingsNotificationsNtfyTestRouteHandler,
  getSettingsNotificationsSlackRouteHandler,
  postSettingsNotificationsSlackRouteHandler,
  postSettingsNotificationsSlackTestRouteHandler,
  getSettingsNotificationsTelegramRouteHandler,
  postSettingsNotificationsTelegramRouteHandler,
  postSettingsNotificationsTelegramTestRouteHandler,
  getSettingsNotificationsWebpushRouteHandler,
  postSettingsNotificationsWebpushRouteHandler,
  postSettingsNotificationsWebpushTestRouteHandler,
  getSettingsNotificationsWebhookRouteHandler,
  postSettingsNotificationsWebhookRouteHandler,
  postSettingsNotificationsWebhookTestRouteHandler,
  getSettingsDiscoverRouteHandler,
  postSettingsDiscoverRouteHandler,
  putSettingsDiscoverSliderIdRouteHandler,
  deleteSettingsDiscoverSliderIdRouteHandler,
  postSettingsDiscoverAddRouteHandler,
  getSettingsDiscoverResetRouteHandler,
  getSettingsAboutRouteHandler,
  getAuthMeRouteHandler,
  postAuthPlexRouteHandler,
  postAuthJellyfinRouteHandler,
  postAuthJellyfinQuickconnectInitiateRouteHandler,
  getAuthJellyfinQuickconnectCheckRouteHandler,
  postAuthJellyfinQuickconnectAuthenticateRouteHandler,
  postAuthLocalRouteHandler,
  postAuthLogoutRouteHandler,
  postAuthResetPasswordRouteHandler,
  postAuthResetPasswordGuidRouteHandler,
  getUserRouteHandler,
  postUserRouteHandler,
  putUserRouteHandler,
  postUserImportFromPlexRouteHandler,
  postUserImportFromJellyfinRouteHandler,
  postUserRegisterPushSubscriptionRouteHandler,
  getUserUserIdPushSubscriptionsRouteHandler,
  getUserUserIdPushSubscriptionEndpointRouteHandler,
  deleteUserUserIdPushSubscriptionEndpointRouteHandler,
  getUserUserIdRouteHandler,
  putUserUserIdRouteHandler,
  deleteUserUserIdRouteHandler,
  getUserJellyfinJellyfinUserIdRouteHandler,
  getUserUserIdRequestsRouteHandler,
  getUserUserIdQuotaRouteHandler,
  getBlocklistRouteHandler,
  postBlocklistRouteHandler,
  getBlocklistTmdbIdRouteHandler,
  deleteBlocklistTmdbIdRouteHandler,
  getBlacklistRouteHandler,
  postBlacklistRouteHandler,
  getBlacklistTmdbIdRouteHandler,
  deleteBlacklistTmdbIdRouteHandler,
  postBlocklistCollectionCollectionIdRouteHandler,
  deleteBlocklistCollectionCollectionIdRouteHandler,
  postWatchlistRouteHandler,
  deleteWatchlistTmdbIdRouteHandler,
  getUserUserIdWatchlistRouteHandler,
  getUserUserIdSettingsMainRouteHandler,
  postUserUserIdSettingsMainRouteHandler,
  getUserUserIdSettingsPasswordRouteHandler,
  postUserUserIdSettingsPasswordRouteHandler,
  postUserUserIdSettingsLinkedAccountsPlexRouteHandler,
  deleteUserUserIdSettingsLinkedAccountsPlexRouteHandler,
  postUserUserIdSettingsLinkedAccountsJellyfinRouteHandler,
  deleteUserUserIdSettingsLinkedAccountsJellyfinRouteHandler,
  postUserUserIdSettingsLinkedAccountsJellyfinQuickconnectRouteHandler,
  getUserUserIdSettingsNotificationsRouteHandler,
  postUserUserIdSettingsNotificationsRouteHandler,
  getUserUserIdSettingsPermissionsRouteHandler,
  postUserUserIdSettingsPermissionsRouteHandler,
  getUserUserIdWatchDataRouteHandler,
  getSearchRouteHandler,
  getSearchKeywordRouteHandler,
  getSearchCompanyRouteHandler,
  getDiscoverMoviesRouteHandler,
  getDiscoverMoviesGenreGenreIdRouteHandler,
  getDiscoverMoviesLanguageLanguageRouteHandler,
  getDiscoverMoviesStudioStudioIdRouteHandler,
  getDiscoverMoviesUpcomingRouteHandler,
  getDiscoverTvRouteHandler,
  getDiscoverTvLanguageLanguageRouteHandler,
  getDiscoverTvGenreGenreIdRouteHandler,
  getDiscoverTvNetworkNetworkIdRouteHandler,
  getDiscoverTvUpcomingRouteHandler,
  getDiscoverTrendingRouteHandler,
  getDiscoverKeywordKeywordIdMoviesRouteHandler,
  getDiscoverGenresliderMovieRouteHandler,
  getDiscoverGenresliderTvRouteHandler,
  getDiscoverWatchlistRouteHandler,
  getRequestRouteHandler,
  postRequestRouteHandler,
  getRequestCountRouteHandler,
  getRequestRequestIdRouteHandler,
  putRequestRequestIdRouteHandler,
  deleteRequestRequestIdRouteHandler,
  postRequestRequestIdRetryRouteHandler,
  postRequestRequestIdStatusRouteHandler,
  getMovieMovieIdRouteHandler,
  getMovieMovieIdRecommendationsRouteHandler,
  getMovieMovieIdSimilarRouteHandler,
  getMovieMovieIdRatingsRouteHandler,
  getMovieMovieIdRatingscombinedRouteHandler,
  getTvTvIdRouteHandler,
  getTvTvIdSeasonSeasonNumberRouteHandler,
  getTvTvIdRecommendationsRouteHandler,
  getTvTvIdSimilarRouteHandler,
  getTvTvIdRatingsRouteHandler,
  getPersonPersonIdRouteHandler,
  getPersonPersonIdCombinedCreditsRouteHandler,
  getMediaRouteHandler,
  deleteMediaMediaIdRouteHandler,
  deleteMediaMediaIdFileRouteHandler,
  postMediaMediaIdStatusRouteHandler,
  getMediaMediaIdWatchDataRouteHandler,
  getCollectionCollectionIdRouteHandler,
  getServiceRadarrRouteHandler,
  getServiceRadarrRadarrIdRouteHandler,
  getServiceSonarrRouteHandler,
  getServiceSonarrSonarrIdRouteHandler,
  getServiceSonarrLookupTmdbIdRouteHandler,
  getRegionsRouteHandler,
  getLanguagesRouteHandler,
  getStudioStudioIdRouteHandler,
  getNetworkNetworkIdRouteHandler,
  getGenresMovieRouteHandler,
  getGenresTvRouteHandler,
  getBackdropsRouteHandler,
  getIssueRouteHandler,
  postIssueRouteHandler,
  getIssueCountRouteHandler,
  getIssueIssueIdRouteHandler,
  deleteIssueIssueIdRouteHandler,
  postIssueIssueIdCommentRouteHandler,
  getIssueCommentCommentIdRouteHandler,
  putIssueCommentCommentIdRouteHandler,
  deleteIssueCommentCommentIdRouteHandler,
  postIssueIssueIdStatusRouteHandler,
  getKeywordKeywordIdRouteHandler,
  getWatchprovidersRegionsRouteHandler,
  getWatchprovidersMoviesRouteHandler,
  getWatchprovidersTvRouteHandler,
  getCertificationsMovieRouteHandler,
  getCertificationsTvRouteHandler,
  getOverrideRuleRouteHandler,
  postOverrideRuleRouteHandler,
  putOverrideRuleRuleIdRouteHandler,
  deleteOverrideRuleRuleIdRouteHandler,
  postOverrideRuleAdvancedRequestRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getStatusRoute, getStatusRouteHandler)
  .openapi(getStatusAppdataRoute, getStatusAppdataRouteHandler)
  .openapi(getSettingsMainRoute, getSettingsMainRouteHandler)
  .openapi(postSettingsMainRoute, postSettingsMainRouteHandler)
  .openapi(getSettingsNetworkRoute, getSettingsNetworkRouteHandler)
  .openapi(postSettingsNetworkRoute, postSettingsNetworkRouteHandler)
  .openapi(postSettingsMainRegenerateRoute, postSettingsMainRegenerateRouteHandler)
  .openapi(getSettingsJellyfinRoute, getSettingsJellyfinRouteHandler)
  .openapi(postSettingsJellyfinRoute, postSettingsJellyfinRouteHandler)
  .openapi(getSettingsJellyfinLibraryRoute, getSettingsJellyfinLibraryRouteHandler)
  .openapi(
    putSettingsJellyfinLibraryLibraryIdRoute,
    putSettingsJellyfinLibraryLibraryIdRouteHandler,
  )
  .openapi(postSettingsJellyfinLibrarySyncRoute, postSettingsJellyfinLibrarySyncRouteHandler)
  .openapi(getSettingsJellyfinUsersRoute, getSettingsJellyfinUsersRouteHandler)
  .openapi(getSettingsJellyfinSyncRoute, getSettingsJellyfinSyncRouteHandler)
  .openapi(postSettingsJellyfinSyncRoute, postSettingsJellyfinSyncRouteHandler)
  .openapi(getSettingsPlexRoute, getSettingsPlexRouteHandler)
  .openapi(postSettingsPlexRoute, postSettingsPlexRouteHandler)
  .openapi(getSettingsPlexLibraryRoute, getSettingsPlexLibraryRouteHandler)
  .openapi(putSettingsPlexLibraryLibraryIdRoute, putSettingsPlexLibraryLibraryIdRouteHandler)
  .openapi(postSettingsPlexLibrarySyncRoute, postSettingsPlexLibrarySyncRouteHandler)
  .openapi(getSettingsPlexSyncRoute, getSettingsPlexSyncRouteHandler)
  .openapi(postSettingsPlexSyncRoute, postSettingsPlexSyncRouteHandler)
  .openapi(getSettingsPlexDevicesServersRoute, getSettingsPlexDevicesServersRouteHandler)
  .openapi(getSettingsPlexUsersRoute, getSettingsPlexUsersRouteHandler)
  .openapi(getSettingsMetadatasRoute, getSettingsMetadatasRouteHandler)
  .openapi(putSettingsMetadatasRoute, putSettingsMetadatasRouteHandler)
  .openapi(postSettingsMetadatasTestRoute, postSettingsMetadatasTestRouteHandler)
  .openapi(getSettingsTautulliRoute, getSettingsTautulliRouteHandler)
  .openapi(postSettingsTautulliRoute, postSettingsTautulliRouteHandler)
  .openapi(getSettingsRadarrRoute, getSettingsRadarrRouteHandler)
  .openapi(postSettingsRadarrRoute, postSettingsRadarrRouteHandler)
  .openapi(postSettingsRadarrTestRoute, postSettingsRadarrTestRouteHandler)
  .openapi(putSettingsRadarrRadarrIdRoute, putSettingsRadarrRadarrIdRouteHandler)
  .openapi(deleteSettingsRadarrRadarrIdRoute, deleteSettingsRadarrRadarrIdRouteHandler)
  .openapi(getSettingsRadarrRadarrIdProfilesRoute, getSettingsRadarrRadarrIdProfilesRouteHandler)
  .openapi(getSettingsSonarrRoute, getSettingsSonarrRouteHandler)
  .openapi(postSettingsSonarrRoute, postSettingsSonarrRouteHandler)
  .openapi(postSettingsSonarrTestRoute, postSettingsSonarrTestRouteHandler)
  .openapi(putSettingsSonarrSonarrIdRoute, putSettingsSonarrSonarrIdRouteHandler)
  .openapi(deleteSettingsSonarrSonarrIdRoute, deleteSettingsSonarrSonarrIdRouteHandler)
  .openapi(getSettingsPublicRoute, getSettingsPublicRouteHandler)
  .openapi(postSettingsInitializeRoute, postSettingsInitializeRouteHandler)
  .openapi(getSettingsJobsRoute, getSettingsJobsRouteHandler)
  .openapi(postSettingsJobsJobIdRunRoute, postSettingsJobsJobIdRunRouteHandler)
  .openapi(postSettingsJobsJobIdCancelRoute, postSettingsJobsJobIdCancelRouteHandler)
  .openapi(postSettingsJobsJobIdScheduleRoute, postSettingsJobsJobIdScheduleRouteHandler)
  .openapi(getSettingsCacheRoute, getSettingsCacheRouteHandler)
  .openapi(postSettingsCacheCacheIdFlushRoute, postSettingsCacheCacheIdFlushRouteHandler)
  .openapi(postSettingsCacheDnsDnsEntryFlushRoute, postSettingsCacheDnsDnsEntryFlushRouteHandler)
  .openapi(getSettingsLogsRoute, getSettingsLogsRouteHandler)
  .openapi(getSettingsNotificationsEmailRoute, getSettingsNotificationsEmailRouteHandler)
  .openapi(postSettingsNotificationsEmailRoute, postSettingsNotificationsEmailRouteHandler)
  .openapi(postSettingsNotificationsEmailTestRoute, postSettingsNotificationsEmailTestRouteHandler)
  .openapi(getSettingsNotificationsDiscordRoute, getSettingsNotificationsDiscordRouteHandler)
  .openapi(postSettingsNotificationsDiscordRoute, postSettingsNotificationsDiscordRouteHandler)
  .openapi(
    postSettingsNotificationsDiscordTestRoute,
    postSettingsNotificationsDiscordTestRouteHandler,
  )
  .openapi(getSettingsNotificationsPushbulletRoute, getSettingsNotificationsPushbulletRouteHandler)
  .openapi(
    postSettingsNotificationsPushbulletRoute,
    postSettingsNotificationsPushbulletRouteHandler,
  )
  .openapi(
    postSettingsNotificationsPushbulletTestRoute,
    postSettingsNotificationsPushbulletTestRouteHandler,
  )
  .openapi(getSettingsNotificationsPushoverRoute, getSettingsNotificationsPushoverRouteHandler)
  .openapi(postSettingsNotificationsPushoverRoute, postSettingsNotificationsPushoverRouteHandler)
  .openapi(
    postSettingsNotificationsPushoverTestRoute,
    postSettingsNotificationsPushoverTestRouteHandler,
  )
  .openapi(
    getSettingsNotificationsPushoverSoundsRoute,
    getSettingsNotificationsPushoverSoundsRouteHandler,
  )
  .openapi(getSettingsNotificationsGotifyRoute, getSettingsNotificationsGotifyRouteHandler)
  .openapi(postSettingsNotificationsGotifyRoute, postSettingsNotificationsGotifyRouteHandler)
  .openapi(
    postSettingsNotificationsGotifyTestRoute,
    postSettingsNotificationsGotifyTestRouteHandler,
  )
  .openapi(getSettingsNotificationsNtfyRoute, getSettingsNotificationsNtfyRouteHandler)
  .openapi(postSettingsNotificationsNtfyRoute, postSettingsNotificationsNtfyRouteHandler)
  .openapi(postSettingsNotificationsNtfyTestRoute, postSettingsNotificationsNtfyTestRouteHandler)
  .openapi(getSettingsNotificationsSlackRoute, getSettingsNotificationsSlackRouteHandler)
  .openapi(postSettingsNotificationsSlackRoute, postSettingsNotificationsSlackRouteHandler)
  .openapi(postSettingsNotificationsSlackTestRoute, postSettingsNotificationsSlackTestRouteHandler)
  .openapi(getSettingsNotificationsTelegramRoute, getSettingsNotificationsTelegramRouteHandler)
  .openapi(postSettingsNotificationsTelegramRoute, postSettingsNotificationsTelegramRouteHandler)
  .openapi(
    postSettingsNotificationsTelegramTestRoute,
    postSettingsNotificationsTelegramTestRouteHandler,
  )
  .openapi(getSettingsNotificationsWebpushRoute, getSettingsNotificationsWebpushRouteHandler)
  .openapi(postSettingsNotificationsWebpushRoute, postSettingsNotificationsWebpushRouteHandler)
  .openapi(
    postSettingsNotificationsWebpushTestRoute,
    postSettingsNotificationsWebpushTestRouteHandler,
  )
  .openapi(getSettingsNotificationsWebhookRoute, getSettingsNotificationsWebhookRouteHandler)
  .openapi(postSettingsNotificationsWebhookRoute, postSettingsNotificationsWebhookRouteHandler)
  .openapi(
    postSettingsNotificationsWebhookTestRoute,
    postSettingsNotificationsWebhookTestRouteHandler,
  )
  .openapi(getSettingsDiscoverRoute, getSettingsDiscoverRouteHandler)
  .openapi(postSettingsDiscoverRoute, postSettingsDiscoverRouteHandler)
  .openapi(putSettingsDiscoverSliderIdRoute, putSettingsDiscoverSliderIdRouteHandler)
  .openapi(deleteSettingsDiscoverSliderIdRoute, deleteSettingsDiscoverSliderIdRouteHandler)
  .openapi(postSettingsDiscoverAddRoute, postSettingsDiscoverAddRouteHandler)
  .openapi(getSettingsDiscoverResetRoute, getSettingsDiscoverResetRouteHandler)
  .openapi(getSettingsAboutRoute, getSettingsAboutRouteHandler)
  .openapi(getAuthMeRoute, getAuthMeRouteHandler)
  .openapi(postAuthPlexRoute, postAuthPlexRouteHandler)
  .openapi(postAuthJellyfinRoute, postAuthJellyfinRouteHandler)
  .openapi(
    postAuthJellyfinQuickconnectInitiateRoute,
    postAuthJellyfinQuickconnectInitiateRouteHandler,
  )
  .openapi(getAuthJellyfinQuickconnectCheckRoute, getAuthJellyfinQuickconnectCheckRouteHandler)
  .openapi(
    postAuthJellyfinQuickconnectAuthenticateRoute,
    postAuthJellyfinQuickconnectAuthenticateRouteHandler,
  )
  .openapi(postAuthLocalRoute, postAuthLocalRouteHandler)
  .openapi(postAuthLogoutRoute, postAuthLogoutRouteHandler)
  .openapi(postAuthResetPasswordRoute, postAuthResetPasswordRouteHandler)
  .openapi(postAuthResetPasswordGuidRoute, postAuthResetPasswordGuidRouteHandler)
  .openapi(getUserRoute, getUserRouteHandler)
  .openapi(postUserRoute, postUserRouteHandler)
  .openapi(putUserRoute, putUserRouteHandler)
  .openapi(postUserImportFromPlexRoute, postUserImportFromPlexRouteHandler)
  .openapi(postUserImportFromJellyfinRoute, postUserImportFromJellyfinRouteHandler)
  .openapi(postUserRegisterPushSubscriptionRoute, postUserRegisterPushSubscriptionRouteHandler)
  .openapi(getUserUserIdPushSubscriptionsRoute, getUserUserIdPushSubscriptionsRouteHandler)
  .openapi(
    getUserUserIdPushSubscriptionEndpointRoute,
    getUserUserIdPushSubscriptionEndpointRouteHandler,
  )
  .openapi(
    deleteUserUserIdPushSubscriptionEndpointRoute,
    deleteUserUserIdPushSubscriptionEndpointRouteHandler,
  )
  .openapi(getUserUserIdRoute, getUserUserIdRouteHandler)
  .openapi(putUserUserIdRoute, putUserUserIdRouteHandler)
  .openapi(deleteUserUserIdRoute, deleteUserUserIdRouteHandler)
  .openapi(getUserJellyfinJellyfinUserIdRoute, getUserJellyfinJellyfinUserIdRouteHandler)
  .openapi(getUserUserIdRequestsRoute, getUserUserIdRequestsRouteHandler)
  .openapi(getUserUserIdQuotaRoute, getUserUserIdQuotaRouteHandler)
  .openapi(getBlocklistRoute, getBlocklistRouteHandler)
  .openapi(postBlocklistRoute, postBlocklistRouteHandler)
  .openapi(getBlocklistTmdbIdRoute, getBlocklistTmdbIdRouteHandler)
  .openapi(deleteBlocklistTmdbIdRoute, deleteBlocklistTmdbIdRouteHandler)
  .openapi(getBlacklistRoute, getBlacklistRouteHandler)
  .openapi(postBlacklistRoute, postBlacklistRouteHandler)
  .openapi(getBlacklistTmdbIdRoute, getBlacklistTmdbIdRouteHandler)
  .openapi(deleteBlacklistTmdbIdRoute, deleteBlacklistTmdbIdRouteHandler)
  .openapi(
    postBlocklistCollectionCollectionIdRoute,
    postBlocklistCollectionCollectionIdRouteHandler,
  )
  .openapi(
    deleteBlocklistCollectionCollectionIdRoute,
    deleteBlocklistCollectionCollectionIdRouteHandler,
  )
  .openapi(postWatchlistRoute, postWatchlistRouteHandler)
  .openapi(deleteWatchlistTmdbIdRoute, deleteWatchlistTmdbIdRouteHandler)
  .openapi(getUserUserIdWatchlistRoute, getUserUserIdWatchlistRouteHandler)
  .openapi(getUserUserIdSettingsMainRoute, getUserUserIdSettingsMainRouteHandler)
  .openapi(postUserUserIdSettingsMainRoute, postUserUserIdSettingsMainRouteHandler)
  .openapi(getUserUserIdSettingsPasswordRoute, getUserUserIdSettingsPasswordRouteHandler)
  .openapi(postUserUserIdSettingsPasswordRoute, postUserUserIdSettingsPasswordRouteHandler)
  .openapi(
    postUserUserIdSettingsLinkedAccountsPlexRoute,
    postUserUserIdSettingsLinkedAccountsPlexRouteHandler,
  )
  .openapi(
    deleteUserUserIdSettingsLinkedAccountsPlexRoute,
    deleteUserUserIdSettingsLinkedAccountsPlexRouteHandler,
  )
  .openapi(
    postUserUserIdSettingsLinkedAccountsJellyfinRoute,
    postUserUserIdSettingsLinkedAccountsJellyfinRouteHandler,
  )
  .openapi(
    deleteUserUserIdSettingsLinkedAccountsJellyfinRoute,
    deleteUserUserIdSettingsLinkedAccountsJellyfinRouteHandler,
  )
  .openapi(
    postUserUserIdSettingsLinkedAccountsJellyfinQuickconnectRoute,
    postUserUserIdSettingsLinkedAccountsJellyfinQuickconnectRouteHandler,
  )
  .openapi(getUserUserIdSettingsNotificationsRoute, getUserUserIdSettingsNotificationsRouteHandler)
  .openapi(
    postUserUserIdSettingsNotificationsRoute,
    postUserUserIdSettingsNotificationsRouteHandler,
  )
  .openapi(getUserUserIdSettingsPermissionsRoute, getUserUserIdSettingsPermissionsRouteHandler)
  .openapi(postUserUserIdSettingsPermissionsRoute, postUserUserIdSettingsPermissionsRouteHandler)
  .openapi(getUserUserIdWatchDataRoute, getUserUserIdWatchDataRouteHandler)
  .openapi(getSearchRoute, getSearchRouteHandler)
  .openapi(getSearchKeywordRoute, getSearchKeywordRouteHandler)
  .openapi(getSearchCompanyRoute, getSearchCompanyRouteHandler)
  .openapi(getDiscoverMoviesRoute, getDiscoverMoviesRouteHandler)
  .openapi(getDiscoverMoviesGenreGenreIdRoute, getDiscoverMoviesGenreGenreIdRouteHandler)
  .openapi(getDiscoverMoviesLanguageLanguageRoute, getDiscoverMoviesLanguageLanguageRouteHandler)
  .openapi(getDiscoverMoviesStudioStudioIdRoute, getDiscoverMoviesStudioStudioIdRouteHandler)
  .openapi(getDiscoverMoviesUpcomingRoute, getDiscoverMoviesUpcomingRouteHandler)
  .openapi(getDiscoverTvRoute, getDiscoverTvRouteHandler)
  .openapi(getDiscoverTvLanguageLanguageRoute, getDiscoverTvLanguageLanguageRouteHandler)
  .openapi(getDiscoverTvGenreGenreIdRoute, getDiscoverTvGenreGenreIdRouteHandler)
  .openapi(getDiscoverTvNetworkNetworkIdRoute, getDiscoverTvNetworkNetworkIdRouteHandler)
  .openapi(getDiscoverTvUpcomingRoute, getDiscoverTvUpcomingRouteHandler)
  .openapi(getDiscoverTrendingRoute, getDiscoverTrendingRouteHandler)
  .openapi(getDiscoverKeywordKeywordIdMoviesRoute, getDiscoverKeywordKeywordIdMoviesRouteHandler)
  .openapi(getDiscoverGenresliderMovieRoute, getDiscoverGenresliderMovieRouteHandler)
  .openapi(getDiscoverGenresliderTvRoute, getDiscoverGenresliderTvRouteHandler)
  .openapi(getDiscoverWatchlistRoute, getDiscoverWatchlistRouteHandler)
  .openapi(getRequestRoute, getRequestRouteHandler)
  .openapi(postRequestRoute, postRequestRouteHandler)
  .openapi(getRequestCountRoute, getRequestCountRouteHandler)
  .openapi(getRequestRequestIdRoute, getRequestRequestIdRouteHandler)
  .openapi(putRequestRequestIdRoute, putRequestRequestIdRouteHandler)
  .openapi(deleteRequestRequestIdRoute, deleteRequestRequestIdRouteHandler)
  .openapi(postRequestRequestIdRetryRoute, postRequestRequestIdRetryRouteHandler)
  .openapi(postRequestRequestIdStatusRoute, postRequestRequestIdStatusRouteHandler)
  .openapi(getMovieMovieIdRoute, getMovieMovieIdRouteHandler)
  .openapi(getMovieMovieIdRecommendationsRoute, getMovieMovieIdRecommendationsRouteHandler)
  .openapi(getMovieMovieIdSimilarRoute, getMovieMovieIdSimilarRouteHandler)
  .openapi(getMovieMovieIdRatingsRoute, getMovieMovieIdRatingsRouteHandler)
  .openapi(getMovieMovieIdRatingscombinedRoute, getMovieMovieIdRatingscombinedRouteHandler)
  .openapi(getTvTvIdRoute, getTvTvIdRouteHandler)
  .openapi(getTvTvIdSeasonSeasonNumberRoute, getTvTvIdSeasonSeasonNumberRouteHandler)
  .openapi(getTvTvIdRecommendationsRoute, getTvTvIdRecommendationsRouteHandler)
  .openapi(getTvTvIdSimilarRoute, getTvTvIdSimilarRouteHandler)
  .openapi(getTvTvIdRatingsRoute, getTvTvIdRatingsRouteHandler)
  .openapi(getPersonPersonIdRoute, getPersonPersonIdRouteHandler)
  .openapi(getPersonPersonIdCombinedCreditsRoute, getPersonPersonIdCombinedCreditsRouteHandler)
  .openapi(getMediaRoute, getMediaRouteHandler)
  .openapi(deleteMediaMediaIdRoute, deleteMediaMediaIdRouteHandler)
  .openapi(deleteMediaMediaIdFileRoute, deleteMediaMediaIdFileRouteHandler)
  .openapi(postMediaMediaIdStatusRoute, postMediaMediaIdStatusRouteHandler)
  .openapi(getMediaMediaIdWatchDataRoute, getMediaMediaIdWatchDataRouteHandler)
  .openapi(getCollectionCollectionIdRoute, getCollectionCollectionIdRouteHandler)
  .openapi(getServiceRadarrRoute, getServiceRadarrRouteHandler)
  .openapi(getServiceRadarrRadarrIdRoute, getServiceRadarrRadarrIdRouteHandler)
  .openapi(getServiceSonarrRoute, getServiceSonarrRouteHandler)
  .openapi(getServiceSonarrSonarrIdRoute, getServiceSonarrSonarrIdRouteHandler)
  .openapi(getServiceSonarrLookupTmdbIdRoute, getServiceSonarrLookupTmdbIdRouteHandler)
  .openapi(getRegionsRoute, getRegionsRouteHandler)
  .openapi(getLanguagesRoute, getLanguagesRouteHandler)
  .openapi(getStudioStudioIdRoute, getStudioStudioIdRouteHandler)
  .openapi(getNetworkNetworkIdRoute, getNetworkNetworkIdRouteHandler)
  .openapi(getGenresMovieRoute, getGenresMovieRouteHandler)
  .openapi(getGenresTvRoute, getGenresTvRouteHandler)
  .openapi(getBackdropsRoute, getBackdropsRouteHandler)
  .openapi(getIssueRoute, getIssueRouteHandler)
  .openapi(postIssueRoute, postIssueRouteHandler)
  .openapi(getIssueCountRoute, getIssueCountRouteHandler)
  .openapi(getIssueIssueIdRoute, getIssueIssueIdRouteHandler)
  .openapi(deleteIssueIssueIdRoute, deleteIssueIssueIdRouteHandler)
  .openapi(postIssueIssueIdCommentRoute, postIssueIssueIdCommentRouteHandler)
  .openapi(getIssueCommentCommentIdRoute, getIssueCommentCommentIdRouteHandler)
  .openapi(putIssueCommentCommentIdRoute, putIssueCommentCommentIdRouteHandler)
  .openapi(deleteIssueCommentCommentIdRoute, deleteIssueCommentCommentIdRouteHandler)
  .openapi(postIssueIssueIdStatusRoute, postIssueIssueIdStatusRouteHandler)
  .openapi(getKeywordKeywordIdRoute, getKeywordKeywordIdRouteHandler)
  .openapi(getWatchprovidersRegionsRoute, getWatchprovidersRegionsRouteHandler)
  .openapi(getWatchprovidersMoviesRoute, getWatchprovidersMoviesRouteHandler)
  .openapi(getWatchprovidersTvRoute, getWatchprovidersTvRouteHandler)
  .openapi(getCertificationsMovieRoute, getCertificationsMovieRouteHandler)
  .openapi(getCertificationsTvRoute, getCertificationsTvRouteHandler)
  .openapi(getOverrideRuleRoute, getOverrideRuleRouteHandler)
  .openapi(postOverrideRuleRoute, postOverrideRuleRouteHandler)
  .openapi(putOverrideRuleRuleIdRoute, putOverrideRuleRuleIdRouteHandler)
  .openapi(deleteOverrideRuleRuleIdRoute, deleteOverrideRuleRuleIdRouteHandler)
  .openapi(postOverrideRuleAdvancedRequestRoute, postOverrideRuleAdvancedRequestRouteHandler)

export default app
