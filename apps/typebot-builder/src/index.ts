import { OpenAPIHono } from '@hono/zod-openapi'
import {
  getV1TypebotsTypebotIdLinkedTypebotsRoute,
  getV1TypebotsTypebotIdAnalyticsInDepthDataRoute,
  getV1TypebotsTypebotIdAnalyticsStatsRoute,
  patchV1WorkspacesWorkspaceIdSpacesSpaceIdRoute,
  getV1WorkspacesRoute,
  postV1WorkspacesRoute,
  getV1WorkspacesWorkspaceIdRoute,
  patchV1WorkspacesWorkspaceIdRoute,
  deleteV1WorkspacesWorkspaceIdRoute,
  getV1WorkspacesWorkspaceIdMembersRoute,
  getV1WorkspacesWorkspaceIdInvitationsRoute,
  postV1TypebotsRoute,
  getV1TypebotsRoute,
  getV1TypebotsTypebotIdRoute,
  patchV1TypebotsTypebotIdRoute,
  deleteV1TypebotsTypebotIdRoute,
  postV1TypebotsTypebotIdPublishRoute,
  postV1TypebotsTypebotIdUnpublishRoute,
  getV1TypebotsTypebotIdPublishedTypebotRoute,
  postV1TypebotsImportRoute,
  getV1TypebotsTypebotIdWebhookBlocksRoute,
  getV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExampleRoute,
  postV1TypebotsTypebotIdWebhookBlocksBlockIdSubscribeRoute,
  postV1TypebotsTypebotIdWebhookBlocksBlockIdUnsubscribeRoute,
  getV1TypebotsTypebotIdResultsRoute,
  deleteV1TypebotsTypebotIdResultsRoute,
  getV1TypebotsTypebotIdResultsResultIdRoute,
  getV1TypebotsTypebotIdResultsResultIdTranscriptRoute,
  getV1TypebotsTypebotIdResultsResultIdLogsRoute,
  getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileNameRoute,
  getV1ThemeTemplatesRoute,
  putV1ThemeTemplatesThemeTemplateIdRoute,
  deleteV1ThemeTemplatesThemeTemplateIdRoute,
  getV1TypebotsTypebotIdCollaboratorsRoute,
  postV1CustomDomainsRoute,
  getV1CustomDomainsRoute,
  deleteV1CustomDomainsNameRoute,
  getV1CustomDomainsNameVerifyRoute,
  postV1WhatsappPreviewWebhookRoute,
  getV1WhatsappPreviewWebhookRoute,
  postV1TypebotsTypebotIdWhatsappStartPreviewRoute,
  getTypebotsTypebotIdWhatsappMediaMediaIdRoute,
  getTypebotsTypebotIdWhatsappMediaPreviewMediaIdRoute,
  getV1FoldersFolderIdRoute,
  patchV1FoldersFolderIdRoute,
  deleteV1FoldersFolderIdRoute,
  postV1FoldersRoute,
  getV1FoldersRoute,
  postEmailsUnsubscribeRoute,
  postEmailsUnsubscribeResubscribeRoute,
  patchV1UsersMeRoute,
  getV1UsersMeApiTokensRoute,
  postV1UsersMeApiTokensRoute,
  deleteV1UsersMeApiTokensTokenIdRoute,
  postMockFailRoute,
  postMockMirrorBodyRoute,
  getS3PrivateRestRoute,
  postV3GenerateUploadUrlRoute,
  getCredentialsGoogleSheetsConsentUrlRoute,
  getCredentialsGoogleSheetsCallbackRoute,
  postResendWebhookRoute,
  postV1SessionsSessionIdContinueChatRoute,
  postV1TypebotsTypebotIdPreviewStartChatRoute,
  postV1TemplatesTemplateSlugPreviewStartChatRoute,
  getBlockTypeOauthAuthorizeRoute,
  postStripeWebhookRoute,
  getV1BillingUsageRoute,
  getV1BillingInvoicesRoute,
} from './routes'
import {
  getV1TypebotsTypebotIdLinkedTypebotsRouteHandler,
  getV1TypebotsTypebotIdAnalyticsInDepthDataRouteHandler,
  getV1TypebotsTypebotIdAnalyticsStatsRouteHandler,
  patchV1WorkspacesWorkspaceIdSpacesSpaceIdRouteHandler,
  getV1WorkspacesRouteHandler,
  postV1WorkspacesRouteHandler,
  getV1WorkspacesWorkspaceIdRouteHandler,
  patchV1WorkspacesWorkspaceIdRouteHandler,
  deleteV1WorkspacesWorkspaceIdRouteHandler,
  getV1WorkspacesWorkspaceIdMembersRouteHandler,
  getV1WorkspacesWorkspaceIdInvitationsRouteHandler,
  postV1TypebotsRouteHandler,
  getV1TypebotsRouteHandler,
  getV1TypebotsTypebotIdRouteHandler,
  patchV1TypebotsTypebotIdRouteHandler,
  deleteV1TypebotsTypebotIdRouteHandler,
  postV1TypebotsTypebotIdPublishRouteHandler,
  postV1TypebotsTypebotIdUnpublishRouteHandler,
  getV1TypebotsTypebotIdPublishedTypebotRouteHandler,
  postV1TypebotsImportRouteHandler,
  getV1TypebotsTypebotIdWebhookBlocksRouteHandler,
  getV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExampleRouteHandler,
  postV1TypebotsTypebotIdWebhookBlocksBlockIdSubscribeRouteHandler,
  postV1TypebotsTypebotIdWebhookBlocksBlockIdUnsubscribeRouteHandler,
  getV1TypebotsTypebotIdResultsRouteHandler,
  deleteV1TypebotsTypebotIdResultsRouteHandler,
  getV1TypebotsTypebotIdResultsResultIdRouteHandler,
  getV1TypebotsTypebotIdResultsResultIdTranscriptRouteHandler,
  getV1TypebotsTypebotIdResultsResultIdLogsRouteHandler,
  getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileNameRouteHandler,
  getV1ThemeTemplatesRouteHandler,
  putV1ThemeTemplatesThemeTemplateIdRouteHandler,
  deleteV1ThemeTemplatesThemeTemplateIdRouteHandler,
  getV1TypebotsTypebotIdCollaboratorsRouteHandler,
  postV1CustomDomainsRouteHandler,
  getV1CustomDomainsRouteHandler,
  deleteV1CustomDomainsNameRouteHandler,
  getV1CustomDomainsNameVerifyRouteHandler,
  postV1WhatsappPreviewWebhookRouteHandler,
  getV1WhatsappPreviewWebhookRouteHandler,
  postV1TypebotsTypebotIdWhatsappStartPreviewRouteHandler,
  getTypebotsTypebotIdWhatsappMediaMediaIdRouteHandler,
  getTypebotsTypebotIdWhatsappMediaPreviewMediaIdRouteHandler,
  getV1FoldersFolderIdRouteHandler,
  patchV1FoldersFolderIdRouteHandler,
  deleteV1FoldersFolderIdRouteHandler,
  postV1FoldersRouteHandler,
  getV1FoldersRouteHandler,
  postEmailsUnsubscribeRouteHandler,
  postEmailsUnsubscribeResubscribeRouteHandler,
  patchV1UsersMeRouteHandler,
  getV1UsersMeApiTokensRouteHandler,
  postV1UsersMeApiTokensRouteHandler,
  deleteV1UsersMeApiTokensTokenIdRouteHandler,
  postMockFailRouteHandler,
  postMockMirrorBodyRouteHandler,
  getS3PrivateRestRouteHandler,
  postV3GenerateUploadUrlRouteHandler,
  getCredentialsGoogleSheetsConsentUrlRouteHandler,
  getCredentialsGoogleSheetsCallbackRouteHandler,
  postResendWebhookRouteHandler,
  postV1SessionsSessionIdContinueChatRouteHandler,
  postV1TypebotsTypebotIdPreviewStartChatRouteHandler,
  postV1TemplatesTemplateSlugPreviewStartChatRouteHandler,
  getBlockTypeOauthAuthorizeRouteHandler,
  postStripeWebhookRouteHandler,
  getV1BillingUsageRouteHandler,
  getV1BillingInvoicesRouteHandler,
} from './handlers'

