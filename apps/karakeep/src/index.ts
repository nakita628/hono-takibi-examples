import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getBookmarksRoute,
  postBookmarksRoute,
  getBookmarksSearchRoute,
  getBookmarksCheckUrlRoute,
  getBookmarksBookmarkIdRoute,
  deleteBookmarksBookmarkIdRoute,
  patchBookmarksBookmarkIdRoute,
  getBookmarksBookmarkIdContentRoute,
  postBookmarksBookmarkIdSummarizeRoute,
  postBookmarksBookmarkIdTagsRoute,
  deleteBookmarksBookmarkIdTagsRoute,
  getBookmarksBookmarkIdListsRoute,
  getBookmarksBookmarkIdHighlightsRoute,
  postBookmarksBookmarkIdAssetsRoute,
  putBookmarksBookmarkIdAssetsAssetIdRoute,
  deleteBookmarksBookmarkIdAssetsAssetIdRoute,
  getListsRoute,
  postListsRoute,
  getListsListIdRoute,
  deleteListsListIdRoute,
  patchListsListIdRoute,
  getListsListIdBookmarksRoute,
  putListsListIdBookmarksBookmarkIdRoute,
  deleteListsListIdBookmarksBookmarkIdRoute,
  getTagsRoute,
  postTagsRoute,
  getTagsTagIdRoute,
  deleteTagsTagIdRoute,
  patchTagsTagIdRoute,
  getTagsTagIdBookmarksRoute,
  getHighlightsRoute,
  postHighlightsRoute,
  getHighlightsHighlightIdRoute,
  deleteHighlightsHighlightIdRoute,
  patchHighlightsHighlightIdRoute,
  getUsersMeRoute,
  getUsersMeStatsRoute,
  postAssetsRoute,
  getAssetsAssetIdRoute,
  getAssetsAssetIdSignedUrlRoute,
  putAdminUsersUserIdRoute,
  postAdminJobsTriggerRecrawlRoute,
  postAdminJobsTriggerReindexRoute,
  postAdminJobsTriggerInferenceRoute,
  getBackupsRoute,
  postBackupsRoute,
  getBackupsBackupIdRoute,
  deleteBackupsBackupIdRoute,
  getBackupsBackupIdDownloadRoute,
  getFeedsRoute,
  postFeedsRoute,
  getFeedsFeedIdRoute,
  patchFeedsFeedIdRoute,
  deleteFeedsFeedIdRoute,
  postFeedsFeedIdFetchRoute,
  postProblemReportsRoute,
} from './routes'
import {
  getBookmarksRouteHandler,
  postBookmarksRouteHandler,
  getBookmarksSearchRouteHandler,
  getBookmarksCheckUrlRouteHandler,
  getBookmarksBookmarkIdRouteHandler,
  deleteBookmarksBookmarkIdRouteHandler,
  patchBookmarksBookmarkIdRouteHandler,
  getBookmarksBookmarkIdContentRouteHandler,
  postBookmarksBookmarkIdSummarizeRouteHandler,
  postBookmarksBookmarkIdTagsRouteHandler,
  deleteBookmarksBookmarkIdTagsRouteHandler,
  getBookmarksBookmarkIdListsRouteHandler,
  getBookmarksBookmarkIdHighlightsRouteHandler,
  postBookmarksBookmarkIdAssetsRouteHandler,
  putBookmarksBookmarkIdAssetsAssetIdRouteHandler,
  deleteBookmarksBookmarkIdAssetsAssetIdRouteHandler,
  getListsRouteHandler,
  postListsRouteHandler,
  getListsListIdRouteHandler,
  deleteListsListIdRouteHandler,
  patchListsListIdRouteHandler,
  getListsListIdBookmarksRouteHandler,
  putListsListIdBookmarksBookmarkIdRouteHandler,
  deleteListsListIdBookmarksBookmarkIdRouteHandler,
  getTagsRouteHandler,
  postTagsRouteHandler,
  getTagsTagIdRouteHandler,
  deleteTagsTagIdRouteHandler,
  patchTagsTagIdRouteHandler,
  getTagsTagIdBookmarksRouteHandler,
  getHighlightsRouteHandler,
  postHighlightsRouteHandler,
  getHighlightsHighlightIdRouteHandler,
  deleteHighlightsHighlightIdRouteHandler,
  patchHighlightsHighlightIdRouteHandler,
  getUsersMeRouteHandler,
  getUsersMeStatsRouteHandler,
  postAssetsRouteHandler,
  getAssetsAssetIdRouteHandler,
  getAssetsAssetIdSignedUrlRouteHandler,
  putAdminUsersUserIdRouteHandler,
  postAdminJobsTriggerRecrawlRouteHandler,
  postAdminJobsTriggerReindexRouteHandler,
  postAdminJobsTriggerInferenceRouteHandler,
  getBackupsRouteHandler,
  postBackupsRouteHandler,
  getBackupsBackupIdRouteHandler,
  deleteBackupsBackupIdRouteHandler,
  getBackupsBackupIdDownloadRouteHandler,
  getFeedsRouteHandler,
  postFeedsRouteHandler,
  getFeedsFeedIdRouteHandler,
  patchFeedsFeedIdRouteHandler,
  deleteFeedsFeedIdRouteHandler,
  postFeedsFeedIdFetchRouteHandler,
  postProblemReportsRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getBookmarksRoute, getBookmarksRouteHandler)
  .openapi(postBookmarksRoute, postBookmarksRouteHandler)
  .openapi(getBookmarksSearchRoute, getBookmarksSearchRouteHandler)
  .openapi(getBookmarksCheckUrlRoute, getBookmarksCheckUrlRouteHandler)
  .openapi(getBookmarksBookmarkIdRoute, getBookmarksBookmarkIdRouteHandler)
  .openapi(deleteBookmarksBookmarkIdRoute, deleteBookmarksBookmarkIdRouteHandler)
  .openapi(patchBookmarksBookmarkIdRoute, patchBookmarksBookmarkIdRouteHandler)
  .openapi(getBookmarksBookmarkIdContentRoute, getBookmarksBookmarkIdContentRouteHandler)
  .openapi(postBookmarksBookmarkIdSummarizeRoute, postBookmarksBookmarkIdSummarizeRouteHandler)
  .openapi(postBookmarksBookmarkIdTagsRoute, postBookmarksBookmarkIdTagsRouteHandler)
  .openapi(deleteBookmarksBookmarkIdTagsRoute, deleteBookmarksBookmarkIdTagsRouteHandler)
  .openapi(getBookmarksBookmarkIdListsRoute, getBookmarksBookmarkIdListsRouteHandler)
  .openapi(getBookmarksBookmarkIdHighlightsRoute, getBookmarksBookmarkIdHighlightsRouteHandler)
  .openapi(postBookmarksBookmarkIdAssetsRoute, postBookmarksBookmarkIdAssetsRouteHandler)
  .openapi(
    putBookmarksBookmarkIdAssetsAssetIdRoute,
    putBookmarksBookmarkIdAssetsAssetIdRouteHandler,
  )
  .openapi(
    deleteBookmarksBookmarkIdAssetsAssetIdRoute,
    deleteBookmarksBookmarkIdAssetsAssetIdRouteHandler,
  )
  .openapi(getListsRoute, getListsRouteHandler)
  .openapi(postListsRoute, postListsRouteHandler)
  .openapi(getListsListIdRoute, getListsListIdRouteHandler)
  .openapi(deleteListsListIdRoute, deleteListsListIdRouteHandler)
  .openapi(patchListsListIdRoute, patchListsListIdRouteHandler)
  .openapi(getListsListIdBookmarksRoute, getListsListIdBookmarksRouteHandler)
  .openapi(putListsListIdBookmarksBookmarkIdRoute, putListsListIdBookmarksBookmarkIdRouteHandler)
  .openapi(
    deleteListsListIdBookmarksBookmarkIdRoute,
    deleteListsListIdBookmarksBookmarkIdRouteHandler,
  )
  .openapi(getTagsRoute, getTagsRouteHandler)
  .openapi(postTagsRoute, postTagsRouteHandler)
  .openapi(getTagsTagIdRoute, getTagsTagIdRouteHandler)
  .openapi(deleteTagsTagIdRoute, deleteTagsTagIdRouteHandler)
  .openapi(patchTagsTagIdRoute, patchTagsTagIdRouteHandler)
  .openapi(getTagsTagIdBookmarksRoute, getTagsTagIdBookmarksRouteHandler)
  .openapi(getHighlightsRoute, getHighlightsRouteHandler)
  .openapi(postHighlightsRoute, postHighlightsRouteHandler)
  .openapi(getHighlightsHighlightIdRoute, getHighlightsHighlightIdRouteHandler)
  .openapi(deleteHighlightsHighlightIdRoute, deleteHighlightsHighlightIdRouteHandler)
  .openapi(patchHighlightsHighlightIdRoute, patchHighlightsHighlightIdRouteHandler)
  .openapi(getUsersMeRoute, getUsersMeRouteHandler)
  .openapi(getUsersMeStatsRoute, getUsersMeStatsRouteHandler)
  .openapi(postAssetsRoute, postAssetsRouteHandler)
  .openapi(getAssetsAssetIdRoute, getAssetsAssetIdRouteHandler)
  .openapi(getAssetsAssetIdSignedUrlRoute, getAssetsAssetIdSignedUrlRouteHandler)
  .openapi(putAdminUsersUserIdRoute, putAdminUsersUserIdRouteHandler)
  .openapi(postAdminJobsTriggerRecrawlRoute, postAdminJobsTriggerRecrawlRouteHandler)
  .openapi(postAdminJobsTriggerReindexRoute, postAdminJobsTriggerReindexRouteHandler)
  .openapi(postAdminJobsTriggerInferenceRoute, postAdminJobsTriggerInferenceRouteHandler)
  .openapi(getBackupsRoute, getBackupsRouteHandler)
  .openapi(postBackupsRoute, postBackupsRouteHandler)
  .openapi(getBackupsBackupIdRoute, getBackupsBackupIdRouteHandler)
  .openapi(deleteBackupsBackupIdRoute, deleteBackupsBackupIdRouteHandler)
  .openapi(getBackupsBackupIdDownloadRoute, getBackupsBackupIdDownloadRouteHandler)
  .openapi(getFeedsRoute, getFeedsRouteHandler)
  .openapi(postFeedsRoute, postFeedsRouteHandler)
  .openapi(getFeedsFeedIdRoute, getFeedsFeedIdRouteHandler)
  .openapi(patchFeedsFeedIdRoute, patchFeedsFeedIdRouteHandler)
  .openapi(deleteFeedsFeedIdRoute, deleteFeedsFeedIdRouteHandler)
  .openapi(postFeedsFeedIdFetchRoute, postFeedsFeedIdFetchRouteHandler)
  .openapi(postProblemReportsRoute, postProblemReportsRouteHandler)

export default app
