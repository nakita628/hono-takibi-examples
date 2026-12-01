type FileReference = { type: 'file'; id: string }
type DocGenTemplateCreateRequest = { file: FileReference }
type DocGenTemplateBase = { file?: FileReference }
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
type DocGenTemplate = DocGenTemplateBase & { file_name?: string | null }
type DocGenTemplates = {
  limit?: bigint
  next_marker?: string | null
  prev_marker?: string | null
} & { entries?: DocGenTemplate[] }
type DocGenTag = {
  tag_content: string
  tag_type: 'text' | 'arithmetic' | 'conditional' | 'for-loop' | 'table-loop' | 'image'
  json_paths: string[]
}
type DocGenTags = { limit?: bigint; next_marker?: string | null; prev_marker?: string | null } & {
  entries?: DocGenTag[]
}
type DocGenTagsProcessingMessage = { message: string }
type DocGenJobBase = { id: string; type: 'docgen_job' }
type DocGenBatchBase = { id: string; type: 'docgen_batch' }
type FileVersionBase = { id: string; type: 'file_version' }
type DocGenJob = DocGenJobBase & {
  external_id?: string
  batch?: DocGenBatchBase
  template_file?: FileReference
  template_file_version?: FileVersionBase
  output_file?: FileReference | ({} | null)
  output_file_version?: FileVersionBase | ({} | null)
  status?: 'submitted' | 'completed' | 'failed' | 'completed_with_error' | 'pending'
  output_type?: string
  failures?: { errors: string[]; warnings: string[] } | null
}
type UserBase = { id: string; type: 'user' }
type EnterpriseReference = { id?: string; type?: 'enterprise' }
type DocGenJobFull = DocGenJob & {
  created_at?: string
  created_by?: UserBase
  enterprise?: EnterpriseReference
  source?: string
}
type DocGenJobsFull = {
  limit?: bigint
  next_marker?: string | null
  prev_marker?: string | null
} & { entries?: DocGenJobFull[] }
type DocGenJobs = { limit?: bigint; next_marker?: string | null; prev_marker?: string | null } & {
  entries?: DocGenJob[]
}
type DocGenDocumentGenerationData = {
  generated_file_name: string
  user_input: { [key: string]: any }
  external_id?: string
}
type DocGenBatchCreateRequest = {
  file: FileReference
  file_version?: FileVersionBase
  input_source: string
  destination_folder: { type: 'folder'; id: string }
  output_type: string
  document_generation_data: DocGenDocumentGenerationData[]
}
type EnterpriseConfigurationItem = { is_used?: boolean }
type EnterpriseConfigurationItemBoolean = EnterpriseConfigurationItem & { value?: boolean | null }
type EnterpriseConfigurationItemString = EnterpriseConfigurationItem & { value?: string | null }
type EnterpriseConfigurationItemInteger = EnterpriseConfigurationItem & { value?: number | null }
type ExternalCollabSecuritySettings = {
  denylist_domains?: string[]
  denylist_emails?: string[]
  allowlist_domains?: string[]
  allowlist_emails?: string[]
  state?: string | null
  scheduled_status?: string | null
  scheduled_at?: string | null
  factor_type_settings?: string | null
}
type KeysafeSettings = {
  keysafe_enabled?: boolean
  cloud_provider?: string | null
  key_id?: string | null
  account_id?: string | null
  location_id?: string | null
  project_id?: string | null
  keyring_id?: string | null
}
type CustomSessionDurationGroupItem = { id?: string; name?: string }
type EnterpriseConfigurationSecurity = {
  is_managed_user_signup_enabled?: EnterpriseConfigurationItemBoolean
  is_managed_user_signup_notification_enabled?: EnterpriseConfigurationItemBoolean
  is_managed_user_signup_corporate_email_enabled?: EnterpriseConfigurationItemBoolean
  is_new_user_notification_daily_digest_enabled?: EnterpriseConfigurationItemBoolean
  is_managed_user_email_change_disabled?: EnterpriseConfigurationItemBoolean
  is_multi_factor_auth_required?: EnterpriseConfigurationItemBoolean
  is_weak_password_prevention_enabled?: EnterpriseConfigurationItemBoolean
  is_password_leak_detection_enabled?: EnterpriseConfigurationItemBoolean
  last_password_reset_at?: EnterpriseConfigurationItem & { value?: string | null }
  is_password_request_notification_enabled?: EnterpriseConfigurationItemBoolean
  is_password_change_notification_enabled?: EnterpriseConfigurationItemBoolean
  is_strong_password_for_ext_collab_enabled?: EnterpriseConfigurationItemBoolean
  is_managed_user_migration_disabled?: EnterpriseConfigurationItemBoolean
  join_link?: EnterpriseConfigurationItemString
  join_url?: EnterpriseConfigurationItemString
  failed_login_attempts_to_trigger_admin_notification?: EnterpriseConfigurationItemInteger
  password_min_length?: EnterpriseConfigurationItemInteger
  password_min_uppercase_characters?: EnterpriseConfigurationItemInteger
  password_min_numeric_characters?: EnterpriseConfigurationItemInteger
  password_min_special_characters?: EnterpriseConfigurationItemInteger
  password_reset_frequency?: EnterpriseConfigurationItemString
  previous_password_reuse_limit?: EnterpriseConfigurationItemString
  session_duration?: EnterpriseConfigurationItemString
  external_collab_multi_factor_auth_settings?: EnterpriseConfigurationItem & {
    value?: ExternalCollabSecuritySettings | ({} | null)
  }
  keysafe?: EnterpriseConfigurationItem & { value?: KeysafeSettings | ({} | null) }
  is_custom_session_duration_enabled?: EnterpriseConfigurationItemBoolean
  custom_session_duration_value?: EnterpriseConfigurationItemString
  custom_session_duration_groups?: EnterpriseConfigurationItem & {
    value?: CustomSessionDurationGroupItem[]
  }
  multi_factor_auth_type?: EnterpriseConfigurationItemString
  enforced_mfa_frequency?: EnterpriseConfigurationItem & {
    value?: { days?: number | null; hours?: number | null }
  }
}
type UserOrGroupReference = { type?: 'user' | 'group'; id?: string }
type EnterpriseFeatureSetting = {
  id?: string | null
  feature?: { id?: string | null }
  state?: string | null
  can_configure?: boolean | null
  is_configured?: boolean | null
  allowlist?: UserOrGroupReference[] | null
  denylist?: UserOrGroupReference[] | null
}
type EnterpriseFeatureSettingsItem = EnterpriseConfigurationItem & {
  value?: EnterpriseFeatureSetting
}
type SharedLinkPermissions = {
  shared_links_option?: string | null
  default_shared_link_type?: string | null
  notes_shared_link_option?: string | null
  default_notes_shared_link_type?: string | null
}
type CollaborationPermissions = {
  is_co_owner_role_enabled?: boolean
  is_editor_role_enabled?: boolean
  is_previewer_role_enabled?: boolean
  is_previewer_uploader_role_enabled?: boolean
  is_uploader_role_enabled?: boolean
  is_viewer_role_enabled?: boolean
  is_viewer_uploader_role_enabled?: boolean
}
type ListUser = { id?: number | null; name?: string | null; email?: string | null }
type EnterpriseConfigurationContentAndSharing = {
  enterprise_feature_settings?: EnterpriseFeatureSettingsItem[]
  sharing_item_type?: EnterpriseConfigurationItemString
  shared_link_company_definition?: EnterpriseConfigurationItemString
  shared_link_access?: EnterpriseConfigurationItemString
  shared_link_default_access?: EnterpriseConfigurationItemString
  shared_link_default_permissions_selected?: EnterpriseConfigurationItem & {
    value?: SharedLinkPermissions
  }
  is_open_custom_urls_disabled?: EnterpriseConfigurationItemBoolean
  is_custom_domain_hidden_in_shared_link?: EnterpriseConfigurationItemBoolean
  collaboration_permissions?: EnterpriseConfigurationItem & { value?: CollaborationPermissions }
  default_collaboration_role?: EnterpriseConfigurationItemString
  is_invite_privilege_restricted?: EnterpriseConfigurationItemBoolean
  collaboration_restrictions?: EnterpriseConfigurationItem & { value?: string[] }
  is_collaborator_invite_links_disabled?: EnterpriseConfigurationItemBoolean
  is_invite_group_collaborator_disabled?: EnterpriseConfigurationItemBoolean
  is_ownership_transfer_restricted?: EnterpriseConfigurationItemBoolean
  external_collaboration_status?: EnterpriseConfigurationItem & { value?: string | null }
  external_collaboration_allowlist_users?: EnterpriseConfigurationItem & { value?: ListUser[] }
  is_watermarking_enterprise_feature_enabled?: EnterpriseConfigurationItemBoolean
  is_root_content_creation_restricted?: EnterpriseConfigurationItemBoolean
  is_tag_creation_restricted?: EnterpriseConfigurationItemBoolean
  tag_creation_restriction?: EnterpriseConfigurationItemString
  is_email_uploads_enabled?: EnterpriseConfigurationItemBoolean
  is_custom_settings_enabled?: EnterpriseConfigurationItemBoolean
  is_forms_login_required?: EnterpriseConfigurationItemBoolean
  is_forms_branding_default_enabled?: EnterpriseConfigurationItemBoolean
  is_cc_free_trial_active?: EnterpriseConfigurationItemBoolean
  is_file_request_editors_allowed?: EnterpriseConfigurationItemBoolean
  is_file_request_branding_default_enabled?: EnterpriseConfigurationItemBoolean
  is_file_request_login_required?: EnterpriseConfigurationItemBoolean
  is_shared_links_expiration_enabled?: EnterpriseConfigurationItemBoolean
  shared_links_expiration_days?: EnterpriseConfigurationItemInteger
  is_public_shared_links_expiration_enabled?: EnterpriseConfigurationItemBoolean
  public_shared_links_expiration_days?: EnterpriseConfigurationItemInteger
  shared_expiration_target?: EnterpriseConfigurationItemString
  is_shared_links_expiration_notification_enabled?: EnterpriseConfigurationItemBoolean
  shared_links_expiration_notification_days?: EnterpriseConfigurationItemInteger
  is_shared_links_expiration_notification_prevented?: EnterpriseConfigurationItemBoolean
  is_auto_delete_enabled?: EnterpriseConfigurationItemBoolean
  auto_delete_days?: EnterpriseConfigurationItemInteger
  is_auto_delete_expiration_modification_prevented?: EnterpriseConfigurationItemBoolean
  auto_delete_target?: EnterpriseConfigurationItemString
  is_collaboration_expiration_enabled?: EnterpriseConfigurationItemBoolean
  collaboration_expiration_days?: EnterpriseConfigurationItemInteger
  is_collaboration_expiration_modification_prevented?: EnterpriseConfigurationItemBoolean
  is_collaboration_expiration_notification_enabled?: EnterpriseConfigurationItemBoolean
  collaboration_expiration_target?: EnterpriseConfigurationItemString
  trash_auto_clear_time?: EnterpriseConfigurationItemInteger
  permanent_deletion_access?: EnterpriseConfigurationItemString
  permanent_deletion_allowlist_users?: EnterpriseConfigurationItem & { value?: ListUser[] }
}
type UserTrackingCode = { id?: bigint | null; name?: string | null }
type EnterpriseConfigurationUserSettings = {
  enterprise_feature_settings?: EnterpriseFeatureSettingsItem[]
  user_invites_expiration_time_frame?: EnterpriseConfigurationItemString
  is_username_change_restricted?: EnterpriseConfigurationItemBoolean
  is_box_sync_restricted_for_new_users?: EnterpriseConfigurationItemBoolean
  is_view_all_users_enabled_for_new_users?: EnterpriseConfigurationItemBoolean
  is_device_limit_exemption_enabled_for_new_users?: EnterpriseConfigurationItemBoolean
  is_external_collaboration_restricted_for_new_users?: EnterpriseConfigurationItemBoolean
  is_unlimited_storage_enabled_for_new_users?: EnterpriseConfigurationItemBoolean
  new_user_default_storage_limit?: EnterpriseConfigurationItemInteger
  new_user_default_timezone?: EnterpriseConfigurationItemString
  new_user_default_language?: EnterpriseConfigurationItemString
  is_enterprise_sso_required?: EnterpriseConfigurationItemBoolean
  is_enterprise_sso_in_testing?: EnterpriseConfigurationItemBoolean
  is_sso_auto_add_groups_enabled?: EnterpriseConfigurationItemBoolean
  is_sso_auto_add_user_to_groups_enabled?: EnterpriseConfigurationItemBoolean
  is_sso_auto_remove_user_from_groups_enabled?: EnterpriseConfigurationItemBoolean
  user_tracking_codes?: EnterpriseConfigurationItem & { value?: UserTrackingCode[] }
  number_of_user_tracking_codes_remaining?: EnterpriseConfigurationItemInteger
  is_instant_login_restricted?: EnterpriseConfigurationItemBoolean
}
type ShieldRuleItem = {
  id?: string
  type?: 'shield_rule'
  rule_category?: string
  name?: string
  description?: string
  priority?: 'informational' | 'low' | 'medium' | 'high' | 'critical'
  created_at?: string
  modified_at?: string
}
type EnterpriseConfigurationShield = { shield_rules?: ShieldRuleItem[] }
type EnterpriseConfiguration = {
  id?: string
  type?: 'enterprise_configuration'
  security?: EnterpriseConfigurationSecurity | ({} | null)
  content_and_sharing?: EnterpriseConfigurationContentAndSharing | ({} | null)
  user_settings?: EnterpriseConfigurationUserSettings | ({} | null)
  shield?: EnterpriseConfigurationShield | ({} | null)
}
type HubBase = { id: string; type: 'hubs' }
type UserMini = UserBase & { name?: string; login?: string }
type Hub = HubBase & {
  title?: string
  description?: string
  created_at?: string
  updated_at?: string
  created_by?: UserMini
  updated_by?: UserMini
  view_count?: number
  is_ai_enabled?: boolean
  is_collaboration_restricted_to_enterprise?: boolean
  can_non_owners_invite?: boolean
  can_shared_link_be_created?: boolean
  can_public_shared_link_be_created?: boolean
  copy_hub_access?: 'all' | 'company' | 'none'
}
type Hubs = { entries?: Hub[] } & { limit?: bigint; next_marker?: string | null }
type HubCreateRequest = { title: string; description?: string }
type HubUpdateRequest = {
  title?: string
  description?: string
  is_ai_enabled?: boolean
  is_collaboration_restricted_to_enterprise?: boolean
  can_non_owners_invite?: boolean
  can_shared_link_be_created?: boolean
  can_public_shared_link_be_created?: boolean
  copy_hub_access?: 'all' | 'company' | 'none'
}
type HubCopyRequest = { title?: string; description?: string; include_items?: boolean }
type HubCollaborationUser = UserBase & { name?: string; login?: string }
type GroupBase = { id: string; type: 'group' }
type GroupMini = GroupBase & { name?: string; group_type?: 'managed_group' | 'all_users_group' }
type HubAccessGrantee = HubCollaborationUser | GroupMini
type TermsOfServiceBase = { id: string; type: 'terms_of_service' }
type HubCollaboration = {
  id: string
  type: 'hub_collaboration'
  hub?: HubBase
  accessible_by?: HubAccessGrantee
  role?: string
  status?: 'accepted' | 'pending' | 'rejected'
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
type HubCollaborations = { entries?: HubCollaboration[] } & {
  limit?: bigint
  next_marker?: string | null
}
type HubCollaborationCreateRequest = {
  hub: { type: 'hubs'; id: string }
  accessible_by: { type: string; id?: string; login?: string }
  role: string
}
type HubCollaborationUpdateRequest = { role?: string }
type HubItem = { id: string; type: 'file' | 'folder' | 'web_link'; name: string }
type HubItems = { entries?: HubItem[] } & { limit?: bigint; next_marker?: string | null }
type FolderReference = { type: 'folder'; id: string }
type WeblinkReference = { type: 'web_link'; id: string }
type HubItemReference = FileReference | FolderReference | WeblinkReference
type HubItemOperation = { action: 'add' | 'remove'; item: HubItemReference; parent_id?: string }
type HubItemsManageRequest = { operations?: HubItemOperation[] }
type HubItemOperationResult = {
  action?: string
  item?: HubItemReference
  parent_id?: string
  status?: number
  error?: string
}
type HubItemsManageResponse = { operations: HubItemOperationResult[] }
type HubDocumentPage = {
  id: string
  type: string
  parent_id?: string | null
  title_fragment: string
}
type HubDocumentPages = { entries: HubDocumentPage[]; type: 'document_pages' } & {
  limit?: bigint
  next_marker?: string | null
}
type HubDocumentBlock = { id: string; parent_id?: string | null }
type HubParagraphTextBlock = HubDocumentBlock & { type?: 'paragraph'; fragment?: string }
type HubSectionTitleTextBlock = HubDocumentBlock & { type?: 'section_title'; fragment?: string }
type HubCalloutBoxTextBlock = HubDocumentBlock & { type?: 'callout_box'; fragment?: string }
type HubItemListBlock = HubDocumentBlock & { type?: 'item_list' }
type HubDividerBlock = HubDocumentBlock & { type?: 'divider' }
type HubDocumentBlockEntry =
  | HubParagraphTextBlock
  | HubSectionTitleTextBlock
  | HubCalloutBoxTextBlock
  | HubItemListBlock
  | HubDividerBlock
type HubDocumentBlocks = { entries: HubDocumentBlockEntry[]; type: 'document_blocks' } & {
  limit?: bigint
  next_marker?: string | null
}
type ShieldListMini = { id: string; type: 'shield_list'; name: string; content: { type?: string } }
type ShieldLists = { entries?: ShieldListMini[] }
type ShieldListContentCountry = { type: 'country'; country_codes: string[] }
type ShieldListContentDomain = { type: 'domain'; domains: string[] }
type ShieldListContentEmail = { type: 'email'; email_addresses: string[] }
type ShieldListContentIp = { type: 'ip'; ip_addresses: string[] }
type ShieldListContentRequest =
  | ShieldListContentCountry
  | ShieldListContentDomain
  | ShieldListContentEmail
  | ShieldListContentIp
type ShieldListsCreate = { name: string; description?: string; content: ShieldListContentRequest }
type ShieldListContentIntegration = { type: 'integration'; integrations: { id?: string }[] }
type ShieldListContent =
  | ShieldListContentCountry
  | ShieldListContentDomain
  | ShieldListContentEmail
  | ShieldListContentIp
  | ShieldListContentIntegration
type ShieldList = {
  id: string
  type: string
  name: string
  enterprise: EnterpriseReference
  description?: string
  created_at: string
  updated_at: string
  content: ShieldListContent
}
type ShieldListsUpdate = { name: string; description?: string; content: ShieldListContentRequest }
type Archive = {
  id: string
  type: 'archive'
  name: string
  size: bigint
  description: string | null
  owned_by: { id: string; type: string }
}
type Archives = { entries?: Archive[] } & { limit?: bigint; next_marker?: string | null }
type UserReference = { type: 'user'; id: string }
type ExternalUsersSubmitDeleteJobRequest = { external_users: UserReference[] }
type ExternalUserDeletionResult = { user_id: string; status: number; detail?: string }
type ExternalUsersSubmitDeleteJobResponse = { entries: ExternalUserDeletionResult[] }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/docgen_templates': {
      $post:
        | {
            input: { header: { 'box-version': '2025.0' } } & { json: DocGenTemplateCreateRequest }
            output: DocGenTemplateBase
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { header: { 'box-version': '2025.0' } } & { json: DocGenTemplateCreateRequest }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'box-version': '2025.0' } } & { json: DocGenTemplateCreateRequest }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'box-version': '2025.0' } } & { json: DocGenTemplateCreateRequest }
            output: ClientError
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { header: { 'box-version': '2025.0' } } & { json: DocGenTemplateCreateRequest }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { query: { marker?: string; limit?: unknown } } & {
              header: { 'box-version': '2025.0' }
            }
            output: DocGenTemplates
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { marker?: string; limit?: unknown } } & {
              header: { 'box-version': '2025.0' }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { marker?: string; limit?: unknown } } & {
              header: { 'box-version': '2025.0' }
            }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { marker?: string; limit?: unknown } } & {
              header: { 'box-version': '2025.0' }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/docgen_templates/:template_id': {
      $delete:
        | {
            input: { param: { template_id: string } } & { header: { 'box-version': '2025.0' } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { template_id: string } } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { template_id: string } } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { template_id: string } } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { template_id: string } } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { template_id: string } } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { template_id: string } } & { header: { 'box-version': '2025.0' } }
            output: DocGenTemplate
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { template_id: string } } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { template_id: string } } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { template_id: string } } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/docgen_templates/:template_id/tags': {
      $get:
        | {
            input: { param: { template_id: string } } & {
              query: { template_version_id?: string; marker?: string; limit?: unknown }
            } & { header: { 'box-version': '2025.0' } }
            output: DocGenTags
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { template_id: string } } & {
              query: { template_version_id?: string; marker?: string; limit?: unknown }
            } & { header: { 'box-version': '2025.0' } }
            output: DocGenTagsProcessingMessage
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { template_id: string } } & {
              query: { template_version_id?: string; marker?: string; limit?: unknown }
            } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { template_id: string } } & {
              query: { template_version_id?: string; marker?: string; limit?: unknown }
            } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { template_id: string } } & {
              query: { template_version_id?: string; marker?: string; limit?: unknown }
            } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { template_id: string } } & {
              query: { template_version_id?: string; marker?: string; limit?: unknown }
            } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { template_id: string } } & {
              query: { template_version_id?: string; marker?: string; limit?: unknown }
            } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/docgen_jobs/:job_id': {
      $get:
        | {
            input: { param: { job_id: string } } & { header: { 'box-version': '2025.0' } }
            output: DocGenJob
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { job_id: string } } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { job_id: string } } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { job_id: string } } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { job_id: string } } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/docgen_jobs': {
      $get:
        | {
            input: { query: { marker?: string; limit?: unknown } } & {
              header: { 'box-version': '2025.0' }
            }
            output: DocGenJobsFull
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { marker?: string; limit?: unknown } } & {
              header: { 'box-version': '2025.0' }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { marker?: string; limit?: unknown } } & {
              header: { 'box-version': '2025.0' }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { marker?: string; limit?: unknown } } & {
              header: { 'box-version': '2025.0' }
            }
            output: ClientError
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { query: { marker?: string; limit?: unknown } } & {
              header: { 'box-version': '2025.0' }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/docgen_template_jobs/:template_id': {
      $get:
        | {
            input: { param: { template_id: string } } & {
              query: { marker?: string; limit?: unknown }
            } & { header: { 'box-version': '2025.0' } }
            output: DocGenJobs
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { template_id: string } } & {
              query: { marker?: string; limit?: unknown }
            } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { template_id: string } } & {
              query: { marker?: string; limit?: unknown }
            } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { template_id: string } } & {
              query: { marker?: string; limit?: unknown }
            } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { template_id: string } } & {
              query: { marker?: string; limit?: unknown }
            } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { template_id: string } } & {
              query: { marker?: string; limit?: unknown }
            } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/docgen_batch_jobs/:batch_id': {
      $get:
        | {
            input: { param: { batch_id: string } } & {
              query: { marker?: string; limit?: unknown }
            } & { header: { 'box-version': '2025.0' } }
            output: DocGenJobs
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { batch_id: string } } & {
              query: { marker?: string; limit?: unknown }
            } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { batch_id: string } } & {
              query: { marker?: string; limit?: unknown }
            } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { batch_id: string } } & {
              query: { marker?: string; limit?: unknown }
            } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { batch_id: string } } & {
              query: { marker?: string; limit?: unknown }
            } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { batch_id: string } } & {
              query: { marker?: string; limit?: unknown }
            } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/docgen_batches': {
      $post:
        | {
            input: { header: { 'box-version': '2025.0' } } & { json: DocGenBatchCreateRequest }
            output: DocGenBatchBase
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { header: { 'box-version': '2025.0' } } & { json: DocGenBatchCreateRequest }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'box-version': '2025.0' } } & { json: DocGenBatchCreateRequest }
            output: ClientError
            outputFormat: 'json'
            status: 413
          }
        | {
            input: { header: { 'box-version': '2025.0' } } & { json: DocGenBatchCreateRequest }
            output: ClientError
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { header: { 'box-version': '2025.0' } } & { json: DocGenBatchCreateRequest }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/enterprise_configurations/:enterprise_id': {
      $get:
        | {
            input: { param: { enterprise_id: string } } & { query: { categories: unknown } } & {
              header: { 'box-version': '2025.0' }
            }
            output: EnterpriseConfiguration
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { enterprise_id: string } } & { query: { categories: unknown } } & {
              header: { 'box-version': '2025.0' }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/hubs': {
      $get:
        | {
            input: {
              query: {
                query?: string
                scope?: string
                sort?: string
                direction?: 'ASC' | 'DESC'
                marker?: string
                limit?: unknown
              }
            } & { header: { 'box-version': '2025.0' } }
            output: Hubs
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                query?: string
                scope?: string
                sort?: string
                direction?: 'ASC' | 'DESC'
                marker?: string
                limit?: unknown
              }
            } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { header: { 'box-version': '2025.0' } } & { json: HubCreateRequest }
            output: Hub
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { header: { 'box-version': '2025.0' } } & { json: HubCreateRequest }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'box-version': '2025.0' } } & { json: HubCreateRequest }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'box-version': '2025.0' } } & { json: HubCreateRequest }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/enterprise_hubs': {
      $get:
        | {
            input: {
              query: {
                query?: string
                sort?: string
                direction?: 'ASC' | 'DESC'
                marker?: string
                limit?: unknown
              }
            } & { header: { 'box-version': '2025.0' } }
            output: Hubs
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                query?: string
                sort?: string
                direction?: 'ASC' | 'DESC'
                marker?: string
                limit?: unknown
              }
            } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/hubs/:hub_id': {
      $get:
        | {
            input: { param: { hub_id: string } } & { header: { 'box-version': '2025.0' } }
            output: Hub
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { hub_id: string } } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { hub_id: string } } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { hub_id: string } } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { hub_id: string } } & { header: { 'box-version': '2025.0' } } & {
              json: HubUpdateRequest
            }
            output: Hub
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { hub_id: string } } & { header: { 'box-version': '2025.0' } } & {
              json: HubUpdateRequest
            }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { hub_id: string } } & { header: { 'box-version': '2025.0' } } & {
              json: HubUpdateRequest
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { hub_id: string } } & { header: { 'box-version': '2025.0' } } & {
              json: HubUpdateRequest
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { hub_id: string } } & { header: { 'box-version': '2025.0' } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { hub_id: string } } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { hub_id: string } } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { hub_id: string } } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/hubs/:hub_id/copy': {
      $post:
        | {
            input: { param: { hub_id: string } } & { header: { 'box-version': '2025.0' } } & {
              json: HubCopyRequest
            }
            output: Hub
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { hub_id: string } } & { header: { 'box-version': '2025.0' } } & {
              json: HubCopyRequest
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { hub_id: string } } & { header: { 'box-version': '2025.0' } } & {
              json: HubCopyRequest
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/hub_collaborations': {
      $get:
        | {
            input: { query: { hub_id: string; marker?: string; limit?: unknown } } & {
              header: { 'box-version': '2025.0' }
            }
            output: HubCollaborations
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { hub_id: string; marker?: string; limit?: unknown } } & {
              header: { 'box-version': '2025.0' }
            }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { hub_id: string; marker?: string; limit?: unknown } } & {
              header: { 'box-version': '2025.0' }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { hub_id: string; marker?: string; limit?: unknown } } & {
              header: { 'box-version': '2025.0' }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { header: { 'box-version': '2025.0' } } & { json: HubCollaborationCreateRequest }
            output: HubCollaboration
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { header: { 'box-version': '2025.0' } } & { json: HubCollaborationCreateRequest }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'box-version': '2025.0' } } & { json: HubCollaborationCreateRequest }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/hub_collaborations/:hub_collaboration_id': {
      $get:
        | {
            input: { param: { hub_collaboration_id: string } } & {
              header: { 'box-version': '2025.0' }
            }
            output: HubCollaboration
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { hub_collaboration_id: string } } & {
              header: { 'box-version': '2025.0' }
            }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { hub_collaboration_id: string } } & {
              header: { 'box-version': '2025.0' }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { hub_collaboration_id: string } } & {
              header: { 'box-version': '2025.0' }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { hub_collaboration_id: string } } & {
              header: { 'box-version': '2025.0' }
            } & { json: HubCollaborationUpdateRequest }
            output: HubCollaboration
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { hub_collaboration_id: string } } & {
              header: { 'box-version': '2025.0' }
            } & { json: HubCollaborationUpdateRequest }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { hub_collaboration_id: string } } & {
              header: { 'box-version': '2025.0' }
            } & { json: HubCollaborationUpdateRequest }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { hub_collaboration_id: string } } & {
              header: { 'box-version': '2025.0' }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { hub_collaboration_id: string } } & {
              header: { 'box-version': '2025.0' }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { hub_collaboration_id: string } } & {
              header: { 'box-version': '2025.0' }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/hub_items': {
      $get:
        | {
            input: {
              query: { hub_id: string; parent_id?: string; marker?: string; limit?: unknown }
            } & { header: { 'box-version': '2025.0' } }
            output: HubItems
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { hub_id: string; parent_id?: string; marker?: string; limit?: unknown }
            } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: { hub_id: string; parent_id?: string; marker?: string; limit?: unknown }
            } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: { hub_id: string; parent_id?: string; marker?: string; limit?: unknown }
            } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/hubs/:hub_id/manage_items': {
      $post:
        | {
            input: { param: { hub_id: string } } & { header: { 'box-version': '2025.0' } } & {
              json: HubItemsManageRequest
            }
            output: HubItemsManageResponse
            outputFormat: 'json'
            status: 207
          }
        | {
            input: { param: { hub_id: string } } & { header: { 'box-version': '2025.0' } } & {
              json: HubItemsManageRequest
            }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { hub_id: string } } & { header: { 'box-version': '2025.0' } } & {
              json: HubItemsManageRequest
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { hub_id: string } } & { header: { 'box-version': '2025.0' } } & {
              json: HubItemsManageRequest
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/hub_document_pages': {
      $get:
        | {
            input: { query: { hub_id: string; marker?: string; limit?: unknown } } & {
              header: { 'box-version': '2025.0' }
            }
            output: HubDocumentPages
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { hub_id: string; marker?: string; limit?: unknown } } & {
              header: { 'box-version': '2025.0' }
            }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { hub_id: string; marker?: string; limit?: unknown } } & {
              header: { 'box-version': '2025.0' }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { hub_id: string; marker?: string; limit?: unknown } } & {
              header: { 'box-version': '2025.0' }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/hub_document_blocks': {
      $get:
        | {
            input: {
              query: { hub_id: string; page_id: string; marker?: string; limit?: unknown }
            } & { header: { 'box-version': '2025.0' } }
            output: HubDocumentBlocks
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { hub_id: string; page_id: string; marker?: string; limit?: unknown }
            } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: { hub_id: string; page_id: string; marker?: string; limit?: unknown }
            } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: { hub_id: string; page_id: string; marker?: string; limit?: unknown }
            } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/shield_lists': {
      $get: {
        input: { header: { 'box-version': '2025.0' } }
        output: ShieldLists
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { header: { 'box-version': '2025.0' } } & { json: ShieldListsCreate }
            output: ShieldList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'box-version': '2025.0' } } & { json: ShieldListsCreate }
            output: ClientError
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/shield_lists/:shield_list_id': {
      $get:
        | {
            input: { param: { shield_list_id: string } } & { header: { 'box-version': '2025.0' } }
            output: ShieldList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { shield_list_id: string } } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { shield_list_id: string } } & { header: { 'box-version': '2025.0' } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { shield_list_id: string } } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { shield_list_id: string } } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { shield_list_id: string } } & {
              header: { 'box-version': '2025.0' }
            } & { json: ShieldListsUpdate }
            output: ShieldList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { shield_list_id: string } } & {
              header: { 'box-version': '2025.0' }
            } & { json: ShieldListsUpdate }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { shield_list_id: string } } & {
              header: { 'box-version': '2025.0' }
            } & { json: ShieldListsUpdate }
            output: ClientError
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/archives': {
      $get:
        | {
            input: { query: { limit?: unknown; marker?: string } } & {
              header: { 'box-version': '2025.0' }
            }
            output: Archives
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; marker?: string } } & {
              header: { 'box-version': '2025.0' }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { limit?: unknown; marker?: string } } & {
              header: { 'box-version': '2025.0' }
            }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { limit?: unknown; marker?: string } } & {
              header: { 'box-version': '2025.0' }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { limit?: unknown; marker?: string } } & {
              header: { 'box-version': '2025.0' }
            }
            output: ClientError
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { limit?: unknown; marker?: string } } & {
              header: { 'box-version': '2025.0' }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { header: { 'box-version': '2025.0' } } & {
              json: { name: string; description?: string; storage_policy_id?: string }
            }
            output: Archive
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { header: { 'box-version': '2025.0' } } & {
              json: { name: string; description?: string; storage_policy_id?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'box-version': '2025.0' } } & {
              json: { name: string; description?: string; storage_policy_id?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'box-version': '2025.0' } } & {
              json: { name: string; description?: string; storage_policy_id?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'box-version': '2025.0' } } & {
              json: { name: string; description?: string; storage_policy_id?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { header: { 'box-version': '2025.0' } } & {
              json: { name: string; description?: string; storage_policy_id?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'box-version': '2025.0' } } & {
              json: { name: string; description?: string; storage_policy_id?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/archives/:archive_id': {
      $delete:
        | {
            input: { param: { archive_id: string } } & { header: { 'box-version': '2025.0' } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { archive_id: string } } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { archive_id: string } } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { archive_id: string } } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { archive_id: string } } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { archive_id: string } } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { archive_id: string } } & { header: { 'box-version': '2025.0' } }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { archive_id: string } } & { header: { 'box-version': '2025.0' } } & {
              json: { name?: string; description?: string }
            }
            output: Archive
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { archive_id: string } } & { header: { 'box-version': '2025.0' } } & {
              json: { name?: string; description?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { archive_id: string } } & { header: { 'box-version': '2025.0' } } & {
              json: { name?: string; description?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { archive_id: string } } & { header: { 'box-version': '2025.0' } } & {
              json: { name?: string; description?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { archive_id: string } } & { header: { 'box-version': '2025.0' } } & {
              json: { name?: string; description?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { archive_id: string } } & { header: { 'box-version': '2025.0' } } & {
              json: { name?: string; description?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { archive_id: string } } & { header: { 'box-version': '2025.0' } } & {
              json: { name?: string; description?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { archive_id: string } } & { header: { 'box-version': '2025.0' } } & {
              json: { name?: string; description?: string }
            }
            output: ClientError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/external_users/submit_delete_job': {
      $post:
        | {
            input: { header: { 'box-version': '2025.0' } } & {
              json: ExternalUsersSubmitDeleteJobRequest
            }
            output: ExternalUsersSubmitDeleteJobResponse
            outputFormat: 'json'
            status: 207
          }
        | {
            input: { header: { 'box-version': '2025.0' } } & {
              json: ExternalUsersSubmitDeleteJobRequest
            }
            output: ClientError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'box-version': '2025.0' } } & {
              json: ExternalUsersSubmitDeleteJobRequest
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
