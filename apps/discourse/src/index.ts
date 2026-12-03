import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getDiscoursePostEventEventsJsonRoute,
  getDiscoursePostEventEventsIcsRoute,
  getAdminBackupsJsonRoute,
  postAdminBackupsJsonRoute,
  putAdminBackupsFilenameRoute,
  getAdminBackupsFilenameRoute,
  getAdminBadgesJsonRoute,
  postAdminBadgesJsonRoute,
  putAdminBadgesIdJsonRoute,
  deleteAdminBadgesIdJsonRoute,
  postCategoriesJsonRoute,
  getCategoriesJsonRoute,
  putCategoriesIdJsonRoute,
  getCSlugIdJsonRoute,
  getCIdShowJsonRoute,
  postAdminGroupsJsonRoute,
  deleteAdminGroupsIdJsonRoute,
  getGroupsNameJsonRoute,
  putGroupsIdJsonRoute,
  getGroupsByIdIdJsonRoute,
  getGroupsNameMembersJsonRoute,
  putGroupsIdMembersJsonRoute,
  deleteGroupsIdMembersJsonRoute,
  getGroupsJsonRoute,
  postInvitesJsonRoute,
  postInvitesCreateMultipleJsonRoute,
  getNotificationsJsonRoute,
  putNotificationsMarkReadJsonRoute,
  getPostsJsonRoute,
  postPostsJsonRoute,
  getPostsIdJsonRoute,
  putPostsIdJsonRoute,
  deletePostsIdJsonRoute,
  getPostsIdRepliesJsonRoute,
  putPostsIdLockedJsonRoute,
  postPostActionsJsonRoute,
  getTopicsPrivateMessagesUsernameJsonRoute,
  getTopicsPrivateMessagesSentUsernameJsonRoute,
  getSearchJsonRoute,
  getSiteJsonRoute,
  getSiteBasicInfoJsonRoute,
  getTagGroupsJsonRoute,
  postTagGroupsJsonRoute,
  getTagGroupsIdJsonRoute,
  putTagGroupsIdJsonRoute,
  getTagsJsonRoute,
  getTagNameJsonRoute,
  getTIdPostsJsonRoute,
  getTIdJsonRoute,
  deleteTIdJsonRoute,
  putTDashIdJsonRoute,
  postTIdInviteJsonRoute,
  postTIdInviteGroupJsonRoute,
  putTIdBookmarkJsonRoute,
  putTIdStatusJsonRoute,
  getLatestJsonRoute,
  getTopJsonRoute,
  postTIdNotificationsJsonRoute,
  putTIdChangeTimestampJsonRoute,
  postTIdTimerJsonRoute,
  getTExternalIdExternalIdJsonRoute,
  postUploadsJsonRoute,
  postUploadsGeneratePresignedPutJsonRoute,
  postUploadsCompleteExternalUploadJsonRoute,
  postUploadsCreateMultipartJsonRoute,
  postUploadsBatchPresignMultipartPartsJsonRoute,
  postUploadsAbortMultipartJsonRoute,
  postUploadsCompleteMultipartJsonRoute,
  postUserBadgesJsonRoute,
  getUserBadgesUsernameJsonRoute,
  postUsersJsonRoute,
  getUUsernameJsonRoute,
  putUUsernameJsonRoute,
  getUByExternalExternalIdJsonRoute,
  getUByExternalProviderExternalIdJsonRoute,
  putUUsernamePreferencesAvatarPickJsonRoute,
  putUUsernamePreferencesEmailJsonRoute,
  putUUsernamePreferencesUsernameJsonRoute,
  getDirectoryItemsJsonRoute,
  getAdminUsersIdJsonRoute,
  deleteAdminUsersIdJsonRoute,
  putAdminUsersIdActivateJsonRoute,
  putAdminUsersIdDeactivateJsonRoute,
  putAdminUsersIdSuspendJsonRoute,
  putAdminUsersIdSilenceJsonRoute,
  putAdminUsersIdAnonymizeJsonRoute,
  postAdminUsersIdMergeJsonRoute,
  postAdminUsersIdLogOutJsonRoute,
  postUserAvatarUsernameRefreshGravatarJsonRoute,
  getAdminUsersJsonRoute,
  getAdminUsersListFlagJsonRoute,
  getUserActionsJsonRoute,
  postSessionForgotPasswordJsonRoute,
  putUsersPasswordResetTokenJsonRoute,
  getUUsernameEmailsJsonRoute,
} from './routes'
import {
  getDiscoursePostEventEventsJsonRouteHandler,
  getDiscoursePostEventEventsIcsRouteHandler,
  getAdminBackupsJsonRouteHandler,
  postAdminBackupsJsonRouteHandler,
  putAdminBackupsFilenameRouteHandler,
  getAdminBackupsFilenameRouteHandler,
  getAdminBadgesJsonRouteHandler,
  postAdminBadgesJsonRouteHandler,
  putAdminBadgesIdJsonRouteHandler,
  deleteAdminBadgesIdJsonRouteHandler,
  postCategoriesJsonRouteHandler,
  getCategoriesJsonRouteHandler,
  putCategoriesIdJsonRouteHandler,
  getCSlugIdJsonRouteHandler,
  getCIdShowJsonRouteHandler,
  postAdminGroupsJsonRouteHandler,
  deleteAdminGroupsIdJsonRouteHandler,
  getGroupsNameJsonRouteHandler,
  putGroupsIdJsonRouteHandler,
  getGroupsByIdIdJsonRouteHandler,
  getGroupsNameMembersJsonRouteHandler,
  putGroupsIdMembersJsonRouteHandler,
  deleteGroupsIdMembersJsonRouteHandler,
  getGroupsJsonRouteHandler,
  postInvitesJsonRouteHandler,
  postInvitesCreateMultipleJsonRouteHandler,
  getNotificationsJsonRouteHandler,
  putNotificationsMarkReadJsonRouteHandler,
  getPostsJsonRouteHandler,
  postPostsJsonRouteHandler,
  getPostsIdJsonRouteHandler,
  putPostsIdJsonRouteHandler,
  deletePostsIdJsonRouteHandler,
  getPostsIdRepliesJsonRouteHandler,
  putPostsIdLockedJsonRouteHandler,
  postPostActionsJsonRouteHandler,
  getTopicsPrivateMessagesUsernameJsonRouteHandler,
  getTopicsPrivateMessagesSentUsernameJsonRouteHandler,
  getSearchJsonRouteHandler,
  getSiteJsonRouteHandler,
  getSiteBasicInfoJsonRouteHandler,
  getTagGroupsJsonRouteHandler,
  postTagGroupsJsonRouteHandler,
  getTagGroupsIdJsonRouteHandler,
  putTagGroupsIdJsonRouteHandler,
  getTagsJsonRouteHandler,
  getTagNameJsonRouteHandler,
  getTIdPostsJsonRouteHandler,
  getTIdJsonRouteHandler,
  deleteTIdJsonRouteHandler,
  putTDashIdJsonRouteHandler,
  postTIdInviteJsonRouteHandler,
  postTIdInviteGroupJsonRouteHandler,
  putTIdBookmarkJsonRouteHandler,
  putTIdStatusJsonRouteHandler,
  getLatestJsonRouteHandler,
  getTopJsonRouteHandler,
  postTIdNotificationsJsonRouteHandler,
  putTIdChangeTimestampJsonRouteHandler,
  postTIdTimerJsonRouteHandler,
  getTExternalIdExternalIdJsonRouteHandler,
  postUploadsJsonRouteHandler,
  postUploadsGeneratePresignedPutJsonRouteHandler,
  postUploadsCompleteExternalUploadJsonRouteHandler,
  postUploadsCreateMultipartJsonRouteHandler,
  postUploadsBatchPresignMultipartPartsJsonRouteHandler,
  postUploadsAbortMultipartJsonRouteHandler,
  postUploadsCompleteMultipartJsonRouteHandler,
  postUserBadgesJsonRouteHandler,
  getUserBadgesUsernameJsonRouteHandler,
  postUsersJsonRouteHandler,
  getUUsernameJsonRouteHandler,
  putUUsernameJsonRouteHandler,
  getUByExternalExternalIdJsonRouteHandler,
  getUByExternalProviderExternalIdJsonRouteHandler,
  putUUsernamePreferencesAvatarPickJsonRouteHandler,
  putUUsernamePreferencesEmailJsonRouteHandler,
  putUUsernamePreferencesUsernameJsonRouteHandler,
  getDirectoryItemsJsonRouteHandler,
  getAdminUsersIdJsonRouteHandler,
  deleteAdminUsersIdJsonRouteHandler,
  putAdminUsersIdActivateJsonRouteHandler,
  putAdminUsersIdDeactivateJsonRouteHandler,
  putAdminUsersIdSuspendJsonRouteHandler,
  putAdminUsersIdSilenceJsonRouteHandler,
  putAdminUsersIdAnonymizeJsonRouteHandler,
  postAdminUsersIdMergeJsonRouteHandler,
  postAdminUsersIdLogOutJsonRouteHandler,
  postUserAvatarUsernameRefreshGravatarJsonRouteHandler,
  getAdminUsersJsonRouteHandler,
  getAdminUsersListFlagJsonRouteHandler,
  getUserActionsJsonRouteHandler,
  postSessionForgotPasswordJsonRouteHandler,
  putUsersPasswordResetTokenJsonRouteHandler,
  getUUsernameEmailsJsonRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getDiscoursePostEventEventsJsonRoute, getDiscoursePostEventEventsJsonRouteHandler)
  .openapi(getDiscoursePostEventEventsIcsRoute, getDiscoursePostEventEventsIcsRouteHandler)
  .openapi(getAdminBackupsJsonRoute, getAdminBackupsJsonRouteHandler)
  .openapi(postAdminBackupsJsonRoute, postAdminBackupsJsonRouteHandler)
  .openapi(putAdminBackupsFilenameRoute, putAdminBackupsFilenameRouteHandler)
  .openapi(getAdminBackupsFilenameRoute, getAdminBackupsFilenameRouteHandler)
  .openapi(getAdminBadgesJsonRoute, getAdminBadgesJsonRouteHandler)
  .openapi(postAdminBadgesJsonRoute, postAdminBadgesJsonRouteHandler)
  .openapi(putAdminBadgesIdJsonRoute, putAdminBadgesIdJsonRouteHandler)
  .openapi(deleteAdminBadgesIdJsonRoute, deleteAdminBadgesIdJsonRouteHandler)
  .openapi(postCategoriesJsonRoute, postCategoriesJsonRouteHandler)
  .openapi(getCategoriesJsonRoute, getCategoriesJsonRouteHandler)
  .openapi(putCategoriesIdJsonRoute, putCategoriesIdJsonRouteHandler)
  .openapi(getCSlugIdJsonRoute, getCSlugIdJsonRouteHandler)
  .openapi(getCIdShowJsonRoute, getCIdShowJsonRouteHandler)
  .openapi(postAdminGroupsJsonRoute, postAdminGroupsJsonRouteHandler)
  .openapi(deleteAdminGroupsIdJsonRoute, deleteAdminGroupsIdJsonRouteHandler)
  .openapi(getGroupsNameJsonRoute, getGroupsNameJsonRouteHandler)
  .openapi(putGroupsIdJsonRoute, putGroupsIdJsonRouteHandler)
  .openapi(getGroupsByIdIdJsonRoute, getGroupsByIdIdJsonRouteHandler)
  .openapi(getGroupsNameMembersJsonRoute, getGroupsNameMembersJsonRouteHandler)
  .openapi(putGroupsIdMembersJsonRoute, putGroupsIdMembersJsonRouteHandler)
  .openapi(deleteGroupsIdMembersJsonRoute, deleteGroupsIdMembersJsonRouteHandler)
  .openapi(getGroupsJsonRoute, getGroupsJsonRouteHandler)
  .openapi(postInvitesJsonRoute, postInvitesJsonRouteHandler)
  .openapi(postInvitesCreateMultipleJsonRoute, postInvitesCreateMultipleJsonRouteHandler)
  .openapi(getNotificationsJsonRoute, getNotificationsJsonRouteHandler)
  .openapi(putNotificationsMarkReadJsonRoute, putNotificationsMarkReadJsonRouteHandler)
  .openapi(getPostsJsonRoute, getPostsJsonRouteHandler)
  .openapi(postPostsJsonRoute, postPostsJsonRouteHandler)
  .openapi(getPostsIdJsonRoute, getPostsIdJsonRouteHandler)
  .openapi(putPostsIdJsonRoute, putPostsIdJsonRouteHandler)
  .openapi(deletePostsIdJsonRoute, deletePostsIdJsonRouteHandler)
  .openapi(getPostsIdRepliesJsonRoute, getPostsIdRepliesJsonRouteHandler)
  .openapi(putPostsIdLockedJsonRoute, putPostsIdLockedJsonRouteHandler)
  .openapi(postPostActionsJsonRoute, postPostActionsJsonRouteHandler)
  .openapi(
    getTopicsPrivateMessagesUsernameJsonRoute,
    getTopicsPrivateMessagesUsernameJsonRouteHandler,
  )
  .openapi(
    getTopicsPrivateMessagesSentUsernameJsonRoute,
    getTopicsPrivateMessagesSentUsernameJsonRouteHandler,
  )
  .openapi(getSearchJsonRoute, getSearchJsonRouteHandler)
  .openapi(getSiteJsonRoute, getSiteJsonRouteHandler)
  .openapi(getSiteBasicInfoJsonRoute, getSiteBasicInfoJsonRouteHandler)
  .openapi(getTagGroupsJsonRoute, getTagGroupsJsonRouteHandler)
  .openapi(postTagGroupsJsonRoute, postTagGroupsJsonRouteHandler)
  .openapi(getTagGroupsIdJsonRoute, getTagGroupsIdJsonRouteHandler)
  .openapi(putTagGroupsIdJsonRoute, putTagGroupsIdJsonRouteHandler)
  .openapi(getTagsJsonRoute, getTagsJsonRouteHandler)
  .openapi(getTagNameJsonRoute, getTagNameJsonRouteHandler)
  .openapi(getTIdPostsJsonRoute, getTIdPostsJsonRouteHandler)
  .openapi(getTIdJsonRoute, getTIdJsonRouteHandler)
  .openapi(deleteTIdJsonRoute, deleteTIdJsonRouteHandler)
  .openapi(putTDashIdJsonRoute, putTDashIdJsonRouteHandler)
  .openapi(postTIdInviteJsonRoute, postTIdInviteJsonRouteHandler)
  .openapi(postTIdInviteGroupJsonRoute, postTIdInviteGroupJsonRouteHandler)
  .openapi(putTIdBookmarkJsonRoute, putTIdBookmarkJsonRouteHandler)
  .openapi(putTIdStatusJsonRoute, putTIdStatusJsonRouteHandler)
  .openapi(getLatestJsonRoute, getLatestJsonRouteHandler)
  .openapi(getTopJsonRoute, getTopJsonRouteHandler)
  .openapi(postTIdNotificationsJsonRoute, postTIdNotificationsJsonRouteHandler)
  .openapi(putTIdChangeTimestampJsonRoute, putTIdChangeTimestampJsonRouteHandler)
  .openapi(postTIdTimerJsonRoute, postTIdTimerJsonRouteHandler)
  .openapi(getTExternalIdExternalIdJsonRoute, getTExternalIdExternalIdJsonRouteHandler)
  .openapi(postUploadsJsonRoute, postUploadsJsonRouteHandler)
  .openapi(
    postUploadsGeneratePresignedPutJsonRoute,
    postUploadsGeneratePresignedPutJsonRouteHandler,
  )
  .openapi(
    postUploadsCompleteExternalUploadJsonRoute,
    postUploadsCompleteExternalUploadJsonRouteHandler,
  )
  .openapi(postUploadsCreateMultipartJsonRoute, postUploadsCreateMultipartJsonRouteHandler)
  .openapi(
    postUploadsBatchPresignMultipartPartsJsonRoute,
    postUploadsBatchPresignMultipartPartsJsonRouteHandler,
  )
  .openapi(postUploadsAbortMultipartJsonRoute, postUploadsAbortMultipartJsonRouteHandler)
  .openapi(postUploadsCompleteMultipartJsonRoute, postUploadsCompleteMultipartJsonRouteHandler)
  .openapi(postUserBadgesJsonRoute, postUserBadgesJsonRouteHandler)
  .openapi(getUserBadgesUsernameJsonRoute, getUserBadgesUsernameJsonRouteHandler)
  .openapi(postUsersJsonRoute, postUsersJsonRouteHandler)
  .openapi(getUUsernameJsonRoute, getUUsernameJsonRouteHandler)
  .openapi(putUUsernameJsonRoute, putUUsernameJsonRouteHandler)
  .openapi(getUByExternalExternalIdJsonRoute, getUByExternalExternalIdJsonRouteHandler)
  .openapi(
    getUByExternalProviderExternalIdJsonRoute,
    getUByExternalProviderExternalIdJsonRouteHandler,
  )
  .openapi(
    putUUsernamePreferencesAvatarPickJsonRoute,
    putUUsernamePreferencesAvatarPickJsonRouteHandler,
  )
  .openapi(putUUsernamePreferencesEmailJsonRoute, putUUsernamePreferencesEmailJsonRouteHandler)
  .openapi(
    putUUsernamePreferencesUsernameJsonRoute,
    putUUsernamePreferencesUsernameJsonRouteHandler,
  )
  .openapi(getDirectoryItemsJsonRoute, getDirectoryItemsJsonRouteHandler)
  .openapi(getAdminUsersIdJsonRoute, getAdminUsersIdJsonRouteHandler)
  .openapi(deleteAdminUsersIdJsonRoute, deleteAdminUsersIdJsonRouteHandler)
  .openapi(putAdminUsersIdActivateJsonRoute, putAdminUsersIdActivateJsonRouteHandler)
  .openapi(putAdminUsersIdDeactivateJsonRoute, putAdminUsersIdDeactivateJsonRouteHandler)
  .openapi(putAdminUsersIdSuspendJsonRoute, putAdminUsersIdSuspendJsonRouteHandler)
  .openapi(putAdminUsersIdSilenceJsonRoute, putAdminUsersIdSilenceJsonRouteHandler)
  .openapi(putAdminUsersIdAnonymizeJsonRoute, putAdminUsersIdAnonymizeJsonRouteHandler)
  .openapi(postAdminUsersIdMergeJsonRoute, postAdminUsersIdMergeJsonRouteHandler)
  .openapi(postAdminUsersIdLogOutJsonRoute, postAdminUsersIdLogOutJsonRouteHandler)
  .openapi(
    postUserAvatarUsernameRefreshGravatarJsonRoute,
    postUserAvatarUsernameRefreshGravatarJsonRouteHandler,
  )
  .openapi(getAdminUsersJsonRoute, getAdminUsersJsonRouteHandler)
  .openapi(getAdminUsersListFlagJsonRoute, getAdminUsersListFlagJsonRouteHandler)
  .openapi(getUserActionsJsonRoute, getUserActionsJsonRouteHandler)
  .openapi(postSessionForgotPasswordJsonRoute, postSessionForgotPasswordJsonRouteHandler)
  .openapi(putUsersPasswordResetTokenJsonRoute, putUsersPasswordResetTokenJsonRouteHandler)
  .openapi(getUUsernameEmailsJsonRoute, getUUsernameEmailsJsonRouteHandler)

export default app
