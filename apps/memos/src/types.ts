type EmbeddingIndexStatus = {
  memoCount?: number
  indexedCount?: number
  lastFailureReason?: string
  lastFailureTime?: string
}
type GoogleProtobufAny = { '@type'?: string }
type Status = { code?: number; message?: string; details?: GoogleProtobufAny[] }
type AICapability = {
  kind?: 'AI_CAPABILITY_KIND_UNSPECIFIED' | 'TEXT_GENERATION' | 'TRANSCRIPTION' | 'EMBEDDING'
  suggestedModel?: string
}
type AIProviderTypeInfo = {
  type?:
    | 'AI_PROVIDER_TYPE_UNSPECIFIED'
    | 'OPENAI'
    | 'GEMINI'
    | 'ANTHROPIC'
    | 'DEEPSEEK'
    | 'OPENROUTER'
    | 'OLLAMA'
    | 'OPENAI_COMPATIBLE'
    | 'ANTHROPIC_COMPATIBLE'
  defaultEndpoint?: string
  apiKeyRequired?: boolean
  apiKeyUrl?: string
  local?: boolean
  capabilities?: AICapability[]
}
type ListAIProviderTypesResponse = { providerTypes?: AIProviderTypeInfo[] }
type ListAIProviderModelsResponse = { models?: string[] }
type SuggestTagsRequest = { content: string; candidateTags?: string[] }
type SuggestTagsResponse = { tags?: string[] }
type TranscriptionAudio = {
  content?: string
  uri?: string
  filename?: string
  contentType?: string
}
type TranscribeRequest = { audio: TranscriptionAudio }
type TranscribeResponse = { text?: string }
type MotionMedia = {
  family?: 'MOTION_MEDIA_FAMILY_UNSPECIFIED' | 'APPLE_LIVE_PHOTO' | 'ANDROID_MOTION_PHOTO'
  role?: 'MOTION_MEDIA_ROLE_UNSPECIFIED' | 'STILL' | 'VIDEO' | 'CONTAINER'
  groupId?: string
  presentationTimestampUs?: string
  hasEmbeddedVideo?: boolean
}
type MediaCaptureTime = { localDateTime?: string; utcOffset?: string }
type MediaLocation = { latitude?: number; longitude?: number; altitudeMeters?: number }
type PhotoMetadata = {
  captureTime?: MediaCaptureTime
  location?: MediaLocation
  sourceExifOrientation?: number
  cameraMake?: string
  cameraModel?: string
  lensModel?: string
  fNumber?: number
  exposureTimeSeconds?: number
  iso?: number
  focalLengthMm?: number
}
type VideoMetadata = { durationSeconds?: number }
type MediaMetadata = {
  width?: number
  height?: number
  photo?: PhotoMetadata
  video?: VideoMetadata
}
type Attachment = {
  name?: string
  creator?: string
  filename: string
  type: string
  content?: string
  externalLink?: string
  motionMedia?: MotionMedia
  mediaMetadata?: MediaMetadata
  memo?: string
  size?: string
  createTime?: string
}
type ListAttachmentsResponse = { attachments?: Attachment[]; nextPageToken?: string }
type BatchDeleteAttachmentsRequest = { names: string[] }
type UploadAttachmentSpec = {
  attachment: Attachment
  attachmentId?: string
  totalSize?: string
  replaceAttachment?: string
}
type UploadAttachmentRequest = {
  spec?: UploadAttachmentSpec
  uploadId?: string
  writeOffset: string
  data?: string
  finishWrite?: boolean
}
type UploadAttachmentResponse = {
  uploadId?: string
  committedSize?: string
  maxChunkSize?: number
  attachment?: Attachment
}
type User = {
  name?: string
  username: string
  displayName?: string
  email?: string
  avatarUrl?: string
  description?: string
  password?: string
  role: 'ROLE_UNSPECIFIED' | 'ADMIN' | 'USER'
  state: 'STATE_UNSPECIFIED' | 'NORMAL' | 'ARCHIVED'
  createTime?: string
  updateTime?: string
}
type GetCurrentUserResponse = { user?: User }
type RefreshTokenRequest = { [key: string]: unknown }
type RefreshTokenResponse = { accessToken?: string; accessTokenExpireTime?: string }
type SignInRequestPasswordCredentials = { username: string; password: string }
type SignInRequestSsoCredentials = {
  identityProvider: string
  code: string
  redirectUri: string
  codeVerifier?: string
}
type SignInRequest = {
  passwordCredentials?: SignInRequestPasswordCredentials
  ssoCredentials?: SignInRequestSsoCredentials
}
type SignInResponse = { user?: User; accessToken?: string; accessTokenExpireTime?: string }
type FieldMapping = {
  identifier?: string
  displayName?: string
  email?: string
  avatarUrl?: string
}
type OAuth2Config = {
  clientId?: string
  clientSecret?: string
  authUrl?: string
  tokenUrl?: string
  userInfoUrl?: string
  scopes?: string[]
  fieldMapping?: FieldMapping
}
type IdentityProviderConfig = { oauth2Config?: OAuth2Config }
type IdentityProvider = {
  name?: string
  type: 'TYPE_UNSPECIFIED' | 'OAUTH2'
  title: string
  identifierFilter?: string
  config: IdentityProviderConfig
}
type ListIdentityProvidersResponse = { identityProviders?: IdentityProvider[] }
type ConfigurationStatusManagedResource = {
  resource?: string
  source?: string
  managedFields?: string[]
  ignoredFields?: string[]
}
type ConfigurationStatus = {
  serial?: string
  configDigest?: string
  appliedBy?: string
  version?: string
  managedResources?: ConfigurationStatusManagedResource[]
  applyTime?: string
}
type InstanceProfileChallenge = { provider?: string; siteKey?: string }
type InstanceProfileAIFeatures = {
  transcription?: boolean
  tagSuggestions?: boolean
  semanticSearch?: boolean
}
type InstanceProfile = {
  version?: string
  commit?: string
  demo?: boolean
  instanceUrl?: string
  accessMode?:
    | 'INSTANCE_ACCESS_MODE_UNSPECIFIED'
    | 'INSTANCE_ACCESS_MODE_PRIVATE'
    | 'INSTANCE_ACCESS_MODE_PUBLIC'
  needsSetup?: boolean
  admin?: User
  challenge?: InstanceProfileChallenge
  aiFeatures?: InstanceProfileAIFeatures
}
type NotificationSettingEmailSetting = {
  enabled?: boolean
  smtpHost?: string
  smtpPort?: number
  smtpUsername?: string
  smtpPassword?: string
  useTls?: boolean
  useSsl?: boolean
  fromEmail?: string
  fromName?: string
  replyTo?: string
}
type TestInstanceEmailSettingRequest = {
  email?: NotificationSettingEmailSetting
  recipientEmail?: string
}
type BatchGetInstanceSettingsRequest = { names: string[] }
type GeneralSettingCustomProfile = { title?: string; description?: string; logoUrl?: string }
type InstanceSettingGeneralSetting = {
  customProfile?: GeneralSettingCustomProfile
  disallowUserRegistration?: boolean
  disallowPasswordAuth?: boolean
  disallowChangeUsername?: boolean
  disallowChangeNickname?: boolean
  weekStartDayOffset?: number
  additionalStyle?: string
  additionalScript?: string
}
type StorageS3Config = {
  endpoint?: string
  region?: string
  bucket?: string
  accessKeyId?: string
  accessKeySecret?: string
  usePathStyle?: boolean
  insecureSkipTlsVerify?: boolean
}
type InstanceSettingStorage = {
  id?: string
  name?: string
  type?: 'STORAGE_TYPE_UNSPECIFIED' | 'DATABASE' | 'LOCAL' | 'S3'
  s3Config?: StorageS3Config
}
type StorageSettingS3Config = {
  endpoint?: string
  region?: string
  bucket?: string
  accessKeyId?: string
  accessKeySecret?: string
  usePathStyle?: boolean
  insecureSkipTlsVerify?: boolean
}
type InstanceSettingStorageSetting = {
  storages?: InstanceSettingStorage[]
  defaultStorageId?: string
  filepathTemplate?: string
  storageType?: 'STORAGE_TYPE_UNSPECIFIED' | 'DATABASE' | 'LOCAL' | 'S3'
  s3Config?: StorageSettingS3Config
}
type Color = { red?: number; green?: number; blue?: number; alpha?: number }
type InstanceSettingTagMetadata = { backgroundColor?: Color; blurContent?: boolean }
type InstanceSettingTagsSetting = { tags?: { [key: string]: InstanceSettingTagMetadata } }
type InstanceSettingNotificationSetting = { email?: NotificationSettingEmailSetting }
type InstanceSettingAIProviderConfig = {
  id?: string
  title: string
  type:
    | 'AI_PROVIDER_TYPE_UNSPECIFIED'
    | 'OPENAI'
    | 'GEMINI'
    | 'ANTHROPIC'
    | 'DEEPSEEK'
    | 'OPENROUTER'
    | 'OLLAMA'
    | 'OPENAI_COMPATIBLE'
    | 'ANTHROPIC_COMPATIBLE'
  endpoint?: string
  apiKey?: string
  apiKeySet?: boolean
  apiKeyHint?: string
}
type InstanceSettingTranscriptionConfig = {
  providerId: string
  model: string
  language?: string
  prompt?: string
}
type InstanceSettingTextGenerationConfig = { providerId: string; model: string }
type InstanceSettingEmbeddingConfig = { providerId: string; model: string }
type InstanceSettingAISetting = {
  providers?: InstanceSettingAIProviderConfig[]
  transcription?: InstanceSettingTranscriptionConfig
  textGeneration?: InstanceSettingTextGenerationConfig
  embedding?: InstanceSettingEmbeddingConfig
}
type InstanceSettingAccessSetting = {
  accessMode?:
    | 'INSTANCE_ACCESS_MODE_UNSPECIFIED'
    | 'INSTANCE_ACCESS_MODE_PRIVATE'
    | 'INSTANCE_ACCESS_MODE_PUBLIC'
}
type UsageLimitsSettingUsageLimit = {
  users?: string[]
  allUsers?: boolean
  memoCount?: string
  memoContentBytes?: string
  storageBytes?: string
  uploadBytes?: string
}
type InstanceSettingUsageLimitsSetting = { limits?: UsageLimitsSettingUsageLimit[] }
type InstanceSetting = {
  name?: string
  generalSetting?: InstanceSettingGeneralSetting
  storageSetting?: InstanceSettingStorageSetting
  tagsSetting?: InstanceSettingTagsSetting
  notificationSetting?: InstanceSettingNotificationSetting
  aiSetting?: InstanceSettingAISetting
  accessSetting?: InstanceSettingAccessSetting
  usageLimitsSetting?: InstanceSettingUsageLimitsSetting
}
type BatchGetInstanceSettingsResponse = { instanceSettings?: InstanceSetting[] }
type InstanceStatsDatabaseStats = { driver?: string; sizeBytes?: string }
type InstanceStats = {
  database?: InstanceStatsDatabaseStats
  localStorageBytes?: string
  generatedTime?: string
}
type Location = { placeholder?: string; latitude?: number; longitude?: number }
type MemoRelationMemoRef = { name: string; snippet?: string }
type MemoRelation = {
  memo: MemoRelationMemoRef
  relatedMemo: MemoRelationMemoRef
  type: 'TYPE_UNSPECIFIED' | 'REFERENCE'
}
type Reaction = { name?: string; creator?: string; reactionType: string; createTime?: string }
type MemoProperty = {
  title?: string
  hasLink?: boolean
  hasCode?: boolean
  hasTaskList?: boolean
  hasIncompleteTasks?: boolean
  hasInlineImage?: boolean
}
type Memo = {
  name?: string
  creator?: string
  space?: string
  content: string
  location?: Location
  visibility: 'VISIBILITY_UNSPECIFIED' | 'PRIVATE' | 'PROTECTED' | 'PUBLIC' | 'SPACE'
  state: 'STATE_UNSPECIFIED' | 'NORMAL' | 'ARCHIVED'
  pinned?: boolean
  attachments?: Attachment[]
  relations?: MemoRelation[]
  reactions?: Reaction[]
  parent?: string
  tags?: string[]
  property?: MemoProperty
  snippet?: string
  createTime?: string
  updateTime?: string
  commentCount?: number
}
type ListMemosResponse = { memos?: Memo[]; nextPageToken?: string }
type LinkMetadata = { url?: string; title?: string; description?: string; image?: string }
type BatchGetLinkMetadataRequest = { urls: string[] }
type BatchGetLinkMetadataResponse = { linkMetadata?: LinkMetadata[] }
type ListMemoAttachmentsResponse = { attachments?: Attachment[]; nextPageToken?: string }
type SetMemoAttachmentsRequest = { name: string; attachments: Attachment[] }
type ListMemoReactionsResponse = { reactions?: Reaction[]; nextPageToken?: string }
type UpsertMemoReactionRequest = { parent: string; reaction: Reaction }
type ListMemoRelationsResponse = { relations?: MemoRelation[]; nextPageToken?: string }
type SetMemoRelationsRequest = { name: string; relations: MemoRelation[] }
type MemoShare = { name?: string; createTime?: string; expireTime?: string }
type ListMemoSharesResponse = { memoShares?: MemoShare[] }
type SemanticSearchMemosResponse = { memos?: Memo[]; nextPageToken?: string }
type SpaceIcon = { emoji?: string; lucide?: string }
type Space = {
  name?: string
  title: string
  description?: string
  icon?: SpaceIcon
  currentUserRole?: 'ROLE_UNSPECIFIED' | 'ADMIN' | 'USER'
  memberCount?: number
}
type ListSpacesResponse = { spaces?: Space[]; nextPageToken?: string }
type SpaceInvitation = {
  name?: string
  invitee: string
  role: 'ROLE_UNSPECIFIED' | 'ADMIN' | 'USER'
  space?: Space
}
type ListSpaceInvitationsResponse = { spaceInvitations?: SpaceInvitation[]; nextPageToken?: string }
type AcceptSpaceInvitationRequest = { name: string }
type SpaceMember = { name?: string; user: string; role: 'ROLE_UNSPECIFIED' | 'ADMIN' | 'USER' }
type DeclineSpaceInvitationRequest = { name: string }
type ListSpaceMembersResponse = { spaceMembers?: SpaceMember[]; nextPageToken?: string }
type ListUsersResponse = { users?: User[]; nextPageToken?: string }
type LinkedIdentity = { name?: string; identityProvider?: string; externalUid?: string }
type ListLinkedIdentitiesResponse = { linkedIdentities?: LinkedIdentity[] }
type CreateLinkedIdentityRequest = {
  parent: string
  identityProvider: string
  code: string
  redirectUri: string
  codeVerifier?: string
}
type UserNotificationMemoCommentPayload = {
  memo?: string
  relatedMemo?: string
  memoSnippet?: string
  relatedMemoSnippet?: string
}
type UserNotificationMemoMentionPayload = {
  memo?: string
  relatedMemo?: string
  memoSnippet?: string
  relatedMemoSnippet?: string
}
type UserNotificationSpaceInvitationPayload = {
  spaceInvitation?: string
  space?: Space
  role?: 'ROLE_UNSPECIFIED' | 'ADMIN' | 'USER'
  state?: 'STATE_UNSPECIFIED' | 'PENDING' | 'ACCEPTED'
}
type UserNotification = {
  name?: string
  sender?: string
  senderUser?: User
  type?: 'TYPE_UNSPECIFIED' | 'MEMO_COMMENT' | 'MEMO_MENTION' | 'SPACE_INVITATION'
  memoComment?: UserNotificationMemoCommentPayload
  memoMention?: UserNotificationMemoMentionPayload
  spaceInvitation?: UserNotificationSpaceInvitationPayload
  status?: 'STATUS_UNSPECIFIED' | 'UNREAD' | 'ARCHIVED'
  createTime?: string
}
type ListUserNotificationsResponse = { notifications?: UserNotification[]; nextPageToken?: string }
type PersonalAccessToken = {
  name?: string
  description?: string
  createTime?: string
  expireTime?: string
  lastUseTime?: string
}
type ListPersonalAccessTokensResponse = {
  personalAccessTokens?: PersonalAccessToken[]
  nextPageToken?: string
}
type CreatePersonalAccessTokenRequest = {
  parent: string
  description?: string
  expiresInDays?: number
}
type CreatePersonalAccessTokenResponse = {
  personalAccessToken?: PersonalAccessToken
  token?: string
}
type UserSettingGeneralSetting = {
  locale?: string
  memoVisibility?: string
  theme?: string
  saveMediaMetadata?: boolean
}
type UserWebhook = {
  name?: string
  displayName?: string
  url?: string
  signingSecret?: string
  signingSecretSet?: boolean
  createTime?: string
  updateTime?: string
}
type UserSettingWebhooksSetting = { webhooks?: UserWebhook[] }
type UserSettingTagMetadata = { backgroundColor?: Color; blurContent?: boolean }
type UserSettingTagsSetting = { tags?: { [key: string]: UserSettingTagMetadata } }
type UserSettingEditorSetting = { sourceMode?: boolean }
type UserSetting = {
  name?: string
  generalSetting?: UserSettingGeneralSetting
  webhooksSetting?: UserSettingWebhooksSetting
  tagsSetting?: UserSettingTagsSetting
  editorSetting?: UserSettingEditorSetting
}
type ListUserSettingsResponse = { userSettings?: UserSetting[]; nextPageToken?: string }
type ListUserSpaceInvitationsResponse = {
  spaceInvitations?: SpaceInvitation[]
  nextPageToken?: string
}
type UserStatsMemoTypeStats = {
  linkCount?: number
  codeCount?: number
  todoCount?: number
  undoCount?: number
}
type UserStats = {
  name?: string
  totalMemoCount?: number
  memoTypeStats?: UserStatsMemoTypeStats
  tagCounts?: { [key: string]: number }
  pinnedMemos?: string[]
  memoCreatedTimestamps?: string[]
  memoUpdatedTimestamps?: string[]
  attachmentStorageBytes?: string
}
type ListUserStatsResponse = { userStats?: UserStats[] }
type UserUsageLimits = {
  memoCount?: string
  memoContentBytes?: string
  storageBytes?: string
  uploadBytes?: string
}
type UserUsage = {
  name?: string
  memoCount?: string
  storageBytes?: string
  limits?: UserUsageLimits
  limitIndex?: number
}
type MemoViewIcon = { emoji?: string; lucide?: string }
type MemoView = { name?: string; title: string; filter: string; icon?: MemoViewIcon }
type ListMemoViewsResponse = { memoViews?: MemoView[] }
type ReorderMemoViewsRequest = { parent: string; names: string[] }
type ReorderMemoViewsResponse = { memoViews?: MemoView[] }
type ListUserWebhooksResponse = { webhooks?: UserWebhook[] }
type GetUserWebhookSigningSecretResponse = { signingSecret?: string }
type ImportMemosSpec = { totalSize?: string }
type ImportMemosRequest = {
  name: string
  spec?: ImportMemosSpec
  uploadId?: string
  writeOffset: string
  data?: string
  finishWrite?: boolean
  conflictPolicy?: 'CONFLICT_POLICY_UNSPECIFIED' | 'SKIP' | 'REPLACE' | 'DUPLICATE'
  validateOnly?: boolean
}
type ImportMemosIssue = { memoUid?: string; message?: string }
type ImportMemosPlan = {
  exportTime?: string
  exporter?: string
  generator?: string
  memoCount?: number
  attachmentCount?: number
  new?: number
  existing?: number
  renamed?: number
  warnings?: ImportMemosIssue[]
}
type ImportMemosReport = {
  created?: number
  updated?: number
  skipped?: number
  failed?: number
  warnings?: ImportMemosIssue[]
  failures?: ImportMemosIssue[]
}
type ImportMemosResponse = {
  uploadId?: string
  committedSize?: string
  maxChunkSize?: number
  plan?: ImportMemosPlan
  report?: ImportMemosReport
}
type BatchGetUsersRequest = { names: string[] }
type BatchGetUsersResponse = { users?: User[] }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/api/ai/embeddingIndexStatus': {
      $get:
        | { input: {}; output: EmbeddingIndexStatus; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Status; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/ai/providerTypes': {
      $get:
        | { input: {}; output: ListAIProviderTypesResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Status; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/ai/providers/:providerId/models': {
      $get:
        | {
            input: { param: { providerId: string } }
            output: ListAIProviderModelsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { providerId: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/ai:suggestTags': {
      $post:
        | {
            input: { json: SuggestTagsRequest }
            output: SuggestTagsResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: SuggestTagsRequest }; output: Status; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/ai:transcribe': {
      $post:
        | {
            input: { json: TranscribeRequest }
            output: TranscribeResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: TranscribeRequest }; output: Status; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/attachments': {
      $get:
        | {
            input: {
              query: { pageSize?: unknown; pageToken?: string; filter?: string; orderBy?: string }
            }
            output: ListAttachmentsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { pageSize?: unknown; pageToken?: string; filter?: string; orderBy?: string }
            }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { query: { attachmentId?: string } } & { json: Attachment }
            output: Attachment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { attachmentId?: string } } & { json: Attachment }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/attachments/:attachment': {
      $get:
        | {
            input: { param: { attachment: string } }
            output: Attachment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { attachment: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { attachment: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { attachment: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { attachment: string } } & { query: { updateMask?: string } } & {
              json: Attachment
            }
            output: Attachment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { attachment: string } } & { query: { updateMask?: string } } & {
              json: Attachment
            }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/attachments:batchDelete': {
      $post:
        | {
            input: { json: BatchDeleteAttachmentsRequest }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { json: BatchDeleteAttachmentsRequest }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/attachments:upload': {
      $post:
        | {
            input: { json: UploadAttachmentRequest }
            output: UploadAttachmentResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: UploadAttachmentRequest }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/auth/me': {
      $get:
        | { input: {}; output: GetCurrentUserResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Status; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/auth/refresh': {
      $post:
        | {
            input: { json: RefreshTokenRequest }
            output: RefreshTokenResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: RefreshTokenRequest }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/auth/signin': {
      $post:
        | {
            input: { json: SignInRequest }
            output: SignInResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: SignInRequest }; output: Status; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/auth/signout': {
      $post:
        | { input: {}; output: {}; outputFormat: string; status: 200 }
        | { input: {}; output: Status; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/identity-providers': {
      $get:
        | { input: {}; output: ListIdentityProvidersResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Status; outputFormat: 'json'; status: 200 }
      $post:
        | {
            input: { query: { identityProviderId?: string } } & { json: IdentityProvider }
            output: IdentityProvider
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { identityProviderId?: string } } & { json: IdentityProvider }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/identity-providers/:identity-provider': {
      $get:
        | {
            input: { param: { 'identity-provider': string } }
            output: IdentityProvider
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { 'identity-provider': string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { 'identity-provider': string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { 'identity-provider': string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { 'identity-provider': string } } & {
              query: { updateMask?: string }
            } & { json: IdentityProvider }
            output: IdentityProvider
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { 'identity-provider': string } } & {
              query: { updateMask?: string }
            } & { json: IdentityProvider }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/instance/configuration': {
      $get:
        | { input: {}; output: ConfigurationStatus; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Status; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/instance/profile': {
      $get:
        | { input: {}; output: InstanceProfile; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Status; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/instance/settings/notification:testEmail': {
      $post:
        | {
            input: { json: TestInstanceEmailSettingRequest }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { json: TestInstanceEmailSettingRequest }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/instance/settings:batchGet': {
      $post:
        | {
            input: { json: BatchGetInstanceSettingsRequest }
            output: BatchGetInstanceSettingsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: BatchGetInstanceSettingsRequest }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/instance/stats': {
      $get:
        | { input: {}; output: InstanceStats; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Status; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/instance/:instance/*': {
      $get:
        | {
            input: { param: { instance: string } }
            output: InstanceSetting
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { instance: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { instance: string } } & { query: { updateMask?: string } } & {
              json: InstanceSetting
            }
            output: InstanceSetting
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { instance: string } } & { query: { updateMask?: string } } & {
              json: InstanceSetting
            }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/memos': {
      $get:
        | {
            input: {
              query: {
                pageSize?: unknown
                pageToken?: string
                filter?: string
                orderBy?: string
                showDeleted?: string
                state?: 'STATE_UNSPECIFIED' | 'NORMAL' | 'ARCHIVED'
              }
            }
            output: ListMemosResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                pageSize?: unknown
                pageToken?: string
                filter?: string
                orderBy?: string
                showDeleted?: string
                state?: 'STATE_UNSPECIFIED' | 'NORMAL' | 'ARCHIVED'
              }
            }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { query: { memoId?: string } } & { json: Memo }
            output: Memo
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { memoId?: string } } & { json: Memo }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/memos/-/linkMetadata': {
      $get:
        | {
            input: { query: { url?: string } }
            output: LinkMetadata
            outputFormat: 'json'
            status: 200
          }
        | { input: { query: { url?: string } }; output: Status; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/memos/-/linkMetadata:batchGet': {
      $post:
        | {
            input: { json: BatchGetLinkMetadataRequest }
            output: BatchGetLinkMetadataResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: BatchGetLinkMetadataRequest }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/memos/:memo': {
      $get:
        | { input: { param: { memo: string } }; output: Memo; outputFormat: 'json'; status: 200 }
        | { input: { param: { memo: string } }; output: Status; outputFormat: 'json'; status: 200 }
      $delete:
        | {
            input: { param: { memo: string } } & { query: { force?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { memo: string } } & { query: { force?: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { memo: string } } & { query: { updateMask?: string } } & { json: Memo }
            output: Memo
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { memo: string } } & { query: { updateMask?: string } } & { json: Memo }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/memos/:memo/attachments': {
      $get:
        | {
            input: { param: { memo: string } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: ListMemoAttachmentsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { memo: string } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { memo: string } } & { json: SetMemoAttachmentsRequest }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { memo: string } } & { json: SetMemoAttachmentsRequest }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/memos/:memo/reactions': {
      $get:
        | {
            input: { param: { memo: string } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: ListMemoReactionsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { memo: string } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { memo: string } } & { json: UpsertMemoReactionRequest }
            output: Reaction
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { memo: string } } & { json: UpsertMemoReactionRequest }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/memos/:memo/reactions/:reaction': {
      $delete:
        | {
            input: { param: { memo: string; reaction: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { memo: string; reaction: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/memos/:memo/relations': {
      $get:
        | {
            input: { param: { memo: string } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: ListMemoRelationsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { memo: string } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { memo: string } } & { json: SetMemoRelationsRequest }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { memo: string } } & { json: SetMemoRelationsRequest }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/memos/:memo/shares': {
      $get:
        | {
            input: { param: { memo: string } }
            output: ListMemoSharesResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { memo: string } }; output: Status; outputFormat: 'json'; status: 200 }
      $post:
        | {
            input: { param: { memo: string } } & { json: MemoShare }
            output: MemoShare
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { memo: string } } & { json: MemoShare }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/memos/:memo/shares/:share': {
      $delete:
        | {
            input: { param: { memo: string; share: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { memo: string; share: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/memos:semanticSearch': {
      $get:
        | {
            input: {
              query: {
                query?: string
                pageSize?: unknown
                pageToken?: string
                filter?: string
                state?: 'STATE_UNSPECIFIED' | 'NORMAL' | 'ARCHIVED'
              }
            }
            output: SemanticSearchMemosResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                query?: string
                pageSize?: unknown
                pageToken?: string
                filter?: string
                state?: 'STATE_UNSPECIFIED' | 'NORMAL' | 'ARCHIVED'
              }
            }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/shares/:shareToken/memo': {
      $get:
        | {
            input: { param: { shareToken: string } }
            output: Memo
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { shareToken: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/spaces': {
      $get:
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: ListSpacesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { query: { spaceId?: string } } & { json: Space }
            output: Space
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { spaceId?: string } } & { json: Space }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/spaces/:space': {
      $get:
        | { input: { param: { space: string } }; output: Space; outputFormat: 'json'; status: 200 }
        | { input: { param: { space: string } }; output: Status; outputFormat: 'json'; status: 200 }
      $delete:
        | { input: { param: { space: string } }; output: {}; outputFormat: string; status: 200 }
        | { input: { param: { space: string } }; output: Status; outputFormat: 'json'; status: 200 }
      $patch:
        | {
            input: { param: { space: string } } & { query: { updateMask?: string } } & {
              json: Space
            }
            output: Space
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { space: string } } & { query: { updateMask?: string } } & {
              json: Space
            }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/spaces/:space/invitations': {
      $get:
        | {
            input: { param: { space: string } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: ListSpaceInvitationsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { space: string } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { space: string } } & { json: SpaceInvitation }
            output: SpaceInvitation
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { space: string } } & { json: SpaceInvitation }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/spaces/:space/invitations/:invitation': {
      $get:
        | {
            input: { param: { space: string; invitation: string } }
            output: SpaceInvitation
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { space: string; invitation: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { space: string; invitation: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { space: string; invitation: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/spaces/:space/invitations/:invitation:accept': {
      $post:
        | {
            input: { param: { space: string; invitation: string } } & {
              json: AcceptSpaceInvitationRequest
            }
            output: SpaceMember
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { space: string; invitation: string } } & {
              json: AcceptSpaceInvitationRequest
            }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/spaces/:space/invitations/:invitation:decline': {
      $post:
        | {
            input: { param: { space: string; invitation: string } } & {
              json: DeclineSpaceInvitationRequest
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { space: string; invitation: string } } & {
              json: DeclineSpaceInvitationRequest
            }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/spaces/:space/members': {
      $get:
        | {
            input: { param: { space: string } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: ListSpaceMembersResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { space: string } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/spaces/:space/members/:member': {
      $get:
        | {
            input: { param: { space: string; member: string } }
            output: SpaceMember
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { space: string; member: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { space: string; member: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { space: string; member: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { space: string; member: string } } & {
              query: { updateMask?: string }
            } & { json: SpaceMember }
            output: SpaceMember
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { space: string; member: string } } & {
              query: { updateMask?: string }
            } & { json: SpaceMember }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/users': {
      $get:
        | {
            input: {
              query: {
                pageSize?: unknown
                pageToken?: string
                filter?: string
                showDeleted?: string
              }
            }
            output: ListUsersResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                pageSize?: unknown
                pageToken?: string
                filter?: string
                showDeleted?: string
              }
            }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { query: { userId?: string; validateOnly?: string; requestId?: string } } & {
              json: User
            }
            output: User
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { userId?: string; validateOnly?: string; requestId?: string } } & {
              json: User
            }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/users/:user': {
      $get:
        | {
            input: { param: { user: string } } & { query: { readMask?: string } }
            output: User
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user: string } } & { query: { readMask?: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { user: string } } & { query: { force?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { user: string } } & { query: { force?: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { user: string } } & {
              query: { updateMask?: string; allowMissing?: string }
            } & { json: User }
            output: User
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user: string } } & {
              query: { updateMask?: string; allowMissing?: string }
            } & { json: User }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/users/:user/linkedIdentities': {
      $get:
        | {
            input: { param: { user: string } }
            output: ListLinkedIdentitiesResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { user: string } }; output: Status; outputFormat: 'json'; status: 200 }
      $post:
        | {
            input: { param: { user: string } } & { json: CreateLinkedIdentityRequest }
            output: LinkedIdentity
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user: string } } & { json: CreateLinkedIdentityRequest }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/users/:user/linkedIdentities/:linkedIdentity': {
      $get:
        | {
            input: { param: { user: string; linkedIdentity: string } }
            output: LinkedIdentity
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user: string; linkedIdentity: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { user: string; linkedIdentity: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { user: string; linkedIdentity: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/users/:user/notifications': {
      $get:
        | {
            input: { param: { user: string } } & {
              query: { pageSize?: unknown; pageToken?: string; filter?: string }
            }
            output: ListUserNotificationsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user: string } } & {
              query: { pageSize?: unknown; pageToken?: string; filter?: string }
            }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/users/:user/notifications/:notification': {
      $delete:
        | {
            input: { param: { user: string; notification: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { user: string; notification: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { user: string; notification: string } } & {
              query: { updateMask?: string }
            } & { json: UserNotification }
            output: UserNotification
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user: string; notification: string } } & {
              query: { updateMask?: string }
            } & { json: UserNotification }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/users/:user/personalAccessTokens': {
      $get:
        | {
            input: { param: { user: string } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: ListPersonalAccessTokensResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user: string } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { user: string } } & { json: CreatePersonalAccessTokenRequest }
            output: CreatePersonalAccessTokenResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user: string } } & { json: CreatePersonalAccessTokenRequest }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/users/:user/personalAccessTokens/:personalAccessToken': {
      $delete:
        | {
            input: { param: { user: string; personalAccessToken: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { user: string; personalAccessToken: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/users/:user/settings': {
      $get:
        | {
            input: { param: { user: string } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: ListUserSettingsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user: string } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/users/:user/settings/:setting': {
      $get:
        | {
            input: { param: { user: string; setting: string } }
            output: UserSetting
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user: string; setting: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { user: string; setting: string } } & {
              query: { updateMask?: string }
            } & { json: UserSetting }
            output: UserSetting
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user: string; setting: string } } & {
              query: { updateMask?: string }
            } & { json: UserSetting }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/users/:user/spaceInvitations': {
      $get:
        | {
            input: { param: { user: string } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: ListUserSpaceInvitationsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user: string } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/users/:user/stats': {
      $get:
        | {
            input: { param: { user: string } } & {
              query: { filter?: string; state?: 'STATE_UNSPECIFIED' | 'NORMAL' | 'ARCHIVED' }
            }
            output: ListUserStatsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user: string } } & {
              query: { filter?: string; state?: 'STATE_UNSPECIFIED' | 'NORMAL' | 'ARCHIVED' }
            }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/users/:user/usage': {
      $get:
        | {
            input: { param: { user: string } }
            output: UserUsage
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { user: string } }; output: Status; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/users/:user/views': {
      $get:
        | {
            input: { param: { user: string } }
            output: ListMemoViewsResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { user: string } }; output: Status; outputFormat: 'json'; status: 200 }
      $post:
        | {
            input: { param: { user: string } } & { query: { validateOnly?: string } } & {
              json: MemoView
            }
            output: MemoView
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user: string } } & { query: { validateOnly?: string } } & {
              json: MemoView
            }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/users/:user/views/:view': {
      $get:
        | {
            input: { param: { user: string; view: string } }
            output: MemoView
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user: string; view: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { user: string; view: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { user: string; view: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { user: string; view: string } } & {
              query: { updateMask?: string }
            } & { json: MemoView }
            output: MemoView
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user: string; view: string } } & {
              query: { updateMask?: string }
            } & { json: MemoView }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/users/:user/views:reorder': {
      $post:
        | {
            input: { param: { user: string } } & { json: ReorderMemoViewsRequest }
            output: ReorderMemoViewsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user: string } } & { json: ReorderMemoViewsRequest }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/users/:user/webhooks': {
      $get:
        | {
            input: { param: { user: string } }
            output: ListUserWebhooksResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { user: string } }; output: Status; outputFormat: 'json'; status: 200 }
      $post:
        | {
            input: { param: { user: string } } & { json: UserWebhook }
            output: UserWebhook
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user: string } } & { json: UserWebhook }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/users/:user/webhooks/:webhook': {
      $delete:
        | {
            input: { param: { user: string; webhook: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { user: string; webhook: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { user: string; webhook: string } } & {
              query: { updateMask?: string }
            } & { json: UserWebhook }
            output: UserWebhook
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user: string; webhook: string } } & {
              query: { updateMask?: string }
            } & { json: UserWebhook }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/users/:user/webhooks/:webhook:getSigningSecret': {
      $get:
        | {
            input: { param: { user: string; webhook: string } }
            output: GetUserWebhookSigningSecretResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user: string; webhook: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/users/:user:getStats': {
      $get:
        | {
            input: { param: { user: string } } & { query: { filter?: string } }
            output: UserStats
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user: string } } & { query: { filter?: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/users/:user:importMemos': {
      $post:
        | {
            input: { param: { user: string } } & { json: ImportMemosRequest }
            output: ImportMemosResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user: string } } & { json: ImportMemosRequest }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/users:batchGet': {
      $post:
        | {
            input: { json: BatchGetUsersRequest }
            output: BatchGetUsersResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: BatchGetUsersRequest }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  },
  '/'
>
export default routes
