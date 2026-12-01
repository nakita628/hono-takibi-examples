type PostOAuth2Token = {
  grant_type:
    | 'authorization_code'
    | 'refresh_token'
    | 'client_credentials'
    | 'urn:ietf:params:oauth:grant-type:jwt-bearer'
    | 'urn:ietf:params:oauth:grant-type:token-exchange'
  client_id?: string
  client_secret?: string
  code?: string
  refresh_token?: string
  assertion?: string
  subject_token?: string
  subject_token_type?: 'urn:ietf:params:oauth:token-type:access_token'
  actor_token?: string
  actor_token_type?: 'urn:ietf:params:oauth:token-type:id_token'
  scope?: string
  resource?: string
  box_subject_type?: 'enterprise' | 'user'
  box_subject_id?: string
  box_shared_link?: string
}
type FolderBase = { id: string; etag?: string | null; type: 'folder' }
type FolderMini = FolderBase & { sequence_id?: string | null; name?: string }
type FileBase = { id: string; etag?: string | null; type: 'file' } | null
type FileVersionBase = { id: string; type: 'file_version' }
type FileVersionMini = FileVersionBase & { sha1?: string }
type FileMini =
  | (FileBase & {
      sequence_id?: string | null
      name?: string
      sha1?: string
      file_version?: FileVersionMini
    })
  | null
type Resource = FolderMini | FileMini
type ResourceScope = {
  scope?:
    | 'annotation_edit'
    | 'annotation_view_all'
    | 'annotation_view_self'
    | 'base_explorer'
    | 'base_picker'
    | 'base_preview'
    | 'base_upload'
    | 'item_delete'
    | 'item_download'
    | 'item_preview'
    | 'item_rename'
    | 'item_share'
    | 'item_upload'
    | 'item_read'
  object?: Resource
}
type AccessToken = {
  access_token?: string
  expires_in?: bigint
  token_type?: 'bearer'
  restricted_to?: ResourceScope[]
  refresh_token?: string
  issued_token_type?: 'urn:ietf:params:oauth:token-type:access_token'
}
type OAuth2Error = { error?: string; error_description?: string }
type PostOAuth2TokenRefreshAccessToken = {
  grant_type: 'refresh_token'
  client_id: string
  client_secret: string
  refresh_token: string
}
type PostOAuth2Revoke = { client_id?: string; client_secret?: string; token?: string }
type UserBase = { id: string; type: 'user' }
type UserMini = UserBase & { name?: string; login?: string }
type SharedLinkOtpAllowlistEntry = {
  type: 'email' | 'domain'
  value: string
  created_at: string
  created_by: UserBase
}
type File2 = FileMini & {
  description?: string
  size?: number
  path_collection?: { total_count: bigint; entries: FolderMini[] }
  created_at?: string
  modified_at?: string
  trashed_at?: string | null
  purged_at?: string | null
  content_created_at?: string | null
  content_modified_at?: string | null
  created_by?: UserMini
  modified_by?: UserMini
  owned_by?: UserMini
  shared_link?: {
    url: string
    download_url?: string | null
    vanity_url?: string | null
    vanity_name?: string | null
    access?: 'open' | 'company' | 'collaborators'
    effective_access: 'open' | 'company' | 'collaborators'
    effective_permission: 'can_edit' | 'can_download' | 'can_preview' | 'no_access'
    unshared_at?: string | null
    is_password_enabled: boolean
    permissions?: { can_download: boolean; can_preview: boolean; can_edit: boolean }
    download_count: number
    preview_count: number
    one_time_passcode: { mode: string; allowlist?: SharedLinkOtpAllowlistEntry[] }
  } | null
  parent?: FolderMini | null
  item_status?: 'active' | 'trashed' | 'deleted'
}
type MetadataBase = { $parent?: string; $template?: string; $scope?: string; $version?: number }
type Metadata = MetadataBase
type MetadataFull = Metadata & {
  $canEdit?: boolean
  $id?: string
  $type?: string
  $typeVersion?: number
} & { [key: string]: any }
type Collection = {
  id?: string
  type?: 'collection'
  name?: 'Favorites'
  collection_type?: 'favorites'
}
type FileFull = File2 & {
  version_number?: string
  comment_count?: number
  permissions?: {
    can_delete: boolean
    can_download: boolean
    can_invite_collaborator: boolean
    can_rename: boolean
    can_set_share_access: boolean
    can_share: boolean
  } & {
    can_annotate?: boolean
    can_comment?: boolean
    can_preview?: boolean
    can_upload?: boolean
    can_view_annotations_all?: boolean
    can_view_annotations_self?: boolean
    can_apply_watermark?: boolean
  }
  tags?: string[]
  lock?: {
    id?: string
    type?: 'lock'
    created_by?: UserMini
    created_at?: string
    expired_at?: string
    is_download_prevented?: boolean
    app_type?: 'gsuite' | 'office_wopi' | 'office_wopiplus' | 'other' | null
  } | null
  extension?: string
  is_package?: boolean
  expiring_embed_link?: {
    access_token?: string
    expires_in?: bigint
    token_type?: 'bearer'
    restricted_to?: ResourceScope[]
  } & { url?: string }
  watermark_info?: {
    is_watermarked?: boolean
    is_watermark_inherited?: boolean
    is_watermarked_by_access_policy?: boolean
  }
  is_accessible_via_shared_link?: boolean
  allowed_invitee_roles?: (
    | 'editor'
    | 'viewer'
    | 'previewer'
    | 'uploader'
    | 'previewer uploader'
    | 'viewer uploader'
    | 'co-owner'
  )[]
  is_externally_owned?: boolean
  has_collaborations?: boolean
  metadata?: { [key: string]: { [key: string]: MetadataFull } }
  expires_at?: string | null
  representations?: {
    entries?: {
      content?: { url_template?: string }
      info?: { url?: string }
      properties?: { dimensions?: string; paged?: string; thumb?: string }
      representation?: string
      status?: { state?: 'success' | 'viewable' | 'pending' | 'none' }
    }[]
  }
  classification?: { name?: string; definition?: string; color?: string } | null
  uploader_display_name?: string
  disposition_at?: string | null
  shared_link_permission_options?: ('can_preview' | 'can_download' | 'can_edit')[] | null
  is_associated_with_app_item?: boolean
  collections?: Collection[]
  is_download_available?: boolean
  download_url?: string
  authenticated_download_url?: string
  allowed_shared_link_access_levels?: ('open' | 'company' | 'collaborators')[]
}
type ClientError = {
  type?: 'error'
  status?: number
  code?:
    | 'created'
    | 'accepted'
    | 'no_content'
    | 'redirect'
    | 'not_modified'
    | 'bad_request'
    | 'unauthorized'
    | 'forbidden'
    | 'not_found'
    | 'method_not_allowed'
    | 'conflict'
    | 'precondition_failed'
    | 'unprocessable_entity'
    | 'too_many_requests'
    | 'internal_server_error'
    | 'unavailable'
    | 'item_name_invalid'
    | 'insufficient_scope'
  message?: string
  context_info?: { [key: string]: any } | null
  help_url?: string
  request_id?: string
}
type TrashFileRestored = {
  id: string
  etag?: string | null
  type: 'file'
  sequence_id: string | null
  name?: string
  sha1: string
  file_version?: FileVersionMini
  description: string
  size: number
  path_collection: { total_count: bigint; entries: FolderMini[] }
  created_at: string
  modified_at: string
  trashed_at?: string | null
  purged_at?: string | null
  content_created_at?: string | null
  content_modified_at?: string | null
  created_by?: UserMini
  modified_by: UserMini
  owned_by: UserMini
  shared_link?: string | null
  parent?: FolderMini | null
  item_status: 'active' | 'trashed' | 'deleted'
}
type SharedLinkOtpWritableNone = { mode: 'none' }
type SharedLinkOtpWritableOpen = { mode: 'open' }
type SharedLinkOtpAllowlistEntryWritable = { type: 'email' | 'domain'; value: string }
type SharedLinkOtpWritableAllowlist = {
  mode: 'allowlist'
  allowlist: SharedLinkOtpAllowlistEntryWritable[]
}
type SharedLinkOtpWritable =
  | SharedLinkOtpWritableNone
  | SharedLinkOtpWritableOpen
  | SharedLinkOtpWritableAllowlist
type AppItem = { id: string; type: 'app_item'; application_type: string }
type WebLinkBase = { id: string; type: 'web_link'; etag?: string }
type AppItemAssociatedItem = FileBase | FolderBase | WebLinkBase
type AppItemAssociation = {
  id: string
  type: 'app_item_association'
  app_item: AppItem
  item: AppItemAssociatedItem
}
type AppItemAssociations = {
  limit?: bigint
  next_marker?: string | null
  prev_marker?: string | null
} & { entries?: AppItemAssociation[] }
type Files = { total_count?: bigint; entries?: FileFull[] }
type UploadUrl = { upload_url?: string; upload_token?: string }
type FileConflict = FileMini & { sha1?: string; file_version?: FileVersionMini }
type ConflictError = ClientError & { context_info?: { conflicts?: FileConflict[] } }
type UploadSession = {
  id?: string
  type?: 'upload_session'
  session_expires_at?: string
  part_size?: bigint
  total_parts?: number
  num_parts_processed?: number
  session_endpoints?: {
    plan?: string
    upload_part?: string
    commit?: string
    abort?: string
    list_parts?: string
    status?: string
    log_event?: string
  }
}
type UploadPartMini = { part_id?: string; offset?: bigint; size?: bigint }
type UploadPart = UploadPartMini & { sha1?: string; sha512?: string }
type UploadedPart = { part?: UploadPart }
type UploadParts = {
  total_count?: bigint
  limit?: bigint
  offset?: bigint
  order?: { by?: string; direction?: 'ASC' | 'DESC' }[]
} & { entries?: UploadPart[] }
type UploadPartPlan = { offset: bigint; size: bigint; sha512: string }
type UploadSessionPlanRequest = { parts: UploadPartPlan[] }
type UploadPartPlanHit = { offset: bigint; size: bigint; sha512: string; part_id: string }
type UploadSessionPlanResponse = {
  upload_session_id: string
  hits: UploadPartPlanHit[]
  misses: UploadPartPlan[]
}
type WebLinkMini = WebLinkBase & { url?: string; sequence_id?: string | null; name?: string }
type CollaborationItem = FileMini | FolderMini | WebLinkMini
type UserCollaborations = UserBase & { name?: string; login?: string; is_active?: boolean }
type GroupBase = { id: string; type: 'group' }
type GroupMini = GroupBase & { name?: string; group_type?: 'managed_group' | 'all_users_group' }
type CollaborationAccessGrantee = UserCollaborations | GroupMini
type TermsOfServiceBase = { id: string; type: 'terms_of_service' }
type Collaboration = {
  id: string
  type: 'collaboration'
  item?: CollaborationItem | null
  app_item?: AppItem | null
  accessible_by?: CollaborationAccessGrantee
  invite_email?: string | null
  role?:
    | 'editor'
    | 'viewer'
    | 'previewer'
    | 'uploader'
    | 'previewer uploader'
    | 'viewer uploader'
    | 'co-owner'
    | 'owner'
  expires_at?: string | null
  is_access_only?: boolean
  status?: 'accepted' | 'pending' | 'rejected'
  acknowledged_at?: string
  created_by?: UserCollaborations
  created_at?: string
  modified_at?: string
  acceptance_requirements_status?: {
    terms_of_service_requirement?: {
      is_accepted?: boolean | null
      terms_of_service?: TermsOfServiceBase
    }
    strong_password_requirement?: {
      enterprise_has_strong_password_required_for_external_users?: boolean
      user_has_strong_password?: boolean | null
    }
    two_factor_authentication_requirement?: {
      enterprise_has_two_factor_auth_enabled?: boolean
      user_has_two_factor_authentication_enabled?: boolean | null
    }
  }
}
type Collaborations = {
  limit?: bigint
  next_marker?: string | null
  prev_marker?: string | null
} & { entries?: Collaboration[] }
type CommentBase = { id?: string; type?: 'comment' }
type Comment = CommentBase & {
  is_reply_comment?: boolean
  message?: string
  created_by?: UserMini
  created_at?: string
  modified_at?: string
  item?: { id?: string; type?: string }
}
type CommentFull = Comment & { tagged_message?: string }
type Comments = {
  total_count?: bigint
  limit?: bigint
  offset?: bigint
  order?: { by?: string; direction?: 'ASC' | 'DESC' }[]
} & { entries?: CommentFull[] }
type TaskAssignment = {
  id?: string
  type?: 'task_assignment'
  item?: FileMini
  assigned_to?: UserMini
  message?: string
  completed_at?: string
  assigned_at?: string
  reminded_at?: string
  resolution_state?: 'completed' | 'incomplete' | 'approved' | 'rejected'
  assigned_by?: UserMini
}
type TaskAssignments = { total_count?: bigint; entries?: TaskAssignment[] }
type Task = {
  id?: string
  type?: 'task'
  item?: FileMini
  due_at?: string
  action?: 'review' | 'complete'
  message?: string
  task_assignment_collection?: TaskAssignments
  is_completed?: boolean
  created_by?: UserMini
  created_at?: string
  completion_rule?: 'all_assignees' | 'any_assignee'
}
type Tasks = { total_count?: bigint; entries?: Task[] }
type TrashFile = {
  id: string
  etag?: string | null
  type: 'file'
  sequence_id: string | null
  name?: string
  sha1: string
  file_version?: FileVersionMini
  description: string
  size: number
  path_collection: {
    total_count: bigint
    entries: {
      type?: 'folder'
      id?: string
      sequence_id?: string | null
      etag?: string | null
      name?: string
    }[]
  }
  created_at: string
  modified_at: string
  trashed_at?: string | null
  purged_at?: string | null
  content_created_at?: string | null
  content_modified_at?: string | null
  created_by?: UserMini
  modified_by: UserMini
  owned_by: UserMini
  shared_link?: string | null
  parent?: FolderMini | null
  item_status: 'active' | 'trashed' | 'deleted'
}
type FileVersion = FileVersionMini & {
  name?: string
  size?: bigint
  created_at?: string
  modified_at?: string
  modified_by?: UserMini
  trashed_at?: string | null
  trashed_by?: UserMini
  restored_at?: string | null
  restored_by?: UserMini
  purged_at?: string | null
  uploader_display_name?: string
}
type FileVersionFull = FileVersion & { version_number?: string }
type FileVersions = {
  total_count?: bigint
  limit?: bigint
  offset?: bigint
  order?: { by?: string; direction?: 'ASC' | 'DESC' }[]
} & { entries?: FileVersionFull[] }
type Metadatas = { entries?: Metadata[]; limit?: number }
type Classification = {
  Box__Security__Classification__Key?: string
  $parent?: string
  $template?: 'securityClassification-6VMVochwUWo'
  $scope?: string
  $version?: number
  $type?: string
  $typeVersion?: number
  $canEdit?: boolean
}
type MetadataError = { code?: string; message?: string; request_id?: string }
type MetadataInstanceValue = string | number | number | string[]
type KeywordSkillCard = {
  created_at?: string
  type: 'skill_card'
  skill_card_type: 'keyword'
  skill_card_title?: { code?: string; message: string }
  skill: { type: 'service'; id: string }
  invocation: { type: 'skill_invocation'; id: string }
  entries: { text?: string }[]
}
type TimelineSkillCard = {
  created_at?: string
  type: 'skill_card'
  skill_card_type: 'timeline'
  skill_card_title?: { code?: string; message: string }
  skill: { type: 'service'; id: string }
  invocation: { type: 'skill_invocation'; id: string }
  duration?: number
  entries: { text?: string; appears?: { start?: number; end?: number }[]; image_url?: string }[]
}
type TranscriptSkillCard = {
  created_at?: string
  type: 'skill_card'
  skill_card_type: 'transcript'
  skill_card_title?: { code?: string; message: string }
  skill: { type: 'service'; id: string }
  invocation: { type: 'skill_invocation'; id: string }
  duration?: number
  entries: { text?: string; appears?: { start?: number }[] }[]
}
type StatusSkillCard = {
  created_at?: string
  type: 'skill_card'
  skill_card_type: 'status'
  skill_card_title?: { code?: string; message: string }
  status: {
    code: 'invoked' | 'processing' | 'success' | 'transient_failure' | 'permanent_failure'
    message?: string
  }
  skill: { type: 'service'; id: string }
  invocation: { type: 'skill_invocation'; id: string }
}
type SkillCard = KeywordSkillCard | TimelineSkillCard | TranscriptSkillCard | StatusSkillCard
type SkillCardsMetadata = {
  $canEdit?: boolean
  $id?: string
  $parent?: string
  $scope?: string
  $template?: string
  $type?: string
  $typeVersion?: number
  $version?: number
  cards?: SkillCard[]
}
type Watermark = { watermark?: { created_at?: string; modified_at?: string } }
type FileRequest = {
  id: string
  type: 'file_request'
  title?: string
  description?: string | null
  status?: 'active' | 'inactive'
  is_email_required?: boolean
  is_description_required?: boolean
  expires_at?: string
  folder: FolderMini
  url?: string
  etag?: string | null
  created_by?: UserMini
  created_at: string
  updated_by?: UserMini
  updated_at: string
}
type FileRequestUpdateRequest = {
  title?: string
  description?: string
  status?: 'active' | 'inactive'
  is_email_required?: boolean
  is_description_required?: boolean
  expires_at?: string
}
type FileRequestCopyRequest = FileRequestUpdateRequest & {
  folder?: { type?: 'folder'; id: string }
}
type WebLink = WebLinkMini & {
  parent?: FolderMini
  description?: string
  path_collection?: { total_count: bigint; entries: FolderMini[] }
  created_at?: string
  modified_at?: string
  trashed_at?: string | null
  purged_at?: string | null
  created_by?: UserMini
  modified_by?: UserMini
  owned_by?: UserMini
  shared_link?: {
    url: string
    download_url?: string | null
    vanity_url?: string | null
    vanity_name?: string | null
    access?: 'open' | 'company' | 'collaborators'
    effective_access: 'open' | 'company' | 'collaborators'
    effective_permission: 'can_edit' | 'can_download' | 'can_preview' | 'no_access'
    unshared_at?: string | null
    is_password_enabled: boolean
    permissions?: { can_download: boolean; can_preview: boolean; can_edit: boolean }
    download_count: number
    preview_count: number
    one_time_passcode: { mode: string; allowlist?: SharedLinkOtpAllowlistEntry[] }
  } | null
  item_status?: 'active' | 'trashed' | 'deleted'
  collections?: Collection[]
  allowed_shared_link_access_levels?: ('open' | 'company' | 'collaborators')[]
}
type Item = FileFull | FolderMini | WebLink
type Items = { limit?: bigint; next_marker?: string | null; prev_marker?: string | null } & {
  total_count?: bigint
  limit?: bigint
  offset?: bigint
  order?: { by?: string; direction?: 'ASC' | 'DESC' }[]
} & { entries?: Item[] }
type Folder = FolderMini & {
  created_at?: string | null
  modified_at?: string | null
  description?: string
  size?: bigint
  path_collection?: { total_count: bigint; entries: FolderMini[] }
  created_by?: UserMini
  modified_by?: UserMini
  trashed_at?: string | null
  purged_at?: string | null
  content_created_at?: string | null
  content_modified_at?: string | null
  owned_by?: UserMini
  shared_link?: {
    url: string
    download_url?: string | null
    vanity_url?: string | null
    vanity_name?: string | null
    access?: 'open' | 'company' | 'collaborators'
    effective_access: 'open' | 'company' | 'collaborators'
    effective_permission: 'can_edit' | 'can_download' | 'can_preview' | 'no_access'
    unshared_at?: string | null
    is_password_enabled: boolean
    permissions?: { can_download: boolean; can_preview: boolean; can_edit: boolean }
    download_count: number
    preview_count: number
    one_time_passcode: { mode: string; allowlist?: SharedLinkOtpAllowlistEntry[] }
  } | null
  folder_upload_email?: { access?: 'open' | 'collaborators'; email?: string } | null
  parent?: FolderMini | null
  item_status?: 'active' | 'trashed' | 'deleted'
  item_collection?: Items
}
type FolderFull = Folder & {
  sync_state?: 'synced' | 'not_synced' | 'partially_synced'
  has_collaborations?: boolean
  permissions?: {
    can_delete: boolean
    can_download: boolean
    can_invite_collaborator: boolean
    can_rename: boolean
    can_set_share_access: boolean
    can_share: boolean
  } & { can_upload?: boolean; can_apply_watermark?: boolean }
  tags?: string[]
  can_non_owners_invite?: boolean
  is_externally_owned?: boolean
  metadata?: { [key: string]: { [key: string]: MetadataFull } }
  is_collaboration_restricted_to_enterprise?: boolean
  allowed_shared_link_access_levels?: ('open' | 'company' | 'collaborators')[]
  allowed_invitee_roles?: (
    | 'editor'
    | 'viewer'
    | 'previewer'
    | 'uploader'
    | 'previewer uploader'
    | 'viewer uploader'
    | 'co-owner'
  )[]
  watermark_info?: {
    is_watermarked?: boolean
    is_watermark_inherited?: boolean
    is_watermarked_by_access_policy?: boolean
  }
  is_accessible_via_shared_link?: boolean
  can_non_owners_view_collaborators?: boolean
  classification?: { name?: string; definition?: string; color?: string } | null
  is_associated_with_app_item?: boolean
  collections?: Collection[]
}
type TrashFolderRestored = {
  id?: string
  etag?: string | null
  type?: 'folder'
  sequence_id?: string | null
  name?: string
  created_at?: string | null
  modified_at?: string | null
  description?: string
  size?: bigint
  path_collection?: { total_count: bigint; entries: FolderMini[] }
  created_by?: UserMini
  modified_by?: UserMini
  trashed_at?: string | null
  purged_at?: string | null
  content_created_at?: string | null
  content_modified_at?: string | null
  owned_by?: UserMini
  shared_link?: string | null
  folder_upload_email?: string | null
  parent?: FolderMini | null
  item_status?: 'active' | 'trashed' | 'deleted'
}
type TrashFolder = {
  id: string
  etag?: string | null
  type: 'folder'
  sequence_id?: string | null
  name: string
  created_at?: string | null
  modified_at?: string | null
  description: string
  size: bigint
  path_collection: {
    total_count: bigint
    entries: {
      type?: 'folder'
      id?: string
      sequence_id?: string | null
      etag?: string | null
      name?: string
    }[]
  }
  created_by: UserMini
  modified_by: UserMini
  trashed_at?: string | null
  purged_at?: string | null
  content_created_at?: string | null
  content_modified_at?: string | null
  owned_by: UserMini
  shared_link?: string | null
  folder_upload_email?: string | null
  parent?: FolderMini | null
  item_status: 'active' | 'trashed' | 'deleted'
}
type FolderLock = {
  folder?: FolderMini
  id?: string
  type?: string
  created_by?: UserBase
  created_at?: string
  locked_operations?: { move: boolean; delete: boolean }
  lock_type?: string
}
type FolderLocks = { entries?: FolderLock[]; limit?: string; next_marker?: string | null }
type MetadataTemplate = {
  id: string
  type: 'metadata_template'
  scope?: string
  templateKey?: string
  displayName?: string
  hidden?: boolean
  fields?: ({
    type: 'string' | 'float' | 'date' | 'enum' | 'multiSelect' | 'taxonomy' | 'integer'
    key: string
    displayName: string
    description?: string
    hidden?: boolean
    options?: { key: string }[]
    taxonomyKey?: string
    taxonomyId?: string
    namespace?: string
    optionsRules?: { multiSelect?: boolean; selectableLevels?: number[] }
  } & { id?: string; options?: ({ key: string } & { id?: string })[] })[]
  copyInstanceOnItemCopy?: boolean
}
type MetadataTemplates = {
  limit?: bigint
  next_marker?: string | null
  prev_marker?: string | null
} & { entries?: MetadataTemplate[] }
type ClassificationTemplate = {
  id: string
  type: 'metadata_template'
  scope: string
  templateKey: 'securityClassification-6VMVochwUWo'
  displayName: 'Classification'
  hidden?: boolean
  copyInstanceOnItemCopy?: boolean
  fields: {
    id: string
    type: 'enum'
    key: 'Box__Security__Classification__Key'
    displayName: 'Classification'
    hidden?: boolean
    options: {
      id: string
      key: string
      staticConfig?: { classification?: { classificationDefinition?: string; colorID?: bigint } }
    }[]
  }[]
}
type MetadataCascadePolicy = {
  id: string
  type: 'metadata_cascade_policy'
  owner_enterprise?: { type?: 'enterprise'; id?: string }
  parent?: { type?: 'folder'; id?: string }
  scope?: string
  templateKey?: string
}
type MetadataCascadePolicies = {
  limit?: bigint
  next_marker?: string | null
  prev_marker?: string | null
} & { entries?: MetadataCascadePolicy[] }
type MetadataQuery = {
  from: string
  query?: string
  query_params?: { [key: string]: any }
  ancestor_folder_id: string
  order_by?: { field_key?: string; direction?: 'ASC' | 'DESC' | 'asc' | 'desc' }[]
  limit?: number
  marker?: string
  fields?: string[]
}
type MetadataQueryResultItem = FileFull | FolderFull
type MetadataQueryResults = {
  entries?: MetadataQueryResultItem[]
  limit?: bigint
  next_marker?: string
}
type CollaborationsOffsetPaginated = { total_count?: bigint; limit?: bigint; offset?: bigint } & {
  entries?: Collaboration[]
}
type SearchResultItem = FileFull | FolderFull | WebLink
type SearchResults = { total_count?: bigint; limit?: bigint; offset?: bigint } & {
  type?: 'search_results_items'
  entries?: SearchResultItem[]
}
type SearchResultWithSharedLinkItem = FileFull | FolderFull | WebLink
type SearchResultWithSharedLink = {
  accessible_via_shared_link?: string
  item?: SearchResultWithSharedLinkItem
  type?: string
}
type SearchResultsWithSharedLinks = { total_count?: bigint; limit?: bigint; offset?: bigint } & {
  type?: 'search_results_with_shared_links'
  entries?: SearchResultWithSharedLink[]
}
type SearchResultsResponse = SearchResults | SearchResultsWithSharedLinks
type TrashWebLinkRestored = {
  type?: 'web_link'
  id?: string
  sequence_id: string | null
  etag?: string
  name?: string
  url?: string
  parent?: FolderMini
  description?: string
  path_collection: { total_count: bigint; entries: FolderMini[] }
  created_at?: string
  modified_at?: string
  trashed_at?: string | null
  purged_at?: string | null
  created_by?: UserMini
  modified_by?: UserMini
  owned_by?: UserMini
  shared_link?: string | null
  item_status?: 'active' | 'trashed' | 'deleted'
}
type TrashWebLink = {
  type?: 'web_link'
  id?: string
  sequence_id?: string | null
  etag?: string
  name?: string
  url?: string
  parent?: FolderMini
  description?: string
  path_collection?: {
    total_count: bigint
    entries: {
      type?: 'folder'
      id?: string
      sequence_id?: string | null
      etag?: string | null
      name?: string
    }[]
  }
  created_at?: string
  modified_at?: string
  trashed_at?: string | null
  purged_at?: string | null
  created_by?: UserMini
  modified_by?: UserMini
  owned_by?: UserMini
  shared_link?: string | null
  item_status?: 'active' | 'trashed' | 'deleted'
}
type User = UserMini & {
  created_at?: string
  modified_at?: string
  language?: string
  timezone?: string
  space_amount?: bigint
  space_used?: bigint
  max_upload_size?: bigint
  status?: 'active' | 'inactive' | 'cannot_delete_edit' | 'cannot_delete_edit_upload'
  job_title?: string
  phone?: string
  address?: string
  avatar_url?: string
  notification_email?: { email?: string; is_confirmed?: boolean } | null
}
type TrackingCode = { type?: 'tracking_code'; name?: string; value?: string }
type UserFull = User & {
  role?: 'admin' | 'coadmin' | 'user'
  tracking_codes?: TrackingCode[]
  can_see_managed_users?: boolean
  is_sync_enabled?: boolean
  is_external_collab_restricted?: boolean
  is_exempt_from_device_limits?: boolean
  is_exempt_from_login_verification?: boolean
  is_collaborated_content_available_when_owner_inactive?: boolean
  enterprise?: { id?: string; type?: 'enterprise'; name?: string }
  my_tags?: string[]
  hostname?: string
  is_platform_access_only?: boolean
  external_app_user_id?: string
}
type Users = { limit?: bigint; next_marker?: string | null; prev_marker?: string | null } & {
  total_count?: bigint
  limit?: bigint
  offset?: bigint
  order?: { by?: string; direction?: 'ASC' | 'DESC' }[]
} & { entries?: UserFull[] }
type SessionTerminationMessage = { message?: string }
type UserAvatar = { pic_urls?: { small?: string; large?: string; preview?: string } }
type EmailAlias = { id?: string; type?: 'email_alias'; email?: string; is_confirmed?: boolean }
type EmailAliases = { total_count?: bigint; entries?: EmailAlias[] }
type GroupMembership = {
  id?: string
  type?: 'group_membership'
  user?: UserMini
  group?: GroupMini
  role?: 'member' | 'admin'
  created_at?: string
  modified_at?: string
}
type GroupMemberships = {
  total_count?: bigint
  limit?: bigint
  offset?: bigint
  order?: { by?: string; direction?: 'ASC' | 'DESC' }[]
} & { entries?: GroupMembership[] }
type Invite = {
  id: string
  type: 'invite'
  invited_to?: { id?: string; type?: 'enterprise'; name?: string }
  actionable_by?: UserMini
  invited_by?: UserMini
  status?: string
  created_at?: string
  modified_at?: string
  auto_roll_in_at?: string | null
  is_auto_roll_in?: boolean
}
type Group = GroupMini & { created_at?: string; modified_at?: string }
type GroupFull = Group & {
  provenance?: string
  external_sync_identifier?: string
  description?: string
  invitability_level?: 'admins_only' | 'admins_and_members' | 'all_managed_users'
  member_viewability_level?: 'admins_only' | 'admins_and_members' | 'all_managed_users'
  permissions?: { can_invite_as_collaborator?: boolean }
}
type Groups = {
  total_count?: bigint
  limit?: bigint
  offset?: bigint
  order?: { by?: string; direction?: 'ASC' | 'DESC' }[]
} & { entries?: GroupFull[] }
type WebhookMini = {
  id?: string
  type?: 'webhook'
  target?: { id?: string; type?: 'file' | 'folder' }
}
type Webhooks = { limit?: bigint; next_marker?: string | null; prev_marker?: string | null } & {
  entries?: WebhookMini[]
}
type Webhook = WebhookMini & {
  created_by?: UserMini
  created_at?: string
  address?: string
  triggers?: (
    | 'FILE.UPLOADED'
    | 'FILE.PREVIEWED'
    | 'FILE.DOWNLOADED'
    | 'FILE.TRASHED'
    | 'FILE.DELETED'
    | 'FILE.RESTORED'
    | 'FILE.COPIED'
    | 'FILE.MOVED'
    | 'FILE.LOCKED'
    | 'FILE.UNLOCKED'
    | 'FILE.RENAMED'
    | 'COMMENT.CREATED'
    | 'COMMENT.UPDATED'
    | 'COMMENT.DELETED'
    | 'TASK_ASSIGNMENT.CREATED'
    | 'TASK_ASSIGNMENT.UPDATED'
    | 'METADATA_INSTANCE.CREATED'
    | 'METADATA_INSTANCE.UPDATED'
    | 'METADATA_INSTANCE.DELETED'
    | 'FOLDER.CREATED'
    | 'FOLDER.RENAMED'
    | 'FOLDER.DOWNLOADED'
    | 'FOLDER.RESTORED'
    | 'FOLDER.DELETED'
    | 'FOLDER.COPIED'
    | 'FOLDER.MOVED'
    | 'FOLDER.TRASHED'
    | 'WEBHOOK.DELETED'
    | 'COLLABORATION.CREATED'
    | 'COLLABORATION.ACCEPTED'
    | 'COLLABORATION.REJECTED'
    | 'COLLABORATION.REMOVED'
    | 'COLLABORATION.UPDATED'
    | 'SHARED_LINK.DELETED'
    | 'SHARED_LINK.CREATED'
    | 'SHARED_LINK.UPDATED'
    | 'SIGN_REQUEST.COMPLETED'
    | 'SIGN_REQUEST.DECLINED'
    | 'SIGN_REQUEST.EXPIRED'
    | 'SIGN_REQUEST.SIGNER_EMAIL_BOUNCED'
    | 'SIGN_REQUEST.SIGN_SIGNER_SIGNED'
    | 'SIGN_REQUEST.SIGN_DOCUMENT_CREATED'
    | 'SIGN_REQUEST.SIGN_ERROR_FINALIZING'
  )[]
}
type RealtimeServer = {
  type?: string
  url?: string
  ttl?: string
  max_retries?: string
  retry_timeout?: number
}
type RealtimeServers = { chunk_size?: bigint; entries?: RealtimeServer[] }
type EventSource = {
  item_type: 'file' | 'folder'
  item_id: string
  item_name: string
  classification?: { name?: string }
  parent?: FolderMini | null
  owned_by?: UserMini
}
type GenericSource = { [key: string]: any }
type AppItemEventSource = {
  id: string
  type: 'app_item'
  app_item_type: string
  user?: UserMini
  group?: GroupMini
}
type EventSourceResource = User | EventSource | File2 | Folder | GenericSource | AppItemEventSource
type Event = {
  type?: string
  created_at?: string
  recorded_at?: string
  event_id?: string
  created_by?: UserMini
  event_type?:
    | 'ACCESS_GRANTED'
    | 'ACCESS_REVOKED'
    | 'ADD_DEVICE_ASSOCIATION'
    | 'ADD_LOGIN_ACTIVITY_DEVICE'
    | 'ADMIN_LOGIN'
    | 'ADVANCED_FOLDER_SETTINGS_UPDATE'
    | 'AI_SECURITY_DETECTION'
    | 'ANNOTATIONV2_CREATE'
    | 'ANNOTATIONV2_DELETE'
    | 'ANNOTATIONV2_EDIT'
    | 'APPLICATION_CREATED'
    | 'APPLICATION_PUBLIC_KEY_ADDED'
    | 'APPLICATION_PUBLIC_KEY_DELETED'
    | 'BOX_AI_USER_FAILED_REQUEST'
    | 'BOX_AI_USER_REQUEST'
    | 'CHANGE_ADMIN_ROLE'
    | 'CHANGE_FOLDER_PERMISSION'
    | 'COLLABORATION_ACCEPT'
    | 'COLLABORATION_EXPIRATION'
    | 'COLLABORATION_INVITE'
    | 'COLLABORATION_REMOVE'
    | 'COLLABORATION_ROLE_CHANGE'
    | 'COLLAB_ADD_COLLABORATOR'
    | 'COLLAB_INVITE_COLLABORATOR'
    | 'COLLAB_REMOVE_COLLABORATOR'
    | 'COLLAB_ROLE_CHANGE'
    | 'COLLECTION_CREATE'
    | 'COLLECTION_DELETE'
    | 'COLLECTION_ITEM_CREATE'
    | 'COLLECTION_ITEM_DELETE'
    | 'COLLECTION_ITEM_UPDATE'
    | 'COLLECTION_UPDATE'
    | 'COMMENT_CREATE'
    | 'COMMENT_DELETE'
    | 'COMMENT_EDIT'
    | 'CONTENT_ACCESS'
    | 'CONTENT_RECOVERY_REPORT_CREATE'
    | 'CONTENT_RECOVERY_REPORT_DELETE'
    | 'CONTENT_RECOVERY_REPORT_INITIATE'
    | 'CONTENT_WORKFLOW_ABNORMAL_DOWNLOAD_ACTIVITY'
    | 'CONTENT_WORKFLOW_AUTOMATION_ADD'
    | 'CONTENT_WORKFLOW_AUTOMATION_DELETE'
    | 'CONTENT_WORKFLOW_POLICY_ADD'
    | 'CONTENT_WORKFLOW_SHARING_POLICY_VIOLATION'
    | 'CONTENT_WORKFLOW_UPLOAD_POLICY_VIOLATION'
    | 'COPY'
    | 'DATA_RETENTION_CREATE_RETENTION'
    | 'DATA_RETENTION_REMOVE_RETENTION'
    | 'DELETE'
    | 'DELETE_USER'
    | 'DEVICE_TRUST_CHECK_FAILED'
    | 'DISABLE_MULTI_FACTOR_AUTH'
    | 'DOWNLOAD'
    | 'EDIT'
    | 'EDIT_USER'
    | 'EDR_CROWDSTRIKE_ACCESS_ALLOWED_NO_CROWDSTRIKE_DEVICE'
    | 'EDR_CROWDSTRIKE_ACCESS_REVOKED'
    | 'EDR_CROWDSTRIKE_BOX_TOOLS_OUTDATED'
    | 'EDR_CROWDSTRIKE_DEVICE_DETECTED'
    | 'EDR_CROWDSTRIKE_DRIVE_OUTDATED'
    | 'EDR_CROWDSTRIKE_NO_BOX_TOOLS'
    | 'EMAIL_ALIAS_CONFIRM'
    | 'EMAIL_ALIAS_PRIMARY'
    | 'EMAIL_ALIAS_REMOVE'
    | 'EMAIL_UPLOAD_DISABLED'
    | 'EMAIL_UPLOAD_ENABLED'
    | 'ENABLE_MULTI_FACTOR_AUTH'
    | 'ENABLE_TWO_FACTOR_AUTH'
    | 'ENTERPRISE_APP_AUTHORIZATION_UPDATE'
    | 'EXTERNAL_COLLAB_SECURITY_SETTINGS'
    | 'FAILED_LOGIN'
    | 'FAVORITE'
    | 'FILE_MARKED_MALICIOUS'
    | 'FILE_REQUEST_CREATE'
    | 'FILE_REQUEST_DELETE'
    | 'FILE_REQUEST_UPDATE'
    | 'FILE_VERSION_RESTORE'
    | 'FILE_WATERMARKED_DOWNLOAD'
    | 'GROUP_ADD_ITEM'
    | 'GROUP_ADD_USER'
    | 'GROUP_ADMIN_CREATED'
    | 'GROUP_ADMIN_DELETED'
    | 'GROUP_ADMIN_PERMISSIONS_UPDATED'
    | 'GROUP_CREATION'
    | 'GROUP_DELETION'
    | 'GROUP_EDITED'
    | 'GROUP_REMOVE_ITEM'
    | 'GROUP_REMOVE_USER'
    | 'ILLEGAL_ITEM_OWNERSHIP_TRANSFER_BY_USER'
    | 'ITEM_ASSOCIATION_CREATED'
    | 'ITEM_ASSOCIATION_DELETED'
    | 'ITEM_ASSOCIATION_UPDATED'
    | 'ITEM_COPY'
    | 'ITEM_CREATE'
    | 'ITEM_DOWNLOAD'
    | 'ITEM_EMAIL_SEND'
    | 'ITEM_MAKE_CURRENT_VERSION'
    | 'ITEM_MODIFY'
    | 'ITEM_MOVE'
    | 'ITEM_OPEN'
    | 'ITEM_PREVIEW'
    | 'ITEM_RENAME'
    | 'ITEM_SHARED'
    | 'ITEM_SHARED_CREATE'
    | 'ITEM_SHARED_UNSHARE'
    | 'ITEM_SHARED_UPDATE'
    | 'ITEM_SYNC'
    | 'ITEM_TRASH'
    | 'ITEM_UNDELETE_VIA_TRASH'
    | 'ITEM_UNSYNC'
    | 'ITEM_UPLOAD'
    | 'LEGAL_HOLD_ASSIGNMENT_CREATE'
    | 'LEGAL_HOLD_ASSIGNMENT_DELETE'
    | 'LEGAL_HOLD_POLICY_CREATE'
    | 'LEGAL_HOLD_POLICY_DELETE'
    | 'LEGAL_HOLD_POLICY_UPDATE'
    | 'LOCK'
    | 'LOCK_CREATE'
    | 'LOCK_DESTROY'
    | 'LOGIN'
    | 'MASTER_INVITE_ACCEPT'
    | 'MASTER_INVITE_REJECT'
    | 'METADATA_CASCADE_POLICY_APPLY'
    | 'METADATA_CASCADE_POLICY_CREATE'
    | 'METADATA_INSTANCE_COPY'
    | 'METADATA_INSTANCE_CREATE'
    | 'METADATA_INSTANCE_DELETE'
    | 'METADATA_INSTANCE_UPDATE'
    | 'METADATA_TEMPLATE_CREATE'
    | 'METADATA_TEMPLATE_DELETE'
    | 'METADATA_TEMPLATE_UPDATE'
    | 'MOVE'
    | 'NEW_USER'
    | 'OAUTH2_ACCESS_TOKEN_REVOKE'
    | 'OAUTH2_REFRESH_TOKEN_REVOKE'
    | 'PREVIEW'
    | 'REMOVE_DEVICE_ASSOCIATION'
    | 'REMOVE_LOGIN_ACTIVITY_DEVICE'
    | 'RENAME'
    | 'RETENTION_POLICY_ASSIGNMENT_ADD'
    | 'SHARE'
    | 'SHARED_LINK_ONE_TIME_PASSCODE_ACCESS'
    | 'SHARED_LINK_ONE_TIME_PASSCODE_CHALLENGE'
    | 'SHARED_LINK_REDIRECT_OUT_OF_SHARED_CONTEXT'
    | 'SHARED_LINK_SEND'
    | 'SHARE_EXPIRATION'
    | 'SHIELD_ACCESS_POLICY_CREATED'
    | 'SHIELD_ACCESS_POLICY_DELETED'
    | 'SHIELD_ACCESS_POLICY_UPDATED'
    | 'SHIELD_ALERT'
    | 'SHIELD_DOWNLOAD_BLOCKED'
    | 'SHIELD_EXTERNAL_COLLAB_ACCESS_BLOCKED'
    | 'SHIELD_EXTERNAL_COLLAB_ACCESS_BLOCKED_MISSING_JUSTIFICATION'
    | 'SHIELD_EXTERNAL_COLLAB_ACCESS_JUSTIFIED'
    | 'SHIELD_EXTERNAL_COLLAB_INVITE_BLOCKED'
    | 'SHIELD_EXTERNAL_COLLAB_INVITE_BLOCKED_MISSING_JUSTIFICATION'
    | 'SHIELD_EXTERNAL_COLLAB_INVITE_JUSTIFIED'
    | 'SHIELD_INFORMATION_BARRIER_COLLAB_BLOCKED'
    | 'SHIELD_INFORMATION_BARRIER_DISABLED'
    | 'SHIELD_INFORMATION_BARRIER_ENABLED'
    | 'SHIELD_INFORMATION_BARRIER_GROUP_ADD_USER_BLOCKED'
    | 'SHIELD_INFORMATION_BARRIER_ITEM_COPY_BLOCKED'
    | 'SHIELD_INFORMATION_BARRIER_ITEM_MOVE_BLOCKED'
    | 'SHIELD_INFORMATION_BARRIER_ITEM_OWNER_TRANSFER_BLOCKED'
    | 'SHIELD_INFORMATION_BARRIER_PENDING'
    | 'SHIELD_INFORMATION_BARRIER_SHARED_ITEM_ACCESS_BLOCKED'
    | 'SHIELD_JUSTIFICATION_APPROVAL'
    | 'SHIELD_PREVIEW_BLOCKED'
    | 'SHIELD_SHARED_LINK_ACCESS_BLOCKED'
    | 'SHIELD_SHARED_LINK_STATUS_RESTRICTED_ON_CREATE'
    | 'SHIELD_SHARED_LINK_STATUS_RESTRICTED_ON_UPDATE'
    | 'SIGN_DOCUMENT_ASSIGNED'
    | 'SIGN_DOCUMENT_CANCELLED'
    | 'SIGN_DOCUMENT_COMPLETED'
    | 'SIGN_DOCUMENT_CONVERTED'
    | 'SIGN_DOCUMENT_CREATED'
    | 'SIGN_DOCUMENT_DECLINED'
    | 'SIGN_DOCUMENT_EXPIRED'
    | 'SIGN_DOCUMENT_SIGNED'
    | 'SIGN_DOCUMENT_VIEWED_BY_SIGNED'
    | 'SIGN_DOCUMENT_VIEWED_BY_SIGNER'
    | 'SIGNER_DOWNLOADED'
    | 'SIGNER_FORWARDED'
    | 'STORAGE_EXPIRATION'
    | 'TAG_ITEM_CREATE'
    | 'TASK_ASSIGNMENT_CREATE'
    | 'TASK_ASSIGNMENT_DELETE'
    | 'TASK_ASSIGNMENT_UPDATE'
    | 'TASK_CREATE'
    | 'TASK_UPDATE'
    | 'TERMS_OF_SERVICE_ACCEPT'
    | 'TERMS_OF_SERVICE_REJECT'
    | 'UNDELETE'
    | 'UNFAVORITE'
    | 'UNLOCK'
    | 'UNSHARE'
    | 'UPDATE_COLLABORATION_EXPIRATION'
    | 'UPDATE_SHARE_EXPIRATION'
    | 'UPLOAD'
    | 'USER_AUTHENTICATE_OAUTH2_ACCESS_TOKEN_CREATE'
    | 'WATERMARK_LABEL_CREATE'
    | 'WATERMARK_LABEL_DELETE'
    | 'WORKFLOW_AUTOMATION_CREATE'
    | 'WORKFLOW_AUTOMATION_DELETE'
    | 'WORKFLOW_AUTOMATION_UPDATE'
  session_id?: string
  source?: EventSourceResource
  additional_details?: { [key: string]: any }
}
type Events = { chunk_size?: bigint; next_stream_position?: string | bigint; entries?: Event[] }
type Collections = {
  total_count?: bigint
  limit?: bigint
  offset?: bigint
  order?: { by?: string; direction?: 'ASC' | 'DESC' }[]
} & { entries?: Collection[] }
type ItemsOffsetPaginated = {
  total_count?: bigint
  limit?: bigint
  offset?: bigint
  order?: { by?: string; direction?: 'ASC' | 'DESC' }[]
} & { entries?: Item[] }
type RecentItemResource = FileFull | FolderFull | WebLink
type RecentItem = {
  type?: string
  item?: RecentItemResource
  interaction_type?: 'item_preview' | 'item_upload' | 'item_comment' | 'item_open' | 'item_modify'
  interacted_at?: string
  interaction_shared_link?: string
}
type RecentItems = { limit?: bigint; next_marker?: string | null; prev_marker?: string | null } & {
  entries?: RecentItem[]
}
type RetentionPolicyBase = { id: string; type: 'retention_policy' }
type RetentionPolicyMaxExtensionLengthResponse = 'none' | string
type RetentionPolicyMini = RetentionPolicyBase & {
  policy_name?: string
  retention_length?: string
  disposition_action?: 'permanently_delete' | 'remove_retention'
  max_extension_length?: RetentionPolicyMaxExtensionLengthResponse
}
type RetentionPolicy = RetentionPolicyMini & {
  description?: string
  policy_type?: 'finite' | 'indefinite'
  retention_type?: 'modifiable' | 'non_modifiable'
  status?: 'active' | 'retired'
  created_by?: UserMini
  created_at?: string
  modified_at?: string
  can_owner_extend_retention?: boolean
  are_owners_notified?: boolean
  custom_notification_recipients?: UserMini[]
  assignment_counts?: { enterprise?: bigint; folder?: bigint; metadata_template?: bigint }
}
type RetentionPolicies = { entries?: RetentionPolicy[] } & {
  limit?: bigint
  next_marker?: string | null
}
type RetentionPolicyMaxExtensionLengthRequest = 'none' | string | number
type RetentionPolicyAssignment = {
  id: string
  type: 'retention_policy_assignment'
  retention_policy?: RetentionPolicyMini
  assigned_to?: { id?: string | null; type?: 'folder' | 'enterprise' | 'metadata_template' }
  filter_fields?: ({ field?: string | null; value?: string | null } | null)[] | null
  assigned_by?: UserMini
  assigned_at?: string
  start_date_field?: string
}
type RetentionPolicyAssignments = { entries?: RetentionPolicyAssignment[] } & {
  limit?: bigint
  next_marker?: string | null
}
type FilesUnderRetention = {
  limit?: bigint
  next_marker?: string | null
  prev_marker?: string | null
} & { entries?: FileMini[] }
type LegalHoldPolicyMini = { id: string; type: 'legal_hold_policy' }
type LegalHoldPolicy = LegalHoldPolicyMini & {
  policy_name?: string
  description?: string
  status?: 'active' | 'applying' | 'releasing' | 'released'
  assignment_counts?: {
    user?: bigint
    folder?: bigint
    file?: bigint
    file_version?: bigint
    ownership?: bigint
    interactions?: bigint
    metadata_template?: bigint
  }
  created_by?: UserMini
  created_at?: string
  modified_at?: string
  deleted_at?: string
  filter_started_at?: string
  filter_ended_at?: string
  release_notes?: string
}
type LegalHoldPolicies = {
  limit?: bigint
  next_marker?: string | null
  prev_marker?: string | null
} & { entries?: LegalHoldPolicy[] }
type LegalHoldPolicyAssignmentBase = { id?: string; type?: 'legal_hold_policy_assignment' }
type LegalHoldPolicyAssignedItem = {
  type:
    | 'file'
    | 'file_version'
    | 'folder'
    | 'user'
    | 'ownership'
    | 'interactions'
    | 'metadata_template'
  id: string
}
type LegalHoldPolicyAssignmentFilterField = { field: string; value: string }
type LegalHoldPolicyAssignment = LegalHoldPolicyAssignmentBase & {
  legal_hold_policy?: LegalHoldPolicyMini
  assigned_to?: LegalHoldPolicyAssignedItem
  assigned_by?: UserMini
  assigned_at?: string
  deleted_at?: string
  filter_fields?: LegalHoldPolicyAssignmentFilterField[]
}
type LegalHoldPolicyAssignments = {
  limit?: bigint
  next_marker?: string | null
  prev_marker?: string | null
} & { entries?: LegalHoldPolicyAssignment[] }
type FilesOnHold = { limit?: bigint; next_marker?: string | null; prev_marker?: string | null } & {
  entries?: FileMini[]
}
type FileVersionRetention = {
  id?: string
  type?: 'file_version_retention'
  file_version?: FileVersionMini
  file?: FileMini
  applied_at?: string
  disposition_at?: string
  winning_retention_policy?: RetentionPolicyMini
}
type FileVersionRetentions = {
  limit?: bigint
  next_marker?: string | null
  prev_marker?: string | null
} & { entries?: FileVersionRetention[] }
type FileVersionsOnHold = {
  limit?: bigint
  next_marker?: string | null
  prev_marker?: string | null
} & { entries?: FileVersion[] }
type FileVersionLegalHold = {
  id?: string
  type?: 'file_version_legal_hold'
  file_version?: FileVersionMini
  file?: FileMini
  legal_hold_policy_assignments?: LegalHoldPolicyAssignment[]
  deleted_at?: string
}
type FileVersionLegalHolds = {
  limit?: bigint
  next_marker?: string | null
  prev_marker?: string | null
} & { entries?: FileVersionLegalHold[] }
type EnterpriseBase = { id?: string; type?: 'enterprise' }
type ShieldInformationBarrier = {
  id?: string
  type?: 'shield_information_barrier'
  enterprise?: EnterpriseBase
  status?: 'draft' | 'pending' | 'disabled' | 'enabled' | 'invalid'
  created_at?: string
  created_by?: UserBase
  updated_at?: string
  updated_by?: UserBase
  enabled_at?: string
  enabled_by?: UserBase
}
type ShieldInformationBarriers = { limit?: bigint; next_marker?: string | null } & {
  entries?: ShieldInformationBarrier[]
}
type ShieldInformationBarrierReportBase = {
  id?: string
  type?: 'shield_information_barrier_report'
}
type ShieldInformationBarrierBase = { id?: string; type?: 'shield_information_barrier' }
type ShieldInformationBarrierReference = {
  shield_information_barrier?: ShieldInformationBarrierBase
}
type ShieldInformationBarrierReportDetails = { details?: { folder_id?: string } }
type ShieldInformationBarrierReport = ShieldInformationBarrierReportBase & {
  shield_information_barrier?: ShieldInformationBarrierReference
  status?: 'pending' | 'error' | 'done' | 'cancelled'
  details?: ShieldInformationBarrierReportDetails
  created_at?: string
  created_by?: UserBase
  updated_at?: string
}
type ShieldInformationBarrierReports = { limit?: bigint; next_marker?: string | null } & {
  entries?: ShieldInformationBarrierReport[]
}
type ShieldInformationBarrierSegment = {
  id?: string
  type?: 'shield_information_barrier_segment'
  shield_information_barrier?: ShieldInformationBarrierBase
  name?: string
  description?: string
  created_at?: string
  created_by?: UserBase
  updated_at?: string
  updated_by?: UserBase
}
type ShieldInformationBarrierSegments = { limit?: bigint; next_marker?: string | null } & {
  entries?: ShieldInformationBarrierSegment[]
}
type ShieldInformationBarrierSegmentMemberBase = {
  id?: string
  type?: 'shield_information_barrier_segment_member'
}
type ShieldInformationBarrierSegmentMemberMini = ShieldInformationBarrierSegmentMemberBase & {
  user?: UserBase
}
type ShieldInformationBarrierSegmentMember = ShieldInformationBarrierSegmentMemberMini & {
  shield_information_barrier?: ShieldInformationBarrierBase
  shield_information_barrier_segment?: { id?: string; type?: 'shield_information_barrier_segment' }
  user?: UserBase
  created_at?: string
  created_by?: UserBase
  updated_at?: string
  updated_by?: UserBase
}
type ShieldInformationBarrierSegmentMembers = { limit?: bigint; next_marker?: string | null } & {
  entries?: ShieldInformationBarrierSegmentMember[]
}
type ShieldInformationBarrierSegmentRestrictionBase = {
  type?: 'shield_information_barrier_segment_restriction'
  id?: string
}
type ShieldInformationBarrierSegmentRestrictionMini =
  ShieldInformationBarrierSegmentRestrictionBase & {
    shield_information_barrier_segment?: {
      id?: string
      type?: 'shield_information_barrier_segment'
    }
    restricted_segment?: { id?: string; type?: 'shield_information_barrier_segment' }
  }
