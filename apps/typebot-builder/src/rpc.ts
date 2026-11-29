import type { InferRequestType, ClientRequestOptions } from 'hono/client'
import { parseResponse } from 'hono/client'
import { client } from './client'

export async function getV1TypebotsTypebotIdLinkedTypebots(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['linkedTypebots']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.typebots[':typebotId'].linkedTypebots.$get(args, options))
}

export async function getV1TypebotsTypebotIdAnalyticsInDepthData(
  args: InferRequestType<
    (typeof client.v1.typebots)[':typebotId']['analytics']['inDepthData']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.v1.typebots[':typebotId'].analytics.inDepthData.$get(args, options),
  )
}

export async function getV1TypebotsTypebotIdAnalyticsStats(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['analytics']['stats']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.typebots[':typebotId'].analytics.stats.$get(args, options))
}

export async function patchV1WorkspacesWorkspaceIdSpacesSpaceId(
  args: InferRequestType<
    (typeof client.v1.workspaces)[':workspaceId']['spaces'][':spaceId']['$patch']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.v1.workspaces[':workspaceId'].spaces[':spaceId'].$patch(args, options),
  )
}

export async function getV1Workspaces(options?: ClientRequestOptions) {
  return await parseResponse(client.v1.workspaces.$get(undefined, options))
}

export async function postV1Workspaces(
  args: InferRequestType<typeof client.v1.workspaces.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.workspaces.$post(args, options))
}

export async function getV1WorkspacesWorkspaceId(
  args: InferRequestType<(typeof client.v1.workspaces)[':workspaceId']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.workspaces[':workspaceId'].$get(args, options))
}

export async function deleteV1WorkspacesWorkspaceId(
  args: InferRequestType<(typeof client.v1.workspaces)[':workspaceId']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.workspaces[':workspaceId'].$delete(args, options))
}

export async function patchV1WorkspacesWorkspaceId(
  args: InferRequestType<(typeof client.v1.workspaces)[':workspaceId']['$patch']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.workspaces[':workspaceId'].$patch(args, options))
}

export async function getV1WorkspacesWorkspaceIdMembers(
  args: InferRequestType<(typeof client.v1.workspaces)[':workspaceId']['members']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.workspaces[':workspaceId'].members.$get(args, options))
}

export async function getV1WorkspacesWorkspaceIdInvitations(
  args: InferRequestType<(typeof client.v1.workspaces)[':workspaceId']['invitations']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.workspaces[':workspaceId'].invitations.$get(args, options))
}

export async function getV1Typebots(
  args: InferRequestType<typeof client.v1.typebots.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.typebots.$get(args, options))
}

export async function postV1Typebots(
  args: InferRequestType<typeof client.v1.typebots.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.typebots.$post(args, options))
}

export async function getV1TypebotsTypebotId(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.typebots[':typebotId'].$get(args, options))
}

export async function deleteV1TypebotsTypebotId(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.typebots[':typebotId'].$delete(args, options))
}

export async function patchV1TypebotsTypebotId(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['$patch']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.typebots[':typebotId'].$patch(args, options))
}

export async function postV1TypebotsTypebotIdPublish(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['publish']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.typebots[':typebotId'].publish.$post(args, options))
}

export async function postV1TypebotsTypebotIdUnpublish(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['unpublish']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.typebots[':typebotId'].unpublish.$post(args, options))
}

export async function getV1TypebotsTypebotIdPublishedTypebot(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['publishedTypebot']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.typebots[':typebotId'].publishedTypebot.$get(args, options))
}

export async function postV1TypebotsImport(
  args: InferRequestType<typeof client.v1.typebots.import.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.typebots.import.$post(args, options))
}

export async function getV1TypebotsTypebotIdWebhookBlocks(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['webhookBlocks']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.typebots[':typebotId'].webhookBlocks.$get(args, options))
}

export async function getV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExample(
  args: InferRequestType<
    (typeof client.v1.typebots)[':typebotId']['webhookBlocks'][':blockId']['getResultExample']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.v1.typebots[':typebotId'].webhookBlocks[':blockId'].getResultExample.$get(args, options),
  )
}

export async function postV1TypebotsTypebotIdWebhookBlocksBlockIdSubscribe(
  args: InferRequestType<
    (typeof client.v1.typebots)[':typebotId']['webhookBlocks'][':blockId']['subscribe']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.v1.typebots[':typebotId'].webhookBlocks[':blockId'].subscribe.$post(args, options),
  )
}

