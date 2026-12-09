import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getApiAiEmbeddingIndexStatusRoute,
  getApiAiProviderTypesRoute,
  getApiAiProvidersProviderIdModelsRoute,
  postApiAiSuggestTagsRoute,
  postApiAiTranscribeRoute,
  getApiAttachmentsRoute,
  postApiAttachmentsRoute,
  getApiAttachmentsAttachmentRoute,
  deleteApiAttachmentsAttachmentRoute,
  patchApiAttachmentsAttachmentRoute,
  postApiAttachmentsBatchDeleteRoute,
  postApiAttachmentsUploadRoute,
  getApiAuthMeRoute,
  postApiAuthRefreshRoute,
  postApiAuthSigninRoute,
  postApiAuthSignoutRoute,
  getApiIdentityProvidersRoute,
  postApiIdentityProvidersRoute,
  getApiIdentityProvidersIdentityProviderRoute,
  deleteApiIdentityProvidersIdentityProviderRoute,
  patchApiIdentityProvidersIdentityProviderRoute,
  getApiInstanceConfigurationRoute,
  getApiInstanceProfileRoute,
  postApiInstanceSettingsNotificationTestEmailRoute,
  postApiInstanceSettingsBatchGetRoute,
  getApiInstanceStatsRoute,
  getApiInstanceInstanceStarRoute,
  patchApiInstanceInstanceStarRoute,
  getApiMemosRoute,
  postApiMemosRoute,
  getApiMemosDashLinkMetadataRoute,
  postApiMemosDashLinkMetadataBatchGetRoute,
  getApiMemosMemoRoute,
  deleteApiMemosMemoRoute,
  patchApiMemosMemoRoute,
  getApiMemosMemoAttachmentsRoute,
  patchApiMemosMemoAttachmentsRoute,
  getApiMemosMemoReactionsRoute,
  postApiMemosMemoReactionsRoute,
  deleteApiMemosMemoReactionsReactionRoute,
  getApiMemosMemoRelationsRoute,
  patchApiMemosMemoRelationsRoute,
  getApiMemosMemoSharesRoute,
  postApiMemosMemoSharesRoute,
  deleteApiMemosMemoSharesShareRoute,
  getApiMemosSemanticSearchRoute,
  getApiSharesShareTokenMemoRoute,
  getApiSpacesRoute,
  postApiSpacesRoute,
  getApiSpacesSpaceRoute,
  deleteApiSpacesSpaceRoute,
  patchApiSpacesSpaceRoute,
  getApiSpacesSpaceInvitationsRoute,
  postApiSpacesSpaceInvitationsRoute,
  getApiSpacesSpaceInvitationsInvitationRoute,
  deleteApiSpacesSpaceInvitationsInvitationRoute,
  postApiSpacesSpaceInvitationsInvitationAcceptRoute,
  postApiSpacesSpaceInvitationsInvitationDeclineRoute,
  getApiSpacesSpaceMembersRoute,
  getApiSpacesSpaceMembersMemberRoute,
  deleteApiSpacesSpaceMembersMemberRoute,
  patchApiSpacesSpaceMembersMemberRoute,
  getApiUsersRoute,
  postApiUsersRoute,
  getApiUsersUserRoute,
  deleteApiUsersUserRoute,
  patchApiUsersUserRoute,
  getApiUsersUserLinkedIdentitiesRoute,
  postApiUsersUserLinkedIdentitiesRoute,
  getApiUsersUserLinkedIdentitiesLinkedIdentityRoute,
  deleteApiUsersUserLinkedIdentitiesLinkedIdentityRoute,
  getApiUsersUserNotificationsRoute,
  deleteApiUsersUserNotificationsNotificationRoute,
  patchApiUsersUserNotificationsNotificationRoute,
  getApiUsersUserPersonalAccessTokensRoute,
  postApiUsersUserPersonalAccessTokensRoute,
  deleteApiUsersUserPersonalAccessTokensPersonalAccessTokenRoute,
  getApiUsersUserSettingsRoute,
  getApiUsersUserSettingsSettingRoute,
  patchApiUsersUserSettingsSettingRoute,
  getApiUsersUserSpaceInvitationsRoute,
  getApiUsersUserStatsRoute,
  getApiUsersUserUsageRoute,
  getApiUsersUserViewsRoute,
  postApiUsersUserViewsRoute,
  getApiUsersUserViewsViewRoute,
  deleteApiUsersUserViewsViewRoute,
  patchApiUsersUserViewsViewRoute,
  postApiUsersUserViewsReorderRoute,
  getApiUsersUserWebhooksRoute,
  postApiUsersUserWebhooksRoute,
  deleteApiUsersUserWebhooksWebhookRoute,
  patchApiUsersUserWebhooksWebhookRoute,
  getApiUsersUserWebhooksWebhookGetSigningSecretRoute,
  getApiUsersUserGetStatsRoute,
  postApiUsersUserImportMemosRoute,
  postApiUsersBatchGetRoute,
} from './routes'
import {
  getApiAiEmbeddingIndexStatusRouteHandler,
  getApiAiProviderTypesRouteHandler,
  getApiAiProvidersProviderIdModelsRouteHandler,
  postApiAiSuggestTagsRouteHandler,
  postApiAiTranscribeRouteHandler,
  getApiAttachmentsRouteHandler,
  postApiAttachmentsRouteHandler,
  getApiAttachmentsAttachmentRouteHandler,
  deleteApiAttachmentsAttachmentRouteHandler,
  patchApiAttachmentsAttachmentRouteHandler,
  postApiAttachmentsBatchDeleteRouteHandler,
  postApiAttachmentsUploadRouteHandler,
  getApiAuthMeRouteHandler,
  postApiAuthRefreshRouteHandler,
  postApiAuthSigninRouteHandler,
  postApiAuthSignoutRouteHandler,
  getApiIdentityProvidersRouteHandler,
  postApiIdentityProvidersRouteHandler,
  getApiIdentityProvidersIdentityProviderRouteHandler,
  deleteApiIdentityProvidersIdentityProviderRouteHandler,
  patchApiIdentityProvidersIdentityProviderRouteHandler,
  getApiInstanceConfigurationRouteHandler,
  getApiInstanceProfileRouteHandler,
  postApiInstanceSettingsNotificationTestEmailRouteHandler,
  postApiInstanceSettingsBatchGetRouteHandler,
  getApiInstanceStatsRouteHandler,
  getApiInstanceInstanceStarRouteHandler,
  patchApiInstanceInstanceStarRouteHandler,
  getApiMemosRouteHandler,
  postApiMemosRouteHandler,
  getApiMemosDashLinkMetadataRouteHandler,
  postApiMemosDashLinkMetadataBatchGetRouteHandler,
  getApiMemosMemoRouteHandler,
  deleteApiMemosMemoRouteHandler,
  patchApiMemosMemoRouteHandler,
  getApiMemosMemoAttachmentsRouteHandler,
  patchApiMemosMemoAttachmentsRouteHandler,
  getApiMemosMemoReactionsRouteHandler,
  postApiMemosMemoReactionsRouteHandler,
  deleteApiMemosMemoReactionsReactionRouteHandler,
  getApiMemosMemoRelationsRouteHandler,
  patchApiMemosMemoRelationsRouteHandler,
  getApiMemosMemoSharesRouteHandler,
  postApiMemosMemoSharesRouteHandler,
  deleteApiMemosMemoSharesShareRouteHandler,
  getApiMemosSemanticSearchRouteHandler,
  getApiSharesShareTokenMemoRouteHandler,
  getApiSpacesRouteHandler,
  postApiSpacesRouteHandler,
  getApiSpacesSpaceRouteHandler,
  deleteApiSpacesSpaceRouteHandler,
  patchApiSpacesSpaceRouteHandler,
  getApiSpacesSpaceInvitationsRouteHandler,
  postApiSpacesSpaceInvitationsRouteHandler,
  getApiSpacesSpaceInvitationsInvitationRouteHandler,
  deleteApiSpacesSpaceInvitationsInvitationRouteHandler,
  postApiSpacesSpaceInvitationsInvitationAcceptRouteHandler,
  postApiSpacesSpaceInvitationsInvitationDeclineRouteHandler,
  getApiSpacesSpaceMembersRouteHandler,
  getApiSpacesSpaceMembersMemberRouteHandler,
  deleteApiSpacesSpaceMembersMemberRouteHandler,
  patchApiSpacesSpaceMembersMemberRouteHandler,
  getApiUsersRouteHandler,
  postApiUsersRouteHandler,
  getApiUsersUserRouteHandler,
  deleteApiUsersUserRouteHandler,
  patchApiUsersUserRouteHandler,
  getApiUsersUserLinkedIdentitiesRouteHandler,
  postApiUsersUserLinkedIdentitiesRouteHandler,
  getApiUsersUserLinkedIdentitiesLinkedIdentityRouteHandler,
  deleteApiUsersUserLinkedIdentitiesLinkedIdentityRouteHandler,
  getApiUsersUserNotificationsRouteHandler,
  deleteApiUsersUserNotificationsNotificationRouteHandler,
  patchApiUsersUserNotificationsNotificationRouteHandler,
  getApiUsersUserPersonalAccessTokensRouteHandler,
  postApiUsersUserPersonalAccessTokensRouteHandler,
  deleteApiUsersUserPersonalAccessTokensPersonalAccessTokenRouteHandler,
  getApiUsersUserSettingsRouteHandler,
  getApiUsersUserSettingsSettingRouteHandler,
  patchApiUsersUserSettingsSettingRouteHandler,
  getApiUsersUserSpaceInvitationsRouteHandler,
  getApiUsersUserStatsRouteHandler,
  getApiUsersUserUsageRouteHandler,
  getApiUsersUserViewsRouteHandler,
  postApiUsersUserViewsRouteHandler,
  getApiUsersUserViewsViewRouteHandler,
  deleteApiUsersUserViewsViewRouteHandler,
  patchApiUsersUserViewsViewRouteHandler,
  postApiUsersUserViewsReorderRouteHandler,
  getApiUsersUserWebhooksRouteHandler,
  postApiUsersUserWebhooksRouteHandler,
  deleteApiUsersUserWebhooksWebhookRouteHandler,
  patchApiUsersUserWebhooksWebhookRouteHandler,
  getApiUsersUserWebhooksWebhookGetSigningSecretRouteHandler,
  getApiUsersUserGetStatsRouteHandler,
  postApiUsersUserImportMemosRouteHandler,
  postApiUsersBatchGetRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(getApiAiEmbeddingIndexStatusRoute, getApiAiEmbeddingIndexStatusRouteHandler)
  .openapi(getApiAiProviderTypesRoute, getApiAiProviderTypesRouteHandler)
  .openapi(getApiAiProvidersProviderIdModelsRoute, getApiAiProvidersProviderIdModelsRouteHandler)
  .openapi(postApiAiSuggestTagsRoute, postApiAiSuggestTagsRouteHandler)
  .openapi(postApiAiTranscribeRoute, postApiAiTranscribeRouteHandler)
  .openapi(getApiAttachmentsRoute, getApiAttachmentsRouteHandler)
  .openapi(postApiAttachmentsRoute, postApiAttachmentsRouteHandler)
  .openapi(getApiAttachmentsAttachmentRoute, getApiAttachmentsAttachmentRouteHandler)
  .openapi(deleteApiAttachmentsAttachmentRoute, deleteApiAttachmentsAttachmentRouteHandler)
  .openapi(patchApiAttachmentsAttachmentRoute, patchApiAttachmentsAttachmentRouteHandler)
  .openapi(postApiAttachmentsBatchDeleteRoute, postApiAttachmentsBatchDeleteRouteHandler)
  .openapi(postApiAttachmentsUploadRoute, postApiAttachmentsUploadRouteHandler)
  .openapi(getApiAuthMeRoute, getApiAuthMeRouteHandler)
  .openapi(postApiAuthRefreshRoute, postApiAuthRefreshRouteHandler)
  .openapi(postApiAuthSigninRoute, postApiAuthSigninRouteHandler)
  .openapi(postApiAuthSignoutRoute, postApiAuthSignoutRouteHandler)
  .openapi(getApiIdentityProvidersRoute, getApiIdentityProvidersRouteHandler)
  .openapi(postApiIdentityProvidersRoute, postApiIdentityProvidersRouteHandler)
  .openapi(
    getApiIdentityProvidersIdentityProviderRoute,
    getApiIdentityProvidersIdentityProviderRouteHandler,
  )
  .openapi(
    deleteApiIdentityProvidersIdentityProviderRoute,
    deleteApiIdentityProvidersIdentityProviderRouteHandler,
  )
  .openapi(
    patchApiIdentityProvidersIdentityProviderRoute,
    patchApiIdentityProvidersIdentityProviderRouteHandler,
  )
  .openapi(getApiInstanceConfigurationRoute, getApiInstanceConfigurationRouteHandler)
  .openapi(getApiInstanceProfileRoute, getApiInstanceProfileRouteHandler)
  .openapi(
    postApiInstanceSettingsNotificationTestEmailRoute,
    postApiInstanceSettingsNotificationTestEmailRouteHandler,
  )
  .openapi(postApiInstanceSettingsBatchGetRoute, postApiInstanceSettingsBatchGetRouteHandler)
  .openapi(getApiInstanceStatsRoute, getApiInstanceStatsRouteHandler)
  .openapi(getApiInstanceInstanceStarRoute, getApiInstanceInstanceStarRouteHandler)
  .openapi(patchApiInstanceInstanceStarRoute, patchApiInstanceInstanceStarRouteHandler)
  .openapi(getApiMemosRoute, getApiMemosRouteHandler)
  .openapi(postApiMemosRoute, postApiMemosRouteHandler)
  .openapi(getApiMemosDashLinkMetadataRoute, getApiMemosDashLinkMetadataRouteHandler)
  .openapi(
    postApiMemosDashLinkMetadataBatchGetRoute,
    postApiMemosDashLinkMetadataBatchGetRouteHandler,
  )
  .openapi(getApiMemosMemoRoute, getApiMemosMemoRouteHandler)
  .openapi(deleteApiMemosMemoRoute, deleteApiMemosMemoRouteHandler)
  .openapi(patchApiMemosMemoRoute, patchApiMemosMemoRouteHandler)
  .openapi(getApiMemosMemoAttachmentsRoute, getApiMemosMemoAttachmentsRouteHandler)
  .openapi(patchApiMemosMemoAttachmentsRoute, patchApiMemosMemoAttachmentsRouteHandler)
  .openapi(getApiMemosMemoReactionsRoute, getApiMemosMemoReactionsRouteHandler)
  .openapi(postApiMemosMemoReactionsRoute, postApiMemosMemoReactionsRouteHandler)
  .openapi(
    deleteApiMemosMemoReactionsReactionRoute,
    deleteApiMemosMemoReactionsReactionRouteHandler,
  )
  .openapi(getApiMemosMemoRelationsRoute, getApiMemosMemoRelationsRouteHandler)
  .openapi(patchApiMemosMemoRelationsRoute, patchApiMemosMemoRelationsRouteHandler)
  .openapi(getApiMemosMemoSharesRoute, getApiMemosMemoSharesRouteHandler)
  .openapi(postApiMemosMemoSharesRoute, postApiMemosMemoSharesRouteHandler)
  .openapi(deleteApiMemosMemoSharesShareRoute, deleteApiMemosMemoSharesShareRouteHandler)
  .openapi(getApiMemosSemanticSearchRoute, getApiMemosSemanticSearchRouteHandler)
  .openapi(getApiSharesShareTokenMemoRoute, getApiSharesShareTokenMemoRouteHandler)
  .openapi(getApiSpacesRoute, getApiSpacesRouteHandler)
  .openapi(postApiSpacesRoute, postApiSpacesRouteHandler)
  .openapi(getApiSpacesSpaceRoute, getApiSpacesSpaceRouteHandler)
  .openapi(deleteApiSpacesSpaceRoute, deleteApiSpacesSpaceRouteHandler)
  .openapi(patchApiSpacesSpaceRoute, patchApiSpacesSpaceRouteHandler)
  .openapi(getApiSpacesSpaceInvitationsRoute, getApiSpacesSpaceInvitationsRouteHandler)
  .openapi(postApiSpacesSpaceInvitationsRoute, postApiSpacesSpaceInvitationsRouteHandler)
  .openapi(
    getApiSpacesSpaceInvitationsInvitationRoute,
    getApiSpacesSpaceInvitationsInvitationRouteHandler,
  )
  .openapi(
    deleteApiSpacesSpaceInvitationsInvitationRoute,
    deleteApiSpacesSpaceInvitationsInvitationRouteHandler,
  )
  .openapi(
    postApiSpacesSpaceInvitationsInvitationAcceptRoute,
    postApiSpacesSpaceInvitationsInvitationAcceptRouteHandler,
  )
  .openapi(
    postApiSpacesSpaceInvitationsInvitationDeclineRoute,
    postApiSpacesSpaceInvitationsInvitationDeclineRouteHandler,
  )
  .openapi(getApiSpacesSpaceMembersRoute, getApiSpacesSpaceMembersRouteHandler)
  .openapi(getApiSpacesSpaceMembersMemberRoute, getApiSpacesSpaceMembersMemberRouteHandler)
  .openapi(deleteApiSpacesSpaceMembersMemberRoute, deleteApiSpacesSpaceMembersMemberRouteHandler)
  .openapi(patchApiSpacesSpaceMembersMemberRoute, patchApiSpacesSpaceMembersMemberRouteHandler)
  .openapi(getApiUsersRoute, getApiUsersRouteHandler)
  .openapi(postApiUsersRoute, postApiUsersRouteHandler)
  .openapi(getApiUsersUserRoute, getApiUsersUserRouteHandler)
  .openapi(deleteApiUsersUserRoute, deleteApiUsersUserRouteHandler)
  .openapi(patchApiUsersUserRoute, patchApiUsersUserRouteHandler)
  .openapi(getApiUsersUserLinkedIdentitiesRoute, getApiUsersUserLinkedIdentitiesRouteHandler)
  .openapi(postApiUsersUserLinkedIdentitiesRoute, postApiUsersUserLinkedIdentitiesRouteHandler)
  .openapi(
    getApiUsersUserLinkedIdentitiesLinkedIdentityRoute,
    getApiUsersUserLinkedIdentitiesLinkedIdentityRouteHandler,
  )
  .openapi(
    deleteApiUsersUserLinkedIdentitiesLinkedIdentityRoute,
    deleteApiUsersUserLinkedIdentitiesLinkedIdentityRouteHandler,
  )
  .openapi(getApiUsersUserNotificationsRoute, getApiUsersUserNotificationsRouteHandler)
  .openapi(
    deleteApiUsersUserNotificationsNotificationRoute,
    deleteApiUsersUserNotificationsNotificationRouteHandler,
  )
  .openapi(
    patchApiUsersUserNotificationsNotificationRoute,
    patchApiUsersUserNotificationsNotificationRouteHandler,
  )
  .openapi(
    getApiUsersUserPersonalAccessTokensRoute,
    getApiUsersUserPersonalAccessTokensRouteHandler,
  )
  .openapi(
    postApiUsersUserPersonalAccessTokensRoute,
    postApiUsersUserPersonalAccessTokensRouteHandler,
  )
  .openapi(
    deleteApiUsersUserPersonalAccessTokensPersonalAccessTokenRoute,
    deleteApiUsersUserPersonalAccessTokensPersonalAccessTokenRouteHandler,
  )
  .openapi(getApiUsersUserSettingsRoute, getApiUsersUserSettingsRouteHandler)
  .openapi(getApiUsersUserSettingsSettingRoute, getApiUsersUserSettingsSettingRouteHandler)
  .openapi(patchApiUsersUserSettingsSettingRoute, patchApiUsersUserSettingsSettingRouteHandler)
  .openapi(getApiUsersUserSpaceInvitationsRoute, getApiUsersUserSpaceInvitationsRouteHandler)
  .openapi(getApiUsersUserStatsRoute, getApiUsersUserStatsRouteHandler)
  .openapi(getApiUsersUserUsageRoute, getApiUsersUserUsageRouteHandler)
  .openapi(getApiUsersUserViewsRoute, getApiUsersUserViewsRouteHandler)
  .openapi(postApiUsersUserViewsRoute, postApiUsersUserViewsRouteHandler)
  .openapi(getApiUsersUserViewsViewRoute, getApiUsersUserViewsViewRouteHandler)
  .openapi(deleteApiUsersUserViewsViewRoute, deleteApiUsersUserViewsViewRouteHandler)
  .openapi(patchApiUsersUserViewsViewRoute, patchApiUsersUserViewsViewRouteHandler)
  .openapi(postApiUsersUserViewsReorderRoute, postApiUsersUserViewsReorderRouteHandler)
  .openapi(getApiUsersUserWebhooksRoute, getApiUsersUserWebhooksRouteHandler)
  .openapi(postApiUsersUserWebhooksRoute, postApiUsersUserWebhooksRouteHandler)
  .openapi(deleteApiUsersUserWebhooksWebhookRoute, deleteApiUsersUserWebhooksWebhookRouteHandler)
  .openapi(patchApiUsersUserWebhooksWebhookRoute, patchApiUsersUserWebhooksWebhookRouteHandler)
  .openapi(
    getApiUsersUserWebhooksWebhookGetSigningSecretRoute,
    getApiUsersUserWebhooksWebhookGetSigningSecretRouteHandler,
  )
  .openapi(getApiUsersUserGetStatsRoute, getApiUsersUserGetStatsRouteHandler)
  .openapi(postApiUsersUserImportMemosRoute, postApiUsersUserImportMemosRouteHandler)
  .openapi(postApiUsersBatchGetRoute, postApiUsersBatchGetRouteHandler)

export default app