type ShieldInformationBarrierSegmentRestriction = ShieldInformationBarrierSegmentRestrictionMini & {
  shield_information_barrier?: ShieldInformationBarrierBase
  created_at?: string
  created_by?: UserBase
  updated_at?: string
  updated_by?: UserBase
}
type ShieldInformationBarrierSegmentRestrictions = {
  limit?: bigint
  next_marker?: string | null
} & { entries?: ShieldInformationBarrierSegmentRestriction[] }
type DevicePinner = {
  id?: string
  type?: 'device_pinner'
  owned_by?: UserMini
  product_name?: string
}
type DevicePinners = {
  entries?: DevicePinner[]
  limit?: bigint
  next_marker?: bigint
  order?: { by?: 'id'; direction?: 'asc' | 'desc' }[]
}
type TermsOfService = TermsOfServiceBase & {
  status?: 'enabled' | 'disabled'
  enterprise?: { id?: string; type?: 'enterprise'; name?: string }
  tos_type?: 'managed' | 'external'
  text?: string
  created_at?: string
  modified_at?: string
}
type TermsOfServices = { total_count?: bigint; entries?: TermsOfService[] }
type TermsOfServiceUserStatus = {
  id: string
  type: 'terms_of_service_user_status'
  tos?: TermsOfServiceBase
  user?: UserMini
  is_accepted?: boolean
  created_at?: string
  modified_at?: string
}
type TermsOfServiceUserStatuses = { total_count?: bigint; entries?: TermsOfServiceUserStatus[] }
type CollaborationAllowlistEntry = {
  id?: string
  type?: 'collaboration_whitelist_entry'
  domain?: string
  direction?: 'inbound' | 'outbound' | 'both'
  enterprise?: { id?: string; type?: 'enterprise'; name?: string }
  created_at?: string
}
type CollaborationAllowlistEntries = {
  limit?: bigint
  next_marker?: string | null
  prev_marker?: string | null
} & { entries?: CollaborationAllowlistEntry[] }
type CollaborationAllowlistExemptTarget = {
  id?: string
  type?: 'collaboration_whitelist_exempt_target'
  enterprise?: { id?: string; type?: 'enterprise'; name?: string }
  user?: UserMini
  created_at?: string
  modified_at?: string
}
type CollaborationAllowlistExemptTargets = {
  limit?: bigint
  next_marker?: string | null
  prev_marker?: string | null
} & { entries?: CollaborationAllowlistExemptTarget[] }
type StoragePolicyMini = { id: string; type: 'storage_policy' }
type StoragePolicy = StoragePolicyMini & { name?: string }
type StoragePolicies = {
  limit?: bigint
  next_marker?: string | null
  prev_marker?: string | null
} & { entries?: StoragePolicy[] }
type StoragePolicyAssignment = {
  id: string
  type: 'storage_policy_assignment'
  storage_policy?: StoragePolicyMini
  assigned_to?: { id?: string; type?: string }
}
type StoragePolicyAssignments = {
  limit?: bigint
  next_marker?: string | null
  prev_marker?: string | null
} & { entries?: StoragePolicyAssignment[] }
type ZipDownloadRequest = {
  items: { type: 'file' | 'folder'; id: string }[]
  download_file_name?: string
}
type ZipDownload = {
  download_url?: string
  status_url?: string
  expires_at?: string
  name_conflicts?: {
    id?: string
    type?: 'file' | 'folder'
    original_name?: string
    download_name?: string
  }[][]
}
type ZipDownloadStatus = {
  total_file_count?: number
  downloaded_file_count?: number
  skipped_file_count?: number
  skipped_folder_count?: number
  state?: 'in_progress' | 'failed' | 'succeeded'
}
type SignRequestCancelRequest = { reason?: string }
type SignRequestPrefillTag = {
  document_tag_id?: string | null
  text_value?: string | null
  checkbox_value?: boolean | null
  date_value?: string | null
}
type SignRequestBase = {
  is_document_preparation_needed?: boolean
  redirect_url?: string | null
  declined_redirect_url?: string | null
  are_text_signatures_enabled?: boolean
  email_subject?: string | null
  email_message?: string | null
  are_reminders_enabled?: boolean
  name?: string
  prefill_tags?: SignRequestPrefillTag[]
  days_valid?: number | null
  external_id?: string | null
  template_id?: string | null
  external_system_name?: string | null
  request_flow?: string | null
}
type SignRequestSignerVerificationMethodLogin = { type: 'login' }
type SignRequestSignerVerificationMethodPhoneSMS = { type: 'phone'; phone_number: string }
type SignRequestSignerVerificationMethodCacPiv = { type: 'cac_piv' }
type SignRequestSignerVerificationMethod =
  | SignRequestSignerVerificationMethodLogin
  | SignRequestSignerVerificationMethodPhoneSMS
  | SignRequestSignerVerificationMethodCacPiv
type SignRequestCreateSigner = {
  email?: string | null
  role?: 'signer' | 'approver' | 'final_copy_reader'
  is_in_person?: boolean
  order?: number
  embed_url_external_user_id?: string | null
  redirect_url?: string | null
  declined_redirect_url?: string | null
  login_required?: boolean | null
  verification_phone_number?: string | null
  password?: string | null
  signer_group_id?: string | null
  suppress_notifications?: boolean | null
  language?: string | null
  verification_method?: SignRequestSignerVerificationMethod | ({} | null)
}
type SignRequestSignerInputEmailValidation = { validation_type: 'email' }
type SignRequestSignerInputCustomValidation = {
  validation_type: 'custom'
  custom_regex: string | null
  custom_error_message: string | null
}
type SignRequestSignerInputZIPValidation = { validation_type: 'zip' }
type SignRequestSignerInputZIP4Validation = { validation_type: 'zip_4' }
type SignRequestSignerInputZIPJPValidation = { validation_type: 'zip_jp' }
type SignRequestSignerInputSSNValidation = { validation_type: 'ssn' }
type SignRequestSignerInputNumberWithPeriodValidation = { validation_type?: 'number_with_period' }
type SignRequestSignerInputNumberWithCommaValidation = { validation_type?: 'number_with_comma' }
type SignRequestSignerInputDateISOValidation = { validation_type?: 'date_iso' }
type SignRequestSignerInputDateUSValidation = { validation_type?: 'date_us' }
type SignRequestSignerInputDateEUValidation = { validation_type?: 'date_eu' }
type SignRequestSignerInputDateAsiaValidation = { validation_type?: 'date_asia' }
type SignRequestSignerInputValidation =
  | SignRequestSignerInputEmailValidation
  | SignRequestSignerInputCustomValidation
  | SignRequestSignerInputZIPValidation
  | SignRequestSignerInputZIP4Validation
  | SignRequestSignerInputZIPJPValidation
  | SignRequestSignerInputSSNValidation
  | SignRequestSignerInputNumberWithPeriodValidation
  | SignRequestSignerInputNumberWithCommaValidation
  | SignRequestSignerInputDateISOValidation
  | SignRequestSignerInputDateUSValidation
  | SignRequestSignerInputDateEUValidation
  | SignRequestSignerInputDateAsiaValidation