export async function postV1TypebotsTypebotIdWebhookBlocksBlockIdUnsubscribe(
  args: InferRequestType<
    (typeof client.v1.typebots)[':typebotId']['webhookBlocks'][':blockId']['unsubscribe']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.v1.typebots[':typebotId'].webhookBlocks[':blockId'].unsubscribe.$post(args, options),
  )
}

export async function getV1TypebotsTypebotIdResults(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['results']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.typebots[':typebotId'].results.$get(args, options))
}

export async function deleteV1TypebotsTypebotIdResults(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['results']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.typebots[':typebotId'].results.$delete(args, options))
}

export async function getV1TypebotsTypebotIdResultsResultId(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['results'][':resultId']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.v1.typebots[':typebotId'].results[':resultId'].$get(args, options),
  )
}

export async function getV1TypebotsTypebotIdResultsResultIdTranscript(
  args: InferRequestType<
    (typeof client.v1.typebots)[':typebotId']['results'][':resultId']['transcript']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.v1.typebots[':typebotId'].results[':resultId'].transcript.$get(args, options),
  )
}

export async function getV1TypebotsTypebotIdResultsResultIdLogs(
  args: InferRequestType<
    (typeof client.v1.typebots)[':typebotId']['results'][':resultId']['logs']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.v1.typebots[':typebotId'].results[':resultId'].logs.$get(args, options),
  )
}

export async function getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileName(
  args: InferRequestType<
    (typeof client.typebots)[':typebotId']['results'][':resultId']['blocks'][':blockId'][':fileName']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.typebots[':typebotId'].results[':resultId'].blocks[':blockId'][':fileName'].$get(
      args,
      options,
    ),
  )
}

export async function getV1ThemeTemplates(
  args: InferRequestType<typeof client.v1.themeTemplates.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.themeTemplates.$get(args, options))
}

export async function putV1ThemeTemplatesThemeTemplateId(
  args: InferRequestType<(typeof client.v1.themeTemplates)[':themeTemplateId']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.themeTemplates[':themeTemplateId'].$put(args, options))
}

export async function deleteV1ThemeTemplatesThemeTemplateId(
  args: InferRequestType<(typeof client.v1.themeTemplates)[':themeTemplateId']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.themeTemplates[':themeTemplateId'].$delete(args, options))
}

export async function getV1TypebotsTypebotIdCollaborators(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['collaborators']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.typebots[':typebotId'].collaborators.$get(args, options))
}

export async function getV1CustomDomains(
  args: InferRequestType<(typeof client.v1)['custom-domains']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['custom-domains'].$get(args, options))
}

export async function postV1CustomDomains(
  args: InferRequestType<(typeof client.v1)['custom-domains']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['custom-domains'].$post(args, options))
}

export async function deleteV1CustomDomainsName(
  args: InferRequestType<(typeof client.v1)['custom-domains'][':name']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['custom-domains'][':name'].$delete(args, options))
}

export async function getV1CustomDomainsNameVerify(
  args: InferRequestType<(typeof client.v1)['custom-domains'][':name']['verify']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1['custom-domains'][':name'].verify.$get(args, options))
}

export async function getV1WhatsappPreviewWebhook(
  args: InferRequestType<typeof client.v1.whatsapp.preview.webhook.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.whatsapp.preview.webhook.$get(args, options))
}

export async function postV1WhatsappPreviewWebhook(
  args: InferRequestType<typeof client.v1.whatsapp.preview.webhook.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.whatsapp.preview.webhook.$post(args, options))
}

export async function postV1TypebotsTypebotIdWhatsappStartPreview(
  args: InferRequestType<
    (typeof client.v1.typebots)[':typebotId']['whatsapp']['start-preview']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.v1.typebots[':typebotId'].whatsapp['start-preview'].$post(args, options),
  )
}

export async function getTypebotsTypebotIdWhatsappMediaMediaId(
  args: InferRequestType<
    (typeof client.typebots)[':typebotId']['whatsapp']['media'][':mediaId']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.typebots[':typebotId'].whatsapp.media[':mediaId'].$get(args, options),
  )
}

export async function getTypebotsTypebotIdWhatsappMediaPreviewMediaId(
  args: InferRequestType<
    (typeof client.typebots)[':typebotId']['whatsapp']['media']['preview'][':mediaId']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.typebots[':typebotId'].whatsapp.media.preview[':mediaId'].$get(args, options),
  )
}