const app = new OpenAPIHono()

export const api = app
  .openapi(
    getV1TypebotsTypebotIdLinkedTypebotsRoute,
    getV1TypebotsTypebotIdLinkedTypebotsRouteHandler,
  )
  .openapi(
    getV1TypebotsTypebotIdAnalyticsInDepthDataRoute,
    getV1TypebotsTypebotIdAnalyticsInDepthDataRouteHandler,
  )
  .openapi(
    getV1TypebotsTypebotIdAnalyticsStatsRoute,
    getV1TypebotsTypebotIdAnalyticsStatsRouteHandler,
  )
  .openapi(
    patchV1WorkspacesWorkspaceIdSpacesSpaceIdRoute,
    patchV1WorkspacesWorkspaceIdSpacesSpaceIdRouteHandler,
  )
  .openapi(getV1WorkspacesRoute, getV1WorkspacesRouteHandler)
  .openapi(postV1WorkspacesRoute, postV1WorkspacesRouteHandler)
  .openapi(getV1WorkspacesWorkspaceIdRoute, getV1WorkspacesWorkspaceIdRouteHandler)
  .openapi(patchV1WorkspacesWorkspaceIdRoute, patchV1WorkspacesWorkspaceIdRouteHandler)
  .openapi(deleteV1WorkspacesWorkspaceIdRoute, deleteV1WorkspacesWorkspaceIdRouteHandler)
  .openapi(getV1WorkspacesWorkspaceIdMembersRoute, getV1WorkspacesWorkspaceIdMembersRouteHandler)
  .openapi(
    getV1WorkspacesWorkspaceIdInvitationsRoute,
    getV1WorkspacesWorkspaceIdInvitationsRouteHandler,
  )
  .openapi(postV1TypebotsRoute, postV1TypebotsRouteHandler)
  .openapi(getV1TypebotsRoute, getV1TypebotsRouteHandler)
  .openapi(getV1TypebotsTypebotIdRoute, getV1TypebotsTypebotIdRouteHandler)
  .openapi(patchV1TypebotsTypebotIdRoute, patchV1TypebotsTypebotIdRouteHandler)
  .openapi(deleteV1TypebotsTypebotIdRoute, deleteV1TypebotsTypebotIdRouteHandler)
  .openapi(postV1TypebotsTypebotIdPublishRoute, postV1TypebotsTypebotIdPublishRouteHandler)
  .openapi(postV1TypebotsTypebotIdUnpublishRoute, postV1TypebotsTypebotIdUnpublishRouteHandler)
  .openapi(
    getV1TypebotsTypebotIdPublishedTypebotRoute,
    getV1TypebotsTypebotIdPublishedTypebotRouteHandler,
  )
  .openapi(postV1TypebotsImportRoute, postV1TypebotsImportRouteHandler)
  .openapi(
    getV1TypebotsTypebotIdWebhookBlocksRoute,
    getV1TypebotsTypebotIdWebhookBlocksRouteHandler,
  )
  .openapi(
    getV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExampleRoute,
    getV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExampleRouteHandler,
  )
  .openapi(
    postV1TypebotsTypebotIdWebhookBlocksBlockIdSubscribeRoute,
    postV1TypebotsTypebotIdWebhookBlocksBlockIdSubscribeRouteHandler,
  )
  .openapi(
    postV1TypebotsTypebotIdWebhookBlocksBlockIdUnsubscribeRoute,
    postV1TypebotsTypebotIdWebhookBlocksBlockIdUnsubscribeRouteHandler,
  )
  .openapi(getV1TypebotsTypebotIdResultsRoute, getV1TypebotsTypebotIdResultsRouteHandler)
  .openapi(deleteV1TypebotsTypebotIdResultsRoute, deleteV1TypebotsTypebotIdResultsRouteHandler)
  .openapi(
    getV1TypebotsTypebotIdResultsResultIdRoute,
    getV1TypebotsTypebotIdResultsResultIdRouteHandler,
  )
  .openapi(
    getV1TypebotsTypebotIdResultsResultIdTranscriptRoute,
    getV1TypebotsTypebotIdResultsResultIdTranscriptRouteHandler,
  )
  .openapi(
    getV1TypebotsTypebotIdResultsResultIdLogsRoute,
    getV1TypebotsTypebotIdResultsResultIdLogsRouteHandler,
  )
  .openapi(
    getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileNameRoute,
    getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileNameRouteHandler,
  )
  .openapi(getV1ThemeTemplatesRoute, getV1ThemeTemplatesRouteHandler)
  .openapi(putV1ThemeTemplatesThemeTemplateIdRoute, putV1ThemeTemplatesThemeTemplateIdRouteHandler)
  .openapi(
    deleteV1ThemeTemplatesThemeTemplateIdRoute,
    deleteV1ThemeTemplatesThemeTemplateIdRouteHandler,
  )
  .openapi(
    getV1TypebotsTypebotIdCollaboratorsRoute,
    getV1TypebotsTypebotIdCollaboratorsRouteHandler,
  )
  .openapi(postV1CustomDomainsRoute, postV1CustomDomainsRouteHandler)
  .openapi(getV1CustomDomainsRoute, getV1CustomDomainsRouteHandler)
  .openapi(deleteV1CustomDomainsNameRoute, deleteV1CustomDomainsNameRouteHandler)
  .openapi(getV1CustomDomainsNameVerifyRoute, getV1CustomDomainsNameVerifyRouteHandler)
  .openapi(postV1WhatsappPreviewWebhookRoute, postV1WhatsappPreviewWebhookRouteHandler)
  .openapi(getV1WhatsappPreviewWebhookRoute, getV1WhatsappPreviewWebhookRouteHandler)
  .openapi(
    postV1TypebotsTypebotIdWhatsappStartPreviewRoute,
    postV1TypebotsTypebotIdWhatsappStartPreviewRouteHandler,
  )
  .openapi(
    getTypebotsTypebotIdWhatsappMediaMediaIdRoute,
    getTypebotsTypebotIdWhatsappMediaMediaIdRouteHandler,
  )
  .openapi(
    getTypebotsTypebotIdWhatsappMediaPreviewMediaIdRoute,
    getTypebotsTypebotIdWhatsappMediaPreviewMediaIdRouteHandler,
  )
  .openapi(getV1FoldersFolderIdRoute, getV1FoldersFolderIdRouteHandler)
  .openapi(patchV1FoldersFolderIdRoute, patchV1FoldersFolderIdRouteHandler)
  .openapi(deleteV1FoldersFolderIdRoute, deleteV1FoldersFolderIdRouteHandler)
  .openapi(postV1FoldersRoute, postV1FoldersRouteHandler)
  .openapi(getV1FoldersRoute, getV1FoldersRouteHandler)
  .openapi(postEmailsUnsubscribeRoute, postEmailsUnsubscribeRouteHandler)
  .openapi(postEmailsUnsubscribeResubscribeRoute, postEmailsUnsubscribeResubscribeRouteHandler)
  .openapi(patchV1UsersMeRoute, patchV1UsersMeRouteHandler)
  .openapi(getV1UsersMeApiTokensRoute, getV1UsersMeApiTokensRouteHandler)
  .openapi(postV1UsersMeApiTokensRoute, postV1UsersMeApiTokensRouteHandler)
  .openapi(deleteV1UsersMeApiTokensTokenIdRoute, deleteV1UsersMeApiTokensTokenIdRouteHandler)
  .openapi(postMockFailRoute, postMockFailRouteHandler)
  .openapi(postMockMirrorBodyRoute, postMockMirrorBodyRouteHandler)
  .openapi(getS3PrivateRestRoute, getS3PrivateRestRouteHandler)
  .openapi(postV3GenerateUploadUrlRoute, postV3GenerateUploadUrlRouteHandler)
  .openapi(
    getCredentialsGoogleSheetsConsentUrlRoute,
    getCredentialsGoogleSheetsConsentUrlRouteHandler,
  )
  .openapi(getCredentialsGoogleSheetsCallbackRoute, getCredentialsGoogleSheetsCallbackRouteHandler)
  .openapi(postResendWebhookRoute, postResendWebhookRouteHandler)
  .openapi(
    postV1SessionsSessionIdContinueChatRoute,
    postV1SessionsSessionIdContinueChatRouteHandler,
  )
  .openapi(
    postV1TypebotsTypebotIdPreviewStartChatRoute,
    postV1TypebotsTypebotIdPreviewStartChatRouteHandler,
  )
  .openapi(
    postV1TemplatesTemplateSlugPreviewStartChatRoute,
    postV1TemplatesTemplateSlugPreviewStartChatRouteHandler,
  )
  .openapi(getBlockTypeOauthAuthorizeRoute, getBlockTypeOauthAuthorizeRouteHandler)
  .openapi(postStripeWebhookRoute, postStripeWebhookRouteHandler)
  .openapi(getV1BillingUsageRoute, getV1BillingUsageRouteHandler)
  .openapi(getV1BillingInvoicesRoute, getV1BillingInvoicesRouteHandler)

export default app