type SignRequestSignerInput = SignRequestPrefillTag & {
  type?: 'signature' | 'date' | 'text' | 'checkbox' | 'radio' | 'dropdown'
  content_type?:
    | 'signature'
    | 'initial'
    | 'stamp'
    | 'date'
    | 'checkbox'
    | 'text'
    | 'full_name'
    | 'first_name'
    | 'last_name'
    | 'company'
    | 'title'
    | 'email'
    | 'attachment'
    | 'radio'
    | 'dropdown'
  page_index?: number
  read_only?: boolean
  validation?: SignRequestSignerInputValidation | ({} | null)
  reason?: string | null
  is_validated?: boolean | null
}
type SignRequestSignerAttachment = { id?: string | null; name?: string | null }
type SignRequestSigner = SignRequestCreateSigner & {
  has_viewed_document?: boolean
  signer_decision?: {
    type?: 'signed' | 'declined'
    finalized_at?: string
    additional_info?: string | null
  } | null
  inputs?: SignRequestSignerInput[]
  embed_url?: string | null
  iframeable_embed_url?: string | null
  attachments?: SignRequestSignerAttachment[] | null
}
type SignRequest = SignRequestBase & {
  type?: 'sign-request'
  source_files?: FileBase[]
  signers?: SignRequestSigner[]
  signature_color?: string | null
  id?: string
  prepare_url?: string | null
  signing_log?: FileMini
  status?:
    | 'converting'
    | 'created'
    | 'sent'
    | 'viewed'
    | 'signed'
    | 'cancelled'
    | 'declined'
    | 'error'
    | 'error_converting'
    | 'error_sending'
    | 'expired'
    | 'finalizing'
    | 'error_finalizing'
  sign_files?: { files?: FileMini[]; is_ready_for_download?: boolean }
  auto_expire_at?: string | null
  parent_folder?: FolderMini
  collaborator_level?: string | null
  short_id?: string
  created_at?: string
  finished_at?: string | null
  error_code?: string | null
  sender_email?: string | null
  sender_id?: number | null
}
type SignRequests = { limit?: bigint; next_marker?: string | null } & { entries?: SignRequest[] }
type SignRequestCreateRequest = SignRequestBase & {
  source_files?: FileBase[] | null
  signature_color?: 'blue' | 'black' | 'red' | null
  signers?: SignRequestCreateSigner[]
  parent_folder?: FolderMini
}
type WorkflowMini = {
  id?: string
  type?: 'workflow'
  name?: string
  description?: string
  is_enabled?: boolean
}
type Workflow = WorkflowMini & {
  flows?: {
    id?: string
    type?: 'flow'
    trigger?: {
      type?: 'trigger'
      trigger_type?: 'WORKFLOW_MANUAL_START'
      scope?: { type?: 'trigger_scope'; ref?: string; object?: { type?: 'folder'; id?: string } }[]
    }
    outcomes?: {
      id?: string
      type?: 'outcome'
      name?: string
      action_type?:
        | 'add_metadata'
        | 'assign_task'
        | 'copy_file'
        | 'copy_folder'
        | 'create_folder'
        | 'delete_file'
        | 'delete_folder'
        | 'lock_file'
        | 'move_file'
        | 'move_folder'
        | 'remove_watermark_file'
        | 'rename_folder'
        | 'restore_folder'
        | 'share_file'
        | 'share_folder'
        | 'unlock_file'
        | 'upload_file'
        | 'wait_for_task'
        | 'watermark_file'
        | 'go_back_to_step'
        | 'apply_file_classification'
        | 'apply_folder_classification'
        | 'send_notification'
      if_rejected?: {
        id?: string
        type?: 'outcome'
        name?: string
        action_type?:
          | 'add_metadata'
          | 'assign_task'
          | 'copy_file'
          | 'copy_folder'
          | 'create_folder'
          | 'delete_file'
          | 'delete_folder'
          | 'lock_file'
          | 'move_file'
          | 'move_folder'
          | 'remove_watermark_file'
          | 'rename_folder'
          | 'restore_folder'
          | 'share_file'
          | 'share_folder'
          | 'unlock_file'
          | 'upload_file'
          | 'wait_for_task'
          | 'watermark_file'
          | 'go_back_to_step'
          | 'apply_file_classification'
          | 'apply_folder_classification'
          | 'send_notification'
      }[]
    }[]
    created_at?: string
    created_by?: UserBase
  }[]
}
type Workflows = { limit?: bigint; next_marker?: string | null; prev_marker?: string | null } & {
  entries?: Workflow[]
}
type CollaboratorVariable = {
  type: 'variable'
  variable_type: 'user_list'
  variable_value: { type: 'user'; id: string }[]
}
type CompletionRuleVariable = {
  type: 'variable'
  variable_type: 'task_completion_rule'
  variable_value: 'all_assignees' | 'any_assignees'
}
type RoleVariable = {
  type: 'variable'
  variable_type: 'collaborator_role'
  variable_value:
    | 'editor'
    | 'viewer'
    | 'previewer'
    | 'uploader'
    | 'previewer uploader'
    | 'viewer uploader'
    | 'co-owner'
}
type Outcome = {
  id: string
  collaborators?: CollaboratorVariable
  completion_rule?: CompletionRuleVariable
  file_collaborator_role?: RoleVariable
  task_collaborators?: CollaboratorVariable
  role?: RoleVariable
}
type TemplateSignerInput = SignRequestPrefillTag & {
  type?: 'signature' | 'date' | 'text' | 'checkbox' | 'attachment' | 'radio' | 'dropdown'
  content_type?:
    | 'signature'
    | 'initial'
    | 'stamp'
    | 'date'
    | 'checkbox'
    | 'text'
    | 'full_name'
    | 'first_name'
    | 'last_name'
    | 'company'
    | 'title'
    | 'email'
    | 'attachment'
    | 'radio'
    | 'dropdown'
  is_required?: boolean
  page_index?: number
  document_id?: string | null
  dropdown_choices?: string[] | null
  group_id?: string | null
  coordinates?: { x?: number; y?: number }
  dimensions?: { width?: number; height?: number }
  label?: string | null
  read_only?: boolean
  validation?: SignRequestSignerInputValidation | ({} | null)
}
type TemplateSignerVerificationMethodLogin = { type: 'login' }
type TemplateSignerVerificationMethodPhoneSMS = { type: 'phone' }
type TemplateSignerVerificationMethodCacPiv = { type: 'cac_piv' }
type TemplateSignerVerificationMethod =
  | TemplateSignerVerificationMethodLogin
  | TemplateSignerVerificationMethodPhoneSMS
  | TemplateSignerVerificationMethodCacPiv
type TemplateSigner = {
  inputs?: TemplateSignerInput[]
  email?: string | null
  role?: 'signer' | 'approver' | 'final_copy_reader'
  is_in_person?: boolean
  order?: number
  signer_group_id?: string | null
  label?: string | null
  public_id?: string
  is_password_required?: boolean | null
  is_phone_number_required?: boolean | null
  login_required?: boolean | null
  verification_method?: TemplateSignerVerificationMethod | ({} | null)
}
type SignTemplate = {
  type?: 'sign-template'
  id?: string
  name?: string | null
  email_subject?: string | null
  email_message?: string | null
  days_valid?: number | null
  parent_folder?: FolderMini
  source_files?: FileMini[]
  are_fields_locked?: boolean
  are_options_locked?: boolean
  are_recipients_locked?: boolean
  are_email_settings_locked?: boolean
  are_files_locked?: boolean
  signers?: TemplateSigner[]
  additional_info?: {
    non_editable?: (
      | 'email_subject'
      | 'email_message'
      | 'name'
      | 'days_valid'
      | 'signers'
      | 'source_files'
    )[]
    required?: { signers?: 'email'[][] }
  }
  ready_sign_link?: {
    url?: string
    name?: string | null
    instructions?: string | null
    folder_id?: string | null
    is_notification_disabled?: boolean
    is_active?: boolean
  } | null
  custom_branding?: {
    company_name?: string | null
    logo_uri?: string | null
    branding_color?: string | null
    email_footer_text?: string | null
  } | null
  request_flow?: string | null
}
type SignTemplates = {
  limit?: bigint
  next_marker?: string | null
  prev_marker?: string | null
} & { entries?: SignTemplate[] }
type IntegrationMappingBase = { id: string; type: 'integration_mapping' }
type IntegrationMappingSlackOptions = { is_access_management_disabled?: boolean }
type UserIntegrationMappings = UserBase & { name?: string; login?: string }
type IntegrationMappingPartnerItemSlack = {
  type: 'channel'
  id: string
  slack_workspace_id?: string | null
  slack_org_id?: string | null
}
type IntegrationMapping = IntegrationMappingBase & {
  integration_type?: 'slack'
  is_manually_created?: boolean
  options?: IntegrationMappingSlackOptions
  created_by?: UserIntegrationMappings
  modified_by?: UserIntegrationMappings
  partner_item?: IntegrationMappingPartnerItemSlack
  box_item?: FolderMini
  created_at?: string
  modified_at?: string
}
type IntegrationMappings = { limit?: bigint; next_marker?: string | null } & {
  entries?: IntegrationMapping[]
}
type IntegrationMappingBoxItemSlack = { type: 'folder'; id: string }
type IntegrationMappingSlackCreateRequest = {
  partner_item: IntegrationMappingPartnerItemSlack
  box_item: IntegrationMappingBoxItemSlack
  options?: IntegrationMappingSlackOptions
}
type IntegrationMappingPartnerItemTeams = {
  type: 'channel' | 'team'
  id: string
  tenant_id: string
}
type FolderReference = { type: 'folder'; id: string }
type IntegrationMappingTeams = IntegrationMappingBase & {
  integration_type?: 'teams'
  is_overridden_by_manual_mapping?: boolean
  partner_item?: IntegrationMappingPartnerItemTeams
  box_item?: FolderReference
  created_at?: string
  modified_at?: string
}
type IntegrationMappingsTeams = { entries?: IntegrationMappingTeams[] }
type IntegrationMappingPartnerItemTeamsCreateRequest = {
  type: 'channel' | 'team'
  id: string
  tenant_id: string
  team_id: string
}
type IntegrationMappingTeamsCreateRequest = {
  partner_item: IntegrationMappingPartnerItemTeamsCreateRequest
  box_item: FolderReference
}
type AiItemAsk = { id: string; type: 'file' | 'hubs'; content?: string }
type AiDialogueHistory = { prompt?: string; answer?: string; created_at?: string }
type AiAgentReference = { type: 'ai_agent_id'; id: string }
type AiLlmEndpointParamsOpenAi = {
  type: 'openai_params'
  temperature?: number | null
  top_p?: number | null
  frequency_penalty?: number | null
  presence_penalty?: number | null
  stop?: string | null
}
type AiLlmEndpointParamsGoogle = {
  type: 'google_params'
  temperature?: number | null
  top_p?: number | null
  top_k?: number | null
}
type AiLlmEndpointParamsAWS = {
  type: 'aws_params'
  temperature?: number | null
  top_p?: number | null
}
type AiLlmEndpointParamsIBM = {
  type: 'ibm_params'
  temperature?: number | null
  top_p?: number | null
  top_k?: number | null
}
type AiLlmEndpointParams =
  | AiLlmEndpointParamsOpenAi
  | AiLlmEndpointParamsGoogle
  | AiLlmEndpointParamsAWS
  | AiLlmEndpointParamsIBM