export async function getV1FoldersFolderId(
  args: InferRequestType<(typeof client.v1.folders)[':folderId']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.folders[':folderId'].$get(args, options))
}

export async function deleteV1FoldersFolderId(
  args: InferRequestType<(typeof client.v1.folders)[':folderId']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.folders[':folderId'].$delete(args, options))
}

export async function patchV1FoldersFolderId(
  args: InferRequestType<(typeof client.v1.folders)[':folderId']['$patch']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.folders[':folderId'].$patch(args, options))
}

export async function getV1Folders(
  args: InferRequestType<typeof client.v1.folders.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.folders.$get(args, options))
}

export async function postV1Folders(
  args: InferRequestType<typeof client.v1.folders.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.folders.$post(args, options))
}

export async function postEmailsUnsubscribe(
  args: InferRequestType<typeof client.emails.unsubscribe.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.emails.unsubscribe.$post(args, options))
}

export async function postEmailsUnsubscribeResubscribe(
  args: InferRequestType<typeof client.emails.unsubscribe.resubscribe.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.emails.unsubscribe.resubscribe.$post(args, options))
}

export async function patchV1UsersMe(
  args: InferRequestType<typeof client.v1.users.me.$patch>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.users.me.$patch(args, options))
}

export async function getV1UsersMeApiTokens(options?: ClientRequestOptions) {
  return await parseResponse(client.v1.users.me['api-tokens'].$get(undefined, options))
}

export async function postV1UsersMeApiTokens(
  args: InferRequestType<(typeof client.v1.users.me)['api-tokens']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.users.me['api-tokens'].$post(args, options))
}

export async function deleteV1UsersMeApiTokensTokenId(
  args: InferRequestType<(typeof client.v1.users.me)['api-tokens'][':tokenId']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.users.me['api-tokens'][':tokenId'].$delete(args, options))
}

export async function postMockFail(options?: ClientRequestOptions) {
  return await parseResponse(client.mock.fail.$post(undefined, options))
}

export async function postMockMirrorBody(options?: ClientRequestOptions) {
  return await parseResponse(client.mock['mirror-body'].$post(undefined, options))
}

export async function getS3PrivateRest(
  args: InferRequestType<(typeof client.s3.private)[':rest']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.s3.private[':rest'].$get(args, options))
}

export async function postV3GenerateUploadUrl(
  args: InferRequestType<(typeof client.v3)['generate-upload-url']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v3['generate-upload-url'].$post(args, options))
}

export async function getCredentialsGoogleSheetsConsentUrl(
  args: InferRequestType<(typeof client.credentials)['google-sheets']['consent-url']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.credentials['google-sheets']['consent-url'].$get(args, options))
}

export async function getCredentialsGoogleSheetsCallback(
  args: InferRequestType<(typeof client.credentials)['google-sheets']['callback']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.credentials['google-sheets'].callback.$get(args, options))
}

export async function postResendWebhook(
  args: InferRequestType<typeof client.resend.webhook.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.resend.webhook.$post(args, options))
}

export async function postV1SessionsSessionIdContinueChat(
  args: InferRequestType<(typeof client.v1.sessions)[':sessionId']['continueChat']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.sessions[':sessionId'].continueChat.$post(args, options))
}

export async function postV1TypebotsTypebotIdPreviewStartChat(
  args: InferRequestType<
    (typeof client.v1.typebots)[':typebotId']['preview']['startChat']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.v1.typebots[':typebotId'].preview.startChat.$post(args, options),
  )
}

export async function postV1TemplatesTemplateSlugPreviewStartChat(
  args: InferRequestType<
    (typeof client.v1.templates)[':templateSlug']['preview']['startChat']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.v1.templates[':templateSlug'].preview.startChat.$post(args, options),
  )
}

export async function getBlockTypeOauthAuthorize(
  args: InferRequestType<(typeof client)[':blockType']['oauth']['authorize']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client[':blockType'].oauth.authorize.$get(args, options))
}

export async function postStripeWebhook(
  args: InferRequestType<typeof client.stripe.webhook.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.stripe.webhook.$post(args, options))
}

export async function getV1BillingUsage(
  args: InferRequestType<typeof client.v1.billing.usage.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.billing.usage.$get(args, options))
}

export async function getV1BillingInvoices(
  args: InferRequestType<typeof client.v1.billing.invoices.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.billing.invoices.$get(args, options))
}