type AiAgentBasicTextToolBase = {
  model?: string
  num_tokens_for_completion?: number
  llm_endpoint_params?: AiLlmEndpointParams
}
type AiAgentBasicTextTool = AiAgentBasicTextToolBase & {
  system_message?: string
  prompt_template?: string
}
type AiAgentLongTextTool = AiAgentBasicTextTool & {
  embeddings?: { model?: string; strategy?: { id?: string; num_tokens_per_chunk?: number } }
}
type AiAgentSpreadsheetTool = {
  model?: string
  num_tokens_for_completion?: number
  llm_endpoint_params?: AiLlmEndpointParams
}
type AiAgentAsk = {
  type: 'ai_agent_ask'
  long_text?: AiAgentLongTextTool
  basic_text?: AiAgentBasicTextTool
  spreadsheet?: AiAgentSpreadsheetTool
  long_text_multi?: AiAgentLongTextTool
  basic_text_multi?: AiAgentBasicTextTool
  basic_image?: AiAgentBasicTextTool
  basic_image_multi?: AiAgentBasicTextTool
}
type AiAskAgent = AiAgentReference | AiAgentAsk
type AiAsk = {
  mode: 'multiple_item_qa' | 'single_item_qa'
  prompt: string
  items: AiItemAsk[]
  dialogue_history?: AiDialogueHistory[]
  include_citations?: boolean
  ai_agent?: AiAskAgent
}
type AiAgentInfo = {
  models?: { name?: string; provider?: string; supported_purpose?: string }[]
  processor?: string
}
type AiResponse = {
  answer: string
  created_at: string
  completion_reason?: string
  ai_agent_info?: AiAgentInfo
}
type AiCitation = { content?: string; id?: string; type?: 'file'; name?: string }
type AiResponseFull = AiResponse & { citations?: AiCitation[] }
type AiAgentBasicTextToolTextGen = AiAgentBasicTextToolBase & {
  system_message?: string
  prompt_template?: string
}
type AiAgentLongTextToolTextGen = AiAgentBasicTextToolTextGen & {
  embeddings?: { model?: string; strategy?: { id?: string; num_tokens_per_chunk?: number } }
}
type AiAgentBasicGenTool = AiAgentLongTextToolTextGen & { content_template?: string }
type AiAgentTextGen = { type: 'ai_agent_text_gen'; basic_gen?: AiAgentBasicGenTool }
type AiTextGenAgent = AiAgentReference | AiAgentTextGen
type AiTextGen = {
  prompt: string
  items: { id: string; type: 'file'; content?: string }[]
  dialogue_history?: AiDialogueHistory[]
  ai_agent?: AiTextGenAgent
}
type AiAgentExtract = {
  type: 'ai_agent_extract'
  long_text?: AiAgentLongTextTool
  basic_text?: AiAgentBasicTextTool
  basic_image?: AiAgentBasicTextTool
}
type AiAgentExtractStructured = {
  type: 'ai_agent_extract_structured'
  long_text?: AiAgentLongTextTool
  basic_text?: AiAgentBasicTextTool
  basic_image?: AiAgentBasicTextTool
}
type AiAgent = AiAgentAsk | AiAgentTextGen | AiAgentExtract | AiAgentExtractStructured
type AiItemBase = { id: string; type: 'file'; content?: string }
type AiExtractAgent = AiAgentReference | AiAgentExtract
type AiExtract = { prompt: string; items: AiItemBase[]; ai_agent?: AiExtractAgent }
type AiExtractFieldOption = { key: string }
type AiExtractSubField = {
  key: string
  description?: string
  displayName?: string
  prompt?: string
  type?: string
  options?: AiExtractFieldOption[]
}
type AiOptionsRules = { multi_select?: boolean; selectable_levels?: number[] }
type AiExtractStructuredAgent = AiAgentReference | AiAgentExtractStructured
type AiTaxonomyReference = { type?: 'taxonomy'; taxonomy_key?: string; namespace?: string }
type AiTaxonomyFileReference = { type?: 'file'; taxonomy_key?: string; id?: string }
type AiTaxonomySource = AiTaxonomyReference | AiTaxonomyFileReference
type AiExtractStructured = {
  items: AiItemBase[]
  metadata_template?: { template_key?: string; type?: 'metadata_template'; scope?: string }
  fields?: {
    key: string
    description?: string
    displayName?: string
    prompt?: string
    type?: string
    options?: { key: string }[]
    fields?: AiExtractSubField[]
    taxonomy_key?: string
    namespace?: string
    options_rules?: AiOptionsRules
  }[]
  ai_agent?: AiExtractStructuredAgent
  include_confidence_score?: boolean
  include_reference?: boolean
  taxonomy_sources?: AiTaxonomySource[]
}
type AiExtractResponse = { [key: string]: any }
type AiExtractStructuredResponse = {
  answer: AiExtractResponse
  created_at: string
  completion_reason?: string
  confidence_score?: { [key: string]: any }
  reference?: { [key: string]: any }
  ai_agent_info?: AiAgentInfo
}
type AiAgentAllowedEntity = UserBase | GroupBase
type AiSingleAgentResponse = {
  id: string
  type?: 'ai_agent'
  origin: string
  name: string
  access_state: string
  created_by?: UserBase
  created_at?: string
  modified_by?: UserBase
  modified_at?: string
  icon_reference?: string
  allowed_entities?: AiAgentAllowedEntity[]
}
type AiStudioAgentLongTextTool = AiAgentLongTextTool & { is_custom_instructions_included?: boolean }
type AiStudioAgentLongTextToolResponse = AiStudioAgentLongTextTool & { warnings?: string[] }
type AiStudioAgentBasicTextTool = AiAgentBasicTextTool & {
  is_custom_instructions_included?: boolean
}
type AiStudioAgentBasicTextToolResponse = AiStudioAgentBasicTextTool & { warnings?: string[] }
type AiStudioAgentSpreadsheetTool = AiAgentSpreadsheetTool & { [key: string]: unknown }
type AiStudioAgentSpreadsheetToolResponse = AiStudioAgentSpreadsheetTool & { warnings?: string[] }
type AiStudioAgentAskResponse = {
  type: 'ai_agent_ask'
  access_state: string
  description: string
  custom_instructions?: string | null
  suggested_questions?: string[]
  long_text?: AiStudioAgentLongTextToolResponse
  basic_text?: AiStudioAgentBasicTextToolResponse
  basic_image?: AiStudioAgentBasicTextToolResponse
  spreadsheet?: AiStudioAgentSpreadsheetToolResponse
  long_text_multi?: AiStudioAgentLongTextToolResponse
  basic_text_multi?: AiStudioAgentBasicTextToolResponse
  basic_image_multi?: AiStudioAgentBasicTextToolResponse
}
type AiStudioAgentBasicGenTool = AiAgentBasicGenTool & { is_custom_instructions_included?: boolean }
type AiStudioAgentBasicGenToolResponse = AiStudioAgentBasicGenTool & { warnings?: string[] }
type AiStudioAgentTextGenResponse = {
  type: 'ai_agent_text_gen'
  access_state: string
  description: string
  custom_instructions?: string | null
  suggested_questions?: string[]
  basic_gen?: AiStudioAgentBasicGenToolResponse
}
type AiStudioAgentExtractResponse = {
  type: 'ai_agent_extract'
  access_state: string
  description: string
  custom_instructions?: string | null
  long_text?: AiStudioAgentLongTextToolResponse
  basic_text?: AiStudioAgentBasicTextToolResponse
  basic_image?: AiStudioAgentBasicTextToolResponse
}
type AiSingleAgentResponseFull = AiSingleAgentResponse & {
  ask?: AiStudioAgentAskResponse
  text_gen?: AiStudioAgentTextGenResponse
  extract?: AiStudioAgentExtractResponse
}
type AiMultipleAgentResponse = {
  limit?: bigint
  next_marker?: string | null
  prev_marker?: string | null
} & { entries?: AiSingleAgentResponseFull[] }
type AiStudioAgentAsk = {
  type: 'ai_agent_ask'
  access_state: string
  description: string
  custom_instructions?: string | null
  suggested_questions?: string[]
  long_text?: AiStudioAgentLongTextTool
  basic_text?: AiStudioAgentBasicTextTool
  basic_image?: AiStudioAgentBasicTextTool
  spreadsheet?: AiStudioAgentSpreadsheetTool
  long_text_multi?: AiStudioAgentLongTextTool
  basic_text_multi?: AiStudioAgentBasicTextTool
  basic_image_multi?: AiStudioAgentBasicTextTool
}
type AiStudioAgentTextGen = {
  type: 'ai_agent_text_gen'
  access_state: string
  description: string
  custom_instructions?: string | null
  suggested_questions?: string[]
  basic_gen?: AiStudioAgentBasicGenTool
}
type AiStudioAgentExtract = {
  type: 'ai_agent_extract'
  access_state: string
  description: string
  custom_instructions?: string | null
  long_text?: AiStudioAgentLongTextTool
  basic_text?: AiStudioAgentBasicTextTool
  basic_image?: AiStudioAgentBasicTextTool
}
type CreateAiAgent = {
  type: 'ai_agent'
  name: string
  access_state: string
  icon_reference?: string
  allowed_entities?: AiAgentAllowedEntity[]
  ask?: AiStudioAgentAsk
  text_gen?: AiStudioAgentTextGen
  extract?: AiStudioAgentExtract
}
type MetadataTaxonomyLevel = { displayName?: string; description?: string; level?: number }
type MetadataTaxonomy = {
  id: string
  key?: string
  displayName: string
  namespace: string
  levels?: MetadataTaxonomyLevel[]
}
type MetadataTaxonomies = {
  limit?: bigint
  next_marker?: string | null
  prev_marker?: string | null
} & { entries?: MetadataTaxonomy[] }
type MetadataTaxonomyLevels = { entries?: MetadataTaxonomyLevel[] }
type MetadataTaxonomyAncestor = { id?: string; displayName?: string; level?: number }
type MetadataTaxonomyNode = {
  id: string
  displayName: string
  level: number
  parentId?: string
  nodePath?: string[]
  ancestors?: MetadataTaxonomyAncestor[]
}
type MetadataTaxonomyNodes = {
  limit?: bigint
  next_marker?: string | null
  prev_marker?: string | null
} & { entries?: MetadataTaxonomyNode[] }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/authorize': {
      $get:
        | {
            input: {
              query: {
                response_type: 'code'
                client_id: string
                redirect_uri?: string
                state?: string
                scope?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              query: {
                response_type: 'code'
                client_id: string
                redirect_uri?: string
                state?: string
                scope?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/oauth2/token': {
      $post:
        | {
            input: { form: PostOAuth2Token }
            output: AccessToken
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { form: PostOAuth2Token }
            output: OAuth2Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { form: PostOAuth2Token }
            output: OAuth2Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/oauth2/token#refresh': {
      $post:
        | {
            input: { form: PostOAuth2TokenRefreshAccessToken }
            output: AccessToken
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { form: PostOAuth2TokenRefreshAccessToken }
            output: OAuth2Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { form: PostOAuth2TokenRefreshAccessToken }
            output: OAuth2Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/oauth2/revoke': {
      $post:
        | { input: { form: PostOAuth2Revoke }; output: {}; outputFormat: string; status: 200 }
        | {
            input: { form: PostOAuth2Revoke }
            output: OAuth2Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { form: PostOAuth2Revoke }
            output: OAuth2Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/files/:file_id': {
      $get:
        | {
            input: { param: { file_id: string } } & { query: { fields?: unknown } } & {
              header: { 'if-none-match'?: string; boxapi?: string; 'x-rep-hints'?: string | null }
            }
            output: FileFull
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { file_id: string } } & { query: { fields?: unknown } } & {
              header: { 'if-none-match'?: string; boxapi?: string; 'x-rep-hints'?: string | null }
            }
            output: {}
            outputFormat: string
            status: 304
          }
        | {
            input: { param: { file_id: string } } & { query: { fields?: unknown } } & {
              header: { 'if-none-match'?: string; boxapi?: string; 'x-rep-hints'?: string | null }
            }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { file_id: string } } & { query: { fields?: unknown } } & {
              header: { 'if-none-match'?: string; boxapi?: string; 'x-rep-hints'?: string | null }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { file_id: string } } & { query: { fields?: unknown } } & {
              header: { 'if-none-match'?: string; boxapi?: string; 'x-rep-hints'?: string | null }
            }
            output: ClientError
            outputFormat: 'json'
            status: 405
          }
        | {
            input: { param: { file_id: string } } & { query: { fields?: unknown } } & {
              header: { 'if-none-match'?: string; boxapi?: string; 'x-rep-hints'?: string | null }
            }
            output: ClientError
            outputFormat: 'json'
            status: 415
          }
        | {
            input: { param: { file_id: string } } & { query: { fields?: unknown } } & {
              header: { 'if-none-match'?: string; boxapi?: string; 'x-rep-hints'?: string | null }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { file_id: string } } & { query: { fields?: unknown } } & {
              json: { name?: string; parent?: { id?: string } }
            }
            output: TrashFileRestored
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { file_id: string } } & { query: { fields?: unknown } } & {
              json: { name?: string; parent?: { id?: string } }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { file_id: string } } & { query: { fields?: unknown } } & {
              json: { name?: string; parent?: { id?: string } }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { file_id: string } } & { query: { fields?: unknown } } & {
              json: { name?: string; parent?: { id?: string } }
            }
            output: ClientError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { file_id: string } } & { query: { fields?: unknown } } & {
              json: { name?: string; parent?: { id?: string } }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { file_id: string } } & { query: { fields?: unknown } } & {
              header: { 'if-match'?: string }
            } & {
              json: {
                name?: string
                description?: string
                parent?: { id?: string; user_id?: string }
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: { can_download?: boolean }
                  one_time_passcode?: SharedLinkOtpWritable
                } | null
                lock?: {
                  access?: 'lock'
                  expires_at?: string
                  is_download_prevented?: boolean
                } | null
                disposition_at?: string
                permissions?: { can_download?: 'open' | 'company' }
                collections?: { id?: string; type?: string }[] | null
                tags?: string[]
              }
            }
            output: FileFull
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { file_id: string } } & { query: { fields?: unknown } } & {
              header: { 'if-match'?: string }
            } & {
              json: {
                name?: string
                description?: string
                parent?: { id?: string; user_id?: string }
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: { can_download?: boolean }
                  one_time_passcode?: SharedLinkOtpWritable
                } | null
                lock?: {
                  access?: 'lock'
                  expires_at?: string
                  is_download_prevented?: boolean
                } | null
                disposition_at?: string
                permissions?: { can_download?: 'open' | 'company' }
                collections?: { id?: string; type?: string }[] | null
                tags?: string[]
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { file_id: string } } & { query: { fields?: unknown } } & {
              header: { 'if-match'?: string }
            } & {
              json: {
                name?: string
                description?: string
                parent?: { id?: string; user_id?: string }
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: { can_download?: boolean }
                  one_time_passcode?: SharedLinkOtpWritable
                } | null
                lock?: {
                  access?: 'lock'
                  expires_at?: string
                  is_download_prevented?: boolean
                } | null
                disposition_at?: string
                permissions?: { can_download?: 'open' | 'company' }
                collections?: { id?: string; type?: string }[] | null
                tags?: string[]
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { file_id: string } } & { query: { fields?: unknown } } & {
              header: { 'if-match'?: string }
            } & {
              json: {
                name?: string
                description?: string
                parent?: { id?: string; user_id?: string }
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: { can_download?: boolean }
                  one_time_passcode?: SharedLinkOtpWritable
                } | null
                lock?: {
                  access?: 'lock'
                  expires_at?: string
                  is_download_prevented?: boolean
                } | null
                disposition_at?: string
                permissions?: { can_download?: 'open' | 'company' }
                collections?: { id?: string; type?: string }[] | null
                tags?: string[]
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { file_id: string } } & { query: { fields?: unknown } } & {
              header: { 'if-match'?: string }
            } & {
              json: {
                name?: string
                description?: string
                parent?: { id?: string; user_id?: string }
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: { can_download?: boolean }
                  one_time_passcode?: SharedLinkOtpWritable
                } | null
                lock?: {
                  access?: 'lock'
                  expires_at?: string
                  is_download_prevented?: boolean
                } | null
                disposition_at?: string
                permissions?: { can_download?: 'open' | 'company' }
                collections?: { id?: string; type?: string }[] | null
                tags?: string[]
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { file_id: string } } & { query: { fields?: unknown } } & {
              header: { 'if-match'?: string }
            } & {
              json: {
                name?: string
                description?: string
                parent?: { id?: string; user_id?: string }
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: { can_download?: boolean }
                  one_time_passcode?: SharedLinkOtpWritable
                } | null
                lock?: {
                  access?: 'lock'
                  expires_at?: string
                  is_download_prevented?: boolean
                } | null
                disposition_at?: string
                permissions?: { can_download?: 'open' | 'company' }
                collections?: { id?: string; type?: string }[] | null
                tags?: string[]
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 405
          }
        | {
            input: { param: { file_id: string } } & { query: { fields?: unknown } } & {
              header: { 'if-match'?: string }
            } & {
              json: {
                name?: string
                description?: string
                parent?: { id?: string; user_id?: string }
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: { can_download?: boolean }
                  one_time_passcode?: SharedLinkOtpWritable
                } | null
                lock?: {
                  access?: 'lock'
                  expires_at?: string
                  is_download_prevented?: boolean
                } | null
                disposition_at?: string
                permissions?: { can_download?: 'open' | 'company' }
                collections?: { id?: string; type?: string }[] | null
                tags?: string[]
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 412
          }
        | {
            input: { param: { file_id: string } } & { query: { fields?: unknown } } & {
              header: { 'if-match'?: string }
            } & {
              json: {
                name?: string
                description?: string
                parent?: { id?: string; user_id?: string }
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: { can_download?: boolean }
                  one_time_passcode?: SharedLinkOtpWritable
                } | null
                lock?: {
                  access?: 'lock'
                  expires_at?: string
                  is_download_prevented?: boolean
                } | null
                disposition_at?: string
                permissions?: { can_download?: 'open' | 'company' }
                collections?: { id?: string; type?: string }[] | null
                tags?: string[]
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { file_id: string } } & { header: { 'if-match'?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { file_id: string } } & { header: { 'if-match'?: string } }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { file_id: string } } & { header: { 'if-match'?: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { file_id: string } } & { header: { 'if-match'?: string } }
            output: ClientError
            outputFormat: 'json'
            status: 405
          }
        | {
            input: { param: { file_id: string } } & { header: { 'if-match'?: string } }
            output: ClientError
            outputFormat: 'json'
            status: 412
          }
        | {
            input: { param: { file_id: string } } & { header: { 'if-match'?: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/files/:file_id/app_item_associations': {
      $get:
        | {
            input: { param: { file_id: string } } & {
              query: { limit?: unknown; marker?: string; application_type?: string }
            }
            output: AppItemAssociations
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { file_id: string } } & {
              query: { limit?: unknown; marker?: string; application_type?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { file_id: string } } & {
              query: { limit?: unknown; marker?: string; application_type?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/files/:file_id/content': {
      $get:
        | {
            input: { param: { file_id: string } } & {
              query: { version?: string; access_token?: string }
            } & { header: { range?: string; boxapi?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { file_id: string } } & {
              query: { version?: string; access_token?: string }
            } & { header: { range?: string; boxapi?: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { file_id: string } } & {
              query: { version?: string; access_token?: string }
            } & { header: { range?: string; boxapi?: string } }
            output: {}
            outputFormat: string
            status: 302
          }
        | {
            input: { param: { file_id: string } } & {
              query: { version?: string; access_token?: string }
            } & { header: { range?: string; boxapi?: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { file_id: string } } & { query: { fields?: unknown } } & {
              header: { 'if-match'?: string; 'content-md5'?: string }
            } & { form: { attributes: { name: string; content_modified_at?: string }; file: File } }
            output: Files
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { file_id: string } } & { query: { fields?: unknown } } & {
              header: { 'if-match'?: string; 'content-md5'?: string }
            } & { form: { attributes: { name: string; content_modified_at?: string }; file: File } }
            output: ClientError
            outputFormat: 'json'
            status: 412
          }
        | {
            input: { param: { file_id: string } } & { query: { fields?: unknown } } & {
              header: { 'if-match'?: string; 'content-md5'?: string }
            } & { form: { attributes: { name: string; content_modified_at?: string }; file: File } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/files/content': {
      $options:
        | {
            input: { json: { name?: string; size?: number; parent?: { id?: string } } }
            output: UploadUrl
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { name?: string; size?: number; parent?: { id?: string } } }
            output: ConflictError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { json: { name?: string; size?: number; parent?: { id?: string } } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { query: { fields?: unknown } } & { header: { 'content-md5'?: string } } & {
              form: {
                attributes: {
                  name: string
                  parent: { id: string }
                  content_created_at?: string
                  content_modified_at?: string
                }
                file: File
              }
            }
            output: Files
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { fields?: unknown } } & { header: { 'content-md5'?: string } } & {
              form: {
                attributes: {
                  name: string
                  parent: { id: string }
                  content_created_at?: string
                  content_modified_at?: string
                }
                file: File
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { fields?: unknown } } & { header: { 'content-md5'?: string } } & {
              form: {
                attributes: {
                  name: string
                  parent: { id: string }
                  content_created_at?: string
                  content_modified_at?: string
                }
                file: File
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { fields?: unknown } } & { header: { 'content-md5'?: string } } & {
              form: {
                attributes: {
                  name: string
                  parent: { id: string }
                  content_created_at?: string
                  content_modified_at?: string
                }
                file: File
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { query: { fields?: unknown } } & { header: { 'content-md5'?: string } } & {
              form: {
                attributes: {
                  name: string
                  parent: { id: string }
                  content_created_at?: string
                  content_modified_at?: string
                }
                file: File
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/files/upload_sessions': {
      $post:
        | {
            input: { json: { folder_id: string; file_size: bigint; file_name: string } }
            output: UploadSession
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { folder_id: string; file_size: bigint; file_name: string } }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { folder_id: string; file_size: bigint; file_name: string } }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: { folder_id: string; file_size: bigint; file_name: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: { folder_id: string; file_size: bigint; file_name: string } }
            output: ClientError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { json: { folder_id: string; file_size: bigint; file_name: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/files/:file_id/upload_sessions': {
      $post:
        | {
            input: { param: { file_id: string } } & {
              json: { file_size: bigint; file_name?: string }
            }
            output: UploadSession
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { file_id: string } } & {
              json: { file_size: bigint; file_name?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { file_id: string } } & {
              json: { file_size: bigint; file_name?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/files/upload_sessions/:upload_session_id': {
      $get:
        | {
            input: { param: { upload_session_id: string } }
            output: UploadSession
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { upload_session_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { upload_session_id: string } } & {
              header: { digest: string; 'content-range': string }
            }
            output: UploadedPart
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { upload_session_id: string } } & {
              header: { digest: string; 'content-range': string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { upload_session_id: string } } & {
              header: { digest: string; 'content-range': string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 412
          }
        | {
            input: { param: { upload_session_id: string } } & {
              header: { digest: string; 'content-range': string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 416
          }
        | {
            input: { param: { upload_session_id: string } } & {
              header: { digest: string; 'content-range': string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { upload_session_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { upload_session_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/files/upload_sessions/:upload_session_id/parts': {
      $get:
        | {
            input: { param: { upload_session_id: string } } & {
              query: { offset?: unknown; limit?: unknown }
            }
            output: UploadParts
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { upload_session_id: string } } & {
              query: { offset?: unknown; limit?: unknown }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/files/upload_sessions/:upload_session_id/plan': {
      $post:
        | {
            input: { param: { upload_session_id: string } } & { json: UploadSessionPlanRequest }
            output: UploadSessionPlanResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { upload_session_id: string } } & { json: UploadSessionPlanRequest }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { upload_session_id: string } } & { json: UploadSessionPlanRequest }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/files/upload_sessions/:upload_session_id/commit': {
      $post:
        | {
            input: { param: { upload_session_id: string } } & {
              header: { digest: string; 'if-match'?: string; 'if-none-match'?: string }
            } & { json: { parts: UploadPart[] } }
            output: Files
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { upload_session_id: string } } & {
              header: { digest: string; 'if-match'?: string; 'if-none-match'?: string }
            } & { json: { parts: UploadPart[] } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { upload_session_id: string } } & {
              header: { digest: string; 'if-match'?: string; 'if-none-match'?: string }
            } & { json: { parts: UploadPart[] } }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { upload_session_id: string } } & {
              header: { digest: string; 'if-match'?: string; 'if-none-match'?: string }
            } & { json: { parts: UploadPart[] } }
            output: ClientError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { upload_session_id: string } } & {
              header: { digest: string; 'if-match'?: string; 'if-none-match'?: string }
            } & { json: { parts: UploadPart[] } }
            output: ClientError
            outputFormat: 'json'
            status: 412
          }
        | {
            input: { param: { upload_session_id: string } } & {
              header: { digest: string; 'if-match'?: string; 'if-none-match'?: string }
            } & { json: { parts: UploadPart[] } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/files/:file_id/copy': {
      $post:
        | {
            input: { param: { file_id: string } } & { query: { fields?: unknown } } & {
              json: { name?: string; version?: string; parent: { id: string } }
            }
            output: FileFull
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { file_id: string } } & { query: { fields?: unknown } } & {
              json: { name?: string; version?: string; parent: { id: string } }
            }
            output: {}
            outputFormat: string
            status: 304
          }
        | {
            input: { param: { file_id: string } } & { query: { fields?: unknown } } & {
              json: { name?: string; version?: string; parent: { id: string } }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { file_id: string } } & { query: { fields?: unknown } } & {
              json: { name?: string; version?: string; parent: { id: string } }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { file_id: string } } & { query: { fields?: unknown } } & {
              json: { name?: string; version?: string; parent: { id: string } }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { file_id: string } } & { query: { fields?: unknown } } & {
              json: { name?: string; version?: string; parent: { id: string } }
            }
            output: ClientError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { file_id: string } } & { query: { fields?: unknown } } & {
              json: { name?: string; version?: string; parent: { id: string } }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/files/:file_id/thumbnail.{extension}': {
      $get:
        | {
            input: { param: { file_id: string; extension: 'png' | 'jpg' } } & {
              query: {
                min_height?: unknown
                min_width?: unknown
                max_height?: unknown
                max_width?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { file_id: string; extension: 'png' | 'jpg' } } & {
              query: {
                min_height?: unknown
                min_width?: unknown
                max_height?: unknown
                max_width?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { file_id: string; extension: 'png' | 'jpg' } } & {
              query: {
                min_height?: unknown
                min_width?: unknown
                max_height?: unknown
                max_width?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 302
          }
        | {
            input: { param: { file_id: string; extension: 'png' | 'jpg' } } & {
              query: {
                min_height?: unknown
                min_width?: unknown
                max_height?: unknown
                max_width?: unknown
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { file_id: string; extension: 'png' | 'jpg' } } & {
              query: {
                min_height?: unknown
                min_width?: unknown
                max_height?: unknown
                max_width?: unknown
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { file_id: string; extension: 'png' | 'jpg' } } & {
              query: {
                min_height?: unknown
                min_width?: unknown
                max_height?: unknown
                max_width?: unknown
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { file_id: string; extension: 'png' | 'jpg' } } & {
              query: {
                min_height?: unknown
                min_width?: unknown
                max_height?: unknown
                max_width?: unknown
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/files/:file_id/collaborations': {
      $get:
        | {
            input: { param: { file_id: string } } & {
              query: { fields?: unknown; limit?: unknown; marker?: string }
            }
            output: Collaborations
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { file_id: string } } & {
              query: { fields?: unknown; limit?: unknown; marker?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/files/:file_id/comments': {
      $get:
        | {
            input: { param: { file_id: string } } & {
              query: { fields?: unknown; limit?: unknown; offset?: unknown }
            }
            output: Comments
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { file_id: string } } & {
              query: { fields?: unknown; limit?: unknown; offset?: unknown }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/files/:file_id/tasks': {
      $get:
        | {
            input: { param: { file_id: string } }
            output: Tasks
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { file_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { file_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 405
          }
        | {
            input: { param: { file_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { file_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/files/:file_id/trash': {
      $get:
        | {
            input: { param: { file_id: string } } & { query: { fields?: unknown } }
            output: TrashFile
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { file_id: string } } & { query: { fields?: unknown } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { file_id: string } } & { query: { fields?: unknown } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | { input: { param: { file_id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { file_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { file_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/files/:file_id/versions': {
      $get:
        | {
            input: { param: { file_id: string } } & {
              query: { fields?: unknown; limit?: unknown; offset?: unknown }
            }
            output: FileVersions
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { file_id: string } } & {
              query: { fields?: unknown; limit?: unknown; offset?: unknown }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/files/:file_id/versions/:file_version_id': {
      $get:
        | {
            input: { param: { file_id: string; file_version_id: string } } & {
              query: { fields?: unknown }
            }
            output: FileVersionFull
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { file_id: string; file_version_id: string } } & {
              query: { fields?: unknown }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { file_id: string; file_version_id: string } } & {
              header: { 'if-match'?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { file_id: string; file_version_id: string } } & {
              header: { 'if-match'?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { file_id: string; file_version_id: string } } & {
              json: { trashed_at?: string | null }
            }
            output: FileVersionFull
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { file_id: string; file_version_id: string } } & {
              json: { trashed_at?: string | null }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/files/:file_id/versions/current': {
      $post:
        | {
            input: { param: { file_id: string } } & { query: { fields?: unknown } } & {
              json: { id?: string; type?: 'file_version' }
            }
            output: FileVersionFull
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { file_id: string } } & { query: { fields?: unknown } } & {
              json: { id?: string; type?: 'file_version' }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/files/:file_id/metadata': {
      $get:
        | {
            input: { param: { file_id: string } } & { query: { view?: string } }
            output: Metadatas
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { file_id: string } } & { query: { view?: string } }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { file_id: string } } & { query: { view?: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { file_id: string } } & { query: { view?: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/files/:file_id/metadata/enterprise/securityClassification-6VMVochwUWo': {
      $get:
        | {
            input: { param: { file_id: string } }
            output: Classification
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { file_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { file_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { file_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 405
          }
        | {
            input: { param: { file_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { file_id: string } } & {
              json: { Box__Security__Classification__Key?: string }
            }
            output: Classification
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { file_id: string } } & {
              json: { Box__Security__Classification__Key?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { file_id: string } } & {
              json: { Box__Security__Classification__Key?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { file_id: string } } & {
              json: { Box__Security__Classification__Key?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { file_id: string } } & {
              json: { Box__Security__Classification__Key?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { file_id: string } } & {
              json: { op: 'replace'; path: '/Box__Security__Classification__Key'; value: string }[]
            }
            output: Classification
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { file_id: string } } & {
              json: { op: 'replace'; path: '/Box__Security__Classification__Key'; value: string }[]
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { file_id: string } } & {
              json: { op: 'replace'; path: '/Box__Security__Classification__Key'; value: string }[]
            }
            output: ClientError
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { file_id: string } } & {
              json: { op: 'replace'; path: '/Box__Security__Classification__Key'; value: string }[]
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | { input: { param: { file_id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { file_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { file_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { file_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 405
          }
        | {
            input: { param: { file_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/files/:file_id/metadata/:scope/:template_key': {
      $get:
        | {
            input: {
              param: { file_id: string; scope: 'global' | 'enterprise'; template_key: string }
            } & { query: { view?: string } }
            output: MetadataFull
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              param: { file_id: string; scope: 'global' | 'enterprise'; template_key: string }
            } & { query: { view?: string } }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { file_id: string; scope: 'global' | 'enterprise'; template_key: string }
            } & { query: { view?: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: { file_id: string; scope: 'global' | 'enterprise'; template_key: string }
            } & { query: { view?: string } }
            output: ClientError
            outputFormat: 'json'
            status: 405
          }
        | {
            input: {
              param: { file_id: string; scope: 'global' | 'enterprise'; template_key: string }
            } & { query: { view?: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              param: { file_id: string; scope: 'global' | 'enterprise'; template_key: string }
            } & { json: { [key: string]: any } }
            output: MetadataFull
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              param: { file_id: string; scope: 'global' | 'enterprise'; template_key: string }
            } & { json: { [key: string]: any } }
            output: MetadataError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { file_id: string; scope: 'global' | 'enterprise'; template_key: string }
            } & { json: { [key: string]: any } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: { file_id: string; scope: 'global' | 'enterprise'; template_key: string }
            } & { json: { [key: string]: any } }
            output: MetadataError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              param: { file_id: string; scope: 'global' | 'enterprise'; template_key: string }
            } & { json: { [key: string]: any } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: {
              param: { file_id: string; scope: 'global' | 'enterprise'; template_key: string }
            } & {
              json: {
                op?: 'add' | 'replace' | 'remove' | 'test' | 'move' | 'copy'
                path?: string
                value?: MetadataInstanceValue
                from?: string
              }[]
            }
            output: MetadataFull
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { file_id: string; scope: 'global' | 'enterprise'; template_key: string }
            } & {
              json: {
                op?: 'add' | 'replace' | 'remove' | 'test' | 'move' | 'copy'
                path?: string
                value?: MetadataInstanceValue
                from?: string
              }[]
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { file_id: string; scope: 'global' | 'enterprise'; template_key: string }
            } & {
              json: {
                op?: 'add' | 'replace' | 'remove' | 'test' | 'move' | 'copy'
                path?: string
                value?: MetadataInstanceValue
                from?: string
              }[]
            }
            output: ClientError
            outputFormat: 'json'
            status: 500
          }
        | {
            input: {
              param: { file_id: string; scope: 'global' | 'enterprise'; template_key: string }
            } & {
              json: {
                op?: 'add' | 'replace' | 'remove' | 'test' | 'move' | 'copy'
                path?: string
                value?: MetadataInstanceValue
                from?: string
              }[]
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: {
              param: { file_id: string; scope: 'global' | 'enterprise'; template_key: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: {
              param: { file_id: string; scope: 'global' | 'enterprise'; template_key: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { file_id: string; scope: 'global' | 'enterprise'; template_key: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: { file_id: string; scope: 'global' | 'enterprise'; template_key: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 405
          }
        | {
            input: {
              param: { file_id: string; scope: 'global' | 'enterprise'; template_key: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/files/:file_id/metadata/global/boxSkillsCards': {
      $get:
        | {
            input: { param: { file_id: string } }
            output: SkillCardsMetadata
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { file_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { file_id: string } } & { json: { cards: SkillCard[] } }
            output: SkillCardsMetadata
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { file_id: string } } & { json: { cards: SkillCard[] } }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { file_id: string } } & { json: { cards: SkillCard[] } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { file_id: string } } & { json: { cards: SkillCard[] } }
            output: ClientError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { file_id: string } } & { json: { cards: SkillCard[] } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { file_id: string } } & {
              json: { op?: 'replace'; path?: string; value?: SkillCard }[]
            }
            output: SkillCardsMetadata
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { file_id: string } } & {
              json: { op?: 'replace'; path?: string; value?: SkillCard }[]
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { file_id: string } } & {
              json: { op?: 'replace'; path?: string; value?: SkillCard }[]
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | { input: { param: { file_id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { file_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { file_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 405
          }
        | {
            input: { param: { file_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/files/:file_id/watermark': {
      $get:
        | {
            input: { param: { file_id: string } }
            output: Watermark
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { file_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { file_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { file_id: string } } & { json: { watermark: { imprint: 'default' } } }
            output: Watermark
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { file_id: string } } & { json: { watermark: { imprint: 'default' } } }
            output: Watermark
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { file_id: string } } & { json: { watermark: { imprint: 'default' } } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | { input: { param: { file_id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { file_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { file_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/file_requests/:file_request_id': {
      $get:
        | {
            input: { param: { file_request_id: string } }
            output: FileRequest
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { file_request_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { file_request_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { file_request_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 405
          }
        | {
            input: { param: { file_request_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { file_request_id: string } } & { header: { 'if-match'?: string } } & {
              json: FileRequestUpdateRequest
            }
            output: FileRequest
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { file_request_id: string } } & { header: { 'if-match'?: string } } & {
              json: FileRequestUpdateRequest
            }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { file_request_id: string } } & { header: { 'if-match'?: string } } & {
              json: FileRequestUpdateRequest
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { file_request_id: string } } & { header: { 'if-match'?: string } } & {
              json: FileRequestUpdateRequest
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { file_request_id: string } } & { header: { 'if-match'?: string } } & {
              json: FileRequestUpdateRequest
            }
            output: ClientError
            outputFormat: 'json'
            status: 405
          }
        | {
            input: { param: { file_request_id: string } } & { header: { 'if-match'?: string } } & {
              json: FileRequestUpdateRequest
            }
            output: ClientError
            outputFormat: 'json'
            status: 412
          }
        | {
            input: { param: { file_request_id: string } } & { header: { 'if-match'?: string } } & {
              json: FileRequestUpdateRequest
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { file_request_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { file_request_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { file_request_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { file_request_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 405
          }
        | {
            input: { param: { file_request_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/file_requests/:file_request_id/copy': {
      $post:
        | {
            input: { param: { file_request_id: string } } & { json: FileRequestCopyRequest }
            output: FileRequest
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { file_request_id: string } } & { json: FileRequestCopyRequest }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { file_request_id: string } } & { json: FileRequestCopyRequest }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { file_request_id: string } } & { json: FileRequestCopyRequest }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { file_request_id: string } } & { json: FileRequestCopyRequest }
            output: ClientError
            outputFormat: 'json'
            status: 405
          }
        | {
            input: { param: { file_request_id: string } } & { json: FileRequestCopyRequest }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/folders/:folder_id': {
      $get:
        | {
            input: { param: { folder_id: string } } & {
              query: {
                fields?: unknown
                sort?: 'id' | 'name' | 'date' | 'size'
                direction?: 'ASC' | 'DESC'
                offset?: unknown
                limit?: unknown
              }
            } & { header: { 'if-none-match'?: string; boxapi?: string } }
            output: FolderFull
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { folder_id: string } } & {
              query: {
                fields?: unknown
                sort?: 'id' | 'name' | 'date' | 'size'
                direction?: 'ASC' | 'DESC'
                offset?: unknown
                limit?: unknown
              }
            } & { header: { 'if-none-match'?: string; boxapi?: string } }
            output: {}
            outputFormat: string
            status: 304
          }
        | {
            input: { param: { folder_id: string } } & {
              query: {
                fields?: unknown
                sort?: 'id' | 'name' | 'date' | 'size'
                direction?: 'ASC' | 'DESC'
                offset?: unknown
                limit?: unknown
              }
            } & { header: { 'if-none-match'?: string; boxapi?: string } }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { folder_id: string } } & {
              query: {
                fields?: unknown
                sort?: 'id' | 'name' | 'date' | 'size'
                direction?: 'ASC' | 'DESC'
                offset?: unknown
                limit?: unknown
              }
            } & { header: { 'if-none-match'?: string; boxapi?: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { folder_id: string } } & {
              query: {
                fields?: unknown
                sort?: 'id' | 'name' | 'date' | 'size'
                direction?: 'ASC' | 'DESC'
                offset?: unknown
                limit?: unknown
              }
            } & { header: { 'if-none-match'?: string; boxapi?: string } }
            output: ClientError
            outputFormat: 'json'
            status: 405
          }
        | {
            input: { param: { folder_id: string } } & {
              query: {
                fields?: unknown
                sort?: 'id' | 'name' | 'date' | 'size'
                direction?: 'ASC' | 'DESC'
                offset?: unknown
                limit?: unknown
              }
            } & { header: { 'if-none-match'?: string; boxapi?: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { folder_id: string } } & { query: { fields?: unknown } } & {
              json: { name?: string; parent?: { id?: string } }
            }
            output: TrashFolderRestored
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields?: unknown } } & {
              json: { name?: string; parent?: { id?: string } }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields?: unknown } } & {
              json: { name?: string; parent?: { id?: string } }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields?: unknown } } & {
              json: { name?: string; parent?: { id?: string } }
            }
            output: ClientError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields?: unknown } } & {
              json: { name?: string; parent?: { id?: string } }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { folder_id: string } } & { query: { fields?: unknown } } & {
              header: { 'if-match'?: string }
            } & {
              json: {
                name?: string
                description?: string
                sync_state?: 'synced' | 'not_synced' | 'partially_synced'
                can_non_owners_invite?: boolean
                parent?: { id?: string; user_id?: string }
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: { can_download?: boolean }
                  one_time_passcode?: SharedLinkOtpWritable
                }
                folder_upload_email?: { access?: 'open' | 'collaborators' } | null
                tags?: string[]
                is_collaboration_restricted_to_enterprise?: boolean
                collections?: { id?: string; type?: string }[] | null
                can_non_owners_view_collaborators?: boolean
              }
            }
            output: FolderFull
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields?: unknown } } & {
              header: { 'if-match'?: string }
            } & {
              json: {
                name?: string
                description?: string
                sync_state?: 'synced' | 'not_synced' | 'partially_synced'
                can_non_owners_invite?: boolean
                parent?: { id?: string; user_id?: string }
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: { can_download?: boolean }
                  one_time_passcode?: SharedLinkOtpWritable
                }
                folder_upload_email?: { access?: 'open' | 'collaborators' } | null
                tags?: string[]
                is_collaboration_restricted_to_enterprise?: boolean
                collections?: { id?: string; type?: string }[] | null
                can_non_owners_view_collaborators?: boolean
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields?: unknown } } & {
              header: { 'if-match'?: string }
            } & {
              json: {
                name?: string
                description?: string
                sync_state?: 'synced' | 'not_synced' | 'partially_synced'
                can_non_owners_invite?: boolean
                parent?: { id?: string; user_id?: string }
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: { can_download?: boolean }
                  one_time_passcode?: SharedLinkOtpWritable
                }
                folder_upload_email?: { access?: 'open' | 'collaborators' } | null
                tags?: string[]
                is_collaboration_restricted_to_enterprise?: boolean
                collections?: { id?: string; type?: string }[] | null
                can_non_owners_view_collaborators?: boolean
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields?: unknown } } & {
              header: { 'if-match'?: string }
            } & {
              json: {
                name?: string
                description?: string
                sync_state?: 'synced' | 'not_synced' | 'partially_synced'
                can_non_owners_invite?: boolean
                parent?: { id?: string; user_id?: string }
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: { can_download?: boolean }
                  one_time_passcode?: SharedLinkOtpWritable
                }
                folder_upload_email?: { access?: 'open' | 'collaborators' } | null
                tags?: string[]
                is_collaboration_restricted_to_enterprise?: boolean
                collections?: { id?: string; type?: string }[] | null
                can_non_owners_view_collaborators?: boolean
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields?: unknown } } & {
              header: { 'if-match'?: string }
            } & {
              json: {
                name?: string
                description?: string
                sync_state?: 'synced' | 'not_synced' | 'partially_synced'
                can_non_owners_invite?: boolean
                parent?: { id?: string; user_id?: string }
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: { can_download?: boolean }
                  one_time_passcode?: SharedLinkOtpWritable
                }
                folder_upload_email?: { access?: 'open' | 'collaborators' } | null
                tags?: string[]
                is_collaboration_restricted_to_enterprise?: boolean
                collections?: { id?: string; type?: string }[] | null
                can_non_owners_view_collaborators?: boolean
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields?: unknown } } & {
              header: { 'if-match'?: string }
            } & {
              json: {
                name?: string
                description?: string
                sync_state?: 'synced' | 'not_synced' | 'partially_synced'
                can_non_owners_invite?: boolean
                parent?: { id?: string; user_id?: string }
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: { can_download?: boolean }
                  one_time_passcode?: SharedLinkOtpWritable
                }
                folder_upload_email?: { access?: 'open' | 'collaborators' } | null
                tags?: string[]
                is_collaboration_restricted_to_enterprise?: boolean
                collections?: { id?: string; type?: string }[] | null
                can_non_owners_view_collaborators?: boolean
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 412
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields?: unknown } } & {
              header: { 'if-match'?: string }
            } & {
              json: {
                name?: string
                description?: string
                sync_state?: 'synced' | 'not_synced' | 'partially_synced'
                can_non_owners_invite?: boolean
                parent?: { id?: string; user_id?: string }
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: { can_download?: boolean }
                  one_time_passcode?: SharedLinkOtpWritable
                }
                folder_upload_email?: { access?: 'open' | 'collaborators' } | null
                tags?: string[]
                is_collaboration_restricted_to_enterprise?: boolean
                collections?: { id?: string; type?: string }[] | null
                can_non_owners_view_collaborators?: boolean
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields?: unknown } } & {
              header: { 'if-match'?: string }
            } & {
              json: {
                name?: string
                description?: string
                sync_state?: 'synced' | 'not_synced' | 'partially_synced'
                can_non_owners_invite?: boolean
                parent?: { id?: string; user_id?: string }
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: { can_download?: boolean }
                  one_time_passcode?: SharedLinkOtpWritable
                }
                folder_upload_email?: { access?: 'open' | 'collaborators' } | null
                tags?: string[]
                is_collaboration_restricted_to_enterprise?: boolean
                collections?: { id?: string; type?: string }[] | null
                can_non_owners_view_collaborators?: boolean
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { folder_id: string } } & { query: { recursive?: string } } & {
              header: { 'if-match'?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { folder_id: string } } & { query: { recursive?: string } } & {
              header: { 'if-match'?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { folder_id: string } } & { query: { recursive?: string } } & {
              header: { 'if-match'?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { folder_id: string } } & { query: { recursive?: string } } & {
              header: { 'if-match'?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { folder_id: string } } & { query: { recursive?: string } } & {
              header: { 'if-match'?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { folder_id: string } } & { query: { recursive?: string } } & {
              header: { 'if-match'?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 412
          }
        | {
            input: { param: { folder_id: string } } & { query: { recursive?: string } } & {
              header: { 'if-match'?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { param: { folder_id: string } } & { query: { recursive?: string } } & {
              header: { 'if-match'?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/folders/:folder_id/app_item_associations': {
      $get:
        | {
            input: { param: { folder_id: string } } & {
              query: { limit?: unknown; marker?: string; application_type?: string }
            }
            output: AppItemAssociations
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { folder_id: string } } & {
              query: { limit?: unknown; marker?: string; application_type?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { folder_id: string } } & {
              query: { limit?: unknown; marker?: string; application_type?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/folders/:folder_id/items': {
      $get:
        | {
            input: { param: { folder_id: string } } & {
              query: {
                fields?: unknown
                usemarker?: string
                marker?: string
                offset?: unknown
                limit?: unknown
                sort?: 'id' | 'name' | 'date' | 'size'
                direction?: 'ASC' | 'DESC'
              }
            } & { header: { boxapi?: string } }
            output: Items
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { folder_id: string } } & {
              query: {
                fields?: unknown
                usemarker?: string
                marker?: string
                offset?: unknown
                limit?: unknown
                sort?: 'id' | 'name' | 'date' | 'size'
                direction?: 'ASC' | 'DESC'
              }
            } & { header: { boxapi?: string } }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { folder_id: string } } & {
              query: {
                fields?: unknown
                usemarker?: string
                marker?: string
                offset?: unknown
                limit?: unknown
                sort?: 'id' | 'name' | 'date' | 'size'
                direction?: 'ASC' | 'DESC'
              }
            } & { header: { boxapi?: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { folder_id: string } } & {
              query: {
                fields?: unknown
                usemarker?: string
                marker?: string
                offset?: unknown
                limit?: unknown
                sort?: 'id' | 'name' | 'date' | 'size'
                direction?: 'ASC' | 'DESC'
              }
            } & { header: { boxapi?: string } }
            output: ClientError
            outputFormat: 'json'
            status: 405
          }
        | {
            input: { param: { folder_id: string } } & {
              query: {
                fields?: unknown
                usemarker?: string
                marker?: string
                offset?: unknown
                limit?: unknown
                sort?: 'id' | 'name' | 'date' | 'size'
                direction?: 'ASC' | 'DESC'
              }
            } & { header: { boxapi?: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/folders': {
      $post:
        | {
            input: { query: { fields?: unknown } } & {
              json: {
                name: string
                parent: { id: string }
                folder_upload_email?: { access?: 'open' | 'collaborators' }
                sync_state?: 'synced' | 'not_synced' | 'partially_synced'
              }
            }
            output: FolderFull
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { fields?: unknown } } & {
              json: {
                name: string
                parent: { id: string }
                folder_upload_email?: { access?: 'open' | 'collaborators' }
                sync_state?: 'synced' | 'not_synced' | 'partially_synced'
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { fields?: unknown } } & {
              json: {
                name: string
                parent: { id: string }
                folder_upload_email?: { access?: 'open' | 'collaborators' }
                sync_state?: 'synced' | 'not_synced' | 'partially_synced'
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { fields?: unknown } } & {
              json: {
                name: string
                parent: { id: string }
                folder_upload_email?: { access?: 'open' | 'collaborators' }
                sync_state?: 'synced' | 'not_synced' | 'partially_synced'
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { fields?: unknown } } & {
              json: {
                name: string
                parent: { id: string }
                folder_upload_email?: { access?: 'open' | 'collaborators' }
                sync_state?: 'synced' | 'not_synced' | 'partially_synced'
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { query: { fields?: unknown } } & {
              json: {
                name: string
                parent: { id: string }
                folder_upload_email?: { access?: 'open' | 'collaborators' }
                sync_state?: 'synced' | 'not_synced' | 'partially_synced'
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/folders/:folder_id/copy': {
      $post:
        | {
            input: { param: { folder_id: string } } & { query: { fields?: unknown } } & {
              json: { name?: string; parent: { id: string } }
            }
            output: FolderFull
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields?: unknown } } & {
              json: { name?: string; parent: { id: string } }
            }
            output: {}
            outputFormat: string
            status: 304
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields?: unknown } } & {
              json: { name?: string; parent: { id: string } }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields?: unknown } } & {
              json: { name?: string; parent: { id: string } }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields?: unknown } } & {
              json: { name?: string; parent: { id: string } }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields?: unknown } } & {
              json: { name?: string; parent: { id: string } }
            }
            output: ClientError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields?: unknown } } & {
              json: { name?: string; parent: { id: string } }
            }
            output: ClientError
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields?: unknown } } & {
              json: { name?: string; parent: { id: string } }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/folders/:folder_id/collaborations': {
      $get:
        | {
            input: { param: { folder_id: string } } & {
              query: { fields?: unknown; limit?: unknown; marker?: string }
            }
            output: Collaborations
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { folder_id: string } } & {
              query: { fields?: unknown; limit?: unknown; marker?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/folders/:folder_id/trash': {
      $get:
        | {
            input: { param: { folder_id: string } } & { query: { fields?: unknown } }
            output: TrashFolder
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields?: unknown } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields?: unknown } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | { input: { param: { folder_id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { folder_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { folder_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/folders/:folder_id/metadata': {
      $get:
        | {
            input: { param: { folder_id: string } } & { query: { view?: string } }
            output: Metadatas
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { folder_id: string } } & { query: { view?: string } }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { folder_id: string } } & { query: { view?: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { folder_id: string } } & { query: { view?: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/folders/:folder_id/metadata/enterprise/securityClassification-6VMVochwUWo': {
      $get:
        | {
            input: { param: { folder_id: string } }
            output: Classification
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { folder_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { folder_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { folder_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 405
          }
        | {
            input: { param: { folder_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { folder_id: string } } & {
              json: { Box__Security__Classification__Key?: string }
            }
            output: Classification
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { folder_id: string } } & {
              json: { Box__Security__Classification__Key?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { folder_id: string } } & {
              json: { Box__Security__Classification__Key?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { folder_id: string } } & {
              json: { Box__Security__Classification__Key?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { folder_id: string } } & {
              json: { Box__Security__Classification__Key?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { folder_id: string } } & {
              json: { op: 'replace'; path: '/Box__Security__Classification__Key'; value: string }[]
            }
            output: Classification
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { folder_id: string } } & {
              json: { op: 'replace'; path: '/Box__Security__Classification__Key'; value: string }[]
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { folder_id: string } } & {
              json: { op: 'replace'; path: '/Box__Security__Classification__Key'; value: string }[]
            }
            output: ClientError
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { folder_id: string } } & {
              json: { op: 'replace'; path: '/Box__Security__Classification__Key'; value: string }[]
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | { input: { param: { folder_id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { folder_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { folder_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { folder_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 405
          }
        | {
            input: { param: { folder_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/folders/:folder_id/metadata/:scope/:template_key': {
      $get:
        | {
            input: {
              param: { folder_id: string; scope: 'global' | 'enterprise'; template_key: string }
            }
            output: MetadataFull
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              param: { folder_id: string; scope: 'global' | 'enterprise'; template_key: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: { folder_id: string; scope: 'global' | 'enterprise'; template_key: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: { folder_id: string; scope: 'global' | 'enterprise'; template_key: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 405
          }
        | {
            input: {
              param: { folder_id: string; scope: 'global' | 'enterprise'; template_key: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              param: { folder_id: string; scope: 'global' | 'enterprise'; template_key: string }
            } & { json: { [key: string]: any } }
            output: MetadataFull
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              param: { folder_id: string; scope: 'global' | 'enterprise'; template_key: string }
            } & { json: { [key: string]: any } }
            output: MetadataError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { folder_id: string; scope: 'global' | 'enterprise'; template_key: string }
            } & { json: { [key: string]: any } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: { folder_id: string; scope: 'global' | 'enterprise'; template_key: string }
            } & { json: { [key: string]: any } }
            output: MetadataError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              param: { folder_id: string; scope: 'global' | 'enterprise'; template_key: string }
            } & { json: { [key: string]: any } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: {
              param: { folder_id: string; scope: 'global' | 'enterprise'; template_key: string }
            } & {
              json: {
                op?: 'add' | 'replace' | 'remove' | 'test' | 'move' | 'copy'
                path?: string
                value?: MetadataInstanceValue
                from?: string
              }[]
            }
            output: MetadataFull
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { folder_id: string; scope: 'global' | 'enterprise'; template_key: string }
            } & {
              json: {
                op?: 'add' | 'replace' | 'remove' | 'test' | 'move' | 'copy'
                path?: string
                value?: MetadataInstanceValue
                from?: string
              }[]
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { folder_id: string; scope: 'global' | 'enterprise'; template_key: string }
            } & {
              json: {
                op?: 'add' | 'replace' | 'remove' | 'test' | 'move' | 'copy'
                path?: string
                value?: MetadataInstanceValue
                from?: string
              }[]
            }
            output: ClientError
            outputFormat: 'json'
            status: 500
          }
        | {
            input: {
              param: { folder_id: string; scope: 'global' | 'enterprise'; template_key: string }
            } & {
              json: {
                op?: 'add' | 'replace' | 'remove' | 'test' | 'move' | 'copy'
                path?: string
                value?: MetadataInstanceValue
                from?: string
              }[]
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: {
              param: { folder_id: string; scope: 'global' | 'enterprise'; template_key: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: {
              param: { folder_id: string; scope: 'global' | 'enterprise'; template_key: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { folder_id: string; scope: 'global' | 'enterprise'; template_key: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: { folder_id: string; scope: 'global' | 'enterprise'; template_key: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 405
          }
        | {
            input: {
              param: { folder_id: string; scope: 'global' | 'enterprise'; template_key: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/folders/trash/items': {
      $get:
        | {
            input: {
              query: {
                fields?: unknown
                limit?: unknown
                offset?: unknown
                usemarker?: string
                marker?: string
                direction?: 'ASC' | 'DESC'
                sort?: 'name' | 'date' | 'size'
              }
            }
            output: Items
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                fields?: unknown
                limit?: unknown
                offset?: unknown
                usemarker?: string
                marker?: string
                direction?: 'ASC' | 'DESC'
                sort?: 'name' | 'date' | 'size'
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                fields?: unknown
                limit?: unknown
                offset?: unknown
                usemarker?: string
                marker?: string
                direction?: 'ASC' | 'DESC'
                sort?: 'name' | 'date' | 'size'
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/folders/:folder_id/watermark': {
      $get:
        | {
            input: { param: { folder_id: string } }
            output: Watermark
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { folder_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { folder_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { folder_id: string } } & {
              json: { watermark: { imprint: 'default' } }
            }
            output: Watermark
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { folder_id: string } } & {
              json: { watermark: { imprint: 'default' } }
            }
            output: Watermark
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { folder_id: string } } & {
              json: { watermark: { imprint: 'default' } }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | { input: { param: { folder_id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { folder_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { folder_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/folder_locks': {
      $get:
        | {
            input: { query: { folder_id: string } }
            output: FolderLocks
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { folder_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { folder_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { folder_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 405
          }
        | {
            input: { query: { folder_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              json: {
                locked_operations?: { move: boolean; delete: boolean }
                folder: { type: string; id: string }
              }
            }
            output: FolderLock
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                locked_operations?: { move: boolean; delete: boolean }
                folder: { type: string; id: string }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                locked_operations?: { move: boolean; delete: boolean }
                folder: { type: string; id: string }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              json: {
                locked_operations?: { move: boolean; delete: boolean }
                folder: { type: string; id: string }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/folder_locks/:folder_lock_id': {
      $delete:
        | {
            input: { param: { folder_lock_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { folder_lock_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { folder_lock_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { folder_lock_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/metadata_templates': {
      $get:
        | {
            input: { query: { metadata_instance_id: string; marker?: string; limit?: unknown } }
            output: MetadataTemplates
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { metadata_instance_id: string; marker?: string; limit?: unknown } }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { metadata_instance_id: string; marker?: string; limit?: unknown } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema': {
      $get:
        | { input: {}; output: ClassificationTemplate; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ClientError; outputFormat: 'json'; status: 400 }
        | { input: {}; output: ClientError; outputFormat: 'json'; status: 404 }
        | { input: {}; output: ClientError; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema#add': {
      $put:
        | {
            input: {
              json: {
                op: 'addEnumOption'
                fieldKey: 'Box__Security__Classification__Key'
                data: {
                  key: string
                  staticConfig?: {
                    classification?: { classificationDefinition?: string; colorID?: bigint }
                  }
                }
              }[]
            }
            output: ClassificationTemplate
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                op: 'addEnumOption'
                fieldKey: 'Box__Security__Classification__Key'
                data: {
                  key: string
                  staticConfig?: {
                    classification?: { classificationDefinition?: string; colorID?: bigint }
                  }
                }
              }[]
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                op: 'addEnumOption'
                fieldKey: 'Box__Security__Classification__Key'
                data: {
                  key: string
                  staticConfig?: {
                    classification?: { classificationDefinition?: string; colorID?: bigint }
                  }
                }
              }[]
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              json: {
                op: 'addEnumOption'
                fieldKey: 'Box__Security__Classification__Key'
                data: {
                  key: string
                  staticConfig?: {
                    classification?: { classificationDefinition?: string; colorID?: bigint }
                  }
                }
              }[]
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema#update': {
      $put:
        | {
            input: {
              json: {
                op: 'editEnumOption'
                fieldKey: 'Box__Security__Classification__Key'
                enumOptionKey: string
                data: {
                  key: string
                  staticConfig?: {
                    classification?: { classificationDefinition?: string; colorID?: bigint }
                  }
                }
              }[]
            }
            output: ClassificationTemplate
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                op: 'editEnumOption'
                fieldKey: 'Box__Security__Classification__Key'
                enumOptionKey: string
                data: {
                  key: string
                  staticConfig?: {
                    classification?: { classificationDefinition?: string; colorID?: bigint }
                  }
                }
              }[]
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                op: 'editEnumOption'
                fieldKey: 'Box__Security__Classification__Key'
                enumOptionKey: string
                data: {
                  key: string
                  staticConfig?: {
                    classification?: { classificationDefinition?: string; colorID?: bigint }
                  }
                }
              }[]
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              json: {
                op: 'editEnumOption'
                fieldKey: 'Box__Security__Classification__Key'
                enumOptionKey: string
                data: {
                  key: string
                  staticConfig?: {
                    classification?: { classificationDefinition?: string; colorID?: bigint }
                  }
                }
              }[]
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/metadata_templates/:scope/:template_key/schema': {
      $get:
        | {
            input: { param: { scope: 'global' | 'enterprise'; template_key: string } }
            output: MetadataTemplate
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { scope: 'global' | 'enterprise'; template_key: string } }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { scope: 'global' | 'enterprise'; template_key: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { scope: 'global' | 'enterprise'; template_key: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { scope: 'global' | 'enterprise'; template_key: string } } & {
              json: {
                op:
                  | 'editTemplate'
                  | 'addField'
                  | 'reorderFields'
                  | 'addEnumOption'
                  | 'reorderEnumOptions'
                  | 'reorderMultiSelectOptions'
                  | 'addMultiSelectOption'
                  | 'editField'
                  | 'removeField'
                  | 'editEnumOption'
                  | 'removeEnumOption'
                  | 'editMultiSelectOption'
                  | 'removeMultiSelectOption'
                data?: { [key: string]: any }
                fieldKey?: string
                fieldKeys?: string[]
                enumOptionKey?: string
                enumOptionKeys?: string[]
                multiSelectOptionKey?: string
                multiSelectOptionKeys?: string[]
              }[]
            }
            output: MetadataTemplate
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { scope: 'global' | 'enterprise'; template_key: string } } & {
              json: {
                op:
                  | 'editTemplate'
                  | 'addField'
                  | 'reorderFields'
                  | 'addEnumOption'
                  | 'reorderEnumOptions'
                  | 'reorderMultiSelectOptions'
                  | 'addMultiSelectOption'
                  | 'editField'
                  | 'removeField'
                  | 'editEnumOption'
                  | 'removeEnumOption'
                  | 'editMultiSelectOption'
                  | 'removeMultiSelectOption'
                data?: { [key: string]: any }
                fieldKey?: string
                fieldKeys?: string[]
                enumOptionKey?: string
                enumOptionKeys?: string[]
                multiSelectOptionKey?: string
                multiSelectOptionKeys?: string[]
              }[]
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { scope: 'global' | 'enterprise'; template_key: string } } & {
              json: {
                op:
                  | 'editTemplate'
                  | 'addField'
                  | 'reorderFields'
                  | 'addEnumOption'
                  | 'reorderEnumOptions'
                  | 'reorderMultiSelectOptions'
                  | 'addMultiSelectOption'
                  | 'editField'
                  | 'removeField'
                  | 'editEnumOption'
                  | 'removeEnumOption'
                  | 'editMultiSelectOption'
                  | 'removeMultiSelectOption'
                data?: { [key: string]: any }
                fieldKey?: string
                fieldKeys?: string[]
                enumOptionKey?: string
                enumOptionKeys?: string[]
                multiSelectOptionKey?: string
                multiSelectOptionKeys?: string[]
              }[]
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { scope: 'global' | 'enterprise'; template_key: string } } & {
              json: {
                op:
                  | 'editTemplate'
                  | 'addField'
                  | 'reorderFields'
                  | 'addEnumOption'
                  | 'reorderEnumOptions'
                  | 'reorderMultiSelectOptions'
                  | 'addMultiSelectOption'
                  | 'editField'
                  | 'removeField'
                  | 'editEnumOption'
                  | 'removeEnumOption'
                  | 'editMultiSelectOption'
                  | 'removeMultiSelectOption'
                data?: { [key: string]: any }
                fieldKey?: string
                fieldKeys?: string[]
                enumOptionKey?: string
                enumOptionKeys?: string[]
                multiSelectOptionKey?: string
                multiSelectOptionKeys?: string[]
              }[]
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { scope: 'global' | 'enterprise'; template_key: string } } & {
              json: {
                op:
                  | 'editTemplate'
                  | 'addField'
                  | 'reorderFields'
                  | 'addEnumOption'
                  | 'reorderEnumOptions'
                  | 'reorderMultiSelectOptions'
                  | 'addMultiSelectOption'
                  | 'editField'
                  | 'removeField'
                  | 'editEnumOption'
                  | 'removeEnumOption'
                  | 'editMultiSelectOption'
                  | 'removeMultiSelectOption'
                data?: { [key: string]: any }
                fieldKey?: string
                fieldKeys?: string[]
                enumOptionKey?: string
                enumOptionKeys?: string[]
                multiSelectOptionKey?: string
                multiSelectOptionKeys?: string[]
              }[]
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { scope: 'global' | 'enterprise'; template_key: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { scope: 'global' | 'enterprise'; template_key: string } }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { scope: 'global' | 'enterprise'; template_key: string } }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { scope: 'global' | 'enterprise'; template_key: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/metadata_templates/:template_id': {
      $get:
        | {
            input: { param: { template_id: string } }
            output: MetadataTemplate
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { template_id: string } }
            output: MetadataTemplate
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { template_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/metadata_templates/global': {
      $get:
        | {
            input: { query: { marker?: string; limit?: unknown } }
            output: MetadataTemplates
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { marker?: string; limit?: unknown } }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { marker?: string; limit?: unknown } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/metadata_templates/enterprise': {
      $get:
        | {
            input: { query: { marker?: string; limit?: unknown } }
            output: MetadataTemplates
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { marker?: string; limit?: unknown } }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { marker?: string; limit?: unknown } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/metadata_templates/schema': {
      $post:
        | {
            input: {
              json: {
                scope: string
                templateKey?: string
                displayName: string
                hidden?: boolean
                fields?: {
                  type: 'string' | 'float' | 'date' | 'enum' | 'multiSelect' | 'taxonomy'
                  key: string
                  displayName: string
                  description?: string
                  hidden?: boolean
                  options?: { key: string }[]
                  taxonomyKey?: string
                  taxonomyId?: string
                  namespace?: string
                  optionsRules?: { multiSelect?: boolean; selectableLevels?: number[] }
                }[]
                copyInstanceOnItemCopy?: boolean
              }
            }
            output: MetadataTemplate
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                scope: string
                templateKey?: string
                displayName: string
                hidden?: boolean
                fields?: {
                  type: 'string' | 'float' | 'date' | 'enum' | 'multiSelect' | 'taxonomy'
                  key: string
                  displayName: string
                  description?: string
                  hidden?: boolean
                  options?: { key: string }[]
                  taxonomyKey?: string
                  taxonomyId?: string
                  namespace?: string
                  optionsRules?: { multiSelect?: boolean; selectableLevels?: number[] }
                }[]
                copyInstanceOnItemCopy?: boolean
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                scope: string
                templateKey?: string
                displayName: string
                hidden?: boolean
                fields?: {
                  type: 'string' | 'float' | 'date' | 'enum' | 'multiSelect' | 'taxonomy'
                  key: string
                  displayName: string
                  description?: string
                  hidden?: boolean
                  options?: { key: string }[]
                  taxonomyKey?: string
                  taxonomyId?: string
                  namespace?: string
                  optionsRules?: { multiSelect?: boolean; selectableLevels?: number[] }
                }[]
                copyInstanceOnItemCopy?: boolean
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              json: {
                scope: string
                templateKey?: string
                displayName: string
                hidden?: boolean
                fields?: {
                  type: 'string' | 'float' | 'date' | 'enum' | 'multiSelect' | 'taxonomy'
                  key: string
                  displayName: string
                  description?: string
                  hidden?: boolean
                  options?: { key: string }[]
                  taxonomyKey?: string
                  taxonomyId?: string
                  namespace?: string
                  optionsRules?: { multiSelect?: boolean; selectableLevels?: number[] }
                }[]
                copyInstanceOnItemCopy?: boolean
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/metadata_templates/schema#classifications': {
      $post:
        | {
            input: {
              json: {
                scope: 'enterprise'
                templateKey: 'securityClassification-6VMVochwUWo'
                displayName: 'Classification'
                hidden?: boolean
                copyInstanceOnItemCopy?: boolean
                fields: {
                  type: 'enum'
                  key: 'Box__Security__Classification__Key'
                  displayName: 'Classification'
                  hidden?: boolean
                  options: {
                    key: string
                    staticConfig?: {
                      classification?: { classificationDefinition?: string; colorID?: bigint }
                    }
                  }[]
                }[]
              }
            }
            output: ClassificationTemplate
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                scope: 'enterprise'
                templateKey: 'securityClassification-6VMVochwUWo'
                displayName: 'Classification'
                hidden?: boolean
                copyInstanceOnItemCopy?: boolean
                fields: {
                  type: 'enum'
                  key: 'Box__Security__Classification__Key'
                  displayName: 'Classification'
                  hidden?: boolean
                  options: {
                    key: string
                    staticConfig?: {
                      classification?: { classificationDefinition?: string; colorID?: bigint }
                    }
                  }[]
                }[]
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                scope: 'enterprise'
                templateKey: 'securityClassification-6VMVochwUWo'
                displayName: 'Classification'
                hidden?: boolean
                copyInstanceOnItemCopy?: boolean
                fields: {
                  type: 'enum'
                  key: 'Box__Security__Classification__Key'
                  displayName: 'Classification'
                  hidden?: boolean
                  options: {
                    key: string
                    staticConfig?: {
                      classification?: { classificationDefinition?: string; colorID?: bigint }
                    }
                  }[]
                }[]
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              json: {
                scope: 'enterprise'
                templateKey: 'securityClassification-6VMVochwUWo'
                displayName: 'Classification'
                hidden?: boolean
                copyInstanceOnItemCopy?: boolean
                fields: {
                  type: 'enum'
                  key: 'Box__Security__Classification__Key'
                  displayName: 'Classification'
                  hidden?: boolean
                  options: {
                    key: string
                    staticConfig?: {
                      classification?: { classificationDefinition?: string; colorID?: bigint }
                    }
                  }[]
                }[]
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/metadata_cascade_policies': {
      $get:
        | {
            input: {
              query: {
                folder_id: string
                owner_enterprise_id?: string
                marker?: string
                offset?: unknown
              }
            }
            output: MetadataCascadePolicies
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                folder_id: string
                owner_enterprise_id?: string
                marker?: string
                offset?: unknown
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                folder_id: string
                owner_enterprise_id?: string
                marker?: string
                offset?: unknown
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                folder_id: string
                owner_enterprise_id?: string
                marker?: string
                offset?: unknown
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                folder_id: string
                owner_enterprise_id?: string
                marker?: string
                offset?: unknown
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              json: { folder_id: string; scope: 'global' | 'enterprise'; templateKey: string }
            }
            output: MetadataCascadePolicy
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: { folder_id: string; scope: 'global' | 'enterprise'; templateKey: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: { folder_id: string; scope: 'global' | 'enterprise'; templateKey: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              json: { folder_id: string; scope: 'global' | 'enterprise'; templateKey: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              json: { folder_id: string; scope: 'global' | 'enterprise'; templateKey: string }
            }
            output: ConflictError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              json: { folder_id: string; scope: 'global' | 'enterprise'; templateKey: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/metadata_cascade_policies/:metadata_cascade_policy_id': {
      $get:
        | {
            input: { param: { metadata_cascade_policy_id: string } }
            output: MetadataCascadePolicy
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { metadata_cascade_policy_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { metadata_cascade_policy_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { metadata_cascade_policy_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { metadata_cascade_policy_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { metadata_cascade_policy_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/metadata_cascade_policies/:metadata_cascade_policy_id/apply': {
      $post:
        | {
            input: { param: { metadata_cascade_policy_id: string } } & {
              json: { conflict_resolution: 'none' | 'overwrite' }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { metadata_cascade_policy_id: string } } & {
              json: { conflict_resolution: 'none' | 'overwrite' }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { metadata_cascade_policy_id: string } } & {
              json: { conflict_resolution: 'none' | 'overwrite' }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/metadata_queries/execute_read': {
      $post:
        | {
            input: { json: MetadataQuery }
            output: MetadataQueryResults
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: MetadataQuery }; output: ClientError; outputFormat: 'json'; status: 400 }
        | { input: { json: MetadataQuery }; output: ClientError; outputFormat: 'json'; status: 404 }
        | { input: { json: MetadataQuery }; output: ClientError; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/comments/:comment_id': {
      $get:
        | {
            input: { param: { comment_id: string } } & { query: { fields?: unknown } }
            output: CommentFull
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { comment_id: string } } & { query: { fields?: unknown } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { comment_id: string } } & { query: { fields?: unknown } } & {
              json: { message?: string }
            }
            output: CommentFull
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { comment_id: string } } & { query: { fields?: unknown } } & {
              json: { message?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { comment_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { comment_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/comments': {
      $post:
        | {
            input: { query: { fields?: unknown } } & {
              json: {
                message: string
                tagged_message?: string
                item: { id: string; type: 'file' | 'comment' }
              }
            }
            output: CommentFull
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { fields?: unknown } } & {
              json: {
                message: string
                tagged_message?: string
                item: { id: string; type: 'file' | 'comment' }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/collaborations/:collaboration_id': {
      $get:
        | {
            input: { param: { collaboration_id: string } } & { query: { fields?: unknown } }
            output: Collaboration
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { collaboration_id: string } } & { query: { fields?: unknown } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { collaboration_id: string } } & {
              json: {
                role?:
                  | 'editor'
                  | 'viewer'
                  | 'previewer'
                  | 'uploader'
                  | 'previewer uploader'
                  | 'viewer uploader'
                  | 'co-owner'
                  | 'owner'
                status?: 'pending' | 'accepted' | 'rejected'
                expires_at?: string
                can_view_path?: boolean
              }
            }
            output: Collaboration
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { collaboration_id: string } } & {
              json: {
                role?:
                  | 'editor'
                  | 'viewer'
                  | 'previewer'
                  | 'uploader'
                  | 'previewer uploader'
                  | 'viewer uploader'
                  | 'co-owner'
                  | 'owner'
                status?: 'pending' | 'accepted' | 'rejected'
                expires_at?: string
                can_view_path?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { collaboration_id: string } } & {
              json: {
                role?:
                  | 'editor'
                  | 'viewer'
                  | 'previewer'
                  | 'uploader'
                  | 'previewer uploader'
                  | 'viewer uploader'
                  | 'co-owner'
                  | 'owner'
                status?: 'pending' | 'accepted' | 'rejected'
                expires_at?: string
                can_view_path?: boolean
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { collaboration_id: string } } & {
              json: {
                role?:
                  | 'editor'
                  | 'viewer'
                  | 'previewer'
                  | 'uploader'
                  | 'previewer uploader'
                  | 'viewer uploader'
                  | 'co-owner'
                  | 'owner'
                status?: 'pending' | 'accepted' | 'rejected'
                expires_at?: string
                can_view_path?: boolean
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { collaboration_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { collaboration_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/collaborations': {
      $get:
        | {
            input: {
              query: { status: 'pending'; fields?: unknown; offset?: unknown; limit?: unknown }
            }
            output: CollaborationsOffsetPaginated
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { status: 'pending'; fields?: unknown; offset?: unknown; limit?: unknown }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { query: { fields?: unknown; notify?: string } } & {
              json: {
                item: { type?: 'file' | 'folder'; id?: string }
                accessible_by: { type: 'user' | 'group'; id?: string; login?: string }
                role:
                  | 'editor'
                  | 'viewer'
                  | 'previewer'
                  | 'uploader'
                  | 'previewer uploader'
                  | 'viewer uploader'
                  | 'co-owner'
                is_access_only?: boolean
                can_view_path?: boolean
                expires_at?: string
              }
            }
            output: Collaboration
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { fields?: unknown; notify?: string } } & {
              json: {
                item: { type?: 'file' | 'folder'; id?: string }
                accessible_by: { type: 'user' | 'group'; id?: string; login?: string }
                role:
                  | 'editor'
                  | 'viewer'
                  | 'previewer'
                  | 'uploader'
                  | 'previewer uploader'
                  | 'viewer uploader'
                  | 'co-owner'
                is_access_only?: boolean
                can_view_path?: boolean
                expires_at?: string
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { fields?: unknown; notify?: string } } & {
              json: {
                item: { type?: 'file' | 'folder'; id?: string }
                accessible_by: { type: 'user' | 'group'; id?: string; login?: string }
                role:
                  | 'editor'
                  | 'viewer'
                  | 'previewer'
                  | 'uploader'
                  | 'previewer uploader'
                  | 'viewer uploader'
                  | 'co-owner'
                is_access_only?: boolean
                can_view_path?: boolean
                expires_at?: string
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/search': {
      $get:
        | {
            input: {
              query: {
                query?: string
                scope?: 'user_content' | 'enterprise_content'
                file_extensions?: unknown
                created_at_range?: unknown
                updated_at_range?: unknown
                size_range?: unknown
                owner_user_ids?: unknown
                recent_updater_user_ids?: unknown
                ancestor_folder_ids?: unknown
                content_types?: unknown
                type?: 'file' | 'folder' | 'web_link'
                trash_content?: 'non_trashed_only' | 'trashed_only' | 'all_items'
                mdfilters?: unknown
                sort?: 'modified_at' | 'relevance'
                direction?: 'DESC' | 'ASC'
                limit?: unknown
                include_recent_shared_links?: string
                fields?: unknown
                offset?: unknown
                deleter_user_ids?: unknown
                deleted_at_range?: unknown
              }
            }
            output: SearchResultsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                query?: string
                scope?: 'user_content' | 'enterprise_content'
                file_extensions?: unknown
                created_at_range?: unknown
                updated_at_range?: unknown
                size_range?: unknown
                owner_user_ids?: unknown
                recent_updater_user_ids?: unknown
                ancestor_folder_ids?: unknown
                content_types?: unknown
                type?: 'file' | 'folder' | 'web_link'
                trash_content?: 'non_trashed_only' | 'trashed_only' | 'all_items'
                mdfilters?: unknown
                sort?: 'modified_at' | 'relevance'
                direction?: 'DESC' | 'ASC'
                limit?: unknown
                include_recent_shared_links?: string
                fields?: unknown
                offset?: unknown
                deleter_user_ids?: unknown
                deleted_at_range?: unknown
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                query?: string
                scope?: 'user_content' | 'enterprise_content'
                file_extensions?: unknown
                created_at_range?: unknown
                updated_at_range?: unknown
                size_range?: unknown
                owner_user_ids?: unknown
                recent_updater_user_ids?: unknown
                ancestor_folder_ids?: unknown
                content_types?: unknown
                type?: 'file' | 'folder' | 'web_link'
                trash_content?: 'non_trashed_only' | 'trashed_only' | 'all_items'
                mdfilters?: unknown
                sort?: 'modified_at' | 'relevance'
                direction?: 'DESC' | 'ASC'
                limit?: unknown
                include_recent_shared_links?: string
                fields?: unknown
                offset?: unknown
                deleter_user_ids?: unknown
                deleted_at_range?: unknown
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                query?: string
                scope?: 'user_content' | 'enterprise_content'
                file_extensions?: unknown
                created_at_range?: unknown
                updated_at_range?: unknown
                size_range?: unknown
                owner_user_ids?: unknown
                recent_updater_user_ids?: unknown
                ancestor_folder_ids?: unknown
                content_types?: unknown
                type?: 'file' | 'folder' | 'web_link'
                trash_content?: 'non_trashed_only' | 'trashed_only' | 'all_items'
                mdfilters?: unknown
                sort?: 'modified_at' | 'relevance'
                direction?: 'DESC' | 'ASC'
                limit?: unknown
                include_recent_shared_links?: string
                fields?: unknown
                offset?: unknown
                deleter_user_ids?: unknown
                deleted_at_range?: unknown
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                query?: string
                scope?: 'user_content' | 'enterprise_content'
                file_extensions?: unknown
                created_at_range?: unknown
                updated_at_range?: unknown
                size_range?: unknown
                owner_user_ids?: unknown
                recent_updater_user_ids?: unknown
                ancestor_folder_ids?: unknown
                content_types?: unknown
                type?: 'file' | 'folder' | 'web_link'
                trash_content?: 'non_trashed_only' | 'trashed_only' | 'all_items'
                mdfilters?: unknown
                sort?: 'modified_at' | 'relevance'
                direction?: 'DESC' | 'ASC'
                limit?: unknown
                include_recent_shared_links?: string
                fields?: unknown
                offset?: unknown
                deleter_user_ids?: unknown
                deleted_at_range?: unknown
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/tasks': {
      $post:
        | {
            input: {
              json: {
                item: { id?: string; type?: 'file' }
                action?: 'review' | 'complete'
                message?: string
                due_at?: string
                completion_rule?: 'all_assignees' | 'any_assignee'
              }
            }
            output: Task
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                item: { id?: string; type?: 'file' }
                action?: 'review' | 'complete'
                message?: string
                due_at?: string
                completion_rule?: 'all_assignees' | 'any_assignee'
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                item: { id?: string; type?: 'file' }
                action?: 'review' | 'complete'
                message?: string
                due_at?: string
                completion_rule?: 'all_assignees' | 'any_assignee'
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              json: {
                item: { id?: string; type?: 'file' }
                action?: 'review' | 'complete'
                message?: string
                due_at?: string
                completion_rule?: 'all_assignees' | 'any_assignee'
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              json: {
                item: { id?: string; type?: 'file' }
                action?: 'review' | 'complete'
                message?: string
                due_at?: string
                completion_rule?: 'all_assignees' | 'any_assignee'
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/tasks/:task_id': {
      $get:
        | { input: { param: { task_id: string } }; output: Task; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { task_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { task_id: string } } & {
              json: {
                action?: 'review' | 'complete'
                message?: string
                due_at?: string
                completion_rule?: 'all_assignees' | 'any_assignee'
              }
            }
            output: Task
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { task_id: string } } & {
              json: {
                action?: 'review' | 'complete'
                message?: string
                due_at?: string
                completion_rule?: 'all_assignees' | 'any_assignee'
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { task_id: string } } & {
              json: {
                action?: 'review' | 'complete'
                message?: string
                due_at?: string
                completion_rule?: 'all_assignees' | 'any_assignee'
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { task_id: string } } & {
              json: {
                action?: 'review' | 'complete'
                message?: string
                due_at?: string
                completion_rule?: 'all_assignees' | 'any_assignee'
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_id: string } } & {
              json: {
                action?: 'review' | 'complete'
                message?: string
                due_at?: string
                completion_rule?: 'all_assignees' | 'any_assignee'
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | { input: { param: { task_id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { task_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/tasks/:task_id/assignments': {
      $get:
        | {
            input: { param: { task_id: string } }
            output: TaskAssignments
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { task_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { task_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/task_assignments': {
      $post:
        | {
            input: {
              json: {
                task: { id: string; type: 'task' }
                assign_to: { id?: string; login?: string }
              }
            }
            output: TaskAssignment
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                task: { id: string; type: 'task' }
                assign_to: { id?: string; login?: string }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              json: {
                task: { id: string; type: 'task' }
                assign_to: { id?: string; login?: string }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              json: {
                task: { id: string; type: 'task' }
                assign_to: { id?: string; login?: string }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 500
          }
        | {
            input: {
              json: {
                task: { id: string; type: 'task' }
                assign_to: { id?: string; login?: string }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/task_assignments/:task_assignment_id': {
      $get:
        | {
            input: { param: { task_assignment_id: string } }
            output: TaskAssignment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { task_assignment_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_assignment_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { task_assignment_id: string } } & {
              json: {
                message?: string
                resolution_state?: 'completed' | 'incomplete' | 'approved' | 'rejected'
              }
            }
            output: TaskAssignment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { task_assignment_id: string } } & {
              json: {
                message?: string
                resolution_state?: 'completed' | 'incomplete' | 'approved' | 'rejected'
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { task_assignment_id: string } } & {
              json: {
                message?: string
                resolution_state?: 'completed' | 'incomplete' | 'approved' | 'rejected'
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_assignment_id: string } } & {
              json: {
                message?: string
                resolution_state?: 'completed' | 'incomplete' | 'approved' | 'rejected'
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { task_assignment_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { task_assignment_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_assignment_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/shared_items': {
      $get:
        | {
            input: { query: { fields?: unknown } } & {
              header: { 'if-none-match'?: string; boxapi: string }
            }
            output: FileFull
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { fields?: unknown } } & {
              header: { 'if-none-match'?: string; boxapi: string }
            }
            output: {}
            outputFormat: string
            status: 304
          }
        | {
            input: { query: { fields?: unknown } } & {
              header: { 'if-none-match'?: string; boxapi: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/files/:file_id#get_shared_link': {
      $get:
        | {
            input: { param: { file_id: string } } & { query: { fields: string } }
            output: FileFull
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { file_id: string } } & { query: { fields: string } }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { file_id: string } } & { query: { fields: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { file_id: string } } & { query: { fields: string } }
            output: ClientError
            outputFormat: 'json'
            status: 405
          }
        | {
            input: { param: { file_id: string } } & { query: { fields: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/files/:file_id#add_shared_link': {
      $put:
        | {
            input: { param: { file_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: FileFull
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { file_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { file_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { file_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { file_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { file_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 405
          }
        | {
            input: { param: { file_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 412
          }
        | {
            input: { param: { file_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/files/:file_id#update_shared_link': {
      $put:
        | {
            input: { param: { file_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: FileFull
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { file_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { file_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { file_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { file_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { file_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 405
          }
        | {
            input: { param: { file_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 412
          }
        | {
            input: { param: { file_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/files/:file_id#remove_shared_link': {
      $put:
        | {
            input: { param: { file_id: string } } & { query: { fields: string } } & {
              json: { shared_link?: { [key: string]: unknown } | null }
            }
            output: FileFull
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { file_id: string } } & { query: { fields: string } } & {
              json: { shared_link?: { [key: string]: unknown } | null }
            }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { file_id: string } } & { query: { fields: string } } & {
              json: { shared_link?: { [key: string]: unknown } | null }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { file_id: string } } & { query: { fields: string } } & {
              json: { shared_link?: { [key: string]: unknown } | null }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { file_id: string } } & { query: { fields: string } } & {
              json: { shared_link?: { [key: string]: unknown } | null }
            }
            output: ClientError
            outputFormat: 'json'
            status: 405
          }
        | {
            input: { param: { file_id: string } } & { query: { fields: string } } & {
              json: { shared_link?: { [key: string]: unknown } | null }
            }
            output: ClientError
            outputFormat: 'json'
            status: 412
          }
        | {
            input: { param: { file_id: string } } & { query: { fields: string } } & {
              json: { shared_link?: { [key: string]: unknown } | null }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/shared_items#folders': {
      $get:
        | {
            input: { query: { fields?: unknown } } & {
              header: { 'if-none-match'?: string; boxapi: string }
            }
            output: FolderFull
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { fields?: unknown } } & {
              header: { 'if-none-match'?: string; boxapi: string }
            }
            output: {}
            outputFormat: string
            status: 304
          }
        | {
            input: { query: { fields?: unknown } } & {
              header: { 'if-none-match'?: string; boxapi: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/folders/:folder_id#get_shared_link': {
      $get:
        | {
            input: { param: { folder_id: string } } & { query: { fields: string } }
            output: FolderFull
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields: string } }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields: string } }
            output: ClientError
            outputFormat: 'json'
            status: 405
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/folders/:folder_id#add_shared_link': {
      $put:
        | {
            input: { param: { folder_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: FolderFull
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 405
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 412
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/folders/:folder_id#update_shared_link': {
      $put:
        | {
            input: { param: { folder_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: FolderFull
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 405
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 412
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/folders/:folder_id#remove_shared_link': {
      $put:
        | {
            input: { param: { folder_id: string } } & { query: { fields: string } } & {
              json: { shared_link?: { [key: string]: unknown } | null }
            }
            output: FolderFull
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields: string } } & {
              json: { shared_link?: { [key: string]: unknown } | null }
            }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields: string } } & {
              json: { shared_link?: { [key: string]: unknown } | null }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields: string } } & {
              json: { shared_link?: { [key: string]: unknown } | null }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields: string } } & {
              json: { shared_link?: { [key: string]: unknown } | null }
            }
            output: ClientError
            outputFormat: 'json'
            status: 405
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields: string } } & {
              json: { shared_link?: { [key: string]: unknown } | null }
            }
            output: ClientError
            outputFormat: 'json'
            status: 412
          }
        | {
            input: { param: { folder_id: string } } & { query: { fields: string } } & {
              json: { shared_link?: { [key: string]: unknown } | null }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/web_links': {
      $post:
        | {
            input: {
              json: { url: string; parent: { id: string }; name?: string; description?: string }
            }
            output: WebLink
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: { url: string; parent: { id: string }; name?: string; description?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/web_links/:web_link_id': {
      $get:
        | {
            input: { param: { web_link_id: string } } & { header: { boxapi?: string } }
            output: WebLink
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { web_link_id: string } } & { header: { boxapi?: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { web_link_id: string } } & { query: { fields?: unknown } } & {
              json: { name?: string; parent?: { id?: string } }
            }
            output: TrashWebLinkRestored
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { web_link_id: string } } & { query: { fields?: unknown } } & {
              json: { name?: string; parent?: { id?: string } }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { web_link_id: string } } & { query: { fields?: unknown } } & {
              json: { name?: string; parent?: { id?: string } }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { web_link_id: string } } & { query: { fields?: unknown } } & {
              json: { name?: string; parent?: { id?: string } }
            }
            output: ClientError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { web_link_id: string } } & { query: { fields?: unknown } } & {
              json: { name?: string; parent?: { id?: string } }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { web_link_id: string } } & {
              json: {
                url?: string
                parent?: { id?: string; user_id?: string }
                name?: string
                description?: string
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: WebLink
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { web_link_id: string } } & {
              json: {
                url?: string
                parent?: { id?: string; user_id?: string }
                name?: string
                description?: string
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { web_link_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { web_link_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/web_links/:web_link_id/trash': {
      $get:
        | {
            input: { param: { web_link_id: string } } & { query: { fields?: unknown } }
            output: TrashWebLink
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { web_link_id: string } } & { query: { fields?: unknown } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { web_link_id: string } } & { query: { fields?: unknown } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { web_link_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { web_link_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { web_link_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/shared_items#web_links': {
      $get:
        | {
            input: { query: { fields?: unknown } } & {
              header: { 'if-none-match'?: string; boxapi: string }
            }
            output: WebLink
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { fields?: unknown } } & {
              header: { 'if-none-match'?: string; boxapi: string }
            }
            output: {}
            outputFormat: string
            status: 304
          }
        | {
            input: { query: { fields?: unknown } } & {
              header: { 'if-none-match'?: string; boxapi: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/web_links/:web_link_id#get_shared_link': {
      $get:
        | {
            input: { param: { web_link_id: string } } & { query: { fields: string } }
            output: WebLink
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { web_link_id: string } } & { query: { fields: string } }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { web_link_id: string } } & { query: { fields: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { web_link_id: string } } & { query: { fields: string } }
            output: ClientError
            outputFormat: 'json'
            status: 405
          }
        | {
            input: { param: { web_link_id: string } } & { query: { fields: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/web_links/:web_link_id#add_shared_link': {
      $put:
        | {
            input: { param: { web_link_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: WebLink
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { web_link_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { web_link_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { web_link_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { web_link_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { web_link_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 405
          }
        | {
            input: { param: { web_link_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 412
          }
        | {
            input: { param: { web_link_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/web_links/:web_link_id#update_shared_link': {
      $put:
        | {
            input: { param: { web_link_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: WebLink
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { web_link_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { web_link_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { web_link_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { web_link_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { web_link_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 405
          }
        | {
            input: { param: { web_link_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 412
          }
        | {
            input: { param: { web_link_id: string } } & { query: { fields: string } } & {
              json: {
                shared_link?: {
                  access?: 'open' | 'company' | 'collaborators'
                  password?: string | null
                  vanity_name?: string
                  unshared_at?: string
                  permissions?: {
                    can_download?: boolean
                    can_preview?: boolean
                    can_edit?: boolean
                  }
                  one_time_passcode?: SharedLinkOtpWritable
                }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/web_links/:web_link_id#remove_shared_link': {
      $put:
        | {
            input: { param: { web_link_id: string } } & { query: { fields: string } } & {
              json: { shared_link?: { [key: string]: unknown } | null }
            }
            output: WebLink
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { web_link_id: string } } & { query: { fields: string } } & {
              json: { shared_link?: { [key: string]: unknown } | null }
            }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { web_link_id: string } } & { query: { fields: string } } & {
              json: { shared_link?: { [key: string]: unknown } | null }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { web_link_id: string } } & { query: { fields: string } } & {
              json: { shared_link?: { [key: string]: unknown } | null }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { web_link_id: string } } & { query: { fields: string } } & {
              json: { shared_link?: { [key: string]: unknown } | null }
            }
            output: ClientError
            outputFormat: 'json'
            status: 405
          }
        | {
            input: { param: { web_link_id: string } } & { query: { fields: string } } & {
              json: { shared_link?: { [key: string]: unknown } | null }
            }
            output: ClientError
            outputFormat: 'json'
            status: 412
          }
        | {
            input: { param: { web_link_id: string } } & { query: { fields: string } } & {
              json: { shared_link?: { [key: string]: unknown } | null }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/shared_items#app_items': {
      $get:
        | {
            input: { header: { boxapi: string } }
            output: AppItem
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { boxapi: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/users': {
      $get:
        | {
            input: {
              query: {
                filter_term?: string
                user_type?: 'all' | 'managed' | 'external'
                external_app_user_id?: string
                fields?: unknown
                offset?: unknown
                limit?: unknown
                usemarker?: string
                marker?: string
              }
            }
            output: Users
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                filter_term?: string
                user_type?: 'all' | 'managed' | 'external'
                external_app_user_id?: string
                fields?: unknown
                offset?: unknown
                limit?: unknown
                usemarker?: string
                marker?: string
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { query: { fields?: unknown } } & {
              json: {
                name: string
                login?: string
                is_platform_access_only?: boolean
                role?: 'coadmin' | 'user'
                language?: string
                is_sync_enabled?: boolean
                job_title?: string
                phone?: string
                address?: string
                space_amount?: bigint
                tracking_codes?: TrackingCode[]
                can_see_managed_users?: boolean
                timezone?: string
                is_external_collab_restricted?: boolean
                is_exempt_from_device_limits?: boolean
                is_exempt_from_login_verification?: boolean
                status?: 'active' | 'inactive' | 'cannot_delete_edit' | 'cannot_delete_edit_upload'
                external_app_user_id?: string
              }
            }
            output: UserFull
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { fields?: unknown } } & {
              json: {
                name: string
                login?: string
                is_platform_access_only?: boolean
                role?: 'coadmin' | 'user'
                language?: string
                is_sync_enabled?: boolean
                job_title?: string
                phone?: string
                address?: string
                space_amount?: bigint
                tracking_codes?: TrackingCode[]
                can_see_managed_users?: boolean
                timezone?: string
                is_external_collab_restricted?: boolean
                is_exempt_from_device_limits?: boolean
                is_exempt_from_login_verification?: boolean
                status?: 'active' | 'inactive' | 'cannot_delete_edit' | 'cannot_delete_edit_upload'
                external_app_user_id?: string
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/users/me': {
      $get:
        | {
            input: { query: { fields?: unknown } }
            output: UserFull
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { fields?: unknown } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/users/terminate_sessions': {
      $post:
        | {
            input: { json: { user_ids: string[]; user_logins: string[] } }
            output: SessionTerminationMessage
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: { user_ids: string[]; user_logins: string[] } }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { user_ids: string[]; user_logins: string[] } }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: { user_ids: string[]; user_logins: string[] } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: { user_ids: string[]; user_logins: string[] } }
            output: ClientError
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { json: { user_ids: string[]; user_logins: string[] } }
            output: ClientError
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { json: { user_ids: string[]; user_logins: string[] } }
            output: ClientError
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { json: { user_ids: string[]; user_logins: string[] } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/users/:user_id': {
      $get:
        | {
            input: { param: { user_id: string } } & { query: { fields?: unknown } }
            output: UserFull
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_id: string } } & { query: { fields?: unknown } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { user_id: string } } & { query: { fields?: unknown } } & {
              json: {
                enterprise?: string | null
                notify?: boolean
                name?: string
                login?: string
                role?: 'coadmin' | 'user'
                language?: string
                is_sync_enabled?: boolean
                job_title?: string
                phone?: string
                address?: string
                tracking_codes?: TrackingCode[]
                can_see_managed_users?: boolean
                timezone?: string
                is_external_collab_restricted?: boolean
                is_exempt_from_device_limits?: boolean
                is_exempt_from_login_verification?: boolean
                is_password_reset_required?: boolean
                is_collaborated_content_available_when_owner_inactive?: boolean
                status?: 'active' | 'inactive' | 'cannot_delete_edit' | 'cannot_delete_edit_upload'
                space_amount?: bigint
                notification_email?: { email?: string } | null
                external_app_user_id?: string
              }
            }
            output: UserFull
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_id: string } } & { query: { fields?: unknown } } & {
              json: {
                enterprise?: string | null
                notify?: boolean
                name?: string
                login?: string
                role?: 'coadmin' | 'user'
                language?: string
                is_sync_enabled?: boolean
                job_title?: string
                phone?: string
                address?: string
                tracking_codes?: TrackingCode[]
                can_see_managed_users?: boolean
                timezone?: string
                is_external_collab_restricted?: boolean
                is_exempt_from_device_limits?: boolean
                is_exempt_from_login_verification?: boolean
                is_password_reset_required?: boolean
                is_collaborated_content_available_when_owner_inactive?: boolean
                status?: 'active' | 'inactive' | 'cannot_delete_edit' | 'cannot_delete_edit_upload'
                space_amount?: bigint
                notification_email?: { email?: string } | null
                external_app_user_id?: string
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { user_id: string } } & { query: { fields?: unknown } } & {
              json: {
                enterprise?: string | null
                notify?: boolean
                name?: string
                login?: string
                role?: 'coadmin' | 'user'
                language?: string
                is_sync_enabled?: boolean
                job_title?: string
                phone?: string
                address?: string
                tracking_codes?: TrackingCode[]
                can_see_managed_users?: boolean
                timezone?: string
                is_external_collab_restricted?: boolean
                is_exempt_from_device_limits?: boolean
                is_exempt_from_login_verification?: boolean
                is_password_reset_required?: boolean
                is_collaborated_content_available_when_owner_inactive?: boolean
                status?: 'active' | 'inactive' | 'cannot_delete_edit' | 'cannot_delete_edit_upload'
                space_amount?: bigint
                notification_email?: { email?: string } | null
                external_app_user_id?: string
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { user_id: string } } & { query: { fields?: unknown } } & {
              json: {
                enterprise?: string | null
                notify?: boolean
                name?: string
                login?: string
                role?: 'coadmin' | 'user'
                language?: string
                is_sync_enabled?: boolean
                job_title?: string
                phone?: string
                address?: string
                tracking_codes?: TrackingCode[]
                can_see_managed_users?: boolean
                timezone?: string
                is_external_collab_restricted?: boolean
                is_exempt_from_device_limits?: boolean
                is_exempt_from_login_verification?: boolean
                is_password_reset_required?: boolean
                is_collaborated_content_available_when_owner_inactive?: boolean
                status?: 'active' | 'inactive' | 'cannot_delete_edit' | 'cannot_delete_edit_upload'
                space_amount?: bigint
                notification_email?: { email?: string } | null
                external_app_user_id?: string
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { user_id: string } } & { query: { notify?: string; force?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { user_id: string } } & { query: { notify?: string; force?: string } }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { user_id: string } } & { query: { notify?: string; force?: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/users/:user_id/avatar': {
      $get:
        | { input: { param: { user_id: string } }; output: {}; outputFormat: string; status: 200 }
        | {
            input: { param: { user_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { user_id: string } } & { form: { pic: File } }
            output: UserAvatar
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_id: string } } & { form: { pic: File } }
            output: UserAvatar
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { user_id: string } } & { form: { pic: File } }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { user_id: string } } & { form: { pic: File } }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { user_id: string } } & { form: { pic: File } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { user_id: string } } & { form: { pic: File } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | { input: { param: { user_id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { user_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { user_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { user_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/users/:user_id/folders/0': {
      $put:
        | {
            input: { param: { user_id: string } } & {
              query: { fields?: unknown; notify?: string }
            } & { json: { owned_by: { id: string } } }
            output: FolderFull
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_id: string } } & {
              query: { fields?: unknown; notify?: string }
            } & { json: { owned_by: { id: string } } }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { user_id: string } } & {
              query: { fields?: unknown; notify?: string }
            } & { json: { owned_by: { id: string } } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/users/:user_id/email_aliases': {
      $get:
        | {
            input: { param: { user_id: string } }
            output: EmailAliases
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { user_id: string } } & { json: { email: string } }
            output: EmailAlias
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { user_id: string } } & { json: { email: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/users/:user_id/email_aliases/:email_alias_id': {
      $delete:
        | {
            input: { param: { user_id: string; email_alias_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { user_id: string; email_alias_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/users/:user_id/memberships': {
      $get:
        | {
            input: { param: { user_id: string } } & { query: { limit?: unknown; offset?: unknown } }
            output: GroupMemberships
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_id: string } } & { query: { limit?: unknown; offset?: unknown } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/invites': {
      $post:
        | {
            input: { query: { fields?: unknown } } & {
              json: {
                enterprise: { id: string }
                actionable_by: { login?: string }
                is_auto_roll_in_enabled?: boolean
              }
            }
            output: Invite
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { fields?: unknown } } & {
              json: {
                enterprise: { id: string }
                actionable_by: { login?: string }
                is_auto_roll_in_enabled?: boolean
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { fields?: unknown } } & {
              json: {
                enterprise: { id: string }
                actionable_by: { login?: string }
                is_auto_roll_in_enabled?: boolean
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { fields?: unknown } } & {
              json: {
                enterprise: { id: string }
                actionable_by: { login?: string }
                is_auto_roll_in_enabled?: boolean
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/invites/:invite_id': {
      $get:
        | {
            input: { param: { invite_id: string } } & { query: { fields?: unknown } }
            output: Invite
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { invite_id: string } } & { query: { fields?: unknown } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/groups': {
      $get:
        | {
            input: {
              query: { filter_term?: string; fields?: unknown; limit?: unknown; offset?: unknown }
            }
            output: Groups
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { filter_term?: string; fields?: unknown; limit?: unknown; offset?: unknown }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { query: { fields?: unknown } } & {
              json: {
                name: string
                provenance?: string
                external_sync_identifier?: string
                description?: string
                invitability_level?: 'admins_only' | 'admins_and_members' | 'all_managed_users'
                member_viewability_level?:
                  | 'admins_only'
                  | 'admins_and_members'
                  | 'all_managed_users'
              }
            }
            output: GroupFull
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { fields?: unknown } } & {
              json: {
                name: string
                provenance?: string
                external_sync_identifier?: string
                description?: string
                invitability_level?: 'admins_only' | 'admins_and_members' | 'all_managed_users'
                member_viewability_level?:
                  | 'admins_only'
                  | 'admins_and_members'
                  | 'all_managed_users'
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { query: { fields?: unknown } } & {
              json: {
                name: string
                provenance?: string
                external_sync_identifier?: string
                description?: string
                invitability_level?: 'admins_only' | 'admins_and_members' | 'all_managed_users'
                member_viewability_level?:
                  | 'admins_only'
                  | 'admins_and_members'
                  | 'all_managed_users'
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/groups/terminate_sessions': {
      $post:
        | {
            input: { json: { group_ids: string[] } }
            output: SessionTerminationMessage
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: { group_ids: string[] } }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { group_ids: string[] } }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: { group_ids: string[] } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: { group_ids: string[] } }
            output: ClientError
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { json: { group_ids: string[] } }
            output: ClientError
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { json: { group_ids: string[] } }
            output: ClientError
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { json: { group_ids: string[] } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/groups/:group_id': {
      $get:
        | {
            input: { param: { group_id: string } } & { query: { fields?: unknown } }
            output: GroupFull
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { group_id: string } } & { query: { fields?: unknown } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { group_id: string } } & { query: { fields?: unknown } } & {
              json: {
                name?: string
                provenance?: string
                external_sync_identifier?: string
                description?: string
                invitability_level?: 'admins_only' | 'admins_and_members' | 'all_managed_users'
                member_viewability_level?:
                  | 'admins_only'
                  | 'admins_and_members'
                  | 'all_managed_users'
              }
            }
            output: GroupFull
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { group_id: string } } & { query: { fields?: unknown } } & {
              json: {
                name?: string
                provenance?: string
                external_sync_identifier?: string
                description?: string
                invitability_level?: 'admins_only' | 'admins_and_members' | 'all_managed_users'
                member_viewability_level?:
                  | 'admins_only'
                  | 'admins_and_members'
                  | 'all_managed_users'
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { group_id: string } } & { query: { fields?: unknown } } & {
              json: {
                name?: string
                provenance?: string
                external_sync_identifier?: string
                description?: string
                invitability_level?: 'admins_only' | 'admins_and_members' | 'all_managed_users'
                member_viewability_level?:
                  | 'admins_only'
                  | 'admins_and_members'
                  | 'all_managed_users'
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | { input: { param: { group_id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { group_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/groups/:group_id/memberships': {
      $get:
        | {
            input: { param: { group_id: string } } & {
              query: { limit?: unknown; offset?: unknown }
            }
            output: GroupMemberships
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { group_id: string } } & {
              query: { limit?: unknown; offset?: unknown }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/groups/:group_id/collaborations': {
      $get:
        | {
            input: { param: { group_id: string } } & {
              query: { limit?: unknown; offset?: unknown }
            }
            output: CollaborationsOffsetPaginated
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { group_id: string } } & {
              query: { limit?: unknown; offset?: unknown }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/group_memberships': {
      $post:
        | {
            input: { query: { fields?: unknown } } & {
              json: {
                user: { id: string }
                group: { id: string }
                role?: 'member' | 'admin'
                configurable_permissions?: { [key: string]: boolean } | null
              }
            }
            output: GroupMembership
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { fields?: unknown } } & {
              json: {
                user: { id: string }
                group: { id: string }
                role?: 'member' | 'admin'
                configurable_permissions?: { [key: string]: boolean } | null
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { fields?: unknown } } & {
              json: {
                user: { id: string }
                group: { id: string }
                role?: 'member' | 'admin'
                configurable_permissions?: { [key: string]: boolean } | null
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/group_memberships/:group_membership_id': {
      $get:
        | {
            input: { param: { group_membership_id: string } } & { query: { fields?: unknown } }
            output: GroupMembership
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { group_membership_id: string } } & { query: { fields?: unknown } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { group_membership_id: string } } & { query: { fields?: unknown } } & {
              json: {
                role?: 'member' | 'admin'
                configurable_permissions?: { [key: string]: boolean } | null
              }
            }
            output: GroupMembership
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { group_membership_id: string } } & { query: { fields?: unknown } } & {
              json: {
                role?: 'member' | 'admin'
                configurable_permissions?: { [key: string]: boolean } | null
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { group_membership_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { group_membership_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/webhooks': {
      $get:
        | {
            input: { query: { marker?: string; limit?: unknown } }
            output: Webhooks
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { marker?: string; limit?: unknown } }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { marker?: string; limit?: unknown } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              json: {
                target: { id?: string; type?: 'file' | 'folder' }
                address: string
                triggers: (
                  | 'FILE.UPLOADED'
                  | 'FILE.PREVIEWED'
                  | 'FILE.DOWNLOADED'
                  | 'FILE.TRASHED'
                  | 'FILE.DELETED'
                  | 'FILE.RESTORED'
                  | 'FILE.COPIED'
                  | 'FILE.MOVED'
                  | 'FILE.LOCKED'
                  | 'FILE.UNLOCKED'
                  | 'FILE.RENAMED'
                  | 'COMMENT.CREATED'
                  | 'COMMENT.UPDATED'
                  | 'COMMENT.DELETED'
                  | 'TASK_ASSIGNMENT.CREATED'
                  | 'TASK_ASSIGNMENT.UPDATED'
                  | 'METADATA_INSTANCE.CREATED'
                  | 'METADATA_INSTANCE.UPDATED'
                  | 'METADATA_INSTANCE.DELETED'
                  | 'FOLDER.CREATED'
                  | 'FOLDER.RENAMED'
                  | 'FOLDER.DOWNLOADED'
                  | 'FOLDER.RESTORED'
                  | 'FOLDER.DELETED'
                  | 'FOLDER.COPIED'
                  | 'FOLDER.MOVED'
                  | 'FOLDER.TRASHED'
                  | 'WEBHOOK.DELETED'
                  | 'COLLABORATION.CREATED'
                  | 'COLLABORATION.ACCEPTED'
                  | 'COLLABORATION.REJECTED'
                  | 'COLLABORATION.REMOVED'
                  | 'COLLABORATION.UPDATED'
                  | 'SHARED_LINK.DELETED'
                  | 'SHARED_LINK.CREATED'
                  | 'SHARED_LINK.UPDATED'
                  | 'SIGN_REQUEST.COMPLETED'
                  | 'SIGN_REQUEST.DECLINED'
                  | 'SIGN_REQUEST.EXPIRED'
                  | 'SIGN_REQUEST.SIGNER_EMAIL_BOUNCED'
                  | 'SIGN_REQUEST.SIGN_SIGNER_SIGNED'
                  | 'SIGN_REQUEST.SIGN_DOCUMENT_CREATED'
                  | 'SIGN_REQUEST.SIGN_ERROR_FINALIZING'
                )[]
              }
            }
            output: Webhook
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                target: { id?: string; type?: 'file' | 'folder' }
                address: string
                triggers: (
                  | 'FILE.UPLOADED'
                  | 'FILE.PREVIEWED'
                  | 'FILE.DOWNLOADED'
                  | 'FILE.TRASHED'
                  | 'FILE.DELETED'
                  | 'FILE.RESTORED'
                  | 'FILE.COPIED'
                  | 'FILE.MOVED'
                  | 'FILE.LOCKED'
                  | 'FILE.UNLOCKED'
                  | 'FILE.RENAMED'
                  | 'COMMENT.CREATED'
                  | 'COMMENT.UPDATED'
                  | 'COMMENT.DELETED'
                  | 'TASK_ASSIGNMENT.CREATED'
                  | 'TASK_ASSIGNMENT.UPDATED'
                  | 'METADATA_INSTANCE.CREATED'
                  | 'METADATA_INSTANCE.UPDATED'
                  | 'METADATA_INSTANCE.DELETED'
                  | 'FOLDER.CREATED'
                  | 'FOLDER.RENAMED'
                  | 'FOLDER.DOWNLOADED'
                  | 'FOLDER.RESTORED'
                  | 'FOLDER.DELETED'
                  | 'FOLDER.COPIED'
                  | 'FOLDER.MOVED'
                  | 'FOLDER.TRASHED'
                  | 'WEBHOOK.DELETED'
                  | 'COLLABORATION.CREATED'
                  | 'COLLABORATION.ACCEPTED'
                  | 'COLLABORATION.REJECTED'
                  | 'COLLABORATION.REMOVED'
                  | 'COLLABORATION.UPDATED'
                  | 'SHARED_LINK.DELETED'
                  | 'SHARED_LINK.CREATED'
                  | 'SHARED_LINK.UPDATED'
                  | 'SIGN_REQUEST.COMPLETED'
                  | 'SIGN_REQUEST.DECLINED'
                  | 'SIGN_REQUEST.EXPIRED'
                  | 'SIGN_REQUEST.SIGNER_EMAIL_BOUNCED'
                  | 'SIGN_REQUEST.SIGN_SIGNER_SIGNED'
                  | 'SIGN_REQUEST.SIGN_DOCUMENT_CREATED'
                  | 'SIGN_REQUEST.SIGN_ERROR_FINALIZING'
                )[]
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                target: { id?: string; type?: 'file' | 'folder' }
                address: string
                triggers: (
                  | 'FILE.UPLOADED'
                  | 'FILE.PREVIEWED'
                  | 'FILE.DOWNLOADED'
                  | 'FILE.TRASHED'
                  | 'FILE.DELETED'
                  | 'FILE.RESTORED'
                  | 'FILE.COPIED'
                  | 'FILE.MOVED'
                  | 'FILE.LOCKED'
                  | 'FILE.UNLOCKED'
                  | 'FILE.RENAMED'
                  | 'COMMENT.CREATED'
                  | 'COMMENT.UPDATED'
                  | 'COMMENT.DELETED'
                  | 'TASK_ASSIGNMENT.CREATED'
                  | 'TASK_ASSIGNMENT.UPDATED'
                  | 'METADATA_INSTANCE.CREATED'
                  | 'METADATA_INSTANCE.UPDATED'
                  | 'METADATA_INSTANCE.DELETED'
                  | 'FOLDER.CREATED'
                  | 'FOLDER.RENAMED'
                  | 'FOLDER.DOWNLOADED'
                  | 'FOLDER.RESTORED'
                  | 'FOLDER.DELETED'
                  | 'FOLDER.COPIED'
                  | 'FOLDER.MOVED'
                  | 'FOLDER.TRASHED'
                  | 'WEBHOOK.DELETED'
                  | 'COLLABORATION.CREATED'
                  | 'COLLABORATION.ACCEPTED'
                  | 'COLLABORATION.REJECTED'
                  | 'COLLABORATION.REMOVED'
                  | 'COLLABORATION.UPDATED'
                  | 'SHARED_LINK.DELETED'
                  | 'SHARED_LINK.CREATED'
                  | 'SHARED_LINK.UPDATED'
                  | 'SIGN_REQUEST.COMPLETED'
                  | 'SIGN_REQUEST.DECLINED'
                  | 'SIGN_REQUEST.EXPIRED'
                  | 'SIGN_REQUEST.SIGNER_EMAIL_BOUNCED'
                  | 'SIGN_REQUEST.SIGN_SIGNER_SIGNED'
                  | 'SIGN_REQUEST.SIGN_DOCUMENT_CREATED'
                  | 'SIGN_REQUEST.SIGN_ERROR_FINALIZING'
                )[]
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              json: {
                target: { id?: string; type?: 'file' | 'folder' }
                address: string
                triggers: (
                  | 'FILE.UPLOADED'
                  | 'FILE.PREVIEWED'
                  | 'FILE.DOWNLOADED'
                  | 'FILE.TRASHED'
                  | 'FILE.DELETED'
                  | 'FILE.RESTORED'
                  | 'FILE.COPIED'
                  | 'FILE.MOVED'
                  | 'FILE.LOCKED'
                  | 'FILE.UNLOCKED'
                  | 'FILE.RENAMED'
                  | 'COMMENT.CREATED'
                  | 'COMMENT.UPDATED'
                  | 'COMMENT.DELETED'
                  | 'TASK_ASSIGNMENT.CREATED'
                  | 'TASK_ASSIGNMENT.UPDATED'
                  | 'METADATA_INSTANCE.CREATED'
                  | 'METADATA_INSTANCE.UPDATED'
                  | 'METADATA_INSTANCE.DELETED'
                  | 'FOLDER.CREATED'
                  | 'FOLDER.RENAMED'
                  | 'FOLDER.DOWNLOADED'
                  | 'FOLDER.RESTORED'
                  | 'FOLDER.DELETED'
                  | 'FOLDER.COPIED'
                  | 'FOLDER.MOVED'
                  | 'FOLDER.TRASHED'
                  | 'WEBHOOK.DELETED'
                  | 'COLLABORATION.CREATED'
                  | 'COLLABORATION.ACCEPTED'
                  | 'COLLABORATION.REJECTED'
                  | 'COLLABORATION.REMOVED'
                  | 'COLLABORATION.UPDATED'
                  | 'SHARED_LINK.DELETED'
                  | 'SHARED_LINK.CREATED'
                  | 'SHARED_LINK.UPDATED'
                  | 'SIGN_REQUEST.COMPLETED'
                  | 'SIGN_REQUEST.DECLINED'
                  | 'SIGN_REQUEST.EXPIRED'
                  | 'SIGN_REQUEST.SIGNER_EMAIL_BOUNCED'
                  | 'SIGN_REQUEST.SIGN_SIGNER_SIGNED'
                  | 'SIGN_REQUEST.SIGN_DOCUMENT_CREATED'
                  | 'SIGN_REQUEST.SIGN_ERROR_FINALIZING'
                )[]
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              json: {
                target: { id?: string; type?: 'file' | 'folder' }
                address: string
                triggers: (
                  | 'FILE.UPLOADED'
                  | 'FILE.PREVIEWED'
                  | 'FILE.DOWNLOADED'
                  | 'FILE.TRASHED'
                  | 'FILE.DELETED'
                  | 'FILE.RESTORED'
                  | 'FILE.COPIED'
                  | 'FILE.MOVED'
                  | 'FILE.LOCKED'
                  | 'FILE.UNLOCKED'
                  | 'FILE.RENAMED'
                  | 'COMMENT.CREATED'
                  | 'COMMENT.UPDATED'
                  | 'COMMENT.DELETED'
                  | 'TASK_ASSIGNMENT.CREATED'
                  | 'TASK_ASSIGNMENT.UPDATED'
                  | 'METADATA_INSTANCE.CREATED'
                  | 'METADATA_INSTANCE.UPDATED'
                  | 'METADATA_INSTANCE.DELETED'
                  | 'FOLDER.CREATED'
                  | 'FOLDER.RENAMED'
                  | 'FOLDER.DOWNLOADED'
                  | 'FOLDER.RESTORED'
                  | 'FOLDER.DELETED'
                  | 'FOLDER.COPIED'
                  | 'FOLDER.MOVED'
                  | 'FOLDER.TRASHED'
                  | 'WEBHOOK.DELETED'
                  | 'COLLABORATION.CREATED'
                  | 'COLLABORATION.ACCEPTED'
                  | 'COLLABORATION.REJECTED'
                  | 'COLLABORATION.REMOVED'
                  | 'COLLABORATION.UPDATED'
                  | 'SHARED_LINK.DELETED'
                  | 'SHARED_LINK.CREATED'
                  | 'SHARED_LINK.UPDATED'
                  | 'SIGN_REQUEST.COMPLETED'
                  | 'SIGN_REQUEST.DECLINED'
                  | 'SIGN_REQUEST.EXPIRED'
                  | 'SIGN_REQUEST.SIGNER_EMAIL_BOUNCED'
                  | 'SIGN_REQUEST.SIGN_SIGNER_SIGNED'
                  | 'SIGN_REQUEST.SIGN_DOCUMENT_CREATED'
                  | 'SIGN_REQUEST.SIGN_ERROR_FINALIZING'
                )[]
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              json: {
                target: { id?: string; type?: 'file' | 'folder' }
                address: string
                triggers: (
                  | 'FILE.UPLOADED'
                  | 'FILE.PREVIEWED'
                  | 'FILE.DOWNLOADED'
                  | 'FILE.TRASHED'
                  | 'FILE.DELETED'
                  | 'FILE.RESTORED'
                  | 'FILE.COPIED'
                  | 'FILE.MOVED'
                  | 'FILE.LOCKED'
                  | 'FILE.UNLOCKED'
                  | 'FILE.RENAMED'
                  | 'COMMENT.CREATED'
                  | 'COMMENT.UPDATED'
                  | 'COMMENT.DELETED'
                  | 'TASK_ASSIGNMENT.CREATED'
                  | 'TASK_ASSIGNMENT.UPDATED'
                  | 'METADATA_INSTANCE.CREATED'
                  | 'METADATA_INSTANCE.UPDATED'
                  | 'METADATA_INSTANCE.DELETED'
                  | 'FOLDER.CREATED'
                  | 'FOLDER.RENAMED'
                  | 'FOLDER.DOWNLOADED'
                  | 'FOLDER.RESTORED'
                  | 'FOLDER.DELETED'
                  | 'FOLDER.COPIED'
                  | 'FOLDER.MOVED'
                  | 'FOLDER.TRASHED'
                  | 'WEBHOOK.DELETED'
                  | 'COLLABORATION.CREATED'
                  | 'COLLABORATION.ACCEPTED'
                  | 'COLLABORATION.REJECTED'
                  | 'COLLABORATION.REMOVED'
                  | 'COLLABORATION.UPDATED'
                  | 'SHARED_LINK.DELETED'
                  | 'SHARED_LINK.CREATED'
                  | 'SHARED_LINK.UPDATED'
                  | 'SIGN_REQUEST.COMPLETED'
                  | 'SIGN_REQUEST.DECLINED'
                  | 'SIGN_REQUEST.EXPIRED'
                  | 'SIGN_REQUEST.SIGNER_EMAIL_BOUNCED'
                  | 'SIGN_REQUEST.SIGN_SIGNER_SIGNED'
                  | 'SIGN_REQUEST.SIGN_DOCUMENT_CREATED'
                  | 'SIGN_REQUEST.SIGN_ERROR_FINALIZING'
                )[]
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/webhooks/:webhook_id': {
      $get:
        | {
            input: { param: { webhook_id: string } }
            output: Webhook
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { webhook_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { webhook_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { webhook_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { webhook_id: string } } & {
              json: {
                target?: { id?: string; type?: 'file' | 'folder' }
                address?: string
                triggers?: (
                  | 'FILE.UPLOADED'
                  | 'FILE.PREVIEWED'
                  | 'FILE.DOWNLOADED'
                  | 'FILE.TRASHED'
                  | 'FILE.DELETED'
                  | 'FILE.RESTORED'
                  | 'FILE.COPIED'
                  | 'FILE.MOVED'
                  | 'FILE.LOCKED'
                  | 'FILE.UNLOCKED'
                  | 'FILE.RENAMED'
                  | 'COMMENT.CREATED'
                  | 'COMMENT.UPDATED'
                  | 'COMMENT.DELETED'
                  | 'TASK_ASSIGNMENT.CREATED'
                  | 'TASK_ASSIGNMENT.UPDATED'
                  | 'METADATA_INSTANCE.CREATED'
                  | 'METADATA_INSTANCE.UPDATED'
                  | 'METADATA_INSTANCE.DELETED'
                  | 'FOLDER.CREATED'
                  | 'FOLDER.RENAMED'
                  | 'FOLDER.DOWNLOADED'
                  | 'FOLDER.RESTORED'
                  | 'FOLDER.DELETED'
                  | 'FOLDER.COPIED'
                  | 'FOLDER.MOVED'
                  | 'FOLDER.TRASHED'
                  | 'WEBHOOK.DELETED'
                  | 'COLLABORATION.CREATED'
                  | 'COLLABORATION.ACCEPTED'
                  | 'COLLABORATION.REJECTED'
                  | 'COLLABORATION.REMOVED'
                  | 'COLLABORATION.UPDATED'
                  | 'SHARED_LINK.DELETED'
                  | 'SHARED_LINK.CREATED'
                  | 'SHARED_LINK.UPDATED'
                  | 'SIGN_REQUEST.COMPLETED'
                  | 'SIGN_REQUEST.DECLINED'
                  | 'SIGN_REQUEST.EXPIRED'
                  | 'SIGN_REQUEST.SIGNER_EMAIL_BOUNCED'
                  | 'SIGN_REQUEST.SIGN_SIGNER_SIGNED'
                  | 'SIGN_REQUEST.SIGN_DOCUMENT_CREATED'
                  | 'SIGN_REQUEST.SIGN_ERROR_FINALIZING'
                )[]
              }
            }
            output: Webhook
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { webhook_id: string } } & {
              json: {
                target?: { id?: string; type?: 'file' | 'folder' }
                address?: string
                triggers?: (
                  | 'FILE.UPLOADED'
                  | 'FILE.PREVIEWED'
                  | 'FILE.DOWNLOADED'
                  | 'FILE.TRASHED'
                  | 'FILE.DELETED'
                  | 'FILE.RESTORED'
                  | 'FILE.COPIED'
                  | 'FILE.MOVED'
                  | 'FILE.LOCKED'
                  | 'FILE.UNLOCKED'
                  | 'FILE.RENAMED'
                  | 'COMMENT.CREATED'
                  | 'COMMENT.UPDATED'
                  | 'COMMENT.DELETED'
                  | 'TASK_ASSIGNMENT.CREATED'
                  | 'TASK_ASSIGNMENT.UPDATED'
                  | 'METADATA_INSTANCE.CREATED'
                  | 'METADATA_INSTANCE.UPDATED'
                  | 'METADATA_INSTANCE.DELETED'
                  | 'FOLDER.CREATED'
                  | 'FOLDER.RENAMED'
                  | 'FOLDER.DOWNLOADED'
                  | 'FOLDER.RESTORED'
                  | 'FOLDER.DELETED'
                  | 'FOLDER.COPIED'
                  | 'FOLDER.MOVED'
                  | 'FOLDER.TRASHED'
                  | 'WEBHOOK.DELETED'
                  | 'COLLABORATION.CREATED'
                  | 'COLLABORATION.ACCEPTED'
                  | 'COLLABORATION.REJECTED'
                  | 'COLLABORATION.REMOVED'
                  | 'COLLABORATION.UPDATED'
                  | 'SHARED_LINK.DELETED'
                  | 'SHARED_LINK.CREATED'
                  | 'SHARED_LINK.UPDATED'
                  | 'SIGN_REQUEST.COMPLETED'
                  | 'SIGN_REQUEST.DECLINED'
                  | 'SIGN_REQUEST.EXPIRED'
                  | 'SIGN_REQUEST.SIGNER_EMAIL_BOUNCED'
                  | 'SIGN_REQUEST.SIGN_SIGNER_SIGNED'
                  | 'SIGN_REQUEST.SIGN_DOCUMENT_CREATED'
                  | 'SIGN_REQUEST.SIGN_ERROR_FINALIZING'
                )[]
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { webhook_id: string } } & {
              json: {
                target?: { id?: string; type?: 'file' | 'folder' }
                address?: string
                triggers?: (
                  | 'FILE.UPLOADED'
                  | 'FILE.PREVIEWED'
                  | 'FILE.DOWNLOADED'
                  | 'FILE.TRASHED'
                  | 'FILE.DELETED'
                  | 'FILE.RESTORED'
                  | 'FILE.COPIED'
                  | 'FILE.MOVED'
                  | 'FILE.LOCKED'
                  | 'FILE.UNLOCKED'
                  | 'FILE.RENAMED'
                  | 'COMMENT.CREATED'
                  | 'COMMENT.UPDATED'
                  | 'COMMENT.DELETED'
                  | 'TASK_ASSIGNMENT.CREATED'
                  | 'TASK_ASSIGNMENT.UPDATED'
                  | 'METADATA_INSTANCE.CREATED'
                  | 'METADATA_INSTANCE.UPDATED'
                  | 'METADATA_INSTANCE.DELETED'
                  | 'FOLDER.CREATED'
                  | 'FOLDER.RENAMED'
                  | 'FOLDER.DOWNLOADED'
                  | 'FOLDER.RESTORED'
                  | 'FOLDER.DELETED'
                  | 'FOLDER.COPIED'
                  | 'FOLDER.MOVED'
                  | 'FOLDER.TRASHED'
                  | 'WEBHOOK.DELETED'
                  | 'COLLABORATION.CREATED'
                  | 'COLLABORATION.ACCEPTED'
                  | 'COLLABORATION.REJECTED'
                  | 'COLLABORATION.REMOVED'
                  | 'COLLABORATION.UPDATED'
                  | 'SHARED_LINK.DELETED'
                  | 'SHARED_LINK.CREATED'
                  | 'SHARED_LINK.UPDATED'
                  | 'SIGN_REQUEST.COMPLETED'
                  | 'SIGN_REQUEST.DECLINED'
                  | 'SIGN_REQUEST.EXPIRED'
                  | 'SIGN_REQUEST.SIGNER_EMAIL_BOUNCED'
                  | 'SIGN_REQUEST.SIGN_SIGNER_SIGNED'
                  | 'SIGN_REQUEST.SIGN_DOCUMENT_CREATED'
                  | 'SIGN_REQUEST.SIGN_ERROR_FINALIZING'
                )[]
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { webhook_id: string } } & {
              json: {
                target?: { id?: string; type?: 'file' | 'folder' }
                address?: string
                triggers?: (
                  | 'FILE.UPLOADED'
                  | 'FILE.PREVIEWED'
                  | 'FILE.DOWNLOADED'
                  | 'FILE.TRASHED'
                  | 'FILE.DELETED'
                  | 'FILE.RESTORED'
                  | 'FILE.COPIED'
                  | 'FILE.MOVED'
                  | 'FILE.LOCKED'
                  | 'FILE.UNLOCKED'
                  | 'FILE.RENAMED'
                  | 'COMMENT.CREATED'
                  | 'COMMENT.UPDATED'
                  | 'COMMENT.DELETED'
                  | 'TASK_ASSIGNMENT.CREATED'
                  | 'TASK_ASSIGNMENT.UPDATED'
                  | 'METADATA_INSTANCE.CREATED'
                  | 'METADATA_INSTANCE.UPDATED'
                  | 'METADATA_INSTANCE.DELETED'
                  | 'FOLDER.CREATED'
                  | 'FOLDER.RENAMED'
                  | 'FOLDER.DOWNLOADED'
                  | 'FOLDER.RESTORED'
                  | 'FOLDER.DELETED'
                  | 'FOLDER.COPIED'
                  | 'FOLDER.MOVED'
                  | 'FOLDER.TRASHED'
                  | 'WEBHOOK.DELETED'
                  | 'COLLABORATION.CREATED'
                  | 'COLLABORATION.ACCEPTED'
                  | 'COLLABORATION.REJECTED'
                  | 'COLLABORATION.REMOVED'
                  | 'COLLABORATION.UPDATED'
                  | 'SHARED_LINK.DELETED'
                  | 'SHARED_LINK.CREATED'
                  | 'SHARED_LINK.UPDATED'
                  | 'SIGN_REQUEST.COMPLETED'
                  | 'SIGN_REQUEST.DECLINED'
                  | 'SIGN_REQUEST.EXPIRED'
                  | 'SIGN_REQUEST.SIGNER_EMAIL_BOUNCED'
                  | 'SIGN_REQUEST.SIGN_SIGNER_SIGNED'
                  | 'SIGN_REQUEST.SIGN_DOCUMENT_CREATED'
                  | 'SIGN_REQUEST.SIGN_ERROR_FINALIZING'
                )[]
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { webhook_id: string } } & {
              json: {
                target?: { id?: string; type?: 'file' | 'folder' }
                address?: string
                triggers?: (
                  | 'FILE.UPLOADED'
                  | 'FILE.PREVIEWED'
                  | 'FILE.DOWNLOADED'
                  | 'FILE.TRASHED'
                  | 'FILE.DELETED'
                  | 'FILE.RESTORED'
                  | 'FILE.COPIED'
                  | 'FILE.MOVED'
                  | 'FILE.LOCKED'
                  | 'FILE.UNLOCKED'
                  | 'FILE.RENAMED'
                  | 'COMMENT.CREATED'
                  | 'COMMENT.UPDATED'
                  | 'COMMENT.DELETED'
                  | 'TASK_ASSIGNMENT.CREATED'
                  | 'TASK_ASSIGNMENT.UPDATED'
                  | 'METADATA_INSTANCE.CREATED'
                  | 'METADATA_INSTANCE.UPDATED'
                  | 'METADATA_INSTANCE.DELETED'
                  | 'FOLDER.CREATED'
                  | 'FOLDER.RENAMED'
                  | 'FOLDER.DOWNLOADED'
                  | 'FOLDER.RESTORED'
                  | 'FOLDER.DELETED'
                  | 'FOLDER.COPIED'
                  | 'FOLDER.MOVED'
                  | 'FOLDER.TRASHED'
                  | 'WEBHOOK.DELETED'
                  | 'COLLABORATION.CREATED'
                  | 'COLLABORATION.ACCEPTED'
                  | 'COLLABORATION.REJECTED'
                  | 'COLLABORATION.REMOVED'
                  | 'COLLABORATION.UPDATED'
                  | 'SHARED_LINK.DELETED'
                  | 'SHARED_LINK.CREATED'
                  | 'SHARED_LINK.UPDATED'
                  | 'SIGN_REQUEST.COMPLETED'
                  | 'SIGN_REQUEST.DECLINED'
                  | 'SIGN_REQUEST.EXPIRED'
                  | 'SIGN_REQUEST.SIGNER_EMAIL_BOUNCED'
                  | 'SIGN_REQUEST.SIGN_SIGNER_SIGNED'
                  | 'SIGN_REQUEST.SIGN_DOCUMENT_CREATED'
                  | 'SIGN_REQUEST.SIGN_ERROR_FINALIZING'
                )[]
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { webhook_id: string } } & {
              json: {
                target?: { id?: string; type?: 'file' | 'folder' }
                address?: string
                triggers?: (
                  | 'FILE.UPLOADED'
                  | 'FILE.PREVIEWED'
                  | 'FILE.DOWNLOADED'
                  | 'FILE.TRASHED'
                  | 'FILE.DELETED'
                  | 'FILE.RESTORED'
                  | 'FILE.COPIED'
                  | 'FILE.MOVED'
                  | 'FILE.LOCKED'
                  | 'FILE.UNLOCKED'
                  | 'FILE.RENAMED'
                  | 'COMMENT.CREATED'
                  | 'COMMENT.UPDATED'
                  | 'COMMENT.DELETED'
                  | 'TASK_ASSIGNMENT.CREATED'
                  | 'TASK_ASSIGNMENT.UPDATED'
                  | 'METADATA_INSTANCE.CREATED'
                  | 'METADATA_INSTANCE.UPDATED'
                  | 'METADATA_INSTANCE.DELETED'
                  | 'FOLDER.CREATED'
                  | 'FOLDER.RENAMED'
                  | 'FOLDER.DOWNLOADED'
                  | 'FOLDER.RESTORED'
                  | 'FOLDER.DELETED'
                  | 'FOLDER.COPIED'
                  | 'FOLDER.MOVED'
                  | 'FOLDER.TRASHED'
                  | 'WEBHOOK.DELETED'
                  | 'COLLABORATION.CREATED'
                  | 'COLLABORATION.ACCEPTED'
                  | 'COLLABORATION.REJECTED'
                  | 'COLLABORATION.REMOVED'
                  | 'COLLABORATION.UPDATED'
                  | 'SHARED_LINK.DELETED'
                  | 'SHARED_LINK.CREATED'
                  | 'SHARED_LINK.UPDATED'
                  | 'SIGN_REQUEST.COMPLETED'
                  | 'SIGN_REQUEST.DECLINED'
                  | 'SIGN_REQUEST.EXPIRED'
                  | 'SIGN_REQUEST.SIGNER_EMAIL_BOUNCED'
                  | 'SIGN_REQUEST.SIGN_SIGNER_SIGNED'
                  | 'SIGN_REQUEST.SIGN_DOCUMENT_CREATED'
                  | 'SIGN_REQUEST.SIGN_ERROR_FINALIZING'
                )[]
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { webhook_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { webhook_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { webhook_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { webhook_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/skill_invocations/:skill_id': {
      $put:
        | {
            input: { param: { skill_id: string } } & {
              json: {
                status:
                  | 'invoked'
                  | 'processing'
                  | 'success'
                  | 'transient_failure'
                  | 'permanent_failure'
                metadata: { cards?: SkillCard[] }
                file: { type?: 'file'; id?: string }
                file_version?: { type?: 'file_version'; id?: string }
                usage?: { unit?: string; value?: number }
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { skill_id: string } } & {
              json: {
                status:
                  | 'invoked'
                  | 'processing'
                  | 'success'
                  | 'transient_failure'
                  | 'permanent_failure'
                metadata: { cards?: SkillCard[] }
                file: { type?: 'file'; id?: string }
                file_version?: { type?: 'file_version'; id?: string }
                usage?: { unit?: string; value?: number }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { skill_id: string } } & {
              json: {
                status:
                  | 'invoked'
                  | 'processing'
                  | 'success'
                  | 'transient_failure'
                  | 'permanent_failure'
                metadata: { cards?: SkillCard[] }
                file: { type?: 'file'; id?: string }
                file_version?: { type?: 'file_version'; id?: string }
                usage?: { unit?: string; value?: number }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { skill_id: string } } & {
              json: {
                status:
                  | 'invoked'
                  | 'processing'
                  | 'success'
                  | 'transient_failure'
                  | 'permanent_failure'
                metadata: { cards?: SkillCard[] }
                file: { type?: 'file'; id?: string }
                file_version?: { type?: 'file_version'; id?: string }
                usage?: { unit?: string; value?: number }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/events': {
      $options:
        | { input: {}; output: RealtimeServers; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ClientError; outputFormat: 'json'; status: 200 }
      $get:
        | {
            input: {
              query: {
                stream_type?: 'all' | 'changes' | 'sync' | 'admin_logs' | 'admin_logs_streaming'
                stream_position?: string
                limit?: unknown
                event_type?: unknown
                created_after?: string
                created_before?: string
              }
            }
            output: Events
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                stream_type?: 'all' | 'changes' | 'sync' | 'admin_logs' | 'admin_logs_streaming'
                stream_position?: string
                limit?: unknown
                event_type?: unknown
                created_after?: string
                created_before?: string
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/collections': {
      $get:
        | {
            input: { query: { fields?: unknown; offset?: unknown; limit?: unknown } }
            output: Collections
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { fields?: unknown; offset?: unknown; limit?: unknown } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/collections/:collection_id/items': {
      $get:
        | {
            input: { param: { collection_id: string } } & {
              query: { fields?: unknown; offset?: unknown; limit?: unknown }
            }
            output: ItemsOffsetPaginated
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { collection_id: string } } & {
              query: { fields?: unknown; offset?: unknown; limit?: unknown }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/collections/:collection_id': {
      $get:
        | {
            input: { param: { collection_id: string } }
            output: Collection
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { collection_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/recent_items': {
      $get:
        | {
            input: { query: { fields?: unknown; limit?: unknown; marker?: string } }
            output: RecentItems
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { fields?: unknown; limit?: unknown; marker?: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/retention_policies': {
      $get:
        | {
            input: {
              query: {
                policy_name?: string
                policy_type?: 'finite' | 'indefinite'
                created_by_user_id?: string
                fields?: unknown
                limit?: unknown
                marker?: string
              }
            }
            output: RetentionPolicies
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                policy_name?: string
                policy_type?: 'finite' | 'indefinite'
                created_by_user_id?: string
                fields?: unknown
                limit?: unknown
                marker?: string
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                policy_name?: string
                policy_type?: 'finite' | 'indefinite'
                created_by_user_id?: string
                fields?: unknown
                limit?: unknown
                marker?: string
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                policy_name?: string
                policy_type?: 'finite' | 'indefinite'
                created_by_user_id?: string
                fields?: unknown
                limit?: unknown
                marker?: string
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              json: {
                policy_name: string
                description?: string
                policy_type: 'finite' | 'indefinite'
                disposition_action: 'permanently_delete' | 'remove_retention'
                retention_length?: (string | null) | number
                retention_type?: 'modifiable' | 'non_modifiable'
                can_owner_extend_retention?: boolean
                max_extension_length?: RetentionPolicyMaxExtensionLengthRequest
                are_owners_notified?: boolean
                custom_notification_recipients?: UserMini[]
              }
            }
            output: RetentionPolicy
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                policy_name: string
                description?: string
                policy_type: 'finite' | 'indefinite'
                disposition_action: 'permanently_delete' | 'remove_retention'
                retention_length?: (string | null) | number
                retention_type?: 'modifiable' | 'non_modifiable'
                can_owner_extend_retention?: boolean
                max_extension_length?: RetentionPolicyMaxExtensionLengthRequest
                are_owners_notified?: boolean
                custom_notification_recipients?: UserMini[]
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                policy_name: string
                description?: string
                policy_type: 'finite' | 'indefinite'
                disposition_action: 'permanently_delete' | 'remove_retention'
                retention_length?: (string | null) | number
                retention_type?: 'modifiable' | 'non_modifiable'
                can_owner_extend_retention?: boolean
                max_extension_length?: RetentionPolicyMaxExtensionLengthRequest
                are_owners_notified?: boolean
                custom_notification_recipients?: UserMini[]
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              json: {
                policy_name: string
                description?: string
                policy_type: 'finite' | 'indefinite'
                disposition_action: 'permanently_delete' | 'remove_retention'
                retention_length?: (string | null) | number
                retention_type?: 'modifiable' | 'non_modifiable'
                can_owner_extend_retention?: boolean
                max_extension_length?: RetentionPolicyMaxExtensionLengthRequest
                are_owners_notified?: boolean
                custom_notification_recipients?: UserMini[]
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              json: {
                policy_name: string
                description?: string
                policy_type: 'finite' | 'indefinite'
                disposition_action: 'permanently_delete' | 'remove_retention'
                retention_length?: (string | null) | number
                retention_type?: 'modifiable' | 'non_modifiable'
                can_owner_extend_retention?: boolean
                max_extension_length?: RetentionPolicyMaxExtensionLengthRequest
                are_owners_notified?: boolean
                custom_notification_recipients?: UserMini[]
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/retention_policies/:retention_policy_id': {
      $get:
        | {
            input: { param: { retention_policy_id: string } } & { query: { fields?: unknown } }
            output: RetentionPolicy
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { retention_policy_id: string } } & { query: { fields?: unknown } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { retention_policy_id: string } } & {
              json: {
                policy_name?: string | null
                description?: string | null
                disposition_action?: 'permanently_delete' | 'remove_retention' | (string | null)
                retention_type?: string | null
                retention_length?: (string | null) | number
                status?: string | null
                can_owner_extend_retention?: boolean | null
                max_extension_length?: RetentionPolicyMaxExtensionLengthRequest
                are_owners_notified?: boolean | null
                custom_notification_recipients?: UserBase[] | null
              }
            }
            output: RetentionPolicy
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { retention_policy_id: string } } & {
              json: {
                policy_name?: string | null
                description?: string | null
                disposition_action?: 'permanently_delete' | 'remove_retention' | (string | null)
                retention_type?: string | null
                retention_length?: (string | null) | number
                status?: string | null
                can_owner_extend_retention?: boolean | null
                max_extension_length?: RetentionPolicyMaxExtensionLengthRequest
                are_owners_notified?: boolean | null
                custom_notification_recipients?: UserBase[] | null
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { retention_policy_id: string } } & {
              json: {
                policy_name?: string | null
                description?: string | null
                disposition_action?: 'permanently_delete' | 'remove_retention' | (string | null)
                retention_type?: string | null
                retention_length?: (string | null) | number
                status?: string | null
                can_owner_extend_retention?: boolean | null
                max_extension_length?: RetentionPolicyMaxExtensionLengthRequest
                are_owners_notified?: boolean | null
                custom_notification_recipients?: UserBase[] | null
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { retention_policy_id: string } } & {
              json: {
                policy_name?: string | null
                description?: string | null
                disposition_action?: 'permanently_delete' | 'remove_retention' | (string | null)
                retention_type?: string | null
                retention_length?: (string | null) | number
                status?: string | null
                can_owner_extend_retention?: boolean | null
                max_extension_length?: RetentionPolicyMaxExtensionLengthRequest
                are_owners_notified?: boolean | null
                custom_notification_recipients?: UserBase[] | null
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { retention_policy_id: string } } & {
              json: {
                policy_name?: string | null
                description?: string | null
                disposition_action?: 'permanently_delete' | 'remove_retention' | (string | null)
                retention_type?: string | null
                retention_length?: (string | null) | number
                status?: string | null
                can_owner_extend_retention?: boolean | null
                max_extension_length?: RetentionPolicyMaxExtensionLengthRequest
                are_owners_notified?: boolean | null
                custom_notification_recipients?: UserBase[] | null
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { retention_policy_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { retention_policy_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { retention_policy_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { retention_policy_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/retention_policies/:retention_policy_id/assignments': {
      $get:
        | {
            input: { param: { retention_policy_id: string } } & {
              query: {
                type?: 'folder' | 'enterprise' | 'metadata_template'
                fields?: unknown
                marker?: string
                limit?: unknown
              }
            }
            output: RetentionPolicyAssignments
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { retention_policy_id: string } } & {
              query: {
                type?: 'folder' | 'enterprise' | 'metadata_template'
                fields?: unknown
                marker?: string
                limit?: unknown
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { retention_policy_id: string } } & {
              query: {
                type?: 'folder' | 'enterprise' | 'metadata_template'
                fields?: unknown
                marker?: string
                limit?: unknown
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/retention_policy_assignments': {
      $post:
        | {
            input: {
              json: {
                policy_id: string
                assign_to: {
                  type: 'enterprise' | 'folder' | 'metadata_template'
                  id?: string | null
                }
                filter_fields?: { field?: string; value?: string }[]
                start_date_field?: string
              }
            }
            output: RetentionPolicyAssignment
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                policy_id: string
                assign_to: {
                  type: 'enterprise' | 'folder' | 'metadata_template'
                  id?: string | null
                }
                filter_fields?: { field?: string; value?: string }[]
                start_date_field?: string
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                policy_id: string
                assign_to: {
                  type: 'enterprise' | 'folder' | 'metadata_template'
                  id?: string | null
                }
                filter_fields?: { field?: string; value?: string }[]
                start_date_field?: string
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              json: {
                policy_id: string
                assign_to: {
                  type: 'enterprise' | 'folder' | 'metadata_template'
                  id?: string | null
                }
                filter_fields?: { field?: string; value?: string }[]
                start_date_field?: string
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              json: {
                policy_id: string
                assign_to: {
                  type: 'enterprise' | 'folder' | 'metadata_template'
                  id?: string | null
                }
                filter_fields?: { field?: string; value?: string }[]
                start_date_field?: string
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/retention_policy_assignments/:retention_policy_assignment_id': {
      $get:
        | {
            input: { param: { retention_policy_assignment_id: string } } & {
              query: { fields?: unknown }
            }
            output: RetentionPolicyAssignment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { retention_policy_assignment_id: string } } & {
              query: { fields?: unknown }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { retention_policy_assignment_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { retention_policy_assignment_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { retention_policy_assignment_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { retention_policy_assignment_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/retention_policy_assignments/:retention_policy_assignment_id/files_under_retention': {
      $get:
        | {
            input: { param: { retention_policy_assignment_id: string } } & {
              query: { marker?: string; limit?: unknown }
            }
            output: FilesUnderRetention
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { retention_policy_assignment_id: string } } & {
              query: { marker?: string; limit?: unknown }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { retention_policy_assignment_id: string } } & {
              query: { marker?: string; limit?: unknown }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/retention_policy_assignments/:retention_policy_assignment_id/file_versions_under_retention': {
      $get:
        | {
            input: { param: { retention_policy_assignment_id: string } } & {
              query: { marker?: string; limit?: unknown }
            }
            output: FilesUnderRetention
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { retention_policy_assignment_id: string } } & {
              query: { marker?: string; limit?: unknown }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { retention_policy_assignment_id: string } } & {
              query: { marker?: string; limit?: unknown }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/legal_hold_policies': {
      $get:
        | {
            input: {
              query: { policy_name?: string; fields?: unknown; marker?: string; limit?: unknown }
            }
            output: LegalHoldPolicies
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { policy_name?: string; fields?: unknown; marker?: string; limit?: unknown }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              json: {
                policy_name: string
                description?: string
                filter_started_at?: string
                filter_ended_at?: string
                is_ongoing?: boolean
              }
            }
            output: LegalHoldPolicy
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                policy_name: string
                description?: string
                filter_started_at?: string
                filter_ended_at?: string
                is_ongoing?: boolean
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                policy_name: string
                description?: string
                filter_started_at?: string
                filter_ended_at?: string
                is_ongoing?: boolean
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              json: {
                policy_name: string
                description?: string
                filter_started_at?: string
                filter_ended_at?: string
                is_ongoing?: boolean
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/legal_hold_policies/:legal_hold_policy_id': {
      $get:
        | {
            input: { param: { legal_hold_policy_id: string } }
            output: LegalHoldPolicy
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { legal_hold_policy_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { legal_hold_policy_id: string } } & {
              json: { policy_name?: string; description?: string; release_notes?: string }
            }
            output: LegalHoldPolicy
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { legal_hold_policy_id: string } } & {
              json: { policy_name?: string; description?: string; release_notes?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { legal_hold_policy_id: string } } & {
              json: { policy_name?: string; description?: string; release_notes?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { legal_hold_policy_id: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { legal_hold_policy_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/legal_hold_policy_assignments': {
      $get:
        | {
            input: {
              query: {
                policy_id: string
                assign_to_type?:
                  | 'file'
                  | 'file_version'
                  | 'folder'
                  | 'user'
                  | 'ownership'
                  | 'interactions'
                  | 'metadata_template'
                assign_to_id?: string
                marker?: string
                limit?: unknown
                fields?: unknown
              }
            }
            output: LegalHoldPolicyAssignments
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                policy_id: string
                assign_to_type?:
                  | 'file'
                  | 'file_version'
                  | 'folder'
                  | 'user'
                  | 'ownership'
                  | 'interactions'
                  | 'metadata_template'
                assign_to_id?: string
                marker?: string
                limit?: unknown
                fields?: unknown
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              json: {
                policy_id: string
                assign_to: {
                  type:
                    | 'file'
                    | 'file_version'
                    | 'folder'
                    | 'user'
                    | 'ownership'
                    | 'interactions'
                    | 'metadata_template'
                  id: string
                }
                filter_fields?: LegalHoldPolicyAssignmentFilterField[]
              }
            }
            output: LegalHoldPolicyAssignment
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                policy_id: string
                assign_to: {
                  type:
                    | 'file'
                    | 'file_version'
                    | 'folder'
                    | 'user'
                    | 'ownership'
                    | 'interactions'
                    | 'metadata_template'
                  id: string
                }
                filter_fields?: LegalHoldPolicyAssignmentFilterField[]
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/legal_hold_policy_assignments/:legal_hold_policy_assignment_id': {
      $get:
        | {
            input: { param: { legal_hold_policy_assignment_id: string } }
            output: LegalHoldPolicyAssignment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { legal_hold_policy_assignment_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { legal_hold_policy_assignment_id: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { legal_hold_policy_assignment_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/legal_hold_policy_assignments/:legal_hold_policy_assignment_id/files_on_hold': {
      $get:
        | {
            input: { param: { legal_hold_policy_assignment_id: string } } & {
              query: { marker?: string; limit?: unknown; fields?: unknown }
            }
            output: FilesOnHold
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { legal_hold_policy_assignment_id: string } } & {
              query: { marker?: string; limit?: unknown; fields?: unknown }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/file_version_retentions': {
      $get:
        | {
            input: {
              query: {
                file_id?: string
                file_version_id?: string
                policy_id?: string
                disposition_action?: 'permanently_delete' | 'remove_retention'
                disposition_before?: string
                disposition_after?: string
                limit?: unknown
                marker?: string
              }
            }
            output: FileVersionRetentions
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                file_id?: string
                file_version_id?: string
                policy_id?: string
                disposition_action?: 'permanently_delete' | 'remove_retention'
                disposition_before?: string
                disposition_after?: string
                limit?: unknown
                marker?: string
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/legal_hold_policy_assignments/:legal_hold_policy_assignment_id/file_versions_on_hold': {
      $get:
        | {
            input: { param: { legal_hold_policy_assignment_id: string } } & {
              query: { marker?: string; limit?: unknown; fields?: unknown }
            }
            output: FileVersionsOnHold
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { legal_hold_policy_assignment_id: string } } & {
              query: { marker?: string; limit?: unknown; fields?: unknown }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/file_version_retentions/:file_version_retention_id': {
      $get:
        | {
            input: { param: { file_version_retention_id: string } }
            output: FileVersionRetention
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { file_version_retention_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/file_version_legal_holds/:file_version_legal_hold_id': {
      $get:
        | {
            input: { param: { file_version_legal_hold_id: string } }
            output: FileVersionLegalHold
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { file_version_legal_hold_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/file_version_legal_holds': {
      $get:
        | {
            input: { query: { policy_id: string; marker?: string; limit?: unknown } }
            output: FileVersionLegalHolds
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { policy_id: string; marker?: string; limit?: unknown } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/shield_information_barriers/:shield_information_barrier_id': {
      $get:
        | {
            input: { param: { shield_information_barrier_id: string } }
            output: ShieldInformationBarrier
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { shield_information_barrier_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { shield_information_barrier_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/shield_information_barriers/change_status': {
      $post:
        | {
            input: { json: { id: string; status: 'pending' | 'disabled' } }
            output: ShieldInformationBarrier
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { id: string; status: 'pending' | 'disabled' } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: { id: string; status: 'pending' | 'disabled' } }
            output: ClientError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { json: { id: string; status: 'pending' | 'disabled' } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/shield_information_barriers': {
      $get:
        | {
            input: { query: { marker?: string; limit?: unknown } }
            output: ShieldInformationBarriers
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { marker?: string; limit?: unknown } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { marker?: string; limit?: unknown } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { json: { enterprise: EnterpriseBase } }
            output: ShieldInformationBarrier
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { enterprise: EnterpriseBase } }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { enterprise: EnterpriseBase } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: { enterprise: EnterpriseBase } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/shield_information_barrier_reports': {
      $get:
        | {
            input: {
              query: { shield_information_barrier_id: string; marker?: string; limit?: unknown }
            }
            output: ShieldInformationBarrierReports
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { shield_information_barrier_id: string; marker?: string; limit?: unknown }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: { shield_information_barrier_id: string; marker?: string; limit?: unknown }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { json: ShieldInformationBarrierReference }
            output: ShieldInformationBarrierReport
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: ShieldInformationBarrierReference }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: ShieldInformationBarrierReference }
            output: ClientError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { json: ShieldInformationBarrierReference }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/shield_information_barrier_reports/:shield_information_barrier_report_id': {
      $get:
        | {
            input: { param: { shield_information_barrier_report_id: string } }
            output: ShieldInformationBarrierReport
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { shield_information_barrier_report_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { shield_information_barrier_report_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/shield_information_barrier_segments/:shield_information_barrier_segment_id': {
      $get:
        | {
            input: { param: { shield_information_barrier_segment_id: string } }
            output: ShieldInformationBarrierSegment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { shield_information_barrier_segment_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { shield_information_barrier_segment_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { shield_information_barrier_segment_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { shield_information_barrier_segment_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { shield_information_barrier_segment_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { shield_information_barrier_segment_id: string } } & {
              json: { name?: string; description?: string | null }
            }
            output: ShieldInformationBarrierSegment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { shield_information_barrier_segment_id: string } } & {
              json: { name?: string; description?: string | null }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { shield_information_barrier_segment_id: string } } & {
              json: { name?: string; description?: string | null }
            }
            output: ClientError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { shield_information_barrier_segment_id: string } } & {
              json: { name?: string; description?: string | null }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/shield_information_barrier_segments': {
      $get:
        | {
            input: {
              query: { shield_information_barrier_id: string; marker?: string; limit?: unknown }
            }
            output: ShieldInformationBarrierSegments
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { shield_information_barrier_id: string; marker?: string; limit?: unknown }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: { shield_information_barrier_id: string; marker?: string; limit?: unknown }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              json: {
                shield_information_barrier: ShieldInformationBarrierBase
                name: string
                description?: string
              }
            }
            output: ShieldInformationBarrierSegment
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                shield_information_barrier: ShieldInformationBarrierBase
                name: string
                description?: string
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              json: {
                shield_information_barrier: ShieldInformationBarrierBase
                name: string
                description?: string
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              json: {
                shield_information_barrier: ShieldInformationBarrierBase
                name: string
                description?: string
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/shield_information_barrier_segment_members/:shield_information_barrier_segment_member_id': {
      $get:
        | {
            input: { param: { shield_information_barrier_segment_member_id: string } }
            output: ShieldInformationBarrierSegmentMember
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { shield_information_barrier_segment_member_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { shield_information_barrier_segment_member_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { shield_information_barrier_segment_member_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { shield_information_barrier_segment_member_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { shield_information_barrier_segment_member_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/shield_information_barrier_segment_members': {
      $get:
        | {
            input: {
              query: {
                shield_information_barrier_segment_id: string
                marker?: string
                limit?: unknown
              }
            }
            output: ShieldInformationBarrierSegmentMembers
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                shield_information_barrier_segment_id: string
                marker?: string
                limit?: unknown
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              json: {
                type?: 'shield_information_barrier_segment_member'
                shield_information_barrier?: ShieldInformationBarrierBase
                shield_information_barrier_segment: {
                  id?: string
                  type?: 'shield_information_barrier_segment'
                }
                user: UserBase
              }
            }
            output: ShieldInformationBarrierSegmentMember
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                type?: 'shield_information_barrier_segment_member'
                shield_information_barrier?: ShieldInformationBarrierBase
                shield_information_barrier_segment: {
                  id?: string
                  type?: 'shield_information_barrier_segment'
                }
                user: UserBase
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              json: {
                type?: 'shield_information_barrier_segment_member'
                shield_information_barrier?: ShieldInformationBarrierBase
                shield_information_barrier_segment: {
                  id?: string
                  type?: 'shield_information_barrier_segment'
                }
                user: UserBase
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/shield_information_barrier_segment_restrictions/:shield_information_barrier_segment_restriction_id': {
      $get:
        | {
            input: { param: { shield_information_barrier_segment_restriction_id: string } }
            output: ShieldInformationBarrierSegmentRestriction
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { shield_information_barrier_segment_restriction_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { shield_information_barrier_segment_restriction_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { shield_information_barrier_segment_restriction_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { shield_information_barrier_segment_restriction_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { shield_information_barrier_segment_restriction_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/shield_information_barrier_segment_restrictions': {
      $get:
        | {
            input: {
              query: {
                shield_information_barrier_segment_id: string
                marker?: string
                limit?: unknown
              }
            }
            output: ShieldInformationBarrierSegmentRestrictions
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                shield_information_barrier_segment_id: string
                marker?: string
                limit?: unknown
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              json: {
                type: 'shield_information_barrier_segment_restriction'
                shield_information_barrier?: ShieldInformationBarrierBase
                shield_information_barrier_segment: {
                  id?: string
                  type?: 'shield_information_barrier_segment'
                }
                restricted_segment: { id?: string; type?: 'shield_information_barrier_segment' }
              }
            }
            output: ShieldInformationBarrierSegmentRestriction
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                type: 'shield_information_barrier_segment_restriction'
                shield_information_barrier?: ShieldInformationBarrierBase
                shield_information_barrier_segment: {
                  id?: string
                  type?: 'shield_information_barrier_segment'
                }
                restricted_segment: { id?: string; type?: 'shield_information_barrier_segment' }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              json: {
                type: 'shield_information_barrier_segment_restriction'
                shield_information_barrier?: ShieldInformationBarrierBase
                shield_information_barrier_segment: {
                  id?: string
                  type?: 'shield_information_barrier_segment'
                }
                restricted_segment: { id?: string; type?: 'shield_information_barrier_segment' }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/device_pinners/:device_pinner_id': {
      $get:
        | {
            input: { param: { device_pinner_id: string } }
            output: DevicePinner
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { device_pinner_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { device_pinner_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { device_pinner_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/enterprises/:enterprise_id/device_pinners': {
      $get:
        | {
            input: { param: { enterprise_id: string } } & {
              query: { marker?: string; limit?: unknown; direction?: 'ASC' | 'DESC' }
            }
            output: DevicePinners
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { enterprise_id: string } } & {
              query: { marker?: string; limit?: unknown; direction?: 'ASC' | 'DESC' }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/terms_of_services': {
      $get:
        | {
            input: { query: { tos_type?: 'external' | 'managed' } }
            output: TermsOfServices
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { tos_type?: 'external' | 'managed' } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              json: {
                status: 'enabled' | 'disabled'
                tos_type?: 'external' | 'managed'
                text: string
              }
            }
            output: TermsOfService
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                status: 'enabled' | 'disabled'
                tos_type?: 'external' | 'managed'
                text: string
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/terms_of_services/:terms_of_service_id': {
      $get:
        | {
            input: { param: { terms_of_service_id: string } }
            output: TermsOfService
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { terms_of_service_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { terms_of_service_id: string } } & {
              json: { status: 'enabled' | 'disabled'; text: string }
            }
            output: TermsOfService
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { terms_of_service_id: string } } & {
              json: { status: 'enabled' | 'disabled'; text: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/terms_of_service_user_statuses': {
      $get:
        | {
            input: { query: { tos_id: string; user_id?: string } }
            output: TermsOfServiceUserStatuses
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { tos_id: string; user_id?: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              json: {
                tos: { type: 'terms_of_service'; id: string }
                user: { type: 'user'; id: string }
                is_accepted: boolean
              }
            }
            output: TermsOfServiceUserStatus
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                tos: { type: 'terms_of_service'; id: string }
                user: { type: 'user'; id: string }
                is_accepted: boolean
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/terms_of_service_user_statuses/:terms_of_service_user_status_id': {
      $put:
        | {
            input: { param: { terms_of_service_user_status_id: string } } & {
              json: { is_accepted: boolean }
            }
            output: TermsOfServiceUserStatus
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { terms_of_service_user_status_id: string } } & {
              json: { is_accepted: boolean }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/collaboration_whitelist_entries': {
      $get:
        | {
            input: { query: { marker?: string; limit?: unknown } }
            output: CollaborationAllowlistEntries
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { marker?: string; limit?: unknown } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { json: { domain: string; direction: 'inbound' | 'outbound' | 'both' } }
            output: CollaborationAllowlistEntry
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { domain: string; direction: 'inbound' | 'outbound' | 'both' } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/collaboration_whitelist_entries/:collaboration_whitelist_entry_id': {
      $get:
        | {
            input: { param: { collaboration_whitelist_entry_id: string } }
            output: CollaborationAllowlistEntry
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { collaboration_whitelist_entry_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { collaboration_whitelist_entry_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { collaboration_whitelist_entry_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/collaboration_whitelist_exempt_targets': {
      $get:
        | {
            input: { query: { marker?: string; limit?: unknown } }
            output: CollaborationAllowlistExemptTargets
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { marker?: string; limit?: unknown } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { json: { user: { id: string } } }
            output: CollaborationAllowlistExemptTarget
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { user: { id: string } } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/collaboration_whitelist_exempt_targets/:collaboration_whitelist_exempt_target_id': {
      $get:
        | {
            input: { param: { collaboration_whitelist_exempt_target_id: string } }
            output: CollaborationAllowlistExemptTarget
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { collaboration_whitelist_exempt_target_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { collaboration_whitelist_exempt_target_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { collaboration_whitelist_exempt_target_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/storage_policies': {
      $get:
        | {
            input: { query: { fields?: unknown; marker?: string; limit?: unknown } }
            output: StoragePolicies
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { fields?: unknown; marker?: string; limit?: unknown } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/storage_policies/:storage_policy_id': {
      $get:
        | {
            input: { param: { storage_policy_id: string } }
            output: StoragePolicy
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { storage_policy_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/storage_policy_assignments': {
      $get:
        | {
            input: {
              query: {
                marker?: string
                resolved_for_type: 'user' | 'enterprise'
                resolved_for_id: string
              }
            }
            output: StoragePolicyAssignments
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                marker?: string
                resolved_for_type: 'user' | 'enterprise'
                resolved_for_id: string
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              json: {
                storage_policy: { type: 'storage_policy'; id: string }
                assigned_to: { type: 'user' | 'enterprise'; id: string }
              }
            }
            output: StoragePolicyAssignment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                storage_policy: { type: 'storage_policy'; id: string }
                assigned_to: { type: 'user' | 'enterprise'; id: string }
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/storage_policy_assignments/:storage_policy_assignment_id': {
      $get:
        | {
            input: { param: { storage_policy_assignment_id: string } }
            output: StoragePolicyAssignment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { storage_policy_assignment_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { storage_policy_assignment_id: string } } & {
              json: { storage_policy: { type: 'storage_policy'; id: string } }
            }
            output: StoragePolicyAssignment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { storage_policy_assignment_id: string } } & {
              json: { storage_policy: { type: 'storage_policy'; id: string } }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { storage_policy_assignment_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { storage_policy_assignment_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/zip_downloads': {
      $post:
        | {
            input: { json: ZipDownloadRequest }
            output: ZipDownload
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: ZipDownloadRequest }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: ZipDownloadRequest }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: ZipDownloadRequest }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: ZipDownloadRequest }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/zip_downloads/:zip_download_id/content': {
      $get:
        | {
            input: { param: { zip_download_id: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { zip_download_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { zip_download_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { zip_download_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/zip_downloads/:zip_download_id/status': {
      $get:
        | {
            input: { param: { zip_download_id: string } }
            output: ZipDownloadStatus
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { zip_download_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { zip_download_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { zip_download_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { zip_download_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sign_requests/:sign_request_id/cancel': {
      $post:
        | {
            input: { param: { sign_request_id: string } } & { json: SignRequestCancelRequest }
            output: SignRequest
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { sign_request_id: string } } & { json: SignRequestCancelRequest }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { sign_request_id: string } } & { json: SignRequestCancelRequest }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sign_requests/:sign_request_id/resend': {
      $post:
        | {
            input: { param: { sign_request_id: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { sign_request_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { sign_request_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sign_requests/:sign_request_id': {
      $get:
        | {
            input: { param: { sign_request_id: string } }
            output: SignRequest
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { sign_request_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { sign_request_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sign_requests': {
      $get:
        | {
            input: {
              query: {
                marker?: string
                limit?: unknown
                senders?: unknown
                shared_requests?: string
              }
            }
            output: SignRequests
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                marker?: string
                limit?: unknown
                senders?: unknown
                shared_requests?: string
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { json: SignRequestCreateRequest }
            output: SignRequest
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: SignRequestCreateRequest }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/workflows': {
      $get:
        | {
            input: {
              query: { folder_id: string; trigger_type?: string; limit?: unknown; marker?: string }
            }
            output: Workflows
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { folder_id: string; trigger_type?: string; limit?: unknown; marker?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: { folder_id: string; trigger_type?: string; limit?: unknown; marker?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: { folder_id: string; trigger_type?: string; limit?: unknown; marker?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/workflows/:workflow_id/start': {
      $post:
        | {
            input: { param: { workflow_id: string } } & {
              json: {
                type?: 'workflow_parameters'
                flow: { type?: string; id?: string }
                files: { type?: 'file'; id?: string }[]
                folder: { type?: 'folder'; id?: string }
                outcomes?: Outcome[]
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { workflow_id: string } } & {
              json: {
                type?: 'workflow_parameters'
                flow: { type?: string; id?: string }
                files: { type?: 'file'; id?: string }[]
                folder: { type?: 'folder'; id?: string }
                outcomes?: Outcome[]
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workflow_id: string } } & {
              json: {
                type?: 'workflow_parameters'
                flow: { type?: string; id?: string }
                files: { type?: 'file'; id?: string }[]
                folder: { type?: 'folder'; id?: string }
                outcomes?: Outcome[]
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workflow_id: string } } & {
              json: {
                type?: 'workflow_parameters'
                flow: { type?: string; id?: string }
                files: { type?: 'file'; id?: string }[]
                folder: { type?: 'folder'; id?: string }
                outcomes?: Outcome[]
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workflow_id: string } } & {
              json: {
                type?: 'workflow_parameters'
                flow: { type?: string; id?: string }
                files: { type?: 'file'; id?: string }[]
                folder: { type?: 'folder'; id?: string }
                outcomes?: Outcome[]
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sign_templates': {
      $get:
        | {
            input: { query: { marker?: string; limit?: unknown } }
            output: SignTemplates
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { marker?: string; limit?: unknown } }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { marker?: string; limit?: unknown } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sign_templates/:template_id': {
      $get:
        | {
            input: { param: { template_id: string } }
            output: SignTemplate
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { template_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { template_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { template_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/integration_mappings/slack': {
      $get:
        | {
            input: {
              query: {
                marker?: string
                limit?: unknown
                partner_item_type?: 'channel'
                partner_item_id?: string
                box_item_id?: string
                box_item_type?: 'folder'
                is_manually_created?: string
              }
            }
            output: IntegrationMappings
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                marker?: string
                limit?: unknown
                partner_item_type?: 'channel'
                partner_item_id?: string
                box_item_id?: string
                box_item_type?: 'folder'
                is_manually_created?: string
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                marker?: string
                limit?: unknown
                partner_item_type?: 'channel'
                partner_item_id?: string
                box_item_id?: string
                box_item_type?: 'folder'
                is_manually_created?: string
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                marker?: string
                limit?: unknown
                partner_item_type?: 'channel'
                partner_item_id?: string
                box_item_id?: string
                box_item_type?: 'folder'
                is_manually_created?: string
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { json: IntegrationMappingSlackCreateRequest }
            output: IntegrationMapping
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: IntegrationMappingSlackCreateRequest }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: IntegrationMappingSlackCreateRequest }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: IntegrationMappingSlackCreateRequest }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/integration_mappings/slack/:integration_mapping_id': {
      $put:
        | {
            input: { param: { integration_mapping_id: string } } & {
              json: {
                box_item?: IntegrationMappingBoxItemSlack
                options?: IntegrationMappingSlackOptions
              }
            }
            output: IntegrationMapping
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { integration_mapping_id: string } } & {
              json: {
                box_item?: IntegrationMappingBoxItemSlack
                options?: IntegrationMappingSlackOptions
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { integration_mapping_id: string } } & {
              json: {
                box_item?: IntegrationMappingBoxItemSlack
                options?: IntegrationMappingSlackOptions
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { integration_mapping_id: string } } & {
              json: {
                box_item?: IntegrationMappingBoxItemSlack
                options?: IntegrationMappingSlackOptions
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { integration_mapping_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { integration_mapping_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { integration_mapping_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/integration_mappings/teams': {
      $get:
        | {
            input: {
              query: {
                partner_item_type?: 'channel' | 'team'
                partner_item_id?: string
                box_item_id?: string
                box_item_type?: 'folder'
              }
            }
            output: IntegrationMappingsTeams
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                partner_item_type?: 'channel' | 'team'
                partner_item_id?: string
                box_item_id?: string
                box_item_type?: 'folder'
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                partner_item_type?: 'channel' | 'team'
                partner_item_id?: string
                box_item_id?: string
                box_item_type?: 'folder'
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                partner_item_type?: 'channel' | 'team'
                partner_item_id?: string
                box_item_id?: string
                box_item_type?: 'folder'
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { json: IntegrationMappingTeamsCreateRequest }
            output: IntegrationMappingTeams
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: IntegrationMappingTeamsCreateRequest }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: IntegrationMappingTeamsCreateRequest }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: IntegrationMappingTeamsCreateRequest }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/integration_mappings/teams/:integration_mapping_id': {
      $put:
        | {
            input: { param: { integration_mapping_id: string } } & {
              json: { box_item?: FolderReference }
            }
            output: IntegrationMappingTeams
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { integration_mapping_id: string } } & {
              json: { box_item?: FolderReference }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { integration_mapping_id: string } } & {
              json: { box_item?: FolderReference }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { integration_mapping_id: string } } & {
              json: { box_item?: FolderReference }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { integration_mapping_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { integration_mapping_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { integration_mapping_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/ai/ask': {
      $post:
        | { input: { json: AiAsk }; output: AiResponseFull; outputFormat: 'json'; status: 200 }
        | { input: { json: AiAsk }; output: {}; outputFormat: string; status: 204 }
        | { input: { json: AiAsk }; output: ClientError; outputFormat: 'json'; status: 500 }
        | { input: { json: AiAsk }; output: ClientError; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/ai/text_gen': {
      $post:
        | { input: { json: AiTextGen }; output: AiResponse; outputFormat: 'json'; status: 200 }
        | { input: { json: AiTextGen }; output: ClientError; outputFormat: 'json'; status: 500 }
        | { input: { json: AiTextGen }; output: ClientError; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/ai_agent_default': {
      $get:
        | {
            input: {
              query: {
                mode: 'ask' | 'text_gen' | 'extract' | 'extract_structured'
                language?: string
                model?: string
              }
            }
            output: AiAgent
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                mode: 'ask' | 'text_gen' | 'extract' | 'extract_structured'
                language?: string
                model?: string
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 500
          }
        | {
            input: {
              query: {
                mode: 'ask' | 'text_gen' | 'extract' | 'extract_structured'
                language?: string
                model?: string
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/ai/extract': {
      $post:
        | { input: { json: AiExtract }; output: AiResponse; outputFormat: 'json'; status: 200 }
        | { input: { json: AiExtract }; output: ClientError; outputFormat: 'json'; status: 422 }
        | { input: { json: AiExtract }; output: ClientError; outputFormat: 'json'; status: 500 }
        | { input: { json: AiExtract }; output: ClientError; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/ai/extract_structured': {
      $post:
        | {
            input: { json: AiExtractStructured }
            output: AiExtractStructuredResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: AiExtractStructured }
            output: ClientError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { json: AiExtractStructured }
            output: ClientError
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { json: AiExtractStructured }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/ai_agents': {
      $get:
        | {
            input: {
              query: {
                mode?: unknown
                fields?: unknown
                agent_state?: unknown
                include_box_default?: string
                marker?: string
                limit?: unknown
              }
            }
            output: AiMultipleAgentResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                mode?: unknown
                fields?: unknown
                agent_state?: unknown
                include_box_default?: string
                marker?: string
                limit?: unknown
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                mode?: unknown
                fields?: unknown
                agent_state?: unknown
                include_box_default?: string
                marker?: string
                limit?: unknown
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { json: CreateAiAgent }
            output: AiSingleAgentResponseFull
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: CreateAiAgent }; output: ClientError; outputFormat: 'json'; status: 400 }
        | { input: { json: CreateAiAgent }; output: ClientError; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/ai_agents/:agent_id': {
      $put:
        | {
            input: { param: { agent_id: string } } & { json: CreateAiAgent }
            output: AiSingleAgentResponseFull
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & { json: CreateAiAgent }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { agent_id: string } } & { json: CreateAiAgent }
            output: ClientError
            outputFormat: 'json'
            status: 500
          }
      $get:
        | {
            input: { param: { agent_id: string } } & { query: { fields?: unknown } }
            output: AiSingleAgentResponseFull
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: string } } & { query: { fields?: unknown } }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { agent_id: string } } & { query: { fields?: unknown } }
            output: ClientError
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | { input: { param: { agent_id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { agent_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { agent_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { agent_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/metadata_taxonomies': {
      $post:
        | {
            input: { json: { key?: string; displayName: string; namespace: string } }
            output: MetadataTaxonomy
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { key?: string; displayName: string; namespace: string } }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { key?: string; displayName: string; namespace: string } }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: { key?: string; displayName: string; namespace: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/metadata_taxonomies/:namespace': {
      $get:
        | {
            input: { param: { namespace: string } } & {
              query: { marker?: string; limit?: unknown }
            }
            output: MetadataTaxonomies
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { namespace: string } } & {
              query: { marker?: string; limit?: unknown }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { namespace: string } } & {
              query: { marker?: string; limit?: unknown }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/metadata_taxonomies/:namespace/:taxonomy_key': {
      $get:
        | {
            input: { param: { namespace: string; taxonomy_key: string } }
            output: MetadataTaxonomy
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string } }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { namespace: string; taxonomy_key: string } } & {
              json: { displayName: string }
            }
            output: MetadataTaxonomy
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string } } & {
              json: { displayName: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string } } & {
              json: { displayName: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string } } & {
              json: { displayName: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { namespace: string; taxonomy_key: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string } }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string } }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/metadata_taxonomies/:namespace/:taxonomy_key/levels': {
      $post:
        | {
            input: { param: { namespace: string; taxonomy_key: string } } & {
              json: MetadataTaxonomyLevel[]
            }
            output: MetadataTaxonomyLevels
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string } } & {
              json: MetadataTaxonomyLevel[]
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string } } & {
              json: MetadataTaxonomyLevel[]
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string } } & {
              json: MetadataTaxonomyLevel[]
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/metadata_taxonomies/:namespace/:taxonomy_key/levels/:level_index': {
      $patch:
        | {
            input: { param: { namespace: string; taxonomy_key: string; level_index: unknown } } & {
              json: { displayName: string; description?: string }
            }
            output: MetadataTaxonomyLevel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string; level_index: unknown } } & {
              json: { displayName: string; description?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string; level_index: unknown } } & {
              json: { displayName: string; description?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string; level_index: unknown } } & {
              json: { displayName: string; description?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/metadata_taxonomies/:namespace/:taxonomy_key/levels:append': {
      $post:
        | {
            input: { param: { namespace: string; taxonomy_key: string } } & {
              json: { displayName: string; description?: string }
            }
            output: MetadataTaxonomyLevels
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string } } & {
              json: { displayName: string; description?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string } } & {
              json: { displayName: string; description?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string } } & {
              json: { displayName: string; description?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/metadata_taxonomies/:namespace/:taxonomy_key/levels:trim': {
      $post:
        | {
            input: { param: { namespace: string; taxonomy_key: string } }
            output: MetadataTaxonomyLevels
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string } }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string } }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes': {
      $get:
        | {
            input: { param: { namespace: string; taxonomy_key: string } } & {
              query: {
                level?: unknown
                parent?: unknown
                ancestor?: unknown
                query?: string
                'include-total-result-count'?: string
                marker?: string
                limit?: unknown
              }
            }
            output: MetadataTaxonomyNodes
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string } } & {
              query: {
                level?: unknown
                parent?: unknown
                ancestor?: unknown
                query?: string
                'include-total-result-count'?: string
                marker?: string
                limit?: unknown
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string } } & {
              query: {
                level?: unknown
                parent?: unknown
                ancestor?: unknown
                query?: string
                'include-total-result-count'?: string
                marker?: string
                limit?: unknown
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { namespace: string; taxonomy_key: string } } & {
              json: { displayName: string; level: number; parentId?: string }
            }
            output: MetadataTaxonomyNode
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string } } & {
              json: { displayName: string; level: number; parentId?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string } } & {
              json: { displayName: string; level: number; parentId?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string } } & {
              json: { displayName: string; level: number; parentId?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes/:node_id': {
      $get:
        | {
            input: { param: { namespace: string; taxonomy_key: string; node_id: string } }
            output: MetadataTaxonomyNode
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string; node_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string; node_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string; node_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { namespace: string; taxonomy_key: string; node_id: string } } & {
              json: { displayName?: string }
            }
            output: MetadataTaxonomyNode
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string; node_id: string } } & {
              json: { displayName?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string; node_id: string } } & {
              json: { displayName?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string; node_id: string } } & {
              json: { displayName?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { namespace: string; taxonomy_key: string; node_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string; node_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string; node_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string; node_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { namespace: string; taxonomy_key: string; node_id: string } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/metadata_templates/:namespace/:template_key/fields/:field_key/options': {
      $get:
        | {
            input: { param: { namespace: string; template_key: string; field_key: string } } & {
              query: {
                level?: unknown
                parent?: unknown
                ancestor?: unknown
                query?: string
                'include-total-result-count'?: string
                'only-selectable-options'?: string
                marker?: string
                limit?: unknown
              }
            }
            output: MetadataTaxonomyNodes
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { namespace: string; template_key: string; field_key: string } } & {
              query: {
                level?: unknown
                parent?: unknown
                ancestor?: unknown
                query?: string
                'include-total-result-count'?: string
                'only-selectable-options'?: string
                marker?: string
                limit?: unknown
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { namespace: string; template_key: string; field_key: string } } & {
              query: {
                level?: unknown
                parent?: unknown
                ancestor?: unknown
                query?: string
                'include-total-result-count'?: string
                'only-selectable-options'?: string
                marker?: string
                limit?: unknown
              }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  },
  '/'
>
export default routes
